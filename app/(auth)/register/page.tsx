"use client";

import { motion } from "framer-motion";
import RegisterWizard from "@/components/auth/register/RegisterWizard";

const RegisterPage = () => {
    return (
        <div className="flex min-h-screen items-center justify-center">
            <div className="flex w-full flex-col items-center justify-center px-6 py-12 lg:w-1/2">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full max-w-md"
                >
                    <div className="mb-8 text-center">
                        <h1 className="mb-2 text-2xl font-bold text-foreground">
                            Créer un compte
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Rejoignez MarketAI en quelques étapes
                        </p>
                    </div>
                    <RegisterWizard />
                </motion.div>
            </div>
        </div>
    );
};

export default RegisterPage;
