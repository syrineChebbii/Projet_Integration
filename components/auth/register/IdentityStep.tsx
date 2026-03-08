import { useState } from "react";
import { Eye, EyeOff, Lock, Mail, User } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { RegisterWizardType } from "@/schema/authSchema";
import { UseFormReturn } from "react-hook-form";

interface IdentityStepProps {
    form: UseFormReturn<RegisterWizardType>;
}

const IdentityStep = ({ form }: IdentityStepProps) => {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="space-y-4">
            <div className="mb-5">
                <h2 className="text-xl font-bold text-foreground">Vos informations</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                    Ces informations serviront à créer votre compte.
                </p>
            </div>

            <Form {...form}>
                <div className="space-y-4">
                    {/* Nom complet */}
                    <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                            <FormItem className="space-y-1.5">
                                <Label htmlFor="name" className="text-sm font-medium text-foreground">
                                    Nom complet
                                </Label>
                                <div className="relative">
                                    <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                                        <User size={16} />
                                    </div>
                                    <FormControl>
                                        <Input
                                            id="name"
                                            placeholder="Jean Dupont"
                                            {...field}
                                            className="h-11 border-border bg-card text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary pl-10"
                                        />
                                    </FormControl>
                                </div>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    {/* Email */}
                    <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                            <FormItem className="space-y-1.5">
                                <Label htmlFor="email" className="text-sm font-medium text-foreground">
                                    Email
                                </Label>
                                <div className="relative">
                                    <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                                        <Mail size={16} />
                                    </div>
                                    <FormControl>
                                        <Input
                                            id="email"
                                            placeholder="vous@exemple.com"
                                            type="email"
                                            {...field}
                                            className="h-11 border-border bg-card text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary pl-10"
                                        />
                                    </FormControl>
                                </div>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    {/* Mot de passe */}
                    <FormField
                        control={form.control}
                        name="password"
                        render={({ field }) => (
                            <FormItem className="space-y-1.5">
                                <Label htmlFor="password" className="text-sm font-medium text-foreground">
                                    Mot de passe
                                </Label>
                                <div className="relative">
                                    <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                                        <Lock size={16} />
                                    </div>
                                    <FormControl>
                                        <Input
                                            id="password"
                                            placeholder="••••••••"
                                            type={showPassword ? "text" : "password"}
                                            {...field}
                                            className="h-11 border-border bg-card text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary pl-10 pr-10"
                                        />
                                    </FormControl>
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
                                    >
                                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>
            </Form>
        </div>
    );
};

export default IdentityStep;
