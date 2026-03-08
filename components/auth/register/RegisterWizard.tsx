"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle, Loader2 } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { registerWizardSchema, RegisterWizardType, WizardRole } from "@/schema/authSchema";

import RoleStep from "./RoleStep";
import IdentityStep from "./IdentityStep";
import ProfileStep from "./ProfileStep";
import { registerAction } from "@/actions/authActions";

// ─── Step animation variants ─────────────────────────────────────────────────
const variants: Variants = {
    enter: (dir: number) => ({
        x: dir > 0 ? 40 : -40,
        opacity: 0,
    }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({
        x: dir > 0 ? -40 : 40,
        opacity: 0,
    }),
};

// ─── Step config ──────────────────────────────────────────────────────────────
const STEPS = ["Rôle", "Identité", "Profil"] as const;
const MAX_STEP = STEPS.length - 1;

// ─── Redirect by role ─────────────────────────────────────────────────────────
const redirectMap: Record<WizardRole, string> = {
    FREELANCER: "/dashboard",
    ENTREPRISE: "/dashboard",
    CONTENT_CREATOR: "/dashboard",
};

// ─── Wizard ───────────────────────────────────────────────────────────────────
const RegisterWizard = () => {
    const [currentStep, setCurrentStep] = useState(0);
    const [direction, setDirection] = useState(1);
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const form = useForm<RegisterWizardType>({
        resolver: zodResolver(registerWizardSchema),
        defaultValues: {
            role: undefined,
            name: "",
            email: "",
            password: "",
            phone: "",
            bio: "",
            address: "",
            website: "",
            birthday: "",
            gender: "",
            companyName: "",
            description: "",
            matricule: "",
        },
        mode: "onTouched",
    });

    const role = useWatch({ control: form.control, name: "role" }) as WizardRole | undefined;

    // ── Navigation ──────────────────────────────────────────────────────────
    const goNext = async () => {
        let valid = false;
        if (currentStep === 0) {
            valid = await form.trigger("role");
        } else if (currentStep === 1) {
            valid = await form.trigger(["name", "email", "password"]);
        } else {
            valid = true;
        }
        if (valid) {
            setDirection(1);
            setCurrentStep((s) => Math.min(s + 1, MAX_STEP));
        }
    };

    const goPrev = () => {
        setDirection(-1);
        setCurrentStep((s) => Math.max(s - 1, 0));
    };

    // ── Submit ───────────────────────────────────────────────────────────────
    const onSubmit = async (data: RegisterWizardType) => {
        if (loading) return;
        setLoading(true);
        await registerAction(data)
            .then((res) => {
                if (res.error) {
                    toast.error(res.error);
                } else if (res.success) {
                    toast.success("Compte créé ! Bienvenue sur MarketAI 🎉");
                    router.push(redirectMap[data.role]);
                }
            })
            .catch((error) => {
                console.error("Registration error:", error);
                toast.error("Une erreur est survenue. Veuillez réessayer.");
            })
            .finally(() => setLoading(false));
    };

    return (
        <div className="w-full">
            {/* ── Step progress ─────────────────────────────────────────── */}
            <div className="mb-8 flex items-center gap-1.5">
                {STEPS.map((label, i) => (
                    <div key={label} className="flex flex-1 flex-col items-center gap-1">
                        <div
                            className={cn(
                                "h-1.5 w-full rounded-full transition-colors duration-300",
                                i <= currentStep ? "bg-primary" : "bg-border"
                            )}
                        />
                        <span
                            className={cn(
                                "text-[10px] font-medium transition-colors",
                                i <= currentStep ? "text-primary" : "text-muted-foreground"
                            )}
                        >
                            {label}
                        </span>
                    </div>
                ))}
            </div>

            {/* ── Animated steps ────────────────────────────────────────── */}
            <div className="relative min-h-85">
                <AnimatePresence mode="wait" custom={direction}>
                    <motion.div
                        key={currentStep}
                        custom={direction}
                        variants={variants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: 0.22, ease: "easeOut" }}
                    >
                        {currentStep === 0 && <RoleStep control={form.control} />}
                        {currentStep === 1 && <IdentityStep form={form} />}
                        {currentStep === 2 && role && (
                            <ProfileStep form={form} role={role} />
                        )}
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* ── Global error ──────────────────────────────────────────── */}
            {form.formState.errors.root && (
                <p className="mt-2 rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
                    {form.formState.errors.root.message}
                </p>
            )}

            {/* ── Navigation buttons ────────────────────────────────────── */}
            <div className="mt-6 flex gap-3">
                {currentStep > 0 && (
                    <Button
                        type="button"
                        variant="outline"
                        onClick={goPrev}
                        className="h-11 border-border"
                    >
                        <ArrowLeft size={18} className="mr-1" />
                        Retour
                    </Button>
                )}

                {currentStep < MAX_STEP ? (
                    <Button
                        type="button"
                        onClick={goNext}
                        className="h-11 flex-1 font-semibold"
                    >
                        Continuer
                        <ArrowRight size={18} className="ml-2" />
                    </Button>
                ) : (
                    <Button
                        type="button"
                        onClick={form.handleSubmit(onSubmit)}
                        disabled={loading}
                        className="h-11 flex-1 font-semibold"
                    >
                        {loading && <Loader2 size={18} className="mr-2 animate-spin" />}
                        Créer mon compte
                        <CheckCircle size={18} className="ml-2" />
                    </Button>
                )}
            </div>

            {/* ── Login link ────────────────────────────────────────────── */}
            <p className="mt-6 text-center text-sm text-muted-foreground">
                Déjà un compte ?{" "}
                <Link href="/login" className="font-semibold text-primary hover:text-primary/80">
                    Se connecter
                </Link>
            </p>
        </div>
    );
};

export default RegisterWizard;
