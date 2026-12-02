import { ArrowUpRight, Check } from "lucide-react";
import { services } from "../data/services";
import { cn } from "../lib/utils";
import { Button } from "./Button";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

type ServicesProps = {
  onSelectService: (service: string) => void;
};

export function Services({ onSelectService }: ServicesProps) {
  return (
    <section
      id="servicos"
      className="scroll-mt-24 bg-paper py-20 text-ink sm:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            theme="light"
            eyebrow="01 — Serviços"
            title={
              <>
                Tudo o que a sua marca precisa,{" "}
                <span className="text-brand">num só lugar.</span>
              </>
            }
            description="Do primeiro conceito à entrega final, combinamos estratégia, design e tecnologia para criar uma presença completa e coerente."
          />
        </Reveal>

        <Reveal delay={100} className="mt-10 sm:mt-14">
          <div className="grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.id}
                  className={cn(
                    "group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-ink/10 bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_28px_60px_-32px_rgba(255,0,0,0.45)] sm:p-8",
                    index === 0 && "md:col-span-2",
                    index === 5 && "md:col-span-2",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-5 top-4 font-display text-5xl font-bold text-ink/[0.035] transition-colors duration-500 group-hover:text-brand/10"
                  >
                    {service.number}
                  </span>

                  <div className="relative">
                    <div className="flex items-start justify-between gap-4">
                      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ink text-white transition-colors duration-300 group-hover:bg-brand">
                        <Icon className="h-5 w-5" strokeWidth={1.7} />
                      </span>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/30">
                        {service.number}
                      </span>
                    </div>

                    <h3 className="mt-6 max-w-lg font-display text-2xl font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-[1.65rem]">
                      {service.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink/55 sm:text-[15px]">
                      {service.description}
                    </p>
                  </div>

                  <div className="relative mt-7">
                    <div className="flex flex-wrap gap-2">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-ink/10 bg-ink/[0.03] px-3 py-1 text-[11px] font-medium text-ink/55"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectService(service.title)}
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-brand"
                    >
                      Falar sobre este serviço
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </article>
              );
            })}

            <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-ink p-6 text-white sm:p-8 md:col-span-2 lg:col-span-1">
              <div
                aria-hidden="true"
                className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-brand/30 blur-2xl"
              />
              <div className="relative">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/35">
                  Não sabe por onde começar?
                </p>
                <h3 className="mt-4 font-display text-2xl font-semibold leading-tight">
                  Falamos a mesma língua.
                </h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/55">
                  Conte-nos o seu objetivo e desenhamos o caminho certo — com
                  estratégia, criatividade e execução.
                </p>
              </div>
              <Button
                href="#contacto"
                className="relative mt-6 w-full sm:w-auto"
                icon={<ArrowUpRight className="h-4 w-4" />}
              >
                Falar connosco
              </Button>
            </div>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <p className="mt-8 flex items-center gap-2 text-sm text-ink/50">
            <Check className="h-4 w-4 shrink-0 text-brand" />
            Todos os serviços podem ser combinados num plano à medida.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
