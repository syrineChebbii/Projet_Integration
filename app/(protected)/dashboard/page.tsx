import { DollarSign, Users, ShoppingCart, TrendingUp, Search, Bell } from "lucide-react";
import DashboardSidebar from "@/components/DashboardSidebar";
import StatCard from "@/components/StatCard";
import RevenueChart from "@/components/RevenueChart";
import RecentActivity from "@/components/RecentActivity";

const stats = [
  { title: "Revenus totaux", value: "1580 DT", change: "+12.5% ce mois", changeType: "positive" as const, icon: DollarSign },
  { title: "Utilisateurs", value: "2,847", change: "+8.2% ce mois", changeType: "positive" as const, icon: Users },
  { title: "Publications planifiées", value: "30", change: "-2.1% ce mois", changeType: "negative" as const, icon: ShoppingCart },
  { title: "Tendances détectées", value: "3.24%", change: "+0.5% ce mois", changeType: "positive" as const, icon: TrendingUp },
];

const Index = () => {
  return (
    <div className="flex min-h-screen">
      <DashboardSidebar />
      
      <main className="flex-1 overflow-auto">
        {/* Header */}
        <header className="border-b bg-card px-8 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-display font-bold">Tableau de bord</h2>
            <p className="text-sm text-muted-foreground">Bienvenue, voici un aperçu de vos données</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Rechercher..."
                className="pl-9 pr-4 py-2 text-sm bg-muted rounded-lg border-none outline-none focus:ring-2 focus:ring-ring w-56"
              />
            </div>
            <button className="p-2 rounded-lg hover:bg-muted transition-colors relative">
              <Bell size={18} className="text-muted-foreground" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full" />
            </button>
          </div>
        </header>

        {/* Content */}
        <div className="p-8 space-y-8">
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <StatCard key={stat.title} {...stat} delay={i * 80} />
            ))}
          </div>

          {/* Charts & Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <RevenueChart />
            </div>
            <RecentActivity />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
