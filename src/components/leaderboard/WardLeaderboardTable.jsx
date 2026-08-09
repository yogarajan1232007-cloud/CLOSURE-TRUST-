import { useEffect, useState } from "react";
import api from "@/services/api";

export default function WardLeaderboardTable() {
  const [wards, setWards] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLeaderboard();
  }, []);

  async function loadLeaderboard() {
    try {
      const response = await api.get("/leaderboard");
      const sorted = [...response.data].sort(
      (a, b) => b.avg_score - a.avg_score
    );

    setWards(sorted);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="rounded-3xl border bg-white p-10 text-center">
        Loading leaderboard...
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      <table className="w-full">
        <thead className="border-b bg-white">
          <tr className="text-left text-lg font-semibold">
            <th className="px-8 py-6">Rank</th>
            <th>Ward</th>
            <th>Complaints</th>
            <th>Flagged</th>
            <th>Trend</th>
            <th className="pr-8">Average Trust</th>
          </tr>
        </thead>

        <tbody>
          {wards.map((ward, index) => (
            <tr
              key={ward.ward}
              className="border-b last:border-none"
            >
              <td className="px-8 py-6 font-bold">
                #{index + 1}
              </td>

              <td className="font-medium">
                {ward.ward}
              </td>

              <td>{ward.complaints_count}</td>

              <td>{ward.flagged_count}</td>

              <td>
                <span
                  className={`rounded-full px-3 py-1 text-sm font-semibold ${
                    ward.trend === "improving"
                      ? "bg-green-100 text-green-700"
                      : ward.trend === "stable"
                      ? "bg-blue-100 text-blue-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {ward.trend}
                </span>
              </td>

              <td className="pr-8">
                <div className="flex items-center gap-4">
                  <div className="h-3 w-52 rounded-full bg-slate-200">
                    <div
                      className={`h-3 rounded-full ${
                        ward.avg_score >= 70
                          ? "bg-green-500"
                          : ward.avg_score >= 45
                          ? "bg-orange-500"
                          : "bg-red-500"
                      }`}
                      style={{
                        width: `${ward.avg_score}%`,
                      }}
                    />
                  </div>

                  <span className="font-bold">
                    {ward.avg_score}%
                  </span>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}