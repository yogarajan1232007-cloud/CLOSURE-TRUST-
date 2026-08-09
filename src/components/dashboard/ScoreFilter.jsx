import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

export default function ScoreFilter({
  filters,
  setFilters,
  total,
}){
  return (
    <div className="mb-8 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <h3 className="text-lg font-semibold tracking-wider uppercase text-slate-500">
          FILTER BY SCORE:
        </h3>

        <Input
          type="number"
          min={0}
          max={100}
          placeholder="Min"
          value={filters.min}
          onChange={(e) =>
            setFilters((prev) => ({
              ...prev,
              min:
                e.target.value === ""
                  ? 0
                  : Number(e.target.value),
            }))
          }
          className="w-24"
        />

        <span className="text-2xl text-slate-300">—</span>

        <Input
          type="number"
          min={0}
          max={100}
          placeholder="Max"
          value={filters.max}
          onChange={(e) =>
            setFilters((prev) => ({
              ...prev,
              max:
                e.target.value === ""
                  ? 100
                  : Number(e.target.value),
            }))
          }
          className="w-24"
        />
      </div>

      <div className="flex items-center gap-4">
  <div className="relative">
    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

    <Input
      placeholder="Search Complaint ID or Ward..."
      value={filters.search}
      onChange={(e) =>
        setFilters((prev) => ({
          ...prev,
          search: e.target.value,
        }))
      }
      className="w-80 pl-10"
    />
  </div>

  <p className="whitespace-nowrap text-lg font-medium text-slate-500">
    Showing {total} complaint{total !== 1 ? "s" : ""}
  </p>
</div>
    </div>
  );
}