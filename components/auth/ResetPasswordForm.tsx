"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle, Eye, EyeOff, Loader2, Lock } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { resetPasswordSchema, ResetPasswordSchemaType } from "@/schema/authSchema";
import { resetPasswordAction } from "@/actions/authActions";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

const ResetPasswordForm = () => {
    const searchParams = useSearchParams();
    const token = searchParams.get("token") ?? "";

    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    const form = useForm<ResetPasswordSchemaType>({
        resolver: zodResolver(resetPasswordSchema),
        defaultValues: {
            token,
            password: "",
            confirmPassword: "",
        },
    });

    const onSubmit = async (data: ResetPasswordSchemaType) => {
        setLoading(true);
        try {
            const result = await resetPasswordAction(data);
            if (result.error) {
                form.setError("root", { message: result.error });
            } else {
                setSuccess(true);
            }
        } catch {
            form.setError("root", {
                message: "Une erreur est survenue. Veuillez réessayer.",
            });
        } finally {
            setLoading(false);
        }
    };

    if (!token) {
        return (
            <div className="space-y-6 text-center">
                <p className="text-sm text-destructive">
                    Lien de réinitialisation invalide ou expiré.
                </p>
                <Link href="/forgot-password">
                    <Button variant="outline" className="h-11 w-full border-border">
                        <ArrowLeft size={18} className="mr-2" />
                        Demander un nouveau lien
                    </Button>
                </Link>
            </div>
        );
    }

    if (success) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-6"
            >
                <div className="flex justify-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                        <CheckCircle size={32} className="text-primary" />
                    </div>
                </div>
                <p className="text-center text-sm text-muted-foreground">
                    Votre mot de passe a été réinitialisé avec succès.
                    <br />
                    Vous pouvez maintenant vous connecter.
                </p>
                <Link href="/login">
                    <Button className="h-11 w-full bg-primary font-semibold text-primary-foreground hover:bg-primary/90">
                        <ArrowRight size={18} className="mr-2" />
                        Se connecter
                    </Button>
                </Link>
            </motion.div>
        );
    }

    return (
        <Form {...form}>
            <form className="space-y-5" onSubmit={form.handleSubmit(onSubmit)}>
                <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                        <FormItem className="space-y-1.5">
                            <Label
                                htmlFor={field.name}
                                className="text-sm font-medium text-foreground"
                            >
                                Nouveau mot de passe
                            </Label>
                            <div className="relative">
                                <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                                    <Lock size={16} />
                                </div>
                                <FormControl>
                                    <Input
                                        id={field.name}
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

                <FormField
                    control={form.control}
                    name="confirmPassword"
                    render={({ field }) => (
                        <FormItem className="space-y-1.5">
                            <Label
                                htmlFor={field.name}
                                className="text-sm font-medium text-foreground"
                            >
                                Confirmer le mot de passe
                            </Label>
                            <div className="relative">
                                <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                                    <Lock size={16} />
                                </div>
                                <FormControl>
                                    <Input
                                        id={field.name}
                                        placeholder="••••••••"
                                        type={showConfirm ? "text" : "password"}
                                        {...field}
                                        className="h-11 border-border bg-card text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary pl-10 pr-10"
                                    />
                                </FormControl>
                                <button
                                    type="button"
                                    onClick={() => setShowConfirm(!showConfirm)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
                                >
                                    {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                {form.formState.errors.root && (
                    <p className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
                        {form.formState.errors.root.message}
                    </p>
                )}

                <Button
                    type="submit"
                    disabled={loading}
                    className="h-11 w-full bg-primary font-semibold text-primary-foreground hover:bg-primary/90"
                >
                    {loading && <Loader2 size={18} className="mr-2 animate-spin" />}
                    Réinitialiser le mot de passe
                    <ArrowRight size={18} className="ml-2" />
                </Button>

                <Link
                    href="/login"
                    className="flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-foreground"
                >
                    <ArrowLeft size={16} />
                    Retour à la connexion
                </Link>
            </form>
        </Form>
    );
};

export default ResetPasswordForm;
