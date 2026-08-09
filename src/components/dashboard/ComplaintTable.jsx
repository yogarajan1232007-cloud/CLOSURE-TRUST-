import { useNavigate } from "react-router-dom";
import { ArrowUpDown } from "lucide-react";

import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from "@/components/ui/table";

import { Button } from "@/components/ui/button";

export default function ComplaintTable({
  complaints,
  loading,
  filters,
  setFilters,
}) {
  const navigate = useNavigate();

  function sort(column) {
    setFilters((prev) => ({
      ...prev,
      sort_by: column,
      order:
        prev.sort_by === column && prev.order === "asc"
          ? "desc"
          : "asc",
    }));
  }

  function getBadgeColor(score) {
    if (score < 45)
      return "border-red-200 bg-red-50 text-red-600";

    if (score < 70)
      return "border-orange-200 bg-orange-50 text-orange-600";

    return "border-green-200 bg-green-50 text-green-700";
  }

  function getLabel(score) {
    if (score < 45) return "Very Suspicious";
    if (score < 70) return "Suspicious";
    return "Genuine";
  }

  if (loading) {
    return (
      <div className="rounded-2xl border bg-white p-10 text-center">
        Loading complaints...
      </div>
    );
  }

  if (!complaints.length) {
    return (
      <div className="rounded-2xl border bg-white p-10 text-center text-slate-500">
        No complaints found.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border bg-white shadow-sm">
      <Table>
        <TableHeader className="bg-slate-50">
          <TableRow>

            <TableHead>
              <button
                onClick={() => sort("complaint_id")}
                className="flex items-center gap-1 hover:text-blue-600"
              >
                Complaint ID
                <ArrowUpDown className="h-3 w-3" />
              </button>
            </TableHead>

            <TableHead>
              Ward
            </TableHead>

            <TableHead>
              <button
                onClick={() => sort("date_closed")}
                className="flex items-center gap-1 hover:text-blue-600"
              >
                Date Closed
                <ArrowUpDown className="h-3 w-3" />
              </button>
            </TableHead>

            <TableHead>
              <button
                onClick={() => sort("resolution_time_days")}
                className="flex items-center gap-1 hover:text-blue-600"
              >
                Resolution Days
                <ArrowUpDown className="h-3 w-3" />
              </button>
            </TableHead>

            <TableHead>
              <button
                onClick={() => sort("trust_score")}
                className="flex items-center gap-1 hover:text-blue-600"
              >
                Trust Score
                <ArrowUpDown className="h-3 w-3" />
              </button>
            </TableHead>

            <TableHead className="text-center">
              Actions
            </TableHead>

          </TableRow>
        </TableHeader>

        <TableBody>
          {complaints.map((complaint) => (
            <TableRow key={complaint.complaint_id}>

              <TableCell className="font-semibold text-blue-800">
                {complaint.complaint_id}
              </TableCell>

              <TableCell>
                {complaint.ward}
              </TableCell>

              <TableCell>
                {complaint.date_closed}
              </TableCell>

              <TableCell
                className={
                  complaint.resolution_time_days <= 1
                    ? "font-semibold text-red-600"
                    : "font-semibold text-slate-700"
                }
              >
                {complaint.resolution_time_days} days
              </TableCell>

              <TableCell>
                <span
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-1 text-sm font-medium ${getBadgeColor(
                    complaint.trust_score
                  )}`}
                >
                  ● {complaint.trust_score} ·{" "}
                  {getLabel(complaint.trust_score)}
                </span>
              </TableCell>

              <TableCell>
                <div className="flex justify-center gap-3">

                  <Button
                    variant="outline"
                    className="border-blue-700 text-blue-700 hover:bg-blue-50"
                    onClick={() =>
                      navigate(
                        `/complaint/${complaint.complaint_id}`
                      )
                    }
                  >
                    View Details
                  </Button>

                  {complaint.trust_score < 70 && (
                    <Button
                      variant="outline"
                      className="border-orange-500 text-orange-600 hover:bg-orange-50"
                    >
                      Mark for Re-inspection
                    </Button>
                  )}

                </div>
              </TableCell>

            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}