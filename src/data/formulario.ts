import type { MotivoPrancha } from "@/types/catalog";

/**
 * Opções do formulário "Monte seu arquivo" — camada de dados,
 * para a marca editar sem tocar no componente.
 */

export interface OpcaoTema {
  rotulo: string;
  /** Valor enviado na mensagem do WhatsApp. */
  valor: string;
}

export const temas: OpcaoTema[] = [
  { rotulo: "Fósseis", valor: "Fósseis" },
  { rotulo: "Paleontologia", valor: "Paleontologia" },
  { rotulo: "Mitologia", valor: "Mitologia" },
  { rotulo: "Folclore", valor: "Folclore" },
  { rotulo: "Civilizações antigas", valor: "Civilizações antigas" },
  { rotulo: "Fantasia", valor: "Fantasia" },
  { rotulo: "Outro", valor: "Outro" },
];

export const tiposProduto: string[] = [
  "Papelaria",
  "Colecionável",
  "Kit misto",
];

export const itensDesejados: string[] = [
  "Agendas",
  "Marcadores",
  "Fichas ilustradas",
  "Adesivos",
  "Papéis decorativos",
  "Outros",
];

export interface OpcaoCor {
  nome: string;
  /** Hex da paleta institucional (chip). */
  hex: string;
  /** Se o texto claro fica legível sobre o hex (contraste do rótulo). */
  claro: boolean;
}

export const coresInstitucionais: OpcaoCor[] = [
  { nome: "Pergaminho", hex: "#F2E8D0", claro: true },
  { nome: "Osso", hex: "#E6DDC9", claro: true },
  { nome: "Preto Mineral", hex: "#211C18", claro: false },
  { nome: "Marrom Ancestral", hex: "#5C3D2A", claro: false },
  { nome: "Verde Fóssil", hex: "#4A5A3C", claro: false },
  { nome: "Terracota", hex: "#A94F2F", claro: false },
  { nome: "Âmbar", hex: "#C8861A", claro: false },
  { nome: "Pedra", hex: "#8C8576", claro: false },
];

/** Motivos usados como pranchas ilustrativas quando não há fotografia. */
export type { MotivoPrancha };
