import type { ReactNode } from "react";
import { cn } from "../lib/utils";
import { Eyebrow } from "./Eyebrow";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  theme?: "dark" | "light";
  align?: "left" | "center";
  className?: string;
  action?: ReactNode;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  theme = "dark",
  align = "left",
  className,
  action,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        centered
          ? "text-center"
          : "flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between",
        className,
      )}
    >
      <div className={cn("max-w-3xl", centered && "mx-auto")}>
        <Eyebrow
          theme={theme}
          className={centered ? "justify-center" : undefined}
        >
          {eyebrow}
        </Eyebrow>

        <h2
          className={cn(
            "mt-5 font-display text-[clamp(2rem,4.2vw,3.6rem)] font-bold leading-[1.02] tracking-[-0.035em] text-balance",
            theme === "dark" ? "text-white" : "text-ink",
          )}
        >
          {title}
        </h2>

        {description ? (
          <p
            className={cn(
              "mt-5 max-w-2xl text-base leading-relaxed sm:text-lg",
              theme === "dark" ? "text-white/60" : "text-ink/60",
              centered && "mx-auto",
            )}
          >
            {description}
          </p>
        ) : null}
      </div>

      {action ? (
        <div className={cn("shrink-0", centered && "mt-6 flex justify-center")}>
          {action}
        </div>
      ) : null}
    </div>
  );
}
