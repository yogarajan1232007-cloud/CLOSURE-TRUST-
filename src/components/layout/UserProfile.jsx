import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function UserProfile() {
  return (
    <div className="flex items-center gap-3">
      <Avatar>
        <AvatarFallback>OK</AvatarFallback>
      </Avatar>

      <div className="hidden md:block text-right">
        <h2 className="text-sm font-semibold text-white">
          Officer Karthik
        </h2>

        <p className="text-xs text-slate-300">
          Public Works • Coimbatore
        </p>
      </div>
    </div>
  );
}