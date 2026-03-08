import { UseFormReturn } from "react-hook-form";
import { Building2, Globe, MapPin, Phone, User } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { RegisterWizardType, WizardRole } from "@/schema/authSchema";

interface ProfileStepProps {
    form: UseFormReturn<RegisterWizardType>;
    role: WizardRole;
}

// ─── Shared field wrapper ───────────────────────────────────────────────────
const FieldRow = ({
    icon,
    label,
    children,
}: {
    icon: React.ReactNode;
    label: string;
    children: React.ReactNode;
}) => (
    <div className="space-y-1.5">
        <Label className="text-sm font-medium text-foreground">{label}</Label>
        <div className="relative">
            <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                {icon}
            </div>
            {children}
        </div>
    </div>
);

// ─── Freelancer fields (bio, phone, website) ────────────────────────────────
const FreelancerFields = ({ form }: { form: UseFormReturn<RegisterWizardType> }) => (
    <>
        <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
                <FormItem>
                    <FieldRow icon={<Phone size={16} />} label="Téléphone (optionnel)">
                        <FormControl>
                            <Input
                                placeholder="+216 XX XXX XXX"
                                {...field}
                                className="h-11 pl-10 border-border bg-card focus:border-primary focus:ring-1 focus:ring-primary"
                            />
                        </FormControl>
                    </FieldRow>
                    <FormMessage />
                </FormItem>
            )}
        />

        <FormField
            control={form.control}
            name="website"
            render={({ field }) => (
                <FormItem>
                    <FieldRow icon={<Globe size={16} />} label="Portfolio / Site web (optionnel)">
                        <FormControl>
                            <Input
                                placeholder="https://monportfolio.com"
                                type="url"
                                {...field}
                                className="h-11 pl-10 border-border bg-card focus:border-primary focus:ring-1 focus:ring-primary"
                            />
                        </FormControl>
                    </FieldRow>
                    <FormMessage />
                </FormItem>
            )}
        />

        <FormField
            control={form.control}
            name="birthday"
            render={({ field }) => (
                <FormItem className="space-y-1.5">
                    <Label className="text-sm font-medium text-foreground">
                        Date de naissance (optionnel)
                    </Label>
                    <FormControl>
                        <Input
                            type="date"
                            {...field}
                            className="h-11 border-border bg-card focus:border-primary focus:ring-1 focus:ring-primary"
                        />
                    </FormControl>
                    <FormMessage />
                </FormItem>
            )}
        />

        <FormField
            control={form.control}
            name="gender"
            render={({ field }) => (
                <FormItem className="space-y-1.5">
                    <Label className="text-sm font-medium text-foreground">Genre (optionnel)</Label>
                    <div className="flex gap-3">
                        <button
                            type="button"
                            onClick={() => field.onChange(field.value === "MALE" ? "" : "MALE")}
                            className={`h-11 flex-1 rounded-md border text-sm font-medium transition-colors ${
                                field.value === "MALE"
                                    ? "border-primary bg-primary text-primary-foreground"
                                    : "border-border bg-card text-foreground hover:border-primary/50"
                            }`}
                        >
                            Homme
                        </button>
                        <button
                            type="button"
                            onClick={() => field.onChange(field.value === "FEMALE" ? "" : "FEMALE")}
                            className={`h-11 flex-1 rounded-md border text-sm font-medium transition-colors ${
                                field.value === "FEMALE"
                                    ? "border-primary bg-primary text-primary-foreground"
                                    : "border-border bg-card text-foreground hover:border-primary/50"
                            }`}
                        >
                            Femme
                        </button>
                    </div>
                    <FormMessage />
                </FormItem>
            )}
        />

        <FormField
            control={form.control}
            name="bio"
            render={({ field }) => (
                <FormItem className="space-y-1.5">
                    <Label className="text-sm font-medium text-foreground">
                        À propos de vous (optionnel)
                    </Label>
                    <FormControl>
                        <Textarea
                            placeholder="Décrivez vos compétences et votre expérience..."
                            rows={3}
                            {...field}
                            className="resize-none border-border bg-card focus:border-primary focus:ring-1 focus:ring-primary"
                        />
                    </FormControl>
                    <FormMessage />
                </FormItem>
            )}
        />
    </>
);

// ─── Entreprise fields (company info, address, website) ─────────────────────
const EntrepriseFields = ({ form }: { form: UseFormReturn<RegisterWizardType> }) => (
    <>
        <FormField
            control={form.control}
            name="companyName"
            render={({ field }) => (
                <FormItem>
                    <FieldRow icon={<Building2 size={16} />} label="Nom de l'entreprise">
                        <FormControl>
                            <Input
                                placeholder="MarketAI SARL"
                                {...field}
                                className="h-11 pl-10 border-border bg-card focus:border-primary focus:ring-1 focus:ring-primary"
                            />
                        </FormControl>
                    </FieldRow>
                    <FormMessage />
                </FormItem>
            )}
        />

        <FormField
            control={form.control}
            name="matricule"
            render={({ field }) => (
                <FormItem>
                    <FieldRow icon={<User size={16} />} label="Matricule fiscal (optionnel)">
                        <FormControl>
                            <Input
                                placeholder="1234567/A/M/000"
                                {...field}
                                className="h-11 pl-10 border-border bg-card focus:border-primary focus:ring-1 focus:ring-primary"
                            />
                        </FormControl>
                    </FieldRow>
                    <FormMessage />
                </FormItem>
            )}
        />

        <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
                <FormItem>
                    <FieldRow icon={<Phone size={16} />} label="Téléphone (optionnel)">
                        <FormControl>
                            <Input
                                placeholder="+216 XX XXX XXX"
                                {...field}
                                className="h-11 pl-10 border-border bg-card focus:border-primary focus:ring-1 focus:ring-primary"
                            />
                        </FormControl>
                    </FieldRow>
                    <FormMessage />
                </FormItem>
            )}
        />

        <FormField
            control={form.control}
            name="address"
            render={({ field }) => (
                <FormItem>
                    <FieldRow icon={<MapPin size={16} />} label="Adresse (optionnel)">
                        <FormControl>
                            <Input
                                placeholder="1 Rue de la République, Tunis"
                                {...field}
                                className="h-11 pl-10 border-border bg-card focus:border-primary focus:ring-1 focus:ring-primary"
                            />
                        </FormControl>
                    </FieldRow>
                    <FormMessage />
                </FormItem>
            )}
        />

        <FormField
            control={form.control}
            name="website"
            render={({ field }) => (
                <FormItem>
                    <FieldRow icon={<Globe size={16} />} label="Site web (optionnel)">
                        <FormControl>
                            <Input
                                placeholder="https://monentreprise.com"
                                type="url"
                                {...field}
                                className="h-11 pl-10 border-border bg-card focus:border-primary focus:ring-1 focus:ring-primary"
                            />
                        </FormControl>
                    </FieldRow>
                    <FormMessage />
                </FormItem>
            )}
        />

        <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
                <FormItem className="space-y-1.5">
                    <Label className="text-sm font-medium text-foreground">
                        Description de l&apos;entreprise (optionnel)
                    </Label>
                    <FormControl>
                        <Textarea
                            placeholder="Décrivez votre activité et vos besoins..."
                            rows={3}
                            {...field}
                            className="resize-none border-border bg-card focus:border-primary focus:ring-1 focus:ring-primary"
                        />
                    </FormControl>
                    <FormMessage />
                </FormItem>
            )}
        />
    </>
);

// ─── Content Creator fields (bio, phone, social presence) ───────────────────
const ContentCreatorFields = ({ form }: { form: UseFormReturn<RegisterWizardType> }) => (
    <>
        <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
                <FormItem>
                    <FieldRow icon={<Phone size={16} />} label="Téléphone (optionnel)">
                        <FormControl>
                            <Input
                                placeholder="+216 XX XXX XXX"
                                {...field}
                                className="h-11 pl-10 border-border bg-card focus:border-primary focus:ring-1 focus:ring-primary"
                            />
                        </FormControl>
                    </FieldRow>
                    <FormMessage />
                </FormItem>
            )}
        />

        <FormField
            control={form.control}
            name="website"
            render={({ field }) => (
                <FormItem>
                    <FieldRow icon={<Globe size={16} />} label="Portfolio / Lien (optionnel)">
                        <FormControl>
                            <Input
                                placeholder="https://monchannel.com"
                                type="url"
                                {...field}
                                className="h-11 pl-10 border-border bg-card focus:border-primary focus:ring-1 focus:ring-primary"
                            />
                        </FormControl>
                    </FieldRow>
                    <FormMessage />
                </FormItem>
            )}
        />

        <FormField
            control={form.control}
            name="birthday"
            render={({ field }) => (
                <FormItem className="space-y-1.5">
                    <Label className="text-sm font-medium text-foreground">
                        Date de naissance (optionnel)
                    </Label>
                    <FormControl>
                        <Input
                            type="date"
                            {...field}
                            className="h-11 border-border bg-card focus:border-primary focus:ring-1 focus:ring-primary"
                        />
                    </FormControl>
                    <FormMessage />
                </FormItem>
            )}
        />

        <FormField
            control={form.control}
            name="bio"
            render={({ field }) => (
                <FormItem className="space-y-1.5">
                    <Label className="text-sm font-medium text-foreground">
                        Présentez-vous (optionnel)
                    </Label>
                    <FormControl>
                        <Textarea
                            placeholder="Votre niche, vos créations, votre communauté..."
                            rows={3}
                            {...field}
                            className="resize-none border-border bg-card focus:border-primary focus:ring-1 focus:ring-primary"
                        />
                    </FormControl>
                    <FormMessage />
                </FormItem>
            )}
        />
    </>
);

// ─── Main ProfileStep ────────────────────────────────────────────────────────
const roleLabels: Record<WizardRole, string> = {
    FREELANCER: "Votre profil freelancer",
    ENTREPRISE: "Votre profil entreprise",
    CONTENT_CREATOR: "Votre profil créateur",
};

const roleSubtitles: Record<WizardRole, string> = {
    FREELANCER: "Ajoutez des informations pour améliorer votre visibilité. Tout est optionnel.",
    ENTREPRISE: "Renseignez les informations de votre société pour gagner en crédibilité.",
    CONTENT_CREATOR: "Partagez quelques infos pour que les marques puissent vous découvrir.",
};

const ProfileStep = ({ form, role }: ProfileStepProps) => (
    <div className="space-y-4">
        <div className="mb-5">
            <h2 className="text-xl font-bold text-foreground">{roleLabels[role]}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{roleSubtitles[role]}</p>
        </div>

        <Form {...form}>
            <div className="space-y-4">
                {role === "FREELANCER" && <FreelancerFields form={form} />}
                {role === "ENTREPRISE" && <EntrepriseFields form={form} />}
                {role === "CONTENT_CREATOR" && <ContentCreatorFields form={form} />}
            </div>
        </Form>
    </div>
);

export default ProfileStep;
