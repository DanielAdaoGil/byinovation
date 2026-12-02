import { useScrolled } from "../hooks/useScrolled";
import { whatsappLink } from "../data/site";
import { cn } from "../lib/utils";
import { WhatsAppIcon } from "./icons";

export function WhatsAppFloat() {
  const visible = useScrolled(480);

  return (
    <div
      className={cn(
        "fixed bottom-5 right-4 z-40 transition-all duration-500 sm:bottom-6 sm:right-6",
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar com a BY INOVATION no WhatsApp"
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white shadow-xl shadow-brand/30 transition hover:bg-brand-dark focus-visible:outline-offset-4"
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 animate-pulse-ring rounded-full bg-brand/40"
        />

        <WhatsAppIcon className="relative h-6 w-6" />

        <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full border border-white/10 bg-ink px-3 py-2 text-xs font-medium text-white opacity-0 shadow-lg transition-opacity duration-300 group-hover:opacity-100 lg:block">
          Fale connosco
        </span>
      </a>
    </div>
  );
}
