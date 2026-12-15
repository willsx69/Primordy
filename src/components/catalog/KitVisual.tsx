"use client";

import { Prancha } from "@/components/ui/Prancha";
import { FotoKit } from "@/components/catalog/FotoKit";
import type { Kit } from "@/types/catalog";
import { cn } from "@/lib/utils";

interface KitVisualProps {
  kit: Kit;
  className?: string;
  /** Imagem acima da dobra → priorizar LCP. */
  prioridade?: boolean;
  sizes?: string;
}

/**
 * Vitrine do kit: fotografia real quando cadastrada em `src/data`,
 * prancha ilustrativa de arquivo quando não há imagem — nunca
 * inventa produto nem placeholder genérico de loja.
 */
export function KitVisual({
  kit,
  className,
  prioridade,
  sizes = "(min-width: 1280px) 22vw, (min-width: 640px) 45vw, 92vw",
}: KitVisualProps) {
  const imagem = kit.imagens?.[0];

  if (imagem) {
    return (
      <div
        className={cn(
          "relative aspect-[4/5] overflow-hidden border border-pedra/45 bg-osso",
          className,
        )}
      >
        <FotoKit
          src={imagem.src}
          alt={imagem.alt}
          sizes={sizes}
          prioridade={prioridade}
        />
      </div>
    );
  }

  return (
    <Prancha
      colecao={kit.colecao}
      codigo={kit.codigo}
      motivo={kit.motivo ?? "amonita"}
      legenda={kit.legenda}
      nome={kit.nome}
      className={className}
    />
  );
}
