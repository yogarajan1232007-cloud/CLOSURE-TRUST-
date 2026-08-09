export default function TrustAssessment({ complaint }) {
  const scoreColor =
    complaint.trust_score >= 70
      ? "text-green-600"
      : complaint.trust_score >= 45
      ? "text-orange-600"
      : "text-red-600";

  const isGenuine = complaint.trust_score >= 70;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <h2 className="mb-5 text-sm font-bold uppercase tracking-[0.22em] text-slate-500">
        TRUST SCORE ASSESSMENT
      </h2>

      <p className="text-[18px] leading-9 text-slate-700">
        This complaint was resolved in{" "}
        <span className={`font-semibold ${scoreColor}`}>
          {complaint.resolutionDays} days
        </span>
        , which is{" "}
        {isGenuine
          ? "within the normal resolution range for this ward."
          : "a significant statistical outlier compared to"}{" "}
        the ward average of{" "}
        <span className="font-semibold">
          {Number(complaint.averageDays).toFixed(1)} days
        </span>
        .
      </p>

      <p className="mt-4 text-[18px] leading-9 text-slate-700">
        {complaint.assessment}
      </p>
    </section>
  );
}