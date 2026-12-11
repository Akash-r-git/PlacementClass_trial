import { GraduationCap } from "lucide-react";

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${light ? "bg-white/15 text-white" : "bg-indigo-600 text-white"}`}>
        <GraduationCap size={22} strokeWidth={2.2} />
      </div>
      <div>
        <p className={`text-sm font-bold tracking-tight ${light ? "text-white" : "text-slate-900"}`}>Campus Connect</p>
        <p className={`text-xs ${light ? "text-indigo-100" : "text-slate-500"}`}>Student enrollment portal</p>
      </div>
    </div>
  );
}
