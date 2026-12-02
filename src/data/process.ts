export type ProcessStep = {
  number: string;
  title: string;
  description: string;
  tags: string[];
};

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Descoberta",
    description:
      "Ouvimos, questionamos e mergulhamos no seu negócio, público e objetivos. É aqui que tudo começa.",
    tags: ["Briefing", "Pesquisa", "Objetivos"],
  },
  {
    number: "02",
    title: "Estratégia",
    description:
      "Definimos posicionamento, mensagem, canais e um plano de ação claro — antes de desenhar o primeiro pixel.",
    tags: ["Posicionamento", "Plano", "Cronograma"],
  },
  {
    number: "03",
    title: "Criação",
    description:
      "Damos forma à ideia com direção de arte, design e conteúdo pensados ao detalhe para a sua marca.",
    tags: ["Direção de arte", "Design", "Conteúdo"],
  },
  {
    number: "04",
    title: "Produção",
    description:
      "Executamos com rigor técnico: web, audiovisual, fotografia, campanha ou transmissão ao vivo.",
    tags: ["Execução", "Qualidade", "Revisão"],
  },
  {
    number: "05",
    title: "Entrega & Evolução",
    description:
      "Lançamos, medimos e otimizamos. O resultado não termina na entrega — evolui com o seu negócio.",
    tags: ["Lançamento", "Análise", "Suporte"],
  },
];
