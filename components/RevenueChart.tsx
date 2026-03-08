"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Jan", revenus: 4200 },
  { name: "Fév", revenus: 5800 },
  { name: "Mar", revenus: 4900 },
  { name: "Avr", revenus: 7200 },
  { name: "Mai", revenus: 6100 },
  { name: "Jun", revenus: 8400 },
  { name: "Jul", revenus: 7600 },
];

const RevenueChart = () => {
  return (
    <Card className="animate-fade-in" style={{ animationDelay: "300ms" }}>
      <CardHeader>
        <CardTitle className="text-lg">Revenus mensuels</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(345, 15%, 88%)" />
            <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke="hsl(345, 10%, 45%)" />
            <YAxis tick={{ fontSize: 12 }} stroke="hsl(345, 10%, 45%)" />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(0, 0%, 100%)",
                border: "1px solid hsl(345, 15%, 88%)",
                borderRadius: "8px",
                fontSize: "13px",
              }}
            />
            <Bar dataKey="revenus" fill="hsl(345, 60%, 30%)" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default RevenueChart;
