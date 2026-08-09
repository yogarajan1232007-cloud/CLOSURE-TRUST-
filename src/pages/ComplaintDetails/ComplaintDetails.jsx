import { useParams, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";

import api from "@/services/api";

import ComplaintHeader from "@/components/complaint/ComplaintHeader";
import ComplaintSummary from "@/components/complaint/ComplaintSummary";
import TrustAssessment from "@/components/complaint/TrustAssessment";
import ResolutionComparison from "@/components/complaint/ResolutionComparison";
import WhyThisScore from "@/components/complaint/WhyThisScore";
import ResolutionNote from "@/components/complaint/ResolutionNote";
import OfficerAction from "@/components/complaint/OfficerAction";

export default function ComplaintDetails() {
  const { id } = useParams();

  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    loadComplaint();
  }, [id]);

  async function loadComplaint() {
    try {
      const response = await api.get(`/complaints/${id}`);
      setComplaint(response.data);
    } catch (error) {
      setNotFound(true);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="p-20 text-center text-xl">
        Loading complaint...
      </div>
    );
  }

  if (notFound) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <main className="mx-auto max-w-7xl space-y-7 px-6 py-8">
      <ComplaintHeader complaint={complaint} />
      <ComplaintSummary complaint={complaint} />
      <TrustAssessment complaint={complaint} />
      <ResolutionComparison complaint={complaint} />
      <WhyThisScore complaint={complaint} />
      <ResolutionNote complaint={complaint} />
      <OfficerAction complaint={complaint} />
    </main>
  );
}