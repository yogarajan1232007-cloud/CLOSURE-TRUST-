import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function ComplaintHeader({ complaint }) {
  const navigate = useNavigate();

  return (
    <div className="pt-2">
      <button
        onClick={() => navigate("/")}
        className="flex items-center gap-2 text-lg font-medium text-[#28459A] transition-colors hover:text-[#1d3274]"
      >
        <ArrowLeft className="h-5 w-5" />
        Back to Dashboard
      </button>
    </div>
  );
}