/**
 * Serviços de papelaria da PRIMORDY — fonte única de verdade dos preços
 * exibidos em /catalogo (aba "Serviços e preços") e na vitrine da página inicial.
 *
 * Regras de cadastro (não inventar dados da marca):
 * - `precos` vazia => nenhum valor exibido (somente a observação).
 * - `imagem` ausente => cartão com fundo liso da paleta.
 * - `destaque: true` => o serviço aparece em "Serviços em destaque" na home.
 */

export interface FaixaPreco {
  /** Rótulo da faixa, ex.: "10 cartelas". */
  rotulo: string;
  /** Valor em reais — formatado na UI via Intl (BRL). */
  valor: number;
  /** Limite superior de uma faixa ("a R$ 99,90"). */
  ate?: number;
  /** Sufixo do valor, ex.: "cada". */
  sufixo?: string;
}

export interface Servico {
  /** Identificador estável (nome do arquivo de imagem: servico-[id].webp). */
  id: string;
  /** Nome do serviço, ex.: "Agendas personalizadas". */
  nome: string;
  /** Descrição curta (exibida no cartão). */
  descricao: string;
  /** Caminho da imagem em /public; ausente => fundo liso da paleta. */
  imagem?: { src: string; alt: string };
  /** Faixas de preço, na ordem de exibição. */
  precos: FaixaPreco[];
  /** Observação sobre variação de valores (opcional). */
  observacao?: string;
  /** Serviço em destaque na página inicial. */
  destaque?: boolean;
}

export const servicos: Servico[] = [
  {
    id: "agendas",
    nome: "Agendas personalizadas",
    descricao:
      "Feitas de acordo com as suas preferências. Capa, tema e referências à sua escolha.",
    imagem: {
      src: "/img/servico-agendas.webp",
      alt: "Agenda espiral com capa personalizada da PRIMORDY, ao lado do miolo planejado",
    },
    precos: [{ rotulo: "Unidade", valor: 59.9 }],
    destaque: true,
  },
  {
    id: "kits",
    nome: "Kits personalizados",
    descricao:
      "Papelaria criada a partir do seu tema, interesses e referências.",
    imagem: {
      src: "/img/servico-kits.webp",
      alt: "Kit de papelaria personalizada da PRIMORDY com fichas ilustradas e adesivos",
    },
    precos: [{ rotulo: "Kit", valor: 79.9, ate: 99.9 }],
    observacao: "O valor varia com quantidade, materiais e complexidade.",
    destaque: true,
  },
  {
    id: "polaroid",
    nome: "Fotos Polaroid",
    descricao:
      "Suas fotos em estilo Polaroid, com impressão de alta qualidade e acabamento plastificado.",
    imagem: {
      src: "/img/servico-polaroid.webp",
      alt: "Fotos em estilo Polaroid impressas pela PRIMORDY, espalhadas sobre a mesa",
    },
    precos: [
      { rotulo: "5 unidades", valor: 25 },
      { rotulo: "10 unidades", valor: 39.9 },
    ],
    observacao: "Mais de 10: sob orçamento.",
    destaque: true,
  },
  {
    id: "calendarios",
    nome: "Calendários de parede A4",
    descricao:
      "Para organizar a rotina e decorar o ambiente. Temas e cores personalizáveis.",
    imagem: {
      src: "/img/servico-calendarios.webp",
      alt: "Calendário de parede A4 ilustrado da PRIMORDY, com aramado Wire-O no topo",
    },
    precos: [{ rotulo: "12 folhas com Wire-O", valor: 44.9 }],
    observacao: "Valor inicial, a confirmar no atendimento.",
  },
  {
    id: "adesivos",
    nome: "Adesivos personalizados",
    descricao:
      "Para uso pessoal, embalagens, lembrancinhas e pequenos negócios.",
    imagem: {
      src: "/img/servico-adesivos.webp",
      alt: "Cartelas de adesivos personalizados da PRIMORDY com temas botânicos",
    },
    precos: [
      { rotulo: "1 cartela A5", valor: 14.9 },
      { rotulo: "10 cartelas", valor: 10.9, sufixo: "cada" },
      { rotulo: "30 cartelas", valor: 8.9, sufixo: "cada" },
    ],
    observacao: "Valor inicial, a confirmar no atendimento.",
  },
];

/** Serviços exibidos na vitrine da página inicial. */
export const servicosDestaques = servicos.filter((s) => s.destaque);
