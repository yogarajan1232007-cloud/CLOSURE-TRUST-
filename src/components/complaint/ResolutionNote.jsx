export default function ResolutionNote({ complaint }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white px-8 py-7 shadow-sm">
      <div className="mb-5 flex items-center gap-3">
        <h2 className="text-sm font-bold uppercase tracking-[0.22em] text-slate-500">
          RESOLUTION NOTE
        </h2>

        <span className="text-sm uppercase tracking-[0.18em] text-slate-300">
          AS RECORDED — NOT SCORED
        </span>
      </div>

      <p className="text-[30px] italic leading-relaxed text-slate-600">
        "{complaint.resolutionNote}"
      </p>
    </section>
  );
}