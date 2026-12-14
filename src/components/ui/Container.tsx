import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  /** Largura máxima editorial. */
  tamanho?: "padrao" | "ampla";
}

/**
 * Contêiner com margens laterais de 20px no mobile (diretriz do briefing)
 * e respiro editorial no desktop.
 */
export function Container({
  children,
  className,
  as: Tag = "div",
  tamanho = "padrao",
}: ContainerProps) {
  return (
    <Tag
      className={cn(
        "mx-auto w-full px-5 sm:px-8 lg:px-10",
        tamanho === "ampla" ? "max-w-[1360px]" : "max-w-[1160px]",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
