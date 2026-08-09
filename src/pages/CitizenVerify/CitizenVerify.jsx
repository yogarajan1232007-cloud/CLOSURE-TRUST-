import { useState } from "react";

import api from "@/services/api";

import CitizenSearch from "@/components/citizen/CitizenSearch";
import CitizenResultCard from "@/components/citizen/CitizenResultCard";
import CitizenFeedback from "@/components/citizen/CitizenFeedback";

export default function CitizenVerify() {
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSearch(id) {
    if (!id || id.trim() === "") return;

    try {
      setLoading(true);

      const response = await api.get(
        `/citizen/verify/${encodeURIComponent(id.trim())}`
      );

      setComplaint(response.data);
    } catch (error) {
      console.error(error);

      alert("Complaint not found.");
      setComplaint(null);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-6xl py-10">
      <CitizenSearch
        onSearch={handleSearch}
      />

      {loading && (
        <div className="mt-10 rounded-2xl border bg-white p-10 text-center text-xl">
          Loading complaint...
        </div>
      )}

      {!loading && complaint && (
        <div className="mt-10 space-y-10">
          <CitizenResultCard
            complaint={complaint}
          />

          <CitizenFeedback
            complaint={complaint}
            key={complaint.complaint_id}
          />
        </div>
      )}
    </div>
  );
}