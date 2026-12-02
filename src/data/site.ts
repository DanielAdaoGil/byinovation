export const site = {
  name: "BY INOVATION",
  tagline: "Inovando ideias, eternizando momentos.",
  description:
    "Agência criativa que transforma ideias em soluções que fortalecem marcas, empresas e projetos. Branding, websites, audiovisual, fotografia, marketing digital e livestreaming.",
  email: "by.inovation@gmail.com",
  phone: {
    display: "+244 943 694 281",
    href: "tel:+244943694281",
  },
  whatsapp: {
    display: "+351 913 970 957",
    number: "351913970957",
    href: "https://wa.me/351913970957",
  },
  location: "Angola · Portugal",
  availability: "Disponíveis para novos projetos",
  responseTime: "Resposta em menos de 24h úteis",
} as const;

export const defaultWhatsAppMessage =
  "Olá, BY INOVATION! Gostaria de falar sobre um projeto.";

export function whatsappLink(message?: string) {
  if (!message) return site.whatsapp.href;
  return `${site.whatsapp.href}?text=${encodeURIComponent(message)}`;
}

export const navItems = [
  { id: "inicio", label: "Início" },
  { id: "servicos", label: "Serviços" },
  { id: "sobre", label: "Sobre" },
  { id: "processo", label: "Processo" },
  { id: "galeria", label: "Galeria" },
  { id: "contacto", label: "Contacto" },
] as const;

export type SocialPlatform = "instagram" | "facebook" | "linkedin" | "youtube";

// Substitua pelos links reais das redes sociais da BY INOVATION.
export const socials: Array<{
  label: string;
  href: string;
  platform: SocialPlatform;
}> = [
  { label: "Instagram", href: "https://www.instagram.com/", platform: "instagram" },
  { label: "Facebook", href: "https://www.facebook.com/", platform: "facebook" },
  { label: "LinkedIn", href: "https://www.linkedin.com/", platform: "linkedin" },
  { label: "YouTube", href: "https://www.youtube.com/", platform: "youtube" },
];
