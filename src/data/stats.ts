// Números ilustrativos. Atualize com os dados reais da BY INOVATION.
export type Stat = {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
};

export const stats: Stat[] = [
  { value: 120, prefix: "+", label: "Projetos entregues" },
  { value: 45, prefix: "+", label: "Marcas e empresas" },
  { value: 6, label: "Áreas de especialidade" },
  { value: 100, suffix: "%", label: "Compromisso em cada projeto" },
];
