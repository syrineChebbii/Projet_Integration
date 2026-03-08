"use client";

import { motion } from "framer-motion";
import ForgotPasswordForm from "@/components/auth/ForgotPasswordForm";

const ForgotPasswordPage = () => {
    return (
        <div className="flex min-h-screen items-center justify-center">
            <div className="flex w-full flex-col items-center justify-center px-6 py-12 lg:w-1/2">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full max-w-sm"
                >
                    <div className="mb-8 text-center">
                        <h1 className="mb-2 text-2xl font-bold text-foreground">
                            Mot de passe oublié
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Entrez votre e-mail pour recevoir un lien de réinitialisation
                        </p>
                    </div>
                    <ForgotPasswordForm />
                </motion.div>
            </div>
        </div>
    );
};

export default ForgotPasswordPage;
