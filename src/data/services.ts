import {
  Clapperboard,
  Megaphone,
  MonitorSmartphone,
  Palette,
  Radio,
  Target,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  tags: string[];
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    id: "branding",
    number: "01",
    title: "Identidade Visual & Design Gráfico",
    shortTitle: "Branding & Design",
    description:
      "Criamos marcas com personalidade: logotipos, sistemas visuais, materiais gráficos e conteúdo para redes sociais. Tudo pensado para ser reconhecido à primeira vista.",
    tags: ["Logotipo", "Manual de marca", "Design gráfico", "Social media"],
    icon: Palette,
  },
  {
    id: "web",
    number: "02",
    title: "Criação de Websites & Plataformas",
    shortTitle: "Websites",
    description:
      "Websites institucionais, landing pages e plataformas digitais rápidas, responsivas e orientadas à conversão — para transformar visitantes em clientes.",
    tags: ["Web design", "Landing pages", "E-commerce", "SEO"],
    icon: MonitorSmartphone,
  },
  {
    id: "estrategia",
    number: "03",
    title: "Posicionamento & Estratégia de Marca",
    shortTitle: "Estratégia",
    description:
      "Definimos o território, a mensagem e o caminho para a sua marca ocupar um lugar claro na mente do público certo.",
    tags: ["Pesquisa", "Posicionamento", "Tom de voz", "Brand book"],
    icon: Target,
  },
  {
    id: "audiovisual",
    number: "04",
    title: "Produção Audiovisual & Fotografia",
    shortTitle: "Audiovisual",
    description:
      "Vídeos, campanhas, cobertura de eventos e fotografia com direção criativa e acabamento cinematográfico.",
    tags: ["Vídeo", "Fotografia", "Drone", "Edição"],
    icon: Clapperboard,
  },
  {
    id: "marketing",
    number: "05",
    title: "Marketing Digital & Tráfego Pago",
    shortTitle: "Marketing",
    description:
      "Estratégia, conteúdo e campanhas pagas para atrair, envolver e converter o público certo — com foco em resultados mensuráveis.",
    tags: ["Social media", "Meta Ads", "Google Ads", "Conteúdo"],
    icon: Megaphone,
  },
  {
    id: "livestreaming",
    number: "06",
    title: "Transmissão ao Vivo (Livestreaming)",
    shortTitle: "Livestreaming",
    description:
      "Transmissões profissionais para eventos, lançamentos e webinars, com imagem, som e realização de alto nível.",
    tags: ["Multi-câmara", "Streaming", "Eventos", "Webinars"],
    icon: Radio,
  },
];
