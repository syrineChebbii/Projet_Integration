import { z } from "zod";

export const loginSchema = z.object({
    email: z.string().email({ message: "Email invalide" }),
    password: z.string().min(6, { message: "Le mot de passe doit contenir au moins 6 caractères" }),
});

export type LoginSchemaType = z.infer<typeof loginSchema>;

// ─── Wizard register ────────────────────────────────────────────────────────
export type WizardRole = "FREELANCER" | "ENTREPRISE" | "CONTENT_CREATOR";

export const registerWizardSchema = z.object({
    // step 0
    role: z.enum(["FREELANCER", "ENTREPRISE", "CONTENT_CREATOR"] as const, {
        message: "Veuillez sélectionner un rôle",
    }),
    // step 1
    name: z.string().min(2, { message: "Le nom doit contenir au moins 2 caractères" }),
    email: z.string().email({ message: "Email invalide" }),
    password: z.string().min(6, { message: "Le mot de passe doit contenir au moins 6 caractères" }),
    // step 2 — profile (all optional)
    phone: z.string().optional(),
    bio: z.string().optional(),
    address: z.string().optional(),
    website: z.string().optional(),
    birthday: z.string().optional(),
    gender: z.enum(["MALE", "FEMALE", ""]).optional(),
    // B2B (ENTREPRISE)
    companyName: z.string().optional(),
    description: z.string().optional(),
    matricule: z.string().optional(),
});

export type RegisterWizardType = z.infer<typeof registerWizardSchema>;

// ─── Info setup (OAuth users completing role + profile) ─────────────────────
export const infoSetupSchema = z.object({
    role: z.enum(["FREELANCER", "ENTREPRISE", "CONTENT_CREATOR"] as const, {
        message: "Veuillez sélectionner un rôle",
    }),
    phone: z.string().optional(),
    bio: z.string().optional(),
    address: z.string().optional(),
    website: z.string().optional(),
    birthday: z.string().optional(),
    gender: z.enum(["MALE", "FEMALE", ""]).optional(),
    companyName: z.string().optional(),
    description: z.string().optional(),
    matricule: z.string().optional(),
});

export type InfoSetupType = z.infer<typeof infoSetupSchema>;

// ─── Forgot password ────────────────────────────────────────────────────────
export const forgotPasswordSchema = z.object({
    email: z.string().email({ message: "Email invalide" }),
});

export type ForgotPasswordSchemaType = z.infer<typeof forgotPasswordSchema>;

// ─── Reset password ─────────────────────────────────────────────────────────
export const resetPasswordSchema = z.object({
    token: z.string().min(1, { message: "Token manquant" }),
    password: z.string().min(6, { message: "Le mot de passe doit contenir au moins 6 caractères" }),
    confirmPassword: z.string().min(6, { message: "Veuillez confirmer le mot de passe" }),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Les mots de passe ne correspondent pas",
    path: ["confirmPassword"],
});

export type ResetPasswordSchemaType = z.infer<typeof resetPasswordSchema>;
