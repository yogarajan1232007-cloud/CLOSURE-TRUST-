import { Button } from "@/components/ui/button";

export default function FilterBar() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button variant="outline">Status</Button>
      <Button variant="outline">Department</Button>
      <Button variant="outline">Priority</Button>
    </div>
  );
}