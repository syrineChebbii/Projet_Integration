import type { Metadata } from "next";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import "../globals.css";
import NavBar from "@/components/public/NavBar";
import Footer from "@/components/public/Footer";
import { getServerSession } from "@/lib/session";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "MarketAI",
  description: "Plateforme de marketing digital",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession();
  if (session) {
    redirect("/dashboard");
  }

  return (
    <html lang="fr">
      <body>
        <TooltipProvider>
          <NavBar />
          {children}
          <Footer />
          <Toaster richColors position="top-right" />
        </TooltipProvider>
      </body>
    </html>
  );
}