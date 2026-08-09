import { AlertTriangle, CheckCircle } from "lucide-react";

export default function CitizenResultCard({ complaint }) {
  const score = complaint.trust_score;

  const color =
    score >= 70
      ? "#16A34A"
      : score >= 45
      ? "#EA580C"
      : "#DC2626";

  const title =
    complaint.score_label;

  const description =
    score >= 70
      ? "This complaint appears to have been genuinely resolved in a timely manner."
      : score >= 45
      ? "This complaint was closed faster than expected. The closure deserves additional verification."
      : "This complaint was closed unusually fast. The closure may need a closer look.";

  const badgeClass =
    score >= 70
      ? "border-green-300 bg-green-50 text-green-600"
      : score >= 45
      ? "border-orange-300 bg-orange-50 text-orange-600"
      : "border-red-300 bg-red-50 text-red-600";

  const Icon =
    score >= 70
      ? CheckCircle
      : AlertTriangle;

  const radius = 62;
  const circumference = 2 * Math.PI * radius;
  const progress = (score / 100) * circumference;

  return (
    <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      {/* Top Section */}

      <div className="flex items-center gap-10 p-10">
        {/* Trust Score Circle */}

        <div className="relative h-44 w-44">
          <svg
            className="-rotate-90 h-44 w-44"
            viewBox="0 0 160 160"
          >
            <circle
              cx="80"
              cy="80"
              r={radius}
              stroke="#E2E8F0"
              strokeWidth="16"
              fill="none"
            />

            <circle
              cx="80"
              cy="80"
              r={radius}
              stroke={color}
              strokeWidth="16"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={circumference - progress}
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span
              className="text-5xl font-bold"
              style={{ color }}
            >
              {score}
            </span>

            <span className="mt-2 text-2xl text-slate-500">
              / 100
            </span>
          </div>
        </div>

        {/* Right */}

        <div className="flex-1">
          <h2 className="text-4xl font-bold text-[#28459A]">
            {complaint.complaint_id}
          </h2>

          <div
            className={`mt-5 inline-flex items-center rounded-full border px-5 py-2 ${badgeClass}`}
          >
            <Icon
              size={18}
              className="mr-2"
            />

            <span className="text-xl font-semibold">
              {title}
            </span>
          </div>

          <p className="mt-6 max-w-3xl text-2xl leading-10 text-slate-600">
            {description}
          </p>
        </div>
      </div>

      {/* Divider */}

      <div className="border-t border-slate-200" />

      {/* Why This Score */}

      <div className="p-10">
        <h3 className="mb-5 text-lg font-bold uppercase tracking-[0.25em] text-slate-400">
          WHY THIS SCORE
        </h3>

        <p className="text-2xl leading-10 text-slate-700">
          {complaint.reason}
        </p>
      </div>
    </section>
  );
}