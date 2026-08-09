import StatusBadge from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";

export default function ComplaintRow({ complaint }) {
  return (
    <tr>
      <td>{complaint.id}</td>
      <td>{complaint.citizen}</td>
      <td>{complaint.department}</td>
      <td>{complaint.trust}%</td>
      <td>
        <StatusBadge status={complaint.status} />
      </td>
      <td>{complaint.date}</td>
      <td>
        <Button size="sm">
          View
        </Button>
      </td>
    </tr>
  );
}