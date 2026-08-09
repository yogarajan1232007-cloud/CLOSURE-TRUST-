export default function ResolutionComparison({ complaint }) {
 const complaintDays =
  complaint.resolutionDays ?? complaint.resolution_time_days ?? 0;

const averageDays =
  complaint.averageDays ?? complaint.ward_avg_days ?? 0;
  // Dynamic max value so both bars scale nicely
  const maxDays = Math.max(20, complaintDays, averageDays);

  const complaintWidth = (complaintDays / maxDays) * 100;
  const averageWidth = (averageDays / maxDays) * 100;

  const barColor =
    complaint.trust_score >= 70
      ? "bg-green-600"
      : complaint.trust_score >= 45
      ? "bg-orange-500"
      : "bg-red-600";

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <h2 className="mb-10 text-sm font-bold uppercase tracking-[0.22em] text-slate-500">
        RESOLUTION TIME COMPARISON
      </h2>

      <div className="relative">
        {/* Grid Lines */}

        <div className="pointer-events-none absolute bottom-10 left-52 right-0 top-0">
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

        {/* Complaint */}

        <div className="relative mb-10 flex items-center">
          <div className="w-44 text-right font-semibold text-slate-700">
            This Complaint
          </div>

          <div className="ml-8 flex-1 rounded-md bg-slate-100">
            <div
              className={`flex h-10 items-center justify-end rounded-md px-3 text-sm font-semibold text-white ${barColor}`}
              style={{ width: `${complaintWidth}%` }}
            >
              {complaintDays} days
            </div>
          </div>
        </div>

        {/* Department Average */}

        <div className="relative flex items-center">
          <div className="w-44 text-right font-semibold text-slate-700">
            Dept. Average
          </div>

          <div className="ml-8 flex-1 rounded-md bg-slate-100">
            <div
              className="flex h-10 items-center justify-end rounded-md bg-slate-500 px-3 text-sm font-semibold text-white"
              style={{ width: `${averageWidth}%` }}
            >
              {averageDays.toFixed(1)} days
            </div>
          </div>
        </div>

        {/* Scale */}

        <div className="ml-52 mt-6 flex justify-between text-sm text-slate-400">
          <span>0</span>
          <span>{Math.round(maxDays * 0.25)}</span>
          <span>{Math.round(maxDays * 0.5)}</span>
          <span>{Math.round(maxDays * 0.75)}</span>
          <span>{Math.round(maxDays)}</span>
        </div>
      </div>
    </section>
  );
}