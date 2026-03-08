import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
// import { Loader2 } from 'lucide-react'
import Link from 'next/link'
import { Separator } from '@/components/ui/separator'
import { ArrowRight, Eye, EyeOff, Loader2, Lock, Mail } from 'lucide-react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { loginSchema, LoginSchemaType } from '@/schema/authSchema'
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { signIn } from '@/lib/auth-client'

const LoginForm = () => {
    const [loading, setLoading] = useState({
        email: false,
        google: false,
        facebook: false,
    })
    const [showPassword, setShowPassword] = useState(false)

    const handleSocialLogin = async (provider: "google" | "facebook") => {
        setLoading((prev) => ({ ...prev, [provider]: true }));
        try {
            await signIn.social({
                provider,
                callbackURL: "/dashboard",
            });
            
        } catch {
            // redirect handled by Better Auth
        } finally {
            setLoading((prev) => ({ ...prev, [provider]: false }));
        }
    }

    const form = useForm<LoginSchemaType>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: "",
            password: "",
        }
    })

    const onSubmit = async (data: LoginSchemaType) => {
        setLoading((prev) => ({ ...prev, email: true }));
        try {
            const { error } = await signIn.email({
                email: data.email,
                password: data.password,
                callbackURL: "/dashboard",
                rememberMe: true,
            });
            if (error) {
                form.setError("root", {
                    message: error.message ?? "Identifiants incorrects. Veuillez réessayer.",
                });
            }
        } catch {
            form.setError("root", {
                message: "Une erreur est survenue. Veuillez réessayer.",
            });
        } finally {
            setLoading((prev) => ({ ...prev, email: false }));
        }
    }

    
  return (
    <div>
        <Form {...form}>
            <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
                <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                        <FormItem className="space-y-1.5">
                            <Label htmlFor={field.name} className="text-sm font-medium text-foreground">
                                Email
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

                <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                        <FormItem className="space-y-1.5">
                            <Label htmlFor={field.name} className="text-sm font-medium text-foreground">
                                Mot de passe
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

                <div className="flex items-center justify-between text-sm">
              <label className="flex cursor-pointer items-center gap-2 text-muted-foreground">
                <input type="checkbox" className="rounded border-border" />
                Se souvenir de moi
              </label>
              <Link href="/forgot-password" className="font-medium text-primary hover:text-primary/80">
                Mot de passe oublié ?
              </Link>
            </div>

                {form.formState.errors.root && (
                    <p className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
                        {form.formState.errors.root.message}
                    </p>
                )}

                <Button
                    type="submit"
                    disabled={loading.email}
                    className="h-11 w-full bg-primary font-semibold text-primary-foreground hover:bg-primary/90"
                >
                {loading.email && <Loader2 size={18} className="mr-2 animate-spin" />}
                    Se connecter
                    <ArrowRight size={18} className="ml-2" />
                </Button>

                <div className="relative my-4">
                    <Separator />
                    <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-background px-3 text-xs text-muted-foreground">
                        ou
                    </span>
                </div>


                <Button
                    type="button"
                    variant="outline"
                    onClick={() => handleSocialLogin("google")}
                    disabled={loading.google}
                    className="h-11 w-full border-border font-medium mb-2"
                >
                    {loading.google ? (
                        <Loader2 size={18} className="mr-2 animate-spin" />
                    ) : (
                        <svg className="mr-2 h-5 w-5" viewBox="0 0 24 24">
                            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                        </svg>
                    )}
                    Continuer avec Google
                </Button>

            
                <Button
                    type="button"
                    variant="outline"
                    onClick={() => handleSocialLogin("facebook")}
                    disabled={loading.facebook}
                    className="h-11 w-full border-border font-medium mb-2"
                >
                    {loading.facebook ? (
                        <Loader2 size={18} className="mr-2 animate-spin" />
                    ) : (
                        <svg className="mr-2 h-5 w-5" viewBox="0 0 24 24" fill="#1877F2">
                            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                        </svg>
                    )}
                    Continuer avec Facebook
                </Button>

                <p className="mt-6 text-center text-sm text-muted-foreground">
                    Pas encore de compte ?{" "}
                    <Link href="/register" className="font-semibold text-primary hover:text-primary/80">
                        Créer un compte
                    </Link>
                </p>
            </form>
        </Form>

    </div>
  )
}

export default LoginForm
