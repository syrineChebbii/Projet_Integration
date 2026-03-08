import type { Metadata } from "next";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { requireCompleteProfile } from "@/lib/session";

export const metadata: Metadata = {
  title: "MarketAI - Dashboard",
  description: "Plateforme de marketing digital",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  await requireCompleteProfile();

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