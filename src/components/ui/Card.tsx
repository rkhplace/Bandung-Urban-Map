import type { HTMLAttributes } from "react";
import { cn } from "../../utils/cn";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-white/75 bg-white/38 shadow-[0_24px_80px_rgba(17,24,39,0.13),inset_0_1px_0_rgba(255,255,255,0.78)] backdrop-blur-[30px] ring-1 ring-black/5",
        className,
      )}
      {...props}
    />
  );
}
