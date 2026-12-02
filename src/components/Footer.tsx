import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { services } from "../data/services";
import { navItems, site, socials, whatsappLink } from "../data/site";
import { Container } from "./Container";
import { Logo } from "./Logo";
import { SocialIcon } from "./SocialIcon";

const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-0 h-[360px] w-[360px] rounded-full bg-brand/10 blur-[140px]"
      />

      <Container className="relative">
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1.1fr] lg:gap-12 lg:py-20">
          <div className="sm:col-span-2 lg:col-span-1">
            <Logo />

            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/50">
              Criatividade, estratégia e tecnologia para marcas que querem ser
              vistas, lembradas e escolhidas.
            </p>

            <p className="mt-4 font-display text-lg font-medium text-white/80">
              “Inovando ideias,{" "}
              <span className="text-brand">eternizando momentos</span>.”
            </p>

            <div className="mt-6 flex items-center gap-2">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-white/50 transition hover:border-brand hover:text-brand"
                >
                  <SocialIcon
                    platform={social.platform}
                    className="h-4 w-4"
                  />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Navegação do rodapé">
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/35">
              Navegação
            </h2>
            <ul className="mt-4 space-y-2.5">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="inline-flex items-center gap-1.5 text-sm text-white/55 transition hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Serviços no rodapé">
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/35">
              Serviços
            </h2>
            <ul className="mt-4 space-y-2.5">
              {services.map((service) => (
                <li key={service.id}>
                  <a
                    href="#servicos"
                    className="inline-flex items-center gap-1.5 text-sm text-white/55 transition hover:text-white"
                  >
                    {service.shortTitle}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/35">
              Contacto
            </h2>

            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 text-sm text-white/55 transition hover:text-white"
                >
                  <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                  <span>
                    <span className="block text-[10px] uppercase tracking-[0.16em] text-white/30">
                      WhatsApp
                    </span>
                    {site.whatsapp.display}
                  </span>
                </a>
              </li>

              <li>
                <a
                  href={site.phone.href}
                  className="group flex items-start gap-3 text-sm text-white/55 transition hover:text-white"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                  <span>
                    <span className="block text-[10px] uppercase tracking-[0.16em] text-white/30">
                      Telefone
                    </span>
                    {site.phone.display}
                  </span>
                </a>
              </li>

              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="group flex items-start gap-3 break-all text-sm text-white/55 transition hover:text-white"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                  <span>
                    <span className="block text-[10px] uppercase tracking-[0.16em] text-white/30">
                      Email
                    </span>
                    {site.email}
                  </span>
                </a>
              </li>

              <li className="flex items-start gap-3 text-sm text-white/55">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                <span>
                  <span className="block text-[10px] uppercase tracking-[0.16em] text-white/30">
                    Onde estamos
                  </span>
                  {site.location}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-5 border-t border-white/10 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/35">
            © {year} {site.name}. Todos os direitos reservados.
          </p>

          <div className="flex items-center gap-4">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-white/35 transition hover:text-brand"
            >
              {site.email}
            </a>

            <a
              href="#inicio"
              aria-label="Voltar ao topo"
              className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-white/50 transition hover:border-brand hover:text-brand"
            >
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none -mb-4 select-none overflow-hidden sm:-mb-8"
        >
          <p className="whitespace-nowrap text-[clamp(2.5rem,12.4vw,11rem)] font-display font-bold leading-[0.8] tracking-[-0.065em] text-white/[0.045]">
            BY INOVATION
          </p>
        </div>
      </Container>
    </footer>
  );
}
