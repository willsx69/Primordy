import { cn } from "@/lib/utils";
import type { Kit } from "@/types/catalog";
import { rotuloStatus, STATUS_PADRAO } from "@/types/catalog";

interface StatusBadgeProps {
  kit: Kit;
  className?: string;
}

const estilos = {
  disponivel: { ponto: "bg-fossil", texto: "text-fossil" },
  sob_consulta: { ponto: "bg-ambar", texto: "text-ancestral" },
  esgotado: { ponto: "bg-terracota", texto: "text-terracota" },
  em_breve: { ponto: "bg-pedra", texto: "text-mineral/70" },
} as const;

/** Indicador de disponibilidade — nunca inventa status. */
export function StatusBadge({ kit, className }: StatusBadgeProps) {
  const status = kit.status ?? STATUS_PADRAO;
  const { ponto, texto } = estilos[status];

  return (
    <span
      className={cn(
        "catalogo inline-flex items-center gap-1.5",
        texto,
        className,
      )}
    >
      <span aria-hidden="true" className={cn("size-1.5 rounded-full", ponto)} />
      {rotuloStatus(kit)}
    </span>
  );
}
