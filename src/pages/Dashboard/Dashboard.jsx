import { useEffect, useState } from "react";

import api from "@/services/api";

import DashboardHeader from "@/components/dashboard/DashboardHeader";
import DashboardStats from "@/components/dashboard/DashboardStats";
import ScoreFilter from "@/components/dashboard/ScoreFilter";
import ComplaintTable from "@/components/dashboard/ComplaintTable";

import TrustScoreChart from "@/components/analytics/TrustScoreChart";
import WardChart from "@/components/analytics/WardChart";
import MonthlyTrendChart from "@/components/analytics/MonthlyTrendChart";
import StatusPieChart from "@/components/analytics/StatusPieChart";

export default function Dashboard() {
  const [filters, setFilters] = useState({
    min: 0,
    max: 100,
    search: "",
    sort_by: "trust_score",
    order: "asc",
  });

  const [complaints, setComplaints] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, [filters]);

  async function loadDashboard() {
    try {
      setLoading(true);

      const complaintsResponse = await api.get("/complaints", {
        params: {
          min_score: filters.min,
          max_score: filters.max,
          search: filters.search,
          sort_by: filters.sort_by,
          order: filters.order,
        },
      });

      setComplaints(complaintsResponse.data);

      const analyticsResponse = await api.get("/analytics");
      setAnalytics(analyticsResponse.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-7xl px-6 py-8">
      <DashboardHeader />

      <div className="mt-8">
        <DashboardStats />
      </div>

      {analytics && (
        <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-2">
          <TrustScoreChart
            data={analytics.trust_distribution}
          />

          <WardChart
            data={analytics.ward_distribution}
          />

          <MonthlyTrendChart
            data={analytics.monthly_trend}
          />

          <StatusPieChart
            data={analytics.trust_distribution}
          />
        </div>
      )}

      <div className="mt-8">
        <ScoreFilter
          filters={filters}
          setFilters={setFilters}
          total={complaints.length}
        />
      </div>

      <div className="mt-6">
        <ComplaintTable
          complaints={complaints}
          loading={loading}
          filters={filters}
          setFilters={setFilters}
        />
      </div>
    </main>
  );
}