"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { forgotPasswordSchema, ForgotPasswordSchemaType, infoSetupSchema, InfoSetupType, loginSchema, LoginSchemaType, registerWizardSchema, RegisterWizardType, resetPasswordSchema, ResetPasswordSchemaType } from "@/schema/authSchema";
import { Gender } from "@prisma/client";
import { APIError } from "better-auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export const loginAction = async (data: LoginSchemaType) => {
    const parsed = loginSchema.safeParse(data);
    if (!parsed.success) {
        return { error: parsed.error.issues[0].message };
    }

    try {
        await auth.api.signInEmail({
            body: {
                email: parsed.data.email,
                password: parsed.data.password,
            },
            headers: await headers(),
        });
        return { success: true };
    } catch (error: unknown) {
        const message =
            error instanceof Error ? error.message : "Identifiants incorrects. Veuillez réessayer.";
        return { error: message };
    }
};

export const registerAction = async (data: RegisterWizardType) => {
    const parsed = registerWizardSchema.safeParse(data);
    if (!parsed.success) {
        return { error: parsed.error.issues[0].message };
    }
    try {
        const result = await auth.api.signUpEmail({
            body: {
                name: parsed.data.name,
                email: parsed.data.email,
                password: parsed.data.password,
            },
            headers: await headers(),
        });

        if (!result?.user?.id) {
            return { error: "Erreur lors de la création du compte." };
        }

        await prisma.$transaction(async (tx) => {
            await tx.user.update({
                where: { id: result.user.id },
                data: { role: parsed.data.role },
            });
            await tx.profile.create({
                data: {
                    userId: result.user.id,
                    bio: parsed.data.bio || null,
                    address: parsed.data.address || null,
                    website: parsed.data.website || null,
                    birthday: parsed.data.birthday ? new Date(parsed.data.birthday) : null,
                    gender: (parsed.data.gender as Gender) || null,
                    companyName: parsed.data.companyName || null,
                    description: parsed.data.description || null,
                    matricule: parsed.data.matricule || null,
                },
            });
        });
            
        return { success: true };
    } catch (error: unknown) {
        // console.error("Registration error:", error);
        if(error instanceof APIError && error.status === "UNPROCESSABLE_ENTITY") {
            console.error("Email already in use:", error.message);
            return { error: error.message || "Un compte avec cet email existe déjà." };
        }
        const message =
            error instanceof APIError ? error.message : "Une erreur est survenue lors de l'inscription.";
        return { error: message };
    }
};

export const forgotPasswordAction = async (data: ForgotPasswordSchemaType) => {
    const parsed = forgotPasswordSchema.safeParse(data);
    if (!parsed.success) {
        return { error: parsed.error.issues[0].message };
    }

    try {
        await auth.api.requestPasswordReset({
            body: {
                email: parsed.data.email,
                redirectTo: `${process.env.BASE_URL}/reset-password`,
            },
        });
    } catch (error: unknown) {
        console.error("Password reset request error:", error);
    }

    // Toujours retourner success pour ne pas exposer l'existence des comptes
    return { success: true };
};

export const resetPasswordAction = async (data: ResetPasswordSchemaType) => {
    const parsed = resetPasswordSchema.safeParse(data);
    if (!parsed.success) {
        return { error: parsed.error.issues[0].message };
    }

    try {
        await auth.api.resetPassword({
            body: {
                token: parsed.data.token,
                newPassword: parsed.data.password,
            },
        });
        return { success: true };
    } catch (error: unknown) {
        const message =
            error instanceof APIError
                ? error.message
                : "Une erreur est survenue. Veuillez réessayer.";
        return { error: message };
    }
};

export const completeInfoAction = async (data: InfoSetupType) => {
    const parsed = infoSetupSchema.safeParse(data);
    if (!parsed.success) {
        return { error: parsed.error.issues[0].message };
    }

    try {
        const session = await auth.api.getSession({
            headers: await headers(),
        });

        if (!session?.user?.id) {
            return { error: "Session invalide. Veuillez vous reconnecter." };
        }

        const userId = session.user.id;

        await prisma.$transaction(async (tx) => {
            await tx.user.update({
                where: { id: userId },
                data: {
                    role: parsed.data.role,
                    phone: parsed.data.phone || null,
                },
            });

            // Upsert profile in case one partially exists
            await tx.profile.upsert({
                where: { userId },
                create: {
                    userId,
                    bio: parsed.data.bio || null,
                    address: parsed.data.address || null,
                    website: parsed.data.website || null,
                    birthday: parsed.data.birthday ? new Date(parsed.data.birthday) : null,
                    gender: (parsed.data.gender as Gender) || null,
                    companyName: parsed.data.companyName || null,
                    description: parsed.data.description || null,
                    matricule: parsed.data.matricule || null,
                },
                update: {
                    bio: parsed.data.bio || null,
                    address: parsed.data.address || null,
                    website: parsed.data.website || null,
                    birthday: parsed.data.birthday ? new Date(parsed.data.birthday) : null,
                    gender: (parsed.data.gender as Gender) || null,
                    companyName: parsed.data.companyName || null,
                    description: parsed.data.description || null,
                    matricule: parsed.data.matricule || null,
                },
            });
        });

        return { success: true };
    } catch (error: unknown) {
        console.error("Complete info error:", error);
        const message =
            error instanceof APIError
                ? error.message
                : "Une erreur est survenue. Veuillez réessayer.";
        return { error: message };
    }
};

export const logoutAction = async () => {
    await auth.api.signOut({
        headers: await headers(),
    });
    redirect("/login");
};