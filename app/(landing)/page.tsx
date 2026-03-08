"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BarChart3, Users, Sparkles, TrendingUp,  CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

const features = [
  {
    icon: Sparkles,
    title: "Contenu IA",
    desc: "Générez du contenu marketing engageant en quelques secondes grâce à l'intelligence artificielle.",
  },
  {
    icon: Users,
    title: "Marketplace de Talents",
    desc: "Trouvez et collaborez avec les meilleurs créateurs, freelances et influenceurs.",
  },
  {
    icon: BarChart3,
    title: "Analytics Avancés",
    desc: "Suivez vos performances en temps réel avec des tableaux de bord intuitifs.",
  },
  {
    icon: TrendingUp,
    title: "Optimisation Continue",
    desc: "L'IA optimise automatiquement vos campagnes pour maximiser votre ROI.",
  },
];

const stats = [
  { value: "nbre", label: "Utilisateurs actifs" },
  { value: "nbre", label: "Campagnes créées" },
  { value: "nbre", label: "Satisfaction client" },
  { value: "nbre", label: "ROI moyen" },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              
              <h1 className="mb-6 text-4xl font-bold leading-tight text-foreground lg:text-5xl xl:text-6xl">
                La <span className="font-display gradient-text">Marketplace</span> du{" "}
                <span className="font-display gradient-accent-text">Marketing Digital</span>
              </h1>
              <p className="mb-8 max-w-lg text-lg text-muted-foreground">
                Connectez-vous avec les meilleurs créateurs de contenu, freelances et influenceurs.
                Propulsez vos campagnes avec l intelligence artificielle.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/register">
                  <Button size="lg" className="h-12 bg-primary px-8 text-base font-semibold text-primary-foreground hover:bg-primary/90">
                    Commencer gratuitement
                    <ArrowRight size={18} className="ml-2" />
                  </Button>
                </Link>
                <Link href="/login">
                  <Button size="lg" variant="outline" className="h-12 border-border px-8 text-base font-medium">
                    Se connecter
                  </Button>
                </Link>
              </div>
              <div className="mt-8 flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <CheckCircle size={16} className="text-success" />
                  <span>Gratuit pour commencer</span>
                </div>
                
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative"
            >
              <div className="overflow-hidden rounded-2xl shadow-elegant">
                <Image
                  fill
                  src={"/hero-landing.jpg"}
                  alt="MarketAI Platform - Créateurs de contenu collaborant"
                  className="h-auto w-full object-cover"
                />
              </div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="absolute -bottom-6 -left-6 rounded-xl border border-border bg-background p-4 shadow-elegant"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <TrendingUp size={20} className="text-primary" />
                  </div>
                  
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      
      <section id="stats" className="border-y border-border bg-secondary/50 py-12">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 md:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <p className="text-2xl font-bold text-primary lg:text-3xl">{stat.value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      
      <section id="features" className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-12 text-center">
            <h2 className="mb-3 text-3xl font-bold text-foreground lg:text-4xl">
              Tout ce dont vous avez besoin
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Une plateforme complète pour gérer vos campagnes marketing, trouver des talents et analyser vos résultats.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-xl border border-border bg-card p-6 shadow-card transition-shadow hover:shadow-elegant"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <feature.icon size={24} className="text-primary" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="rounded-2xl bg-primary px-8 py-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-primary-foreground lg:text-4xl">
              Prêt à transformer votre marketing ?
            </h2>
            <p className="mx-auto mb-8 max-w-xl text-primary-foreground/80">
              Rejoignez des milliers de professionnels qui utilisent MarketAI pour propulser leurs campagnes.
            </p>
            <Link href="/register">
              <Button size="lg" className="h-12 bg-background px-8 text-base font-semibold text-foreground hover:bg-background/90">
                Créer mon compte gratuitement
                <ArrowRight size={18} className="ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
