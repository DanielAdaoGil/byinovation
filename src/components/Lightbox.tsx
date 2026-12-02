import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryItem } from "../data/gallery";
import { useLockBodyScroll } from "../hooks/useLockBodyScroll";
import { SmartImage } from "./SmartImage";

type LightboxProps = {
  items: GalleryItem[];
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
};

export function Lightbox({
  items,
  index,
  onClose,
  onNavigate,
}: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const isOpen = index !== null;

  useLockBodyScroll(isOpen);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    }

    if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    if (index === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        onNavigate((index + 1) % items.length);
      }
      if (event.key === "ArrowLeft") {
        onNavigate((index - 1 + items.length) % items.length);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [index, items.length, onNavigate]);

  const item = index !== null ? (items[index] ?? null) : null;

  return (
    <dialog
      ref={dialogRef}
      className="lightbox"
      aria-label={item ? `Projeto ${item.title}` : "Galeria de projetos"}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
    >
      {item && index !== null ? (
        <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center">
          <div className="relative w-full overflow-hidden rounded-2xl border border-white/10 bg-ink-soft">
            <SmartImage
              key={item.id}
              src={item.image}
              alt={item.alt}
              fallbackLabel={item.title}
              className="max-h-[72vh] min-h-[280px] w-full object-contain"
            />
          </div>

          <div className="mt-4 flex w-full flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/45">
                {item.category} · {item.year}
              </p>
              <h3 className="mt-1 font-display text-xl font-semibold text-white">
                {item.title}
              </h3>
              <p className="text-sm text-white/50">{item.client}</p>
            </div>

            <div className="flex items-center gap-2">
              <span className="mr-2 text-[10px] uppercase tracking-[0.18em] text-white/35">
                {index + 1} / {items.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  onNavigate((index - 1 + items.length) % items.length)
                }
                aria-label="Projeto anterior"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white transition hover:border-brand hover:bg-brand"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate((index + 1) % items.length)}
                aria-label="Próximo projeto"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white transition hover:border-brand hover:bg-brand"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar galeria"
            className="absolute -top-14 right-0 grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-ink text-white transition hover:border-brand hover:bg-brand"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      ) : null}
    </dialog>
  );
}
