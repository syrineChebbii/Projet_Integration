"use server";

import { prisma } from "@/lib/db";
import { requireSession } from "@/lib/session";
import { revalidatePath } from "next/cache";


type PersonalInfoInput = {
  name: string;
  email: string;
  phone: string;
  address: string;
  website: string;
  bio: string;
};

type CompanyInfoInput = {
  companyName: string;
  matricule: string;
  description: string;
};

type ActionResult = {
  success: boolean;
  error?: string;
};



export async function updatePersonalInfo(
  data: PersonalInfoInput
): Promise<ActionResult> {
  try {
    const session = await requireSession();
    const userId = session.user.id;

    await prisma.user.update({
      where: { id: userId },
      data: {
        name: data.name.trim(),
        email: data.email.trim().toLowerCase(),
        phone: data.phone.trim() || null,
      },
    });

   
    await prisma.profile.upsert({
      where: { userId },
      update: {
        address: data.address.trim() || null,
        website: data.website.trim() || null,
        bio: data.bio.trim() || null,
      },
      create: {
        userId,
        address: data.address.trim() || null,
        website: data.website.trim() || null,
        bio: data.bio.trim() || null,
      },
    });

    revalidatePath("/profile");

    return { success: true };
  } catch (error) {
    console.error("[updatePersonalInfo]", error);
    return {
      success: false,
      error: "Une erreur est survenue lors de la mise à jour du profil.",
    };
  }
}


export async function updateCompanyInfo(
  data: CompanyInfoInput
): Promise<ActionResult> {
  try {
    const session = await requireSession();
    const userId = session.user.id;

    await prisma.profile.upsert({
      where: { userId },
      update: {
        companyName: data.companyName.trim() || null,
        matricule: data.matricule.trim() || null,
        description: data.description.trim() || null,
      },
      create: {
        userId,
        companyName: data.companyName.trim() || null,
        matricule: data.matricule.trim() || null,
        description: data.description.trim() || null,
      },
    });

    revalidatePath("/profile");

    return { success: true };
  } catch (error) {
    console.error("[updateCompanyInfo]", error);
    return {
      success: false,
      error: "Une erreur est survenue lors de la mise à jour de l'entreprise.",
    };
  }
}