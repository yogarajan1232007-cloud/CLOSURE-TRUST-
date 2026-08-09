import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";

import api from "@/services/api";

export default function OfficerAction({ complaint }) {
  const [action, setAction] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setAction(null);
  }, [complaint.complaint_id]);

  async function performAction(type) {
    try {
      setLoading(true);

      await api.post(
        `/complaints/${complaint.complaint_id}/action`,
        {
          action: type,
        }
      );

      setAction(type);
    } catch (err) {
      console.error(err);
      alert("Unable to update complaint.");
    } finally {
      setLoading(false);
    }
  }

  const showReinspection =
    complaint.trust_score < 70;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <h2 className="mb-6 text-sm font-bold uppercase tracking-[0.22em] text-slate-500">
        OFFICER ACTION
      </h2>

      {action === null && (
        <div className="flex gap-5">
          {showReinspection && (
            <Button
              disabled={loading}
              onClick={() =>
                performAction("reinspection")
              }
              className="h-14 rounded-xl bg-orange-500 px-8 text-lg font-semibold text-white hover:bg-orange-600"
            >
              Mark for Re-inspection
            </Button>
          )}

          <Button
            disabled={loading}
            variant="outline"
            onClick={() =>
              performAction("confirmed")
            }
            className="h-14 rounded-xl border-2 border-green-600 px-8 text-lg font-semibold text-green-600 hover:bg-green-50"
          >
            Confirm Resolved
          </Button>
        </div>
      )}

      {action === "reinspection" && (
        <div className="rounded-xl border border-orange-300 bg-orange-50 p-6">
          <div className="flex items-center gap-3">
            <AlertTriangle className="h-7 w-7 text-orange-600" />

            <div>
              <h3 className="text-lg font-bold text-orange-700">
                Complaint flagged for Re-inspection
              </h3>

              <p className="mt-1 text-orange-700">
                Complaint{" "}
                <strong>
                  {complaint.complaint_id}
                </strong>{" "}
                has been marked for re-inspection.
              </p>
            </div>
          </div>
        </div>
      )}

      {action === "confirmed" && (
        <div className="rounded-xl border border-green-300 bg-green-50 p-6">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="h-7 w-7 text-green-600" />

            <div>
              <h3 className="text-lg font-bold text-green-700">
                Complaint confirmed as Resolved
              </h3>

              <p className="mt-1 text-green-700">
                Complaint{" "}
                <strong>
                  {complaint.complaint_id}
                </strong>{" "}
                has been confirmed as resolved.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}