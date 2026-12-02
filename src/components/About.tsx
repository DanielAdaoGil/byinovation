import { Eye, Target } from "lucide-react";
import { Container } from "./Container";
import { Eyebrow } from "./Eyebrow";
import { Reveal } from "./Reveal";

const values = [
  "Inovação",
  "Qualidade",
  "Estratégia",
  "Proximidade",
  "Compromisso",
  "Criatividade",
];

export function About() {
  return (
    <section
      id="sobre"
      className="relative scroll-mt-24 overflow-hidden bg-ink py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-1/4 h-[380px] w-[380px] rounded-full bg-brand/10 blur-[130px]"
      />

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <div className="relative mx-auto w-full max-w-[520px]">
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[2.5rem] border border-white/5"
              />

              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-ink-soft p-3 sm:p-4">
                <img
                  src="/brand/by-inovation-slogan.png"
                  alt="Identidade visual e slogan da BY INOVATION"
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full rounded-[1.4rem]"
                />
              </div>

              <div className="absolute -bottom-5 -right-3 rounded-2xl border border-white/10 bg-ink-soft/95 px-4 py-3 shadow-xl backdrop-blur sm:-right-6">
                <p className="font-display text-2xl font-bold text-brand">360º</p>
                <p className="text-[10px] uppercase tracking-[0.18em] text-white/45">
                  Visão criativa
                </p>
              </div>

              <div className="absolute -left-3 top-6 hidden rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] text-white/60 backdrop-blur sm:block">
                By Inovation
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <Eyebrow>02 — Sobre nós</Eyebrow>

            <h2 className="mt-5 text-balance font-display text-[clamp(2rem,4.2vw,3.6rem)] font-bold leading-[1.02] tracking-[-0.035em] text-white">
              Criatividade com estratégia.{" "}
              <span className="text-brand">Execução com rigor.</span>
            </h2>

            <div className="mt-6 max-w-xl space-y-4 text-base leading-relaxed text-white/60">
              <p>
                A BY INOVATION transforma ideias em soluções criativas que
                fortalecem marcas, empresas e projetos. Atuamos com foco na
                inovação, qualidade e estratégia, com serviços personalizados
                para ajudar os nossos clientes a destacar-se no mercado.
              </p>
              <p>
                Da criação de identidades visuais ao desenvolvimento de
                websites, da produção audiovisual às estratégias de marketing
                digital, entregamos resultados que unem criatividade,
                tecnologia e impacto.
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <Target className="h-5 w-5 text-brand" strokeWidth={1.7} />
                <h3 className="mt-3 font-display text-base font-semibold text-white">
                  Missão
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/50">
                  Transformar ideias em soluções criativas que fortaleçam marcas
                  e gerem impacto real.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <Eye className="h-5 w-5 text-brand" strokeWidth={1.7} />
                <h3 className="mt-3 font-display text-base font-semibold text-white">
                  Visão
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/50">
                  Ser uma referência em criatividade e inovação, elevando o
                  padrão das marcas que confiam em nós.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {values.map((value) => (
                <span
                  key={value}
                  className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-white/55"
                >
                  {value}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={150}>
          <div className="mt-16 border-t border-white/10 pt-8 text-center">
            <p className="text-balance font-display text-2xl font-medium text-white/80 sm:text-3xl">
              “Inovando ideias,{" "}
              <span className="text-brand">eternizando momentos</span>.”
            </p>
            <p className="mt-2 text-[10px] uppercase tracking-[0.25em] text-white/30">
              O nosso compromisso
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
