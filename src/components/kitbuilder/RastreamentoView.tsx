"use client";

import { useEffect } from "react";
import { registrarEvento } from "@/lib/analytics";

/** Registra a visualização de uma página de kit (rota individual /kits/*). */
export function RastreamentoView({ kit }: { kit: string }) {
  useEffect(() => {
    registrarEvento("kit_pagina_view", { kit });
  }, [kit]);
  return null;
}
