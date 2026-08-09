import { Search } from "lucide-react";

import { Input } from "@/components/ui/input";

export default function SearchBar() {
  return (
    <div className="relative w-full md:w-96">
      <Search
        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        size={18}
      />

      <Input
        placeholder="Search complaints..."
        className="pl-10 h-11"
      />
    </div>
  );
}