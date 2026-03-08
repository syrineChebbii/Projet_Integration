import { cache } from "react";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { Role } from "@prisma/client";

/**
 * Récupère la session côté serveur via le proxy auth.api.
 * Retourne null si pas de session.
 */
export const getServerSession = cache(async () => {
  return await auth.api.getSession({
    headers: await headers(),
  });
});

/**
 * Récupère la session et redirige vers /login si non connecté.
 */
export async function requireSession() {
  const session = await getServerSession();
  if (!session) {
    redirect("/login");
  }
  return session;
}

/**
 * Récupère la session, redirige vers /login si non connecté,
 * et redirige vers /info si le rôle est NONE.
 */
export async function requireCompleteProfile() {
  const session = await requireSession();
  if (session.user.role === Role.NONE) {
    redirect("/info");
  }
  return session;
}

/**
 * Récupère la session, redirige vers /dashboard si le profil est déjà complété.
 * Utilisé pour la page /info.
 */
export async function requireInfoSetup() {
  const session = await requireSession();
  if (session?.user.role !== Role.NONE) {
    redirect("/dashboard");
  }
  return session;
}
