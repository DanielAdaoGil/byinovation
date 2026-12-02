import type { ReactNode } from "react";
import { cn } from "../lib/utils";

type EyebrowProps = {
  children: ReactNode;
  theme?: "dark" | "light";
  className?: string;
};

export function Eyebrow({ children, theme = "dark", className }: EyebrowProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em]",
        theme === "dark" ? "text-white/45" : "text-ink/45",
        className,
      )}
    >
      <span className="h-px w-8 bg-brand" />
      <span>{children}</span>
    </div>
  );
}
