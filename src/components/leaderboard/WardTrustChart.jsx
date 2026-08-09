import { useEffect, useState } from "react";
import api from "@/services/api";

export default function WardTrustChart() {
  const [wards, setWards] = useState([]);
  const [hoveredWard, setHoveredWard] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLeaderboard();
  }, []);

  async function loadLeaderboard() {
    try {
      const response = await api.get("/leaderboard");

      // Highest score at the top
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

  function getLabel(score) {
    if (score >= 70) return "Genuine";
    if (score >= 45) return "Suspicious";
    return "Very Suspicious";
  }

  function getColor(score) {
    if (score >= 70) return "bg-green-600";
    if (score >= 45) return "bg-orange-500";
    return "bg-red-600";
  }

  if (loading) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center text-xl">
        Loading ward chart...
      </div>
    );
  }

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <h2 className="mb-10 text-lg font-bold uppercase tracking-[0.24em] text-slate-500">
        AVG TRUST SCORE BY WARD
      </h2>

      <div className="relative">
        {/* Grid */}

        <div className="pointer-events-none absolute bottom-12 left-44 right-20 top-0">
          <div className="relative h-full w-full">
            {[0, 25, 50, 75, 100].map((value) => (
              <div
                key={value}
                className="absolute bottom-0 top-0 border-l border-dashed border-slate-200"
                style={{ left: `${value}%` }}
              />
            ))}
          </div>
        </div>

        {/* Bars */}

        <div className="relative space-y-4">
          {wards.map((ward) => (
            <div
              key={ward.ward}
              className="flex items-center gap-5"
            >
              <div className="w-44 text-right text-lg font-medium text-slate-700">
                {ward.ward}
              </div>

              <div
                className="relative h-11 flex-1 rounded-md bg-slate-100"
                onMouseEnter={() => setHoveredWard(ward)}
                onMouseLeave={() => setHoveredWard(null)}
              >
                <div
                  className={`${getColor(
                    ward.avg_score
                  )} h-11 rounded-md transition-all duration-300`}
                  style={{
                    width: `${ward.avg_score}%`,
                  }}
                />

                {hoveredWard?.ward === ward.ward && (
                  <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-full rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-xl">
                    <p className="font-semibold text-slate-800">
                      {ward.ward}
                    </p>

                    <p className="mt-1 text-sm">
                      <span className="font-bold">
                        {ward.avg_score}
                      </span>

                      <span className="text-slate-500">
                        {" "}
                        · {getLabel(ward.avg_score)}
                      </span>
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      Complaints: {ward.complaints_count}
                    </p>

                    <p className="text-xs text-slate-500">
                      Flagged: {ward.flagged_count}
                    </p>
                  </div>
                )}
              </div>

              <div className="w-12 text-right text-2xl font-semibold text-slate-700">
                {ward.avg_score}
              </div>
            </div>
          ))}
        </div>

        {/* Axis */}

        <div className="ml-44 mr-20 mt-5 flex justify-between text-lg text-slate-400">
          <span>0</span>
          <span>25</span>
          <span>50</span>
          <span>75</span>
          <span>100</span>
        </div>

        {/* Legend */}

        <div className="mt-10 flex justify-end gap-8 text-base">
          <div className="flex items-center gap-2">
            <span className="h-4 w-4 rounded-full bg-green-600"></span>
            <span className="text-slate-600">
              Genuine (≥70)
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="h-4 w-4 rounded-full bg-orange-500"></span>
            <span className="text-slate-600">
              Suspicious (45–69)
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="h-4 w-4 rounded-full bg-red-600"></span>
            <span className="text-slate-600">
              Very Suspicious (&lt;45)
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}