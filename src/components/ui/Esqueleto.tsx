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
