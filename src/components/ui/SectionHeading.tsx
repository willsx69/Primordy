import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  /** Numeral de seção estilo arquivo, ex.: "II". */
  numero: string;
  /** Rótulo mono, ex.: "Catálogo de coleções". */
  rotulo: string;
  titulo: ReactNode;
  descricao?: ReactNode;
  /** Ação alinhada à direita (desktop). */
  acao?: ReactNode;
  className?: string;
}

/**
 * Cabeçalho editorial de seção: numeração romana + rótulo mono
 * + título serifado + respiro lateral.
 */
export function SectionHeading({
  numero,
  rotulo,
  titulo,
  descricao,
  acao,
  className,
}: SectionHeadingProps) {
  return (
    <header className={cn("flex flex-col gap-5", className)}>
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
        <Eyebrow className="min-w-0">{`Seção ${numero} — ${rotulo}`}</Eyebrow>
        <span
          aria-hidden="true"
          className="hidden h-px flex-1 bg-pedra/40 lg:block"
        />
        {acao && <div className="shrink-0">{acao}</div>}
      </div>
      <div className="flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between">
        <h2 className="max-w-xl font-display text-[34px] leading-[1.06] font-medium tracking-[-0.01em] text-ancestral sm:text-[44px]">
          {titulo}
        </h2>
        {descricao && (
          <p className="max-w-md text-[15px] leading-relaxed text-mineral/65">
            {descricao}
          </p>
        )}
      </div>
    </header>
  );
}
