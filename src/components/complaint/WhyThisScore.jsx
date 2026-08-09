import {
  AlertCircle,
  AlertTriangle,
  CheckCircle,
} from "lucide-react";

export default function WhyThisScore({ complaint }) {
  const trust = complaint.trust_score;

  const color =
    trust >= 70
      ? "green"
      : trust >= 45
      ? "orange"
      : "red";

  const cardClasses = {
    red: "border-red-200 bg-red-50",
    orange: "border-orange-200 bg-orange-50",
    green: "border-green-200 bg-green-50",
  };

  const iconWrapperClasses = {
    red: "border-red-300 bg-red-100",
    orange: "border-orange-300 bg-orange-100",
    green: "border-green-300 bg-green-100",
  };

  const iconColorClasses = {
    red: "text-red-600",
    orange: "text-orange-600",
    green: "text-green-600",
  };

  const titleColorClasses = {
    red: "text-red-700",
    orange: "text-orange-700",
    green: "text-green-700",
  };

  const Icon =
    color === "green"
      ? CheckCircle
      : color === "orange"
      ? AlertTriangle
      : AlertCircle;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <h2 className="mb-6 text-sm font-bold uppercase tracking-[0.22em] text-slate-500">
        WHY THIS SCORE
      </h2>

      <div
        className={`flex items-start gap-5 rounded-2xl border p-5 ${cardClasses[color]}`}
      >
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-full border ${iconWrapperClasses[color]}`}
        >
          <Icon
            className={`h-5 w-5 ${iconColorClasses[color]}`}
          />
        </div>

        <div className="flex-1">
          <h3
            className={`mb-3 text-2xl font-semibold ${titleColorClasses[color]}`}
          >
            {complaint.whyTitle}
          </h3>

          <p className="text-xl leading-9 text-slate-700">
            {complaint.whyText}
          </p>
        </div>
      </div>
    </section>
  );
}