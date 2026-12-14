import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface EyebrowProps {
  children: ReactNode;
  className?: string;
  /** Exibe um marcador (losango) antes do rótulo. */
  marcador?: boolean;
  /** Pinta o losango em âmbar (destaque pontual). */
  destaque?: boolean;
}

/** Rótulo de catalogação em mono — etiquetas, códigos, seções. */
export function Eyebrow({ children, className, marcador, destaque }: EyebrowProps) {
  return (
    <p className={cn("eyebrow flex items-center gap-2", className)}>
      {marcador && (
        <span
          aria-hidden="true"
          className={cn(
            "inline-block size-[7px] rotate-45 border",
            destaque ? "border-ambar bg-ambar/70" : "border-pedra bg-transparent",
          )}
        />
      )}
      <span>{children}</span>
    </p>
  );
}
