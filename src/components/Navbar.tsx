import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navItems, site, whatsappLink } from "../data/site";
import { useLockBodyScroll } from "../hooks/useLockBodyScroll";
import { useScrollProgress } from "../hooks/useScrollProgress";
import { useScrolled } from "../hooks/useScrolled";
import { useScrollSpy } from "../hooks/useScrollSpy";
import { cn } from "../lib/utils";
import { Button } from "./Button";
import { Container } from "./Container";
import { Logo } from "./Logo";
import { WhatsAppIcon } from "./icons";

const SECTION_IDS = navItems.map((item) => item.id);

export function Navbar() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled(24);
  const active = useScrollSpy(SECTION_IDS);
  const progress = useScrollProgress();

  useLockBodyScroll(open);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled || open
            ? "border-b border-white/10 bg-ink/90 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <Container>
          <div className="flex h-20 items-center justify-between gap-4">
            <Logo />

            <nav
              aria-label="Navegação principal"
              className="hidden items-center gap-0.5 lg:flex"
            >
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={active === item.id ? "page" : undefined}
                  className={cn(
                    "relative rounded-full px-3.5 py-2 text-sm transition-colors",
                    active === item.id
                      ? "text-white"
                      : "text-white/55 hover:text-white",
                  )}
                >
                  {item.label}
                  {active === item.id ? (
                    <span className="absolute inset-x-3.5 -bottom-0.5 h-px bg-brand" />
                  ) : null}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <Button
                href="#contacto"
                size="sm"
                className="hidden sm:inline-flex"
                icon={<ArrowUpRight className="h-4 w-4" />}
              >
                Pedir orçamento
              </Button>

              <button
                type="button"
                onClick={() => setOpen((value) => !value)}
                aria-label={open ? "Fechar menu" : "Abrir menu"}
                aria-expanded={open}
                aria-controls="mobile-menu"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-white transition hover:border-brand/50 hover:bg-brand/10 lg:hidden"
              >
                {open ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>
        </Container>

        <div className="absolute inset-x-0 bottom-0 h-px bg-white/5">
          <div
            className="h-full origin-left bg-brand transition-transform duration-150 ease-out"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>
      </header>

      {open ? (
        <div id="mobile-menu" className="lg:hidden">
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Fechar menu"
            tabIndex={-1}
            className="fixed inset-0 top-20 z-40 cursor-default bg-ink/70 backdrop-blur-sm"
          />

          <div
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navegação"
            className="fixed inset-x-4 top-24 z-50 mx-auto max-h-[calc(100svh-7rem)] max-w-lg overflow-y-auto overscroll-contain rounded-3xl border border-white/10 bg-ink p-5 shadow-2xl shadow-black/60 sm:inset-x-8"
          >
            <nav aria-label="Navegação mobile" className="flex flex-col">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center justify-between border-b border-white/5 py-4 font-display text-xl font-medium transition-colors last:border-0",
                    active === item.id
                      ? "text-brand"
                      : "text-white/80 hover:text-white",
                  )}
                >
                  {item.label}
                  <ArrowUpRight className="h-4 w-4 text-white/30" />
                </a>
              ))}
            </nav>

            <div className="mt-5 grid gap-2">
              <Button
                href={whatsappLink()}
                target="_blank"
                variant="primary"
                className="w-full"
                icon={<WhatsAppIcon className="h-4 w-4" />}
              >
                Falar no WhatsApp
              </Button>
              <a
                href={`mailto:${site.email}`}
                className="rounded-full border border-white/10 px-4 py-3 text-center text-sm text-white/65 transition hover:border-white/20 hover:text-white"
              >
                {site.email}
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
