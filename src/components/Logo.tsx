import { cn } from "../lib/utils";

type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  return (
    <a
      href="#inicio"
      aria-label="BY INOVATION — Voltar ao início"
      className={cn(
        "group inline-flex items-center gap-3 rounded-full focus-visible:outline-offset-8",
        className,
      )}
    >
      <span className="relative grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-xl bg-brand shadow-lg shadow-brand/20 transition-transform duration-300 group-hover:scale-105">
        <span className="font-display text-[15px] font-bold tracking-tight text-white">
          BY
        </span>
        <span className="absolute right-1 top-1 h-1 w-1 rounded-full bg-white/80" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[15px] font-bold tracking-[0.14em] text-white">
          BY INOVATION
        </span>
        <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.24em] text-white/40">
          Inovando ideias
        </span>
      </span>
    </a>
  );
}
