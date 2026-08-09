import { useState } from "react";
import api from "@/services/api";
import { Check, X } from "lucide-react";

export default function CitizenFeedback({ complaint }) {
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  async function reopenComplaint() {
    try {
      setLoading(true);

      await api.post(
        `/citizen/verify/${complaint.complaint_id}/reopen`
      );

      setStatus("submitted");
    } catch (err) {
      console.error(err);
      alert("Unable to reopen complaint.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      {status !== "submitted" && (
        <div className="p-10">
          <h2 className="mb-8 text-3xl font-semibold text-slate-800">
            Was your issue actually fixed?
          </h2>

          <div className="flex gap-5">
            <button
              onClick={() => setStatus("fixed")}
              className={`flex items-center gap-3 rounded-2xl border px-8 py-5 text-2xl font-semibold transition-all ${
                status === "fixed"
                  ? "border-green-400 bg-green-100 text-green-700"
                  : "border-slate-300 bg-white text-slate-600 hover:bg-slate-50"
              }`}
            >
              <Check size={28} />
              Yes, it's fixed
            </button>

            <button
              onClick={() => setStatus("unresolved")}
              className={`flex items-center gap-3 rounded-2xl border px-8 py-5 text-2xl font-semibold transition-all ${
                status === "unresolved"
                  ? "border-red-300 bg-red-50 text-red-600"
                  : "border-slate-300 bg-white text-slate-600 hover:bg-slate-50"
              }`}
            >
              <X size={28} />
              No, still unresolved
            </button>
          </div>

          {status === "unresolved" && (
            <button
              onClick={reopenComplaint}
              disabled={loading}
              className="mt-8 w-full rounded-2xl bg-red-600 py-5 text-2xl font-bold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:bg-red-300"
            >
              {loading
                ? "Submitting..."
                : "Reopen This Complaint"}
            </button>
          )}
        </div>
      )}

      {status === "submitted" && (
        <div className="border-t bg-blue-50 p-10">
          <div className="flex items-start gap-5">
            <div className="mt-1 rounded-full bg-blue-600 p-2 text-white">
              <Check size={24} />
            </div>

            <div>
              <h3 className="text-3xl font-bold text-[#28459A]">
                Complaint reopened successfully.
              </h3>

              <p className="mt-4 text-xl leading-9 text-[#28459A]">
                Your feedback has been recorded.
                A department officer will review this complaint
                and contact you within 5 working days.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}