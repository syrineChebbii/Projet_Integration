"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, useWatch, Control, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle, Loader2, Briefcase, Building2, Video } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { infoSetupSchema, InfoSetupType, WizardRole } from "@/schema/authSchema";
import { completeInfoAction } from "@/actions/authActions";
import ProfileStep from "@/components/auth/register/ProfileStep";

// ─── Animation variants ──────────────────────────────────────────────────────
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

// ─── Steps ───────────────────────────────────────────────────────────────────
const STEPS = ["Rôle", "Profil"] as const;
const MAX_STEP = STEPS.length - 1;

// ─── Role Card (inlined to work with InfoSetupType) ──────────────────────────
interface RoleCardProps {
    selected: boolean;
    onClick: () => void;
    icon: React.ReactNode;
    title: string;
    description: string;
    badge: string;
}

const RoleCard = ({ selected, onClick, icon, title, description, badge }: RoleCardProps) => (
    <button
        type="button"
        onClick={onClick}
        className={cn(
            "group relative flex w-full cursor-pointer flex-col gap-3 rounded-xl border-2 p-5 text-left transition-all duration-200",
            selected
                ? "border-primary bg-primary/5 shadow-sm"
                : "border-border bg-card hover:border-primary/50 hover:bg-accent/40"
        )}
    >
        <div className="flex items-start justify-between">
            <div className={cn(
                "flex h-10 w-10 items-center justify-center rounded-lg transition-colors",
                selected ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary"
            )}>
                {icon}
            </div>
            <span className={cn(
                "rounded-full px-2.5 py-0.5 text-[11px] font-medium",
                selected ? "bg-primary/15 text-primary" : "bg-muted text-muted-foreground"
            )}>
                {badge}
            </span>
        </div>
        <div>
            <p className={cn("font-semibold", selected ? "text-foreground" : "text-foreground/80")}>
                {title}
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground leading-relaxed">
                {description}
            </p>
        </div>
        <div className={cn(
            "absolute right-4 top-4 h-4 w-4 rounded-full border-2 transition-all",
            selected ? "border-primary bg-primary" : "border-muted-foreground/30"
        )}>
            {selected && (
                <div className="absolute inset-0.5 rounded-full bg-primary-foreground" />
            )}
        </div>
    </button>
);

const roles: { value: WizardRole; icon: React.ReactNode; title: string; description: string; badge: string }[] = [
    {
        value: "FREELANCER",
        icon: <Briefcase size={20} />,
        title: "Freelancer",
        description: "Je propose mes services et compétences à des clients.",
        badge: "Indépendant",
    },
    {
        value: "ENTREPRISE",
        icon: <Building2 size={20} />,
        title: "Entreprise",
        description: "Je cherche des talents et prestataires pour mes projets.",
        badge: "B2B",
    },
    {
        value: "CONTENT_CREATOR",
        icon: <Video size={20} />,
        title: "Créateur de contenu",
        description: "Je crée du contenu digital et collabore avec des marques.",
        badge: "Creator",
    },
];

// ─── InfoSetup Role Step ─────────────────────────────────────────────────────
const InfoRoleStep = ({ control }: { control: Control<InfoSetupType> }) => (
    <div className="space-y-3">
        <div className="mb-5">
            <h2 className="text-xl font-bold text-foreground">Quel est votre rôle ?</h2>
            <p className="mt-1 text-sm text-muted-foreground">
                Choisissez le profil qui correspond le mieux à votre activité.
            </p>
        </div>
        <Controller
            control={control}
            name="role"
            render={({ field, fieldState }) => (
                <div className="space-y-3">
                    {roles.map((r) => (
                        <RoleCard
                            key={r.value}
                            selected={field.value === r.value}
                            onClick={() => field.onChange(r.value)}
                            icon={r.icon}
                            title={r.title}
                            description={r.description}
                            badge={r.badge}
                        />
                    ))}
                    {fieldState.error && (
                        <p className="text-sm text-destructive">{fieldState.error.message}</p>
                    )}
                </div>
            )}
        />
    </div>
);

// ─── Wizard ──────────────────────────────────────────────────────────────────
const InfoSetupWizard = () => {
    const [currentStep, setCurrentStep] = useState(0);
    const [direction, setDirection] = useState(1);
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const form = useForm<InfoSetupType>({
        resolver: zodResolver(infoSetupSchema),
        defaultValues: {
            role: undefined,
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
        const valid = await form.trigger("role");
        if (valid) {
            setDirection(1);
            setCurrentStep((s) => Math.min(s + 1, MAX_STEP));
        }
    };

    const goPrev = () => {
        setDirection(-1);
        setCurrentStep((s) => Math.max(s - 1, 0));
    };

    // ── Submit ──────────────────────────────────────────────────────────────
    const onSubmit = async (data: InfoSetupType) => {
        if (loading) return;
        setLoading(true);
        try {
            const res = await completeInfoAction(data);
            if (res.error) {
                toast.error(res.error);
            } else if (res.success) {
                toast.success("Profil complété ! Bienvenue sur MarketAI 🎉");
                router.push("/dashboard");
            }
        } catch {
            toast.error("Une erreur est survenue. Veuillez réessayer.");
        } finally {
            setLoading(false);
        }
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
                        {currentStep === 0 && <InfoRoleStep control={form.control} />}
                        {currentStep === 1 && role && (
                            <ProfileStep
                                form={form as never}
                                role={role}
                            />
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
                        Compléter mon profil
                        <CheckCircle size={18} className="ml-2" />
                    </Button>
                )}
            </div>
        </div>
    );
};

export default InfoSetupWizard;
