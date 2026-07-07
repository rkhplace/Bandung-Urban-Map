import type { SelectHTMLAttributes } from "react";
import { cn } from "../../utils/cn";

export function Select({ className, children, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(
        "h-10 w-full rounded-xl border border-white/75 bg-white/40 px-3 text-sm text-zinc-800 outline-none shadow-[inset_0_1px_0_rgba(255,255,255,0.68)] backdrop-blur-2xl focus:border-zinc-300 focus:bg-white/68 focus:ring-4 focus:ring-black/5",
        className,
      )}
      {...props}
    >
      {children}
    </select>
  );
}
