import { GlifoPrimordy } from "@/components/ui/icons";
import { siteConfig } from "@/config/site.config";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  /** Tamanho compacto (header). */
  compacto?: boolean;
  /** Versão para fundos escuros — glifo dourado, tipo pergaminho. */
  escura?: boolean;
}

/**
 * Logotipo tipográfico provisório da PRIMORDY, composto em composição
 * fixa (proporções preservadas). Quando a marca fornecer o arquivo
 * oficial, substitua este bloco por um <Image> apontando para /logo.svg
 * mantendo `sizes`/proporção originais.
 */
export function Logo({ className, compacto = true, escura = false }: LogoProps) {
  return (
    <span
      className={cn(
        "flex select-none items-center gap-3 leading-none",
        className,
      )}
    >
      <GlifoPrimordy
        className={cn(
          "shrink-0",
          escura ? "text-dourado" : "text-terracota",
          compacto ? "size-[22px]" : "size-7",
        )}
      />
      <span className="flex flex-col">
        <span
          className={cn(
            "font-display font-semibold",
            escura ? "text-pergaminho" : "text-mineral",
            compacto ? "text-[17px] tracking-[0.34em]" : "text-2xl tracking-[0.34em]",
          )}
        >
          {siteConfig.marca.nome}
        </span>
        <span
          className={cn(
            "catalogo mt-[3px] text-[11px] tracking-[0.12em]",
            escura ? "text-pergaminho/85" : "text-mineral/80",
          )}
        >
          {siteConfig.marca.assinatura}
        </span>
      </span>
    </span>
  );
}
