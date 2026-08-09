import { useState } from "react";
import { Search } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function CitizenSearch({ onSearch }) {
  const [complaintId, setComplaintId] = useState("");

  const handleSearch = () => {
    const id = complaintId.trim();

    if (!id) return;

    onSearch(id);
  };

    const handleExampleClick = (id) => {
    setComplaintId(id);
    onSearch(id);
  };

  return (
    <section className="flex flex-col items-center">
      {/* Search Icon */}
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-slate-100">
        <Search className="h-10 w-10 text-[#28459A]" />
      </div>

      {/* Heading */}
      <h1 className="mt-8 text-center text-6xl font-bold text-slate-900">
        Verify Your Complaint
      </h1>

      <p className="mt-5 max-w-3xl text-center text-2xl leading-10 text-slate-500">
        Enter your complaint ID to check its closure status and trust
        assessment. Your complaint, your right to know.
      </p>

      {/* Search Card */}
      <div className="mt-14 w-full rounded-3xl border bg-white p-10 shadow-sm">
        <h3 className="mb-5 text-lg font-bold uppercase tracking-[0.25em] text-slate-500">
          Complaint ID
        </h3>

        <div className="flex gap-5">
          <Input
            value={complaintId}
            onChange={(e) => setComplaintId(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSearch();
              }
            }}
            placeholder="e.g. WS-2024-1042"
            className="h-16 text-2xl"
          />

          <Button
            type="button"
            onClick={handleSearch}
            className="h-16 w-44 text-xl"
          >
            Search
          </Button>
        </div>

        <div className="mt-6 flex items-center gap-4 text-lg">
          <span className="text-slate-500">Try:</span>

          <button
            type="button"
            onClick={() => handleExampleClick("WS-2024-1042")}
            className="text-[#28459A] underline hover:text-[#1d3274]"
          >
            WS-2024-1042
          </button>

          <button
            type="button"
            onClick={() => handleExampleClick("WS-2024-1219")}
            className="text-[#28459A] underline hover:text-[#1d3274]"
          >
            WS-2024-1219
          </button>

          <button
            type="button"
            onClick={() => handleExampleClick("WS-2024-1251")}
            className="text-[#28459A] underline hover:text-[#1d3274]"
          >
            WS-2024-1251
          </button>
        </div>
      </div>
    </section>
  );
}