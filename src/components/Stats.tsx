import { stats, type Stat } from "../data/stats";
import { useCountUp } from "../hooks/useCountUp";
import { useInView } from "../hooks/useInView";
import { Container } from "./Container";
import { Reveal } from "./Reveal";

function StatValue({ stat, active }: { stat: Stat; active: boolean }) {
  const value = useCountUp(stat.value, active);

  return (
    <p className="font-display text-4xl font-bold leading-none tracking-[-0.03em] sm:text-5xl lg:text-6xl">
      {stat.prefix}
      {value}
      {stat.suffix}
    </p>
  );
}

export function Stats() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.25 });

  return (
    <section
      aria-label="Números da BY INOVATION"
      className="bg-brand py-16 text-ink sm:py-20"
    >
      <Container>
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-ink/55">
                Em números
              </p>
              <h2 className="mt-3 max-w-xl text-balance font-display text-3xl font-bold leading-tight tracking-[-0.03em] sm:text-4xl">
                Resultados que falam por nós.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink/65">
              Cada projeto é único. O compromisso é sempre o mesmo: entregar
              com qualidade e propósito.
            </p>
          </div>
        </Reveal>

        <div
          ref={ref}
          className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-ink/15 lg:grid-cols-4"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="bg-brand p-6 sm:p-8">
              <StatValue stat={stat} active={inView} />
              <p className="mt-3 text-[10px] font-semibold uppercase leading-relaxed tracking-[0.16em] text-ink/60 sm:text-[11px]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
