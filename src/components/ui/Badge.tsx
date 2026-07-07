import { cn } from "../../utils/cn";
import { titleCase } from "../../utils/format";

const colors: Record<string, string> = {
  normal: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  warning: "bg-amber-50 text-amber-700 ring-amber-200",
  critical: "bg-red-50 text-red-700 ring-red-200",
  open: "bg-sky-50 text-sky-700 ring-sky-200",
  in_progress: "bg-indigo-50 text-indigo-700 ring-indigo-200",
  resolved: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  urgent: "bg-red-50 text-red-700 ring-red-200",
  high: "bg-orange-50 text-orange-700 ring-orange-200",
  medium: "bg-zinc-50 text-zinc-700 ring-zinc-200",
  low: "bg-slate-50 text-slate-600 ring-slate-200",
};

export function Badge({ value, className }: { value: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ring-1",
        colors[value] ?? colors.low,
        className,
      )}
    >
      {titleCase(value)}
    </span>
  );
}
