export const galleryCategories = [
  "Todos",
  "Branding",
  "Websites",
  "Audiovisual",
  "Fotografia",
  "Eventos",
  "Marketing",
] as const;

export type GalleryCategory = (typeof galleryCategories)[number];
export type GalleryItemCategory = Exclude<GalleryCategory, "Todos">;

export type GalleryItem = {
  id: string;
  title: string;
  category: GalleryItemCategory;
  client: string;
  year: string;
  image: string;
  alt: string;
  size?: "wide" | "normal";
};

/*
 * FOTOS DA GALERIA
 * -----------------
 * Os URLs abaixo são imagens temporárias do Unsplash para demonstração.
 * Para adicionar os seus trabalhos:
 * 1. Coloque as fotos em `public/galeria/` (ex.: public/galeria/projeto-1.jpg).
 * 2. Troque o campo `image` por `/galeria/projeto-1.jpg`.
 * 3. Atualize título, categoria, cliente e ano.
 * Recomendação: imagens com 1600px de largura, formato JPG/WebP.
 */
export const gallery: GalleryItem[] = [
  {
    id: "vertice",
    title: "Identidade Vértice",
    category: "Branding",
    client: "Vértice Studio",
    year: "2025",
    image:
      "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=1600&q=80",
    alt: "Projeto de identidade visual para a Vértice Studio",
    size: "wide",
  },
  {
    id: "aurora",
    title: "Aurora Live",
    category: "Eventos",
    client: "Aurora Events",
    year: "2025",
    image:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80",
    alt: "Cobertura audiovisual do evento Aurora Live",
  },
  {
    id: "noire",
    title: "Studio Noire",
    category: "Websites",
    client: "Noire Studio",
    year: "2024",
    image:
      "https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=1200&q=80",
    alt: "Website criado para o Studio Noire",
  },
  {
    id: "movimento",
    title: "Movimento 360",
    category: "Marketing",
    client: "Movimento",
    year: "2025",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    alt: "Painel de resultados da campanha Movimento 360",
  },
  {
    id: "behind-the-lens",
    title: "Behind the Lens",
    category: "Audiovisual",
    client: "BY Originals",
    year: "2024",
    image:
      "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1200&q=80",
    alt: "Produção de vídeo nos bastidores de uma campanha",
  },
  {
    id: "horizonte",
    title: "Editorial Horizonte",
    category: "Fotografia",
    client: "Horizonte",
    year: "2025",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80",
    alt: "Ensaio fotográfico editorial para a Horizonte",
  },
  {
    id: "kiala",
    title: "Kiala Studio",
    category: "Branding",
    client: "Kiala Studio",
    year: "2024",
    image:
      "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1200&q=80",
    alt: "Sistema visual criado para a Kiala Studio",
  },
  {
    id: "summit",
    title: "Summit 2025",
    category: "Audiovisual",
    client: "Summit Angola",
    year: "2025",
    image:
      "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=1600&q=80",
    alt: "Transmissão e captação de imagem no Summit 2025",
    size: "wide",
  },
  {
    id: "essencia",
    title: "Essência Store",
    category: "Websites",
    client: "Essência",
    year: "2024",
    image:
      "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=1200&q=80",
    alt: "Loja online criada para a Essência Store",
  },
  {
    id: "retrato",
    title: "Retrato Corporativo",
    category: "Fotografia",
    client: "Grupo Nossa",
    year: "2025",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1200&q=80",
    alt: "Retrato corporativo para o Grupo Nossa",
  },
  {
    id: "lancamento",
    title: "Lançamento Nova",
    category: "Marketing",
    client: "Nova Digital",
    year: "2025",
    image:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=80",
    alt: "Apresentação da campanha de lançamento da Nova Digital",
  },
  {
    id: "palco",
    title: "Palco Urbano",
    category: "Eventos",
    client: "Urbano Live",
    year: "2024",
    image:
      "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=1200&q=80",
    alt: "Registo fotográfico do evento Palco Urbano",
  },
];
