import { cn } from "@/lib/utils";

interface EsqueletoProps {
  className?: string;
}

/**
 * Bloco de espera com a varredura de "catalogação" (globals.css).
 * Decorativo: sempre aria-hidden — o conteúdo real deve ser anunciado
 * por quem o consome (ex.: alt da imagem quando chegar).
 */
export function Esqueleto({ className }: EsqueletoProps) {
  return <span aria-hidden="true" className={cn("esqueleto block", className)} />;
}

/** Par de linhas de texto simuladas — para títulos/descrições em espera. */
export function EsqueletoTexto({
  linhas = 2,
  className,
}: EsqueletoProps & { linhas?: number }) {
  return (
    <span aria-hidden="true" className={cn("block space-y-2", className)}>
      {Array.from({ length: linhas }, (_, i) => (
        <Esqueleto
          key={i}
          className={cn("h-3 rounded-[2px]", i === linhas - 1 && linhas > 1 && "w-3/4")}
        />
      ))}
    </span>
  );
}
