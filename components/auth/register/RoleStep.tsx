import { Control, Controller } from "react-hook-form";
import { Briefcase, Building2, Video } from "lucide-react";
import { cn } from "@/lib/utils";
import { RegisterWizardType, WizardRole } from "@/schema/authSchema";

interface RoleCardProps {
    value: WizardRole;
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

interface RoleStepProps {
    control: Control<RegisterWizardType>;
}

const RoleStep = ({ control }: RoleStepProps) => (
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
                            value={r.value}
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

export default RoleStep;
