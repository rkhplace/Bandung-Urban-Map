import type { LucideIcon } from "lucide-react";
import { Card } from "./Card";

export function StatCard({
  label,
  value,
  trend,
  icon: Icon,
}: {
  label: string;
  value: string | number;
  trend: string;
  icon: LucideIcon;
}) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p className="mt-2 text-3xl font-bold text-slate-950">{value}</p>
          <p className="mt-2 text-xs font-semibold text-emerald-600">{trend}</p>
        </div>
        <div className="rounded-xl border border-white/70 bg-white/62 p-3 text-zinc-800 shadow-inner shadow-white/50">
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </Card>
  );
}
