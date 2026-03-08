"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { ArrowLeft, Camera, Mail, Phone, MapPin, Briefcase, Save, Globe, Calendar, Building2, Users } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import DashboardSidebar from "@/components/DashboardSidebar";
import { SocialMediaPlatform } from "@prisma/client";
import { updatePersonalInfo, updateCompanyInfo } from "@/actions/profile.actions";

type SocialMedia = {
  id: string;
  platform: SocialMediaPlatform;
  url: string;
};

type ProfileData = {
  address?: string | null;
  website?: string | null;
  birthday?: Date | string | null;
  gender?: "MALE" | "FEMALE" | null;
  bio?: string | null;
  skills?: string[];
  companyName?: string | null;
  description?: string | null;
  matricule?: string | null;
  socialMedia?: SocialMedia[];
};

type UserData = {
  name: string;
  email: string;
  image?: string | null;
  role: string;
  phone?: string | null;
  profile?: ProfileData | null;
};

// ── Petit composant toast inline ──
type ToastState = { message: string; type: "success" | "error" } | null;

const Toast = ({ toast, onClose }: { toast: ToastState; onClose: () => void }) => {
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(onClose, 3000);
    return () => clearTimeout(t);
  }, [toast, onClose]);

  if (!toast) return null;

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium shadow-lg transition-all
        ${toast.type === "success" ? "bg-green-500 text-white" : "bg-destructive text-destructive-foreground"}`}
    >
      {toast.type === "success" ? "✓" : "✕"} {toast.message}
    </div>
  );
};

const ProfilePage = () => {
  const [user, setUser] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);
  const [savingPersonal, setSavingPersonal] = useState(false);
  const [savingCompany, setSavingCompany] = useState(false);
  const [toast, setToast] = useState<ToastState>(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    website: "",
    bio: "",
    companyName: "",
    matricule: "",
    description: "",
  });

  useEffect(() => {
    authClient.getSession().then(({ data }) => {
      if (data?.user) {
        const u = data.user as unknown as UserData;
        setUser(u);
        setForm({
          name: u.name ?? "",
          email: u.email ?? "",
          phone: u.phone ?? "",
          address: u.profile?.address ?? "",
          website: u.profile?.website ?? "",
          bio: u.profile?.bio ?? "",
          companyName: u.profile?.companyName ?? "",
          matricule: u.profile?.matricule ?? "",
          description: u.profile?.description ?? "",
        });
      }
      setLoading(false);
    });
  }, []);

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  // ── Sauvegarde infos personnelles ──
  const handleSavePersonal = async () => {
    setSavingPersonal(true);
    try {
      const result = await updatePersonalInfo({
        name: form.name,
        email: form.email,
        phone: form.phone,
        address: form.address,
        website: form.website,
        bio: form.bio,
      });
      if (result.success) {
        setUser((prev) => prev ? { ...prev, name: form.name, email: form.email, phone: form.phone } : prev);
        setToast({ message: "Profil mis à jour avec succès.", type: "success" });
      } else {
        setToast({ message: result.error ?? "Erreur lors de la sauvegarde.", type: "error" });
      }
    } catch {
      setToast({ message: "Une erreur inattendue est survenue.", type: "error" });
    } finally {
      setSavingPersonal(false);
    }
  };

  // ── Sauvegarde infos entreprise ──
  const handleSaveCompany = async () => {
    setSavingCompany(true);
    try {
      const result = await updateCompanyInfo({
        companyName: form.companyName,
        matricule: form.matricule,
        description: form.description,
      });
      if (result.success) {
        setToast({ message: "Informations entreprise mises à jour.", type: "success" });
      } else {
        setToast({ message: result.error ?? "Erreur lors de la sauvegarde.", type: "error" });
      }
    } catch {
      setToast({ message: "Une erreur inattendue est survenue.", type: "error" });
    } finally {
      setSavingCompany(false);
    }
  };

  const initials = user?.name
    ? user.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "??";

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    );
  }

  const profile = user?.profile;
  const isEntreprise = user?.role === "ENTREPRISE";
  const isFreelancer = user?.role === "FREELANCER" || user?.role === "CONTENT_CREATOR";

  return (
    <div className="flex min-h-screen">
      <DashboardSidebar />

      {/* Toast notification */}
      <Toast toast={toast} onClose={() => setToast(null)} />

      <main className="flex-1 overflow-auto">
        {/* Header */}
        <header className="border-b bg-card px-8 py-4">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="shrink-0" onClick={() => window.history.back()}>
              <ArrowLeft size={18} />
            </Button>
            <div>
              <h2 className="text-2xl font-display font-bold">Mon profil</h2>
              <p className="text-sm text-muted-foreground">Gérez vos informations personnelles</p>
            </div>
          </div>
        </header>

        <div className="p-8 max-w-4xl space-y-8">

          {/* ── Avatar & résumé ── */}
          <Card className="animate-fade-in">
            <CardContent className="p-6">
              <div className="flex items-center gap-6">
                <div className="relative group">
                  <Avatar className="h-24 w-24 border-4 border-primary/20">
                    <AvatarImage src={user?.image ?? ""} />
                    <AvatarFallback className="text-2xl font-display bg-primary text-primary-foreground">
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                  <button className="absolute inset-0 flex items-center justify-center bg-foreground/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                    <Camera size={20} className="text-primary-foreground" />
                  </button>
                </div>
                <div>
                  <h3 className="text-xl font-display font-bold">{user?.name}</h3>
                  <p className="text-sm text-muted-foreground flex items-center gap-1.5 mt-1">
                    <Briefcase size={14} />
                    <Badge variant="secondary" className="text-xs">{user?.role}</Badge>
                  </p>
                  {profile?.address && (
                    <p className="text-sm text-muted-foreground flex items-center gap-1.5 mt-0.5">
                      <MapPin size={14} /> {profile.address}
                    </p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* ── Informations personnelles ── */}
          <Card className="animate-fade-in" style={{ animationDelay: "80ms" }}>
            <CardHeader>
              <CardTitle className="text-lg">Informations personnelles</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label htmlFor="name">Nom complet</Label>
                  <Input id="name" value={form.name} onChange={(e) => handleChange("name", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">
                    <span className="flex items-center gap-1.5"><Mail size={14} /> Email</span>
                  </Label>
                  <Input id="email" type="email" value={form.email} onChange={(e) => handleChange("email", e.target.value)} />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label htmlFor="phone">
                    <span className="flex items-center gap-1.5"><Phone size={14} /> Téléphone</span>
                  </Label>
                  <Input id="phone" value={form.phone} onChange={(e) => handleChange("phone", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="address">
                    <span className="flex items-center gap-1.5"><MapPin size={14} /> Adresse</span>
                  </Label>
                  <Input id="address" value={form.address} onChange={(e) => handleChange("address", e.target.value)} />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label htmlFor="website">
                    <span className="flex items-center gap-1.5"><Globe size={14} /> Site web</span>
                  </Label>
                  <Input id="website" value={form.website} onChange={(e) => handleChange("website", e.target.value)} />
                </div>
                {profile?.birthday && (
                  <div className="space-y-2">
                    <Label>
                      <span className="flex items-center gap-1.5"><Calendar size={14} /> Date de naissance</span>
                    </Label>
                    <Input
                      value={new Date(profile.birthday).toLocaleDateString("fr-FR")}
                      disabled
                      className="bg-muted"
                    />
                  </div>
                )}
                {profile?.gender && (
                  <div className="space-y-2">
                    <Label>
                      <span className="flex items-center gap-1.5"><Users size={14} /> Genre</span>
                    </Label>
                    <Input
                      value={profile.gender === "MALE" ? "Homme" : "Femme"}
                      disabled
                      className="bg-muted"
                    />
                  </div>
                )}
              </div>

              <Separator />

              <div className="space-y-2">
                <Label htmlFor="bio">Biographie</Label>
                <Textarea id="bio" rows={4} value={form.bio} onChange={(e) => handleChange("bio", e.target.value)} />
              </div>

              <div className="flex justify-end">
                <Button onClick={handleSavePersonal} disabled={savingPersonal} className="gap-2">
                  {savingPersonal
                    ? <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                    : <Save size={16} />
                  }
                  Enregistrer
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* ── Entreprise ── */}
          {isEntreprise && (
            <Card className="animate-fade-in" style={{ animationDelay: "160ms" }}>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Building2 size={18} className="text-primary" /> Informations entreprise
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="companyName">Nom de l entreprise</Label>
                    <Input id="companyName" value={form.companyName} onChange={(e) => handleChange("companyName", e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="matricule">Matricule fiscal</Label>
                    <Input id="matricule" value={form.matricule} onChange={(e) => handleChange("matricule", e.target.value)} />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea id="description" rows={3} value={form.description} onChange={(e) => handleChange("description", e.target.value)} />
                </div>
                <div className="flex justify-end">
                  <Button onClick={handleSaveCompany} disabled={savingCompany} className="gap-2">
                    {savingCompany
                      ? <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                      : <Save size={16} />
                    }
                    Enregistrer
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* ── Compétences (Freelancer / Creator) ── */}
          {isFreelancer && (profile?.skills ?? []).length > 0 && (
            <Card className="animate-fade-in" style={{ animationDelay: "160ms" }}>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Briefcase size={18} className="text-primary" /> Compétences
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {(profile?.skills ?? []).map((skill: string) => (
                    <Badge key={skill} variant="secondary" className="px-3 py-1 text-sm">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* ── Réseaux sociaux ── */}
          {profile !== null && (profile?.socialMedia ?? []).length > 0 && (
            <Card className="animate-fade-in" style={{ animationDelay: "240ms" }}>
              <CardHeader>
                <CardTitle className="text-lg">Réseaux sociaux</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {(profile?.socialMedia ?? []).map((sm: SocialMedia) => (
                  <div key={sm.id} className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 shrink-0">
                      <Globe size={16} className="text-primary" />
                    </div>
                    <div className="flex-1 space-y-1">
                      <Label className="text-xs text-muted-foreground">{sm.platform}</Label>
                      <Input value={sm.url} readOnly className="h-8 text-sm bg-muted" />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

        </div>
      </main>
    </div>
  );
};

export default ProfilePage;