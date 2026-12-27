"use client";

import { track } from "@vercel/analytics";

/**
 * Eventos de conversão do site (Vercel Web Analytics).
 * Privacidade: apenas interações — nunca nomes, mensagens ou dados pessoais
 * digitados no formulário. `@vercel/analytics` não usa cookies.
 */
export type EventoConversao =
  | "whatsapp_clique"
  | "kit_modal_aberto"
  | "kit_pagina_view"
  | "filtro_tema"
  | "ficha_gerada";

export interface ContextoEvento {
  /** Slug do kit relacionado, quando houver. */
  kit?: string;
  /** Botão/local de origem do clique (card, modal, hero, header...). */
  origem?: string;
  /** Tema do filtro aplicado. */
  tema?: string;
}

export function registrarEvento(
  evento: EventoConversao,
  contexto: ContextoEvento = {},
): void {
  try {
    const props: Record<string, string> = {};
    if (contexto.kit) props.kit = contexto.kit;
    if (contexto.origem) props.origem = contexto.origem;
    if (contexto.tema) props.tema = contexto.tema;
    track(evento, props);
  } catch {
    // Analytics nunca deve quebrar a interação do usuário.
  }
}
