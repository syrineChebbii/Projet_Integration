import Link from "next/link";
import { LayoutDashboard, Users, BarChart3, Settings, FileText, Bell, LogOut, TrendingUp, UserCircle } from "lucide-react";

const navItems = [
  { icon: LayoutDashboard, label: "Tableau de bord", active: true },
  { icon: BarChart3, label: "Analytiques" },
  { icon: Users, label: "Utilisateurs" },
  { icon: FileText, label: "Rapports" },
  { icon: TrendingUp, label: "Performances" },
  { icon: Bell, label: "Notifications" },
  { icon: Settings, label: "Paramètres" },
];

const DashboardSidebar = () => {
  return (
    <aside className="w-64 min-h-screen bg-sidebar text-sidebar-foreground flex flex-col">
      <div className="p-6 border-b border-sidebar-border">
        <h1 className="text-xl font-display font-bold tracking-wide">
          Dashboard
        </h1>
        <p className="text-xs opacity-60 mt-1">
          Panneau d&apos;administration —{" "}
          <span
            style={{
              color: "hsl(0, 72%, 45%)",
              textDecoration: "underline",
              textDecorationColor: "hsl(0, 72%, 45%)",
              textUnderlineOffset: "3px",
            }}
          >
            style
          </span>
        </p>
      </div>

      <nav className="flex-1 py-4">
        {navItems.map((item) => (
          <button
            key={item.label}
            className={`w-full flex items-center gap-3 px-6 py-3 text-sm transition-colors ${
              item.active
                ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                : "hover:bg-sidebar-accent/40 opacity-75 hover:opacity-100"
            }`}
          >
            <item.icon size={18} />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-sidebar-border space-y-1">
        <Link
          href="/profile"
          className="w-full flex items-center gap-3 px-2 py-2 text-sm opacity-75 hover:opacity-100 transition-opacity rounded"
        >
          <UserCircle size={18} />
          Mon profil
        </Link>
        <button className="w-full flex items-center gap-3 px-2 py-2 text-sm opacity-60 hover:opacity-100 transition-opacity">
          <LogOut size={18} />
          Déconnexion
        </button>
      </div>
    </aside>
  );
};

export default DashboardSidebar;