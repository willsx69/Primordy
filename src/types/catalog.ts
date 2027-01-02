/**
 * Tipos do catálogo digital da PRIMORDY.
 *
 * O catálogo é editável apenas pela camada de dados (`src/data`):
 * novos campos/coleções não exigem alterações nos componentes visuais.
 */

/** Situação de um kit junto à marca. Nunca é inventada: padrão `sob_consulta`. */
export type StatusKit = "disponivel" | "sob_consulta" | "esgotado" | "em_breve";

/** Fotografia de um kit ou de um de seus componentes. Sempre com texto alternativo. */
export interface ImagemKit {
  /** Caminho a partir de `/public` (ex.: `/kits/001/kit-estratos-do-tempo.webp`). */
  src: string;
  /** Texto alternativo descritivo (acessibilidade + SEO). */
  alt: string;
}

/** Identificação do motivo da prancha ilustrativa de um kit. */
export type MotivoPrancha =
  | "amonita"
  | "estratos"
  | "dente"
  | "petroglifo"
  | "trilobita"
  | "samambaia"
  | "cranio"
  | "serpente"
  | "ankh"
  | "scriptorium"
  | "torii"
  | "bussola";

/** Um kit da marca (unidade vendável do catálogo). */
export interface Kit {
  /** Código de catalogação, ex.: "001". */
  codigo: string;
  /** Identificador estável em URL — gera /kits/[slug]. minúsculas e hífens. */
  slug: string;
  /** Rótulo curto da coleção de origem, ex.: "Col. 01". */
  colecao: string;
  /** Nome do kit, ex.: "Estratos do Tempo". */
  nome: string;
  /** Descrição temática curta (exibida no card). */
  descricao?: string;
  /** Conceito editorial do kit (exibido no modal). */
  conceito?: string;
  /** Composição de itens. Vazia/ausente => campo ocultado no modal. */
  composicao?: string[];
  /** Fotografias reais. Vazia/ausente => prancha ilustrativa no lugar. */
  imagens?: ImagemKit[];
  /** Preço. Vazio/ausente => campo ocultado. Nunca exibir preço inventado. */
  preco?: string;
  /**
   * Preço "a partir de", em reais (ex.: 79.9). `null` => exibir "Sob consulta".
   * Exibido no cartão do catálogo; formatado via Intl (BRL) na UI.
   */
  precoAPartirDe?: number | null;
  /** Kit em destaque na página inicial (vitrine de 3). */
  destaque?: boolean;
  /** Disponibilidade. Ausente => tratado como "sob_consulta". */
  status?: StatusKit;
  /** Motivo da prancha ilustrativa usada como identidade visual do card. */
  motivo?: MotivoPrancha;
  /** Termo que legenda a prancha (ex.: "ESTRATIGRAFIA"). */
  legenda?: string;
  /**
   * Temas editoriais do kit — alimentam o filtro (Tabs) do catálogo.
   * Use os mesmos rótulos de `temas` em `src/data/formulario.ts`.
   */
  temas?: string[];
}

/** Uma coleção da marca reúne kits e pode ser acrescida sem tocar em componentes. */
export interface Colecao {
  /** Rótulo de arquivo, ex.: "COL. 01". */
  codigo: string;
  /** Título da coleção, ex.: "Arquivos do Mundo Esquecido". */
  titulo: string;
  /** Chamada editorial curta. */
  subtitulo?: string;
  /** Descrição da coleção. */
  descricao?: string;
  kits: Kit[];
}

export const ROTULOS_STATUS: Record<StatusKit, string> = {
  disponivel: "Disponível",
  sob_consulta: "Sob consulta",
  esgotado: "Esgotado",
  em_breve: "Em breve",
};

/** Disponibilidade padrão quando o dado não está cadastrado. */
export const STATUS_PADRAO: StatusKit = "sob_consulta";

export function rotuloStatus(kit: Kit): string {
  return ROTULOS_STATUS[kit.status ?? STATUS_PADRAO];
}
