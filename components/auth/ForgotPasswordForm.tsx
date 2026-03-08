"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle, Loader2, Mail } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { forgotPasswordSchema, ForgotPasswordSchemaType } from "@/schema/authSchema";
import { forgotPasswordAction } from "@/actions/authActions";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

const ForgotPasswordForm = () => {
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const form = useForm<ForgotPasswordSchemaType>({
        resolver: zodResolver(forgotPasswordSchema),
        defaultValues: {
            email: "",
        },
    });

    const onSubmit = async (data: ForgotPasswordSchemaType) => {
        setLoading(true);
        await forgotPasswordAction(data)
            .then((result) => {
                if (result.error) {
                    form.setError("root", {
                        message: result.error || "Une erreur est survenue. Veuillez réessayer.",
                    });
                } else {
                    setSubmitted(true);
                }
            })
            .catch(() => {
                form.setError("root", {
                    message: "Une erreur est survenue. Veuillez réessayer.",
                });
            })
            .finally(() => {
                setLoading(false);
            });
    };

    if (submitted) {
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
                    Si un compte existe avec l&apos;adresse{" "}
                    <span className="font-semibold text-foreground">
                        {form.getValues("email")}
                    </span>
                    , un lien de réinitialisation a été envoyé.
                </p>
                <Link href="/login">
                    <Button variant="outline" className="h-11 w-full border-border">
                        <ArrowLeft size={18} className="mr-2" />
                        Retour à la connexion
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
                    name="email"
                    render={({ field }) => (
                        <FormItem className="space-y-1.5">
                            <Label
                                htmlFor={field.name}
                                className="text-sm font-medium text-foreground"
                            >
                                Adresse e-mail
                            </Label>
                            <div className="relative">
                                <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                                    <Mail size={16} />
                                </div>
                                <FormControl>
                                    <Input
                                        id={field.name}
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
                    Envoyer le lien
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

export default ForgotPasswordForm;
