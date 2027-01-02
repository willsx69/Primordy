import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface EyebrowProps {
  children: ReactNode;
  className?: string;
  /** Exibe um marcador (losango) antes do rótulo. */
  marcador?: boolean;
  /** Pinta o losango em âmbar (destaque pontual). */
  destaque?: boolean;
  /** Rótulo dourado sobre fundo escuro. */
  escura?: boolean;
}

/** Rótulo de catalogação em mono — etiquetas, códigos, seções. */
export function Eyebrow({ children, className, marcador, destaque, escura }: EyebrowProps) {
  return (
    <p className={cn("eyebrow flex items-center gap-2", escura && "text-dourado", className)}>
      {marcador && (
        <span
          aria-hidden="true"
          className={cn(
            "inline-block size-[7px] rotate-45 border",
            escura
              ? destaque
                ? "border-dourado bg-dourado/70"
                : "border-dourado bg-transparent"
              : destaque
                ? "border-ambar bg-ambar/70"
                : "border-pedra bg-transparent",
          )}
        />
      )}
      <span>{children}</span>
    </p>
  );
}
