import { useEffect, useState } from "react";
import {
  FileText,
  AlertTriangle,
  ShieldCheck,
  Trophy,
} from "lucide-react";

import { Card } from "@/components/ui/card";
import api from "@/services/api";

export default function DashboardStats() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  async function loadStats() {
    try {
      const response = await api.get("/dashboard/stats");
      setStats(response.data);
    } catch (err) {
      console.error("Failed to load dashboard stats", err);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="rounded-2xl border bg-white p-10 text-center">
        Loading dashboard...
      </div>
    );
  }

  const cards = [
    {
      title: "Total Reviewed",
      value: stats.total_reviewed,
      subtitle: "Complaints reviewed",
      color: "text-blue-600",
      icon: FileText,
    },
    {
      title: "Flagged",
      value: stats.flagged_for_review,
      subtitle: "Need investigation",
      color: "text-red-600",
      icon: AlertTriangle,
    },
    {
      title: "Average Trust",
      value: stats.avg_trust_score,
      subtitle: "Overall score",
      color: "text-green-600",
      icon: ShieldCheck,
    },
    {
      title: "Department Rank",
      value: `${stats.department_rank}/${stats.total_departments}`,
      subtitle: "Current ranking",
      color: "text-orange-600",
      icon: Trophy,
    },
  ];

  return (
    <div className="grid grid-cols-4 gap-6 mb-10">
      {cards.map((item) => {
        const Icon = item.icon;

        return (
          <Card
            key={item.title}
            className="rounded-2xl border bg-white shadow-sm p-7"
          >
            <div className="flex justify-between">
              <div>
                <p className="text-sm font-semibold tracking-widest text-slate-400 uppercase">
                  {item.title}
                </p>

                <h2 className={`mt-3 text-5xl font-bold ${item.color}`}>
                  {item.value}
                </h2>

                <p className="mt-2 text-slate-400">
                  {item.subtitle}
                </p>
              </div>

              <Icon className={`h-9 w-9 mt-1 ${item.color}`} />
            </div>
          </Card>
        );
      })}
    </div>
  );
}