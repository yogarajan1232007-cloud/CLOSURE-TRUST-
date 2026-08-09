import { ShieldCheck } from "lucide-react";

export default function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="rounded-xl bg-cyan-500 p-2">
        <ShieldCheck className="h-6 w-6 text-white" />
      </div>

      <div>
        <h1 className="text-lg font-bold text-white">
          Closure Trust Score
        </h1>

        <p className="text-xs text-slate-300">
          AI for Strong Institutions
        </p>
      </div>
    </div>
  );
}