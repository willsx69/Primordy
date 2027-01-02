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
  /** Cabeçalho sobre fundo escuro — títulos pergaminho, rótulos dourado. */
  escura?: boolean;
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
  escura,
  className,
}: SectionHeadingProps) {
  return (
    <header className={cn("flex flex-col gap-5", className)}>
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
        <Eyebrow escura={escura} className="min-w-0">{`Seção ${numero} — ${rotulo}`}</Eyebrow>
        <span
          aria-hidden="true"
          className={cn(
            "hidden h-px flex-1 lg:block",
            escura ? "bg-pergaminho/25" : "bg-pedra/40",
          )}
        />
        {acao && <div className="shrink-0">{acao}</div>}
      </div>
      <div className="flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between">
        <h2
          className={cn(
            "max-w-xl font-display text-[34px] leading-[1.06] font-semibold tracking-[-0.01em] sm:text-[44px]",
            escura ? "text-pergaminho" : "text-ancestral",
          )}
        >
          {titulo}
        </h2>
        {descricao && (
          <p
            className={cn(
              "max-w-md text-[17px] leading-[1.6]",
              escura ? "text-pergaminho/85" : "text-mineral/85",
            )}
          >
            {descricao}
          </p>
        )}
      </div>
    </header>
  );
}
