// Depoimentos ilustrativos. Substitua por depoimentos reais antes de publicar.
export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  initials: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "A BY INOVATION percebeu a nossa visão desde o primeiro dia. O resultado superou o que imaginávamos — a marca ganhou outra presença.",
    name: "Ana Kiala",
    role: "Fundadora, Kiala Studio",
    initials: "AK",
  },
  {
    quote:
      "Profissionalismo, criatividade e entrega no prazo. A equipa foi além do pedido e o vídeo ficou simplesmente incrível.",
    name: "Bruno Mateus",
    role: "Diretor, Aurora Events",
    initials: "BM",
  },
  {
    quote:
      "Finalmente temos um website que representa a qualidade do nosso trabalho. Rápido, bonito e fácil de gerir.",
    name: "Carla Domingos",
    role: "Diretora de Marketing, Nova Digital",
    initials: "CD",
  },
];
