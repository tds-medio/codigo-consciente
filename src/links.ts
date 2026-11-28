/**
 * ==========================================================
 *  ARQUIVO DE LINKS — EDITE AQUI PARA LINKAR OS BOTÕES
 * ==========================================================
 *
 *  1) Troque cada `url: "#"` pelo link de destino (Google Drive, site, etc.).
 *  2) Os botões do logo (emblemas) e os botões da lista usam o MESMO link.
 *  3) Se `url` for "#", o botão fica pronto, mas não leva a lugar nenhum.
 *
 *  IMAGENS: veja a seção "IMAGENS" logo abaixo (basta colocar os arquivos
 *  em public/images/ com os nomes indicados).
 */

/**
 * ==========================================================
 *  IMAGENS — SÓ COLOCAR OS ARQUIVOS NA PASTA  public/images/
 * ==========================================================
 *  Use EXATAMENTE estes nomes (ou mude os nomes abaixo):
 *
 *   public/images/codigo-consciente.png     ← logo principal (fundo do site)
 *   public/images/pesquisa.png              ← 1 - Pesquisa (lupa)
 *   public/images/relacoes-familiares.png   ← 2 - Relações familiares
 *   public/images/fake-news.png             ← 3 - Fake news
 *   public/images/seguranca-digital.png     ← 4 - Segurança digital (Secure Digital)
 *   public/images/escola-comunidade.png     ← 5 - Escola e comunidade
 *
 *  Se algum arquivo ainda NÃO existir, o site usa automaticamente o
 *  recorte do emblema que está dentro do logo "Código Consciente".
 *  Dica: imagens quadradas (ex.: 512x512) ficam melhores nos círculos.
 */
export const LOGO_SRC = "/images/codigo-consciente.png";

export const IMG = {
  pesquisa: "/images/pesquisa.png",
  relacoes_familiares: "/images/relacoes-familiares.png",
  fake_news: "/images/fake-news.png",
  seguranca_digital: "/images/seguranca-digital.png",
  escola_e_comunidade: "/images/escola-comunidade.png",
};
export const LOGO_SIZE = { width: 1374, height: 1145 };

export interface Topic {
  id: string;
  number: number;
  title: string;
  project: string;
  description: string;
  /** 👉 COLOQUE O LINK AQUI */
  url: string;
  /** Imagem própria do emblema. Se o arquivo não existir, recorta do logo. */
  image?: string;
  /** Posição do emblema dentro da imagem do logo (em pixels do original) */
  crop: { cx: number; cy: number; r: number };
  /** Posição do botão sobre o logo (em % da imagem) */
  hotspot: { left: number; top: number; size: number };
  accent: string;
}

export const topics: Topic[] = [
  {
    id: "pesquisa",
    number: 1,
    title: "Pesquisa",
    project: "Raio-X Digital",
    description:
      "Uma investigação sobre os hábitos tecnológicos dos estudantes, com pesquisas, questionários e gráficos.",
    url: "#", // 👉 LINK DO BOTÃO 1 - PESQUISA
    image: IMG.pesquisa,
    crop: { cx: 405, cy: 195, r: 92 },
    hotspot: { left: 29.5, top: 17, size: 13 },
    accent: "#22d3ee",
  },
  {
    id: "relacoes-familiares",
    number: 2,
    title: "Relações familiares",
    project: "Família Conectada",
    description:
      "Uma reflexão sobre o equilíbrio entre tecnologia, estudos e relações familiares, promovendo uma convivência digital mais saudável.",
    url: "#", // 👉 LINK DO BOTÃO 2 - RELAÇÕES FAMILIARES
    image: IMG.relacoes_familiares,
    crop: { cx: 680, cy: 110, r: 98 },
    hotspot: { left: 49.5, top: 9.6, size: 14.2 },
    accent: "#38bdf8",
  },
  {
    id: "fake-news",
    number: 3,
    title: "Fake news",
    project: "Detetives Digitais",
    description:
      "Um desafio interativo para identificar notícias falsas, verificar informações e desenvolver o pensamento crítico na internet.",
    url: "#", // 👉 LINK DO BOTÃO 3 - FAKE NEWS
    image: IMG.fake_news,
    crop: { cx: 1008, cy: 214, r: 160 },
    hotspot: { left: 73.4, top: 18.7, size: 23.4 },
    accent: "#a855f7",
  },
  {
    id: "seguranca-digital",
    number: 4,
    title: "Segurança digital",
    project: "Hacker do Bem",
    description:
      "Um laboratório de segurança digital: proteja dados pessoais, crie senhas seguras e reconheça golpes virtuais.",
    url: "#", // 👉 LINK DO BOTÃO 4 - SEGURANÇA DIGITAL
    image: IMG.seguranca_digital,
    crop: { cx: 218, cy: 385, r: 102 },
    hotspot: { left: 15.9, top: 33.6, size: 14.9 },
    accent: "#2dd4bf",
  },
  {
    id: "escola-e-comunidade",
    number: 5,
    title: "Escola e comunidade",
    project: "Escola Inteligente",
    description:
      "Aproxima escola, estudantes, famílias e comunidade por meio de soluções digitais, participação e colaboração.",
    url: "#", // 👉 LINK DO BOTÃO 5 - ESCOLA E COMUNIDADE
    image: IMG.escola_e_comunidade,
    crop: { cx: 1155, cy: 397, r: 103 },
    hotspot: { left: 84.1, top: 34.7, size: 15 },
    accent: "#4ade80",
  },
];
