"use client";

import { useEffect } from "react";
import { registrarEvento } from "@/lib/analytics";

/**
 * Escuta delegada de cliques em CTAs de WhatsApp ([data-whats-cta]).
 * Registra origem e kit (quando o elemento informa data-whats-kit)
 * sem exigir handlers espalhados pelos componentes.
 */
export function RastreamentoWhats() {
  useEffect(() => {
    const aoClicar = (e: MouseEvent) => {
      const alvo = (e.target as Element | null)?.closest?.("[data-whats-cta]");
      if (!alvo) return;
      registrarEvento("whatsapp_clique", {
        origem: alvo.getAttribute("data-whats-cta") ?? undefined,
        kit: alvo.getAttribute("data-whats-kit") ?? undefined,
      });
    };
    document.addEventListener("click", aoClicar);
    return () => document.removeEventListener("click", aoClicar);
  }, []);

  return null;
}
