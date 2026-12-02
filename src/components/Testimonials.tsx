import { Quote, Star } from "lucide-react";
import { testimonials } from "../data/testimonials";
import { cn } from "../lib/utils";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Testimonials() {
  return (
    <section className="bg-paper py-20 text-ink sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            theme="light"
            eyebrow="05 — Depoimentos"
            title={
              <>
                Confiança que se{" "}
                <span className="text-brand">constrói.</span>
              </>
            }
            description="O que dizem quem já trabalhou connosco — em marcas, campanhas e experiências."
          />
        </Reveal>

        <div className="mt-10 grid gap-4 sm:mt-14 lg:grid-cols-3 lg:gap-5">
          {testimonials.map((testimonial, index) => {
            const featured = index === 0;

            return (
              <Reveal key={testimonial.name} delay={index * 80} className="h-full">
                <figure
                  className={cn(
                    "flex h-full flex-col justify-between rounded-3xl border p-6 sm:p-8",
                    featured
                      ? "border-white/10 bg-ink text-white"
                      : "border-ink/10 bg-white text-ink",
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex gap-1 text-brand">
                        {Array.from({ length: 5 }).map((_, starIndex) => (
                          <Star
                            key={starIndex}
                            className="h-3.5 w-3.5 fill-current"
                          />
                        ))}
                      </div>
                      <Quote
                        className={cn(
                          "h-7 w-7",
                          featured ? "text-white/15" : "text-ink/10",
                        )}
                      />
                    </div>

                    <blockquote
                      className={cn(
                        "mt-5 text-base leading-relaxed sm:text-lg",
                        featured ? "text-white/80" : "text-ink/70",
                      )}
                    >
                      “{testimonial.quote}”
                    </blockquote>
                  </div>

                  <figcaption
                    className={cn(
                      "mt-6 flex items-center gap-3 border-t pt-5",
                      featured ? "border-white/10" : "border-ink/10",
                    )}
                  >
                    <span
                      className={cn(
                        "grid h-10 w-10 place-items-center rounded-full text-xs font-bold",
                        featured ? "bg-brand text-white" : "bg-ink text-white",
                      )}
                    >
                      {testimonial.initials}
                    </span>
                    <div>
                      <p
                        className={cn(
                          "text-sm font-semibold",
                          featured ? "text-white" : "text-ink",
                        )}
                      >
                        {testimonial.name}
                      </p>
                      <p
                        className={cn(
                          "text-xs",
                          featured ? "text-white/45" : "text-ink/50",
                        )}
                      >
                        {testimonial.role}
                      </p>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
