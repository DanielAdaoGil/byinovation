import { Sparkles } from "lucide-react";

const items = [
  "Branding",
  "Websites",
  "Audiovisual",
  "Fotografia",
  "Marketing Digital",
  "Livestreaming",
  "Estratégia",
  "Design",
];

export function Marquee() {
  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y border-black/10 bg-brand py-4 text-ink sm:py-5"
    >
      <div className="flex w-max animate-marquee items-center will-change-transform hover:[animation-play-state:paused]">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {items.map((item) => (
              <span
                key={`${copy}-${item}`}
                className="flex items-center gap-5 px-5 font-display text-sm font-semibold uppercase tracking-[0.18em] sm:gap-7 sm:px-7 sm:text-base"
              >
                {item}
                <Sparkles className="h-4 w-4 text-white/80" strokeWidth={1.5} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
