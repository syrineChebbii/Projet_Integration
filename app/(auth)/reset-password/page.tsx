"use client";

import { Suspense } from "react";
import { motion } from "framer-motion";
import ResetPasswordForm from "@/components/auth/ResetPasswordForm";

const ResetPasswordPage = () => {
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
                            Nouveau mot de passe
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Choisissez un nouveau mot de passe sécurisé
                        </p>
                    </div>
                    <Suspense fallback={null}>
                        <ResetPasswordForm />
                    </Suspense>
                </motion.div>
            </div>
        </div>
    );
};

export default ResetPasswordPage;
