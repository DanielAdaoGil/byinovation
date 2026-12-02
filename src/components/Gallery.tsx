import { useEffect, useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import {
  gallery,
  galleryCategories,
  type GalleryCategory,
} from "../data/gallery";
import { cn } from "../lib/utils";
import { Button } from "./Button";
import { Container } from "./Container";
import { Lightbox } from "./Lightbox";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { SmartImage } from "./SmartImage";

export function Gallery() {
  const [category, setCategory] = useState<GalleryCategory>("Todos");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    category === "Todos"
      ? gallery
      : gallery.filter((item) => item.category === category);
  const showWideCards = category === "Todos";

  useEffect(() => {
    setLightboxIndex(null);
  }, [category]);

  return (
    <section
      id="galeria"
      className="scroll-mt-24 bg-ink py-20 sm:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            theme="dark"
            eyebrow="04 — Galeria"
            title={
              <>
                Trabalho que fica{" "}
                <span className="text-brand">na memória.</span>
              </>
            }
            description="Uma seleção de projetos que unem direção criativa, execução e estratégia — de marcas e websites a campanhas e eventos."
            action={
              <Button
                href="#contacto"
                variant="outline"
                icon={<ArrowUpRight className="h-4 w-4" />}
              >
                Falar connosco
              </Button>
            }
          />
        </Reveal>

        <Reveal delay={80} className="mt-8">
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filtrar galeria por categoria"
          >
            {galleryCategories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                aria-pressed={category === item}
                className={cn(
                  "rounded-full border px-4 py-2 text-xs font-medium transition",
                  category === item
                    ? "border-brand bg-brand text-white"
                    : "border-white/10 bg-white/[0.03] text-white/55 hover:border-white/25 hover:text-white",
                )}
              >
                {item}
              </button>
            ))}

            <span className="ml-auto hidden text-xs text-white/35 sm:block">
              {filtered.length}{" "}
              {filtered.length === 1 ? "projeto" : "projetos"}
            </span>
          </div>
        </Reveal>

        <div className="mt-6 grid grid-flow-row-dense grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(index)}
              aria-label={`Ver projeto ${item.title}`}
              className={cn(
                "group relative overflow-hidden rounded-2xl border border-white/10 bg-ink-soft text-left transition-all duration-500 hover:border-brand/40",
                showWideCards && item.size === "wide"
                  ? "aspect-[4/5] sm:col-span-2 sm:aspect-[16/10]"
                  : "aspect-[4/5]",
              )}
            >
              <SmartImage
                src={item.image}
                alt={item.alt}
                fallbackLabel={item.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink via-ink/15 to-transparent opacity-85 transition group-hover:opacity-95"
              />

              <div className="absolute left-3 top-3 rounded-full border border-white/15 bg-ink/45 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-white/80 backdrop-blur">
                {item.category}
              </div>

              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-white/50">
                      {item.client} · {item.year}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-semibold leading-tight text-white sm:text-xl">
                      {item.title}
                    </h3>
                  </div>

                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/20 bg-white/10 text-white opacity-0 backdrop-blur transition duration-300 group-hover:opacity-100">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>

        <Reveal delay={100}>
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:flex-row sm:items-center sm:p-6">
            <p className="flex items-center gap-3 text-sm text-white/60">
              <Check className="h-5 w-5 shrink-0 text-brand" />
              Cada projeto é desenvolvido à medida. Quer ver mais? Fale
              connosco.
            </p>
            <Button
              href="#contacto"
              variant="light"
              size="sm"
              icon={<ArrowUpRight className="h-4 w-4" />}
            >
              Pedir orçamento
            </Button>
          </div>
        </Reveal>
      </Container>

      <Lightbox
        items={filtered}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </section>
  );
}
