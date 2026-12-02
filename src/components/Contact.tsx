import {
  useEffect,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { services } from "../data/services";
import { site, socials, whatsappLink } from "../data/site";
import { cn } from "../lib/utils";
import { Button } from "./Button";
import { Container } from "./Container";
import { Eyebrow } from "./Eyebrow";
import { Reveal } from "./Reveal";
import { SocialIcon } from "./SocialIcon";
import { WhatsAppIcon } from "./icons";

export type ServiceRequest = {
  service: string;
  id: number;
};

type ContactProps = {
  serviceRequest: ServiceRequest | null;
};

const initialForm = {
  name: "",
  email: "",
  phone: "",
  service: "",
  message: "",
};

const fieldClass =
  "mt-2 w-full rounded-xl border border-white/10 bg-ink/60 px-4 py-3 text-sm text-white placeholder:text-white/25 transition focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20";

const selectClass =
  "w-full appearance-none rounded-xl border border-white/10 bg-ink/60 px-4 py-3 pr-10 text-sm text-white transition focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20";

function Field({
  label,
  required,
  children,
  className,
}: {
  label: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <label className={cn("block", className)}>
      <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/45">
        {label}
        {required ? <span className="ml-1 text-brand">*</span> : null}
      </span>
      {children}
    </label>
  );
}

export function Contact({ serviceRequest }: ContactProps) {
  const [form, setForm] = useState(initialForm);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [lastUrl, setLastUrl] = useState("");

  useEffect(() => {
    if (!serviceRequest) return;

    setForm((previous) => ({
      ...previous,
      service: serviceRequest.service,
    }));
    setSent(false);
    setError("");
  }, [serviceRequest]);

  function updateField(field: keyof typeof initialForm, value: string) {
    setForm((previous) => ({ ...previous, [field]: value }));
    if (error) setError("");
    if (sent) setSent(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.service ||
      !form.message.trim()
    ) {
      setError("Preencha os campos obrigatórios para continuar.");
      return;
    }

    const message = [
      "*Novo pedido de orçamento — BY INOVATION*",
      "",
      `*Nome:* ${form.name.trim()}`,
      `*Email:* ${form.email.trim()}`,
      form.phone.trim() ? `*WhatsApp:* ${form.phone.trim()}` : null,
      `*Serviço:* ${form.service}`,
      "",
      "*Mensagem:*",
      form.message.trim(),
    ]
      .filter(Boolean)
      .join("\n");

    const url = whatsappLink(message);
    setLastUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
    setSent(true);
    setError("");
  }

  return (
    <section
      id="contacto"
      className="relative scroll-mt-24 overflow-hidden bg-ink py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-0 h-[420px] w-[420px] rounded-full bg-brand/10 blur-[140px]"
      />

      <Container className="relative">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <div>
              <Eyebrow>06 — Contacto</Eyebrow>

              <h2 className="mt-5 text-balance font-display text-[clamp(2rem,4.2vw,3.6rem)] font-bold leading-[1.02] tracking-[-0.035em] text-white">
                Vamos dar vida à sua{" "}
                <span className="text-brand">próxima ideia.</span>
              </h2>

              <p className="mt-5 max-w-md text-base leading-relaxed text-white/60 sm:text-lg">
                Conte-nos o que tem em mente. Respondemos com uma proposta
                clara, sem compromisso.
              </p>

              <div className="mt-8 space-y-3">
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-brand/30 hover:bg-brand/5"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand transition group-hover:bg-brand group-hover:text-white">
                    <WhatsAppIcon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[10px] uppercase tracking-[0.18em] text-white/40">
                      WhatsApp
                    </span>
                    <span className="mt-0.5 block text-sm font-medium text-white">
                      {site.whatsapp.display}
                    </span>
                  </span>
                  <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-white/25 transition group-hover:text-brand" />
                </a>

                <a
                  href={`mailto:${site.email}`}
                  className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-brand/30 hover:bg-brand/5"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand transition group-hover:bg-brand group-hover:text-white">
                    <Mail className="h-5 w-5" strokeWidth={1.7} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[10px] uppercase tracking-[0.18em] text-white/40">
                      Email
                    </span>
                    <span className="mt-0.5 block truncate text-sm font-medium text-white">
                      {site.email}
                    </span>
                  </span>
                  <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-white/25 transition group-hover:text-brand" />
                </a>

                <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand">
                    <MapPin className="h-5 w-5" strokeWidth={1.7} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[10px] uppercase tracking-[0.18em] text-white/40">
                      Onde estamos
                    </span>
                    <span className="mt-0.5 block text-sm font-medium text-white">
                      {site.location}
                    </span>
                  </span>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-white/45">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                  {site.availability}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 text-brand" />
                  {site.responseTime}
                </span>
              </div>

              <div className="mt-8 flex items-center gap-2">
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
          </Reveal>

          <Reveal delay={100}>
            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm sm:p-8">
              <div className="mb-5 flex items-center justify-between gap-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/35">
                    Orçamento
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-white">
                    Conte-nos sobre o projeto
                  </h3>
                </div>
                <span className="hidden items-center gap-2 rounded-full border border-brand/25 bg-brand/10 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-brand sm:flex">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                  Online
                </span>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Nome" required>
                    <input
                      type="text"
                      name="name"
                      autoComplete="name"
                      required
                      placeholder="O seu nome"
                      value={form.name}
                      onChange={(event) =>
                        updateField("name", event.target.value)
                      }
                      className={fieldClass}
                    />
                  </Field>

                  <Field label="Email" required>
                    <input
                      type="email"
                      name="email"
                      autoComplete="email"
                      required
                      placeholder="nome@empresa.com"
                      value={form.email}
                      onChange={(event) =>
                        updateField("email", event.target.value)
                      }
                      className={fieldClass}
                    />
                  </Field>

                  <Field label="WhatsApp (opcional)">
                    <input
                      type="tel"
                      name="phone"
                      autoComplete="tel"
                      placeholder="+244 900 000 000"
                      value={form.phone}
                      onChange={(event) =>
                        updateField("phone", event.target.value)
                      }
                      className={fieldClass}
                    />
                  </Field>

                  <Field label="Serviço" required>
                    <div className="relative mt-2">
                      <select
                        name="service"
                        required
                        value={form.service}
                        onChange={(event) =>
                          updateField("service", event.target.value)
                        }
                        className={selectClass}
                        style={{ colorScheme: "dark" }}
                      >
                        <option value="" disabled>
                          Selecione um serviço
                        </option>
                        {services.map((service) => (
                          <option
                            key={service.id}
                            value={service.title}
                            className="bg-ink text-white"
                          >
                            {service.title}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
                    </div>
                  </Field>
                </div>

                <Field label="Mensagem" required className="mt-4">
                  <textarea
                    name="message"
                    required
                    rows={4}
                    placeholder="Fale-nos do seu projeto, objetivo ou prazo..."
                    value={form.message}
                    onChange={(event) =>
                      updateField("message", event.target.value)
                    }
                    className={cn(fieldClass, "resize-none")}
                  />
                </Field>

                {error ? (
                  <p role="alert" className="mt-4 text-sm text-brand">
                    {error}
                  </p>
                ) : null}

                <Button
                  type="submit"
                  size="lg"
                  className="mt-5 w-full"
                  icon={<Send className="h-4 w-4" />}
                >
                  Enviar pedido pelo WhatsApp
                </Button>

                <p className="mt-3 text-center text-xs leading-relaxed text-white/35">
                  Ao enviar, será redirecionado para o WhatsApp. Sem
                  compromisso.
                </p>

                {sent ? (
                  <div
                    role="status"
                    className="mt-4 rounded-2xl border border-brand/25 bg-brand/10 p-4 text-sm text-white"
                  >
                    <p className="flex items-center gap-2 font-medium">
                      <Check className="h-4 w-4 text-brand" />
                      Pedido preparado!
                    </p>
                    <p className="mt-1 text-white/60">
                      Abrimos o WhatsApp com a sua mensagem. Se não abrir,{" "}
                      <a
                        href={lastUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline underline-offset-2"
                      >
                        clique aqui
                      </a>
                      .
                    </p>
                  </div>
                ) : null}
              </form>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
