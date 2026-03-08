import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const activities = [
  { user: "Syrine Chebbi", action: "a accepté une collaboration", time: "Il y a 2 min", avatar: "MD" },
  { user: "Salsabil Khammassi", action: "s'est inscrit", time: "Il y a 15 min", avatar: "JM" },
  { user: "Ghada Yaacoubi", action: "a mis à jour son profil", time: "Il y a 1h", avatar: "SL" },
  { user: "Rahma Sassi", action: "a effectué un paiement", time: "Il y a 2h", avatar: "PB" },
  { user: "Houda Ben Salah", action: "a demandé une collaboration", time: "Il y a 3h", avatar: "CM" },
];

const RecentActivity = () => {
  return (
    <Card className="animate-fade-in" style={{ animationDelay: "400ms" }}>
      <CardHeader>
        <CardTitle className="text-lg">Activité récente</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-semibold shrink-0">
                {activity.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm">
                  <span className="font-semibold">{activity.user}</span>{" "}
                  <span className="text-muted-foreground">{activity.action}</span>
                </p>
                <p className="text-xs text-muted-foreground">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default RecentActivity;
