"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Home } from "lucide-react";
import { Button } from "@/components/ui/button";

const NotFoundContent = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <p className="mb-2 text-7xl font-bold gradient-text">404</p>
        <h1 className="mb-3 text-2xl font-bold text-foreground">
          Page introuvable
        </h1>
        <p className="mb-8 text-muted-foreground">
          La page que vous cherchez n&apos;existe pas ou a été déplacée.
        </p>
        <Link href="/">
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Home size={16} className="mr-2" />
            Retour à l&apos;accueil
          </Button>
        </Link>
      </motion.div>
    </div>
  );
};

export default NotFoundContent;
