import { Badge } from "@/components/ui/badge";

export default function StatusBadge({ status }) {
  const colors = {
    Resolved: "bg-green-500 text-white",
    Pending: "bg-orange-500 text-white",
    "Under Review": "bg-blue-500 text-white",
  };

  return (
    <Badge className={colors[status]}>
      {status}
    </Badge>
  );
}