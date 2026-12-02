import type { CSSProperties } from "react";
import { ArrowDown, ArrowUpRight, Clock, Layers, MapPin } from "lucide-react";
import { site, whatsappLink } from "../data/site";
import { Button } from "./Button";
import { Container } from "./Container";
import { SmartImage } from "./SmartImage";
import { WhatsAppIcon } from "./icons";

const heroImage =
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=85";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative scroll-mt-24 overflow-hidden bg-ink pt-28 sm:pt-32 lg:pt-36"
    >
      <div
        aria-hidden="true"
        className="bg-grid mask-fade-b pointer-events-none absolute inset-0 opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-24 h-[420px] w-[420px] rounded-full bg-brand/20 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/3 h-[380px] w-[380px] rounded-full bg-brand/10 blur-[120px]"
      />

      <Container className="relative">
        <div className="grid items-center gap-12 pb-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-20">
          <div>
            <div
              className="hero-in inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-white/65 backdrop-blur sm:text-[11px]"
              style={{ "--hero-delay": "0ms" } as CSSProperties}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              Agência criativa · {site.location}
            </div>

            <h1
              className="hero-in mt-6 text-balance font-display text-[clamp(2.3rem,5.4vw,4.5rem)] font-bold leading-[0.95] tracking-[-0.045em] text-white"
              style={{ "--hero-delay": "90ms" } as CSSProperties}
            >
              Inovando ideias,
              <br />
              <span className="text-brand">eternizando</span>
              <br />
              momentos.
            </h1>

            <p
              className="hero-in mt-6 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg"
              style={{ "--hero-delay": "180ms" } as CSSProperties}
            >
              Criatividade, estratégia e tecnologia para marcas que querem ser
              vistas, lembradas e escolhidas. Da identidade visual ao digital,
              damos forma à sua próxima ideia.
            </p>

            <div
              className="hero-in mt-8 flex flex-col gap-3 sm:flex-row"
              style={{ "--hero-delay": "270ms" } as CSSProperties}
            >
              <Button
                href="#contacto"
                size="lg"
                icon={<ArrowUpRight className="h-4 w-4" />}
              >
                Solicitar orçamento
              </Button>
              <Button
                href="#galeria"
                variant="outline"
                size="lg"
                icon={<ArrowDown className="h-4 w-4" />}
              >
                Ver galeria
              </Button>
            </div>

            <div
              className="hero-in mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-white/45 sm:text-sm"
              style={{ "--hero-delay": "360ms" } as CSSProperties}
            >
              <span className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4 text-brand" />
                {site.responseTime}
              </span>
              <span className="inline-flex items-center gap-2">
                <Layers className="h-4 w-4 text-brand" />
                Serviços 360º
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-brand" />
                {site.location}
              </span>
            </div>
          </div>

          <div
            className="hero-in relative mx-auto w-full max-w-[520px]"
            style={{ "--hero-delay": "220ms" } as CSSProperties}
          >
            <div
              aria-hidden="true"
              className="absolute -right-6 -top-6 h-28 w-28 rounded-full border border-brand/30"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-8 -left-8 h-36 w-36 rounded-full bg-brand/20 blur-2xl"
            />

            <div className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-ink-soft shadow-2xl shadow-black/50">
              <div className="relative h-[430px] sm:h-[520px] lg:h-[590px]">
                <SmartImage
                  src={heroImage}
                  alt="Equipa criativa a colaborar num projeto"
                  className="h-full w-full object-cover grayscale-[35%] transition duration-700 group-hover:scale-[1.03] group-hover:grayscale-0"
                  loading="eager"
                  fetchPriority="high"
                  fallbackSrc="/brand/by-inovation-slogan.png"
                  fallbackLabel="BY INOVATION"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-brand/15 mix-blend-multiply"
                />
              </div>

              <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/15 bg-ink/60 px-3 py-2 text-[9px] font-medium uppercase tracking-[0.16em] text-white backdrop-blur-md sm:text-[10px]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
                </span>
                {site.availability}
              </div>

              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/55">
                      Estúdio criativo
                    </p>
                    <p className="mt-1 font-display text-xl font-semibold text-white sm:text-2xl">
                      Ideias que ganham forma.
                    </p>
                  </div>
                  <a
                    href="#galeria"
                    aria-label="Ver galeria de projetos"
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-ink transition hover:bg-brand hover:text-white"
                  >
                    <ArrowUpRight className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-3 rounded-2xl border border-white/10 bg-ink-soft/95 p-4 shadow-xl backdrop-blur-md sm:-left-6">
              <p className="font-display text-2xl font-bold leading-none text-white">
                360º
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-white/45">
                Visão criativa
              </p>
            </div>

            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute -right-3 top-1/2 hidden -translate-y-1/2 items-center gap-2 rounded-full border border-white/10 bg-ink-soft/90 px-4 py-2.5 text-xs font-medium text-white shadow-xl backdrop-blur transition hover:border-brand/40 hover:text-brand sm:flex sm:-right-5"
            >
              <WhatsAppIcon className="h-4 w-4 text-brand" />
              Falar connosco
            </a>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/10 py-5 text-[10px] font-medium uppercase tracking-[0.22em] text-white/35 sm:text-[11px]">
          <span>Scroll para explorar</span>
          <span className="hidden sm:block">
            Branding · Web · Audiovisual · Marketing
          </span>
        </div>
      </Container>
    </section>
  );
}
