"use client";

import { useEffect, useState } from "react";

/**
 * Hora atual em segundos unix, atualizada a cada `intervaloMs`.
 * Retorna `null` até a hidratação — evita divergência SSR/client
 * com o relógio do navegador.
 */
export function useAgora(intervaloMs = 1_000): number | null {
  const [agora, setAgora] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setAgora(Math.floor(Date.now() / 1_000));
    tick();
    const id = setInterval(tick, intervaloMs);
    return () => clearInterval(id);
  }, [intervaloMs]);

  return agora;
}
