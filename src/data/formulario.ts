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
  { rotulo: "Fósseis e paleontologia", valor: "Fósseis e paleontologia" },
  { rotulo: "Mitologia", valor: "Mitologia" },
  { rotulo: "Folclore", valor: "Folclore" },
  { rotulo: "Civilizações antigas", valor: "Civilizações antigas" },
  { rotulo: "Fantasia", valor: "Fantasia" },
  { rotulo: "Outro", valor: "Outro" },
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
  // Valores originais da paleta física da marca (git: pré-ajuste de contraste).
  { nome: "Pergaminho", hex: "#f2e8d0", claro: true },
  { nome: "Osso", hex: "#e6ddc9", claro: true },
  { nome: "Preto Mineral", hex: "#211c18", claro: false },
  { nome: "Marrom Ancestral", hex: "#5c3d2a", claro: false },
  { nome: "Verde Fóssil", hex: "#4a5a3c", claro: false },
  { nome: "Terracota", hex: "#a94f2f", claro: false },
  { nome: "Âmbar", hex: "#c8861a", claro: false },
  { nome: "Pedra", hex: "#8c8576", claro: false },
];

/** Motivos usados como pranchas ilustrativas quando não há fotografia. */
export type { MotivoPrancha };
