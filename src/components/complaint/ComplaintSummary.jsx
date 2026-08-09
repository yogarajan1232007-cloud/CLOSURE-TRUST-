export default function ComplaintSummary({ complaint }) {
  const trustScore = complaint.trust_score;

  const color =
    trustScore >= 70
      ? "green"
      : trustScore >= 45
      ? "orange"
      : "red";

  const badgeClasses = {
    red: "border-red-200 bg-red-50 text-red-600",
    orange: "border-orange-200 bg-orange-50 text-orange-600",
    green: "border-green-200 bg-green-50 text-green-700",
  };

  const scoreColor =
    color === "green"
      ? "text-green-600"
      : color === "orange"
      ? "text-orange-600"
      : "text-red-600";

  const ringColor =
    color === "green"
      ? "border-t-green-600 border-r-green-600"
      : color === "orange"
      ? "border-t-orange-500 border-r-orange-500"
      : "border-t-red-600 border-r-red-600";

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <div className="flex justify-between">
        {/* LEFT */}

        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-4xl font-bold text-[#28459A]">
              {complaint.complaint_id}
            </h2>

            <span
              className={`rounded-full border px-4 py-1 text-sm font-semibold ${badgeClasses[color]}`}
            >
              ● {complaint.trust_score} · {complaint.score_label}
            </span>

            <span className="rounded-full border border-blue-200 bg-blue-50 px-4 py-1 text-sm font-semibold text-blue-700">
              Water Supply
            </span>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-x-20 gap-y-5 text-[22px]">
            <div>
              <span className="text-slate-500">
                District / Ward:
              </span>{" "}
              <span className="font-semibold">
                {complaint.district} / {complaint.ward}
              </span>
            </div>

            <div>
              <span className="text-slate-500">
                Date Closed:
              </span>{" "}
              <span className="font-semibold">
                {complaint.date_closed}
              </span>
            </div>

            <div>
              <span className="text-slate-500">
                Resolution Days:
              </span>{" "}
              <span className={`font-semibold ${scoreColor}`}>
               {complaint.resolutionDays} days
              </span>
            </div>

            <div>
              <span className="text-slate-500">
                Status:
              </span>{" "}
              <span className="font-semibold capitalize">
                {complaint.status.replaceAll("_", " ")}
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT */}

        <div className="ml-12 flex flex-col items-center">
          <div className="relative flex h-40 w-40 items-center justify-center rounded-full border-[14px] border-slate-200">
            <div
              className={`absolute inset-0 rotate-45 rounded-full border-[14px] border-transparent ${ringColor}`}
            />

            <div className="text-center">
              <h1 className={`text-5xl font-bold ${scoreColor}`}>
                {complaint.trust_score}
              </h1>

              <p className="text-xl font-semibold text-slate-500">
                / 100
              </p>
            </div>
          </div>

          <p className="mt-5 text-sm font-semibold tracking-[0.3em] text-slate-500">
            TRUST SCORE
          </p>
        </div>
      </div>
    </section>
  );
}