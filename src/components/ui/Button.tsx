import type { ButtonHTMLAttributes } from "react";
import { cn } from "../../utils/cn";

type ButtonVariant = "primary" | "secondary" | "ghost";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

const variants: Record<ButtonVariant, string> = {
  primary: "bg-zinc-950 text-white shadow-[0_12px_30px_rgba(24,24,27,0.18)] hover:bg-zinc-800",
  secondary: "border border-white/70 bg-white/42 text-zinc-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.68)] backdrop-blur-2xl hover:bg-white/70",
  ghost: "text-zinc-600 hover:bg-white/48",
};

export function Button({ className, variant = "primary", ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
