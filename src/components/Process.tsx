import { ArrowUpRight } from "lucide-react";
import { processSteps } from "../data/process";
import { Button } from "./Button";
import { Container } from "./Container";
import { Eyebrow } from "./Eyebrow";
import { Reveal } from "./Reveal";

export function Process() {
  return (
    <section
      id="processo"
      className="scroll-mt-24 bg-paper py-20 text-ink sm:py-28"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <div className="lg:sticky lg:top-28 lg:self-start">
              <Eyebrow theme="light">03 — Processo</Eyebrow>

              <h2 className="mt-5 text-balance font-display text-[clamp(2rem,4.2vw,3.6rem)] font-bold leading-[1.02] tracking-[-0.035em] text-ink">
                Um método claro.{" "}
                <span className="text-brand">Zero improviso.</span>
              </h2>

              <p className="mt-5 max-w-md text-base leading-relaxed text-ink/60 sm:text-lg">
                Do primeiro briefing à entrega final, trabalhamos com um
                processo transparente e colaborativo — para que saiba sempre
                onde está e para onde vamos.
              </p>

              <Button
                href="#contacto"
                variant="dark"
                className="mt-8"
                icon={<ArrowUpRight className="h-4 w-4" />}
              >
                Começar um projeto
              </Button>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <ol className="border-t border-ink/10">
              {processSteps.map((step) => (
                <li key={step.number} className="group border-b border-ink/10">
                  <div className="flex gap-4 py-6 sm:gap-8 sm:py-8">
                    <span className="mt-1 font-display text-sm font-bold text-brand">
                      {step.number}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-ink sm:text-2xl">
                          {step.title}
                        </h3>
                        <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-ink/20 transition-colors group-hover:text-brand" />
                      </div>

                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink/55 sm:text-[15px]">
                        {step.description}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-2">
                        {step.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-ink/[0.04] px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-ink/45"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
