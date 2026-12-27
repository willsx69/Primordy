"use client";

import { useState } from "react";
import Image from "next/image";
import { Esqueleto } from "@/components/ui/Esqueleto";
import { BLUR_DATA_URL } from "@/data/imagens-blur";
import { cn } from "@/lib/utils";

interface FotoKitProps {
  src: string;
  alt: string;
  sizes: string;
  /** Imagem acima da dobra → priorizar LCP. */
  prioridade?: boolean;
  className?: string;
}

/**
 * Fotografia do kit com esqueleto de catalogação até o carregamento.
 * A foto surge com um fade curto; se falhar, o esqueleto é retirado
 * e o fundo de osso do contêiner permanece.
 */
export function FotoKit({ src, alt, sizes, prioridade, className }: FotoKitProps) {
  const [pronta, setPronta] = useState(false);
  const blur = BLUR_DATA_URL[src];

  return (
    <div className={cn("relative h-full w-full", className)}>
      {!pronta && <Esqueleto className="absolute inset-0" />}
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={prioridade}
        placeholder={blur ? "blur" : "empty"}
        blurDataURL={blur}
        onLoad={() => setPronta(true)}
        onError={() => setPronta(true)}
        className={cn(
          "object-cover transition-opacity duration-500",
          pronta ? "opacity-100" : "opacity-0",
        )}
      />
    </div>
  );
}
