import type { Metadata } from "next";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { requireSession } from "@/lib/session";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: "MarketAI - Compléter le profil",
  description: "Complétez votre profil pour accéder à MarketAI",
};

export default async function InfoLayout({ children }: { children: React.ReactNode }) {
  await requireSession();

  return (
    <html lang="fr">
      <body>
        <TooltipProvider>
          {children}
          <Toaster richColors position="top-right" />
        </TooltipProvider>
      </body>
    </html>
  );
}