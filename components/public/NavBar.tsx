"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { authClient } from "../../lib/auth-client";

interface NavBarProps {
  isAuthenticated: boolean;
}

const NavBar = ({ isAuthenticated }: NavBarProps) => {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await authClient.signOut();
      router.push("/");
      router.refresh(); // Important: rafraîchir pour que le layout serveur mette à jour isAuthenticated
    } catch (error) {
      console.error("Erreur lors de la déconnexion:", error);
    }
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        
        <Link href="/" className="text-xl font-bold">
          <span className="gradient-text font-display">MarketAI</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <a href="#features" className="text-sm text-muted-foreground hover:text-foreground">
            Fonctionnalités
          </a>
          <Link href="/marketplace" className="text-sm text-muted-foreground hover:text-foreground">
            Marketplace
          </Link>
          <a href="#stats" className="text-sm text-muted-foreground hover:text-foreground">
            À propos
          </a>
        </div>

        {!isAuthenticated ? (
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" className="text-sm font-medium">
                Connexion
              </Button>
            </Link>
            <Link href="/register">
              <Button className="bg-primary text-sm font-semibold text-primary-foreground hover:bg-primary/90">
                Sinscrire
              </Button>
            </Link>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <Link href="/dashboard">
              <Button className="bg-primary text-sm font-semibold text-primary-foreground hover:bg-primary/90">
                Dashboard
              </Button>
            </Link>

            <Button
              variant="outline"
              onClick={handleLogout}
              className="flex items-center gap-2"
            >
              <LogOut size={16} />
              Déconnexion
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default NavBar;