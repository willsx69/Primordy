import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type VarianteBotao =
  | "primario" // terracota — CTA principal
  | "fossil" // verde fóssil — WhatsApp
  | "contorno" // secundário editorial
  | "fantasma"; // discreto / texto

type Tamanho = "sm" | "md" | "lg";

interface BaseProps {
  children: ReactNode;
  variante?: VarianteBotao;
  tamanho?: Tamanho;
  larguraTotal?: boolean;
  className?: string;
}

const base =
  "group inline-flex items-center justify-center gap-2 rounded-[3px] font-semibold uppercase tracking-[0.14em] transition-all duration-200 select-none min-h-[44px] focus-visible:outline-2";

const variantes: Record<VarianteBotao, string> = {
  primario:
    "bg-terracota text-osso hover:bg-[#8f411f] active:translate-y-px shadow-[0_1px_0_rgba(33,28,24,0.18)]",
  fossil:
    "bg-fossil text-osso hover:bg-[#3c4a30] active:translate-y-px shadow-[0_1px_0_rgba(33,28,24,0.18)]",
  contorno:
    "border border-pedra/70 text-mineral hover:border-terracota hover:text-terracota bg-transparent",
  fantasma: "text-ancestral hover:text-terracota bg-transparent min-h-[40px]",
};

const tamanhos: Record<Tamanho, string> = {
  sm: "px-4 text-[11px] min-h-[40px]",
  md: "px-5 text-[12px]",
  lg: "px-7 text-[13px] min-h-[50px]",
};

function classesBotao({
  variante = "primario",
  tamanho = "md",
  larguraTotal,
  className,
}: BaseProps): string {
  return cn(
    base,
    variantes[variante],
    tamanhos[tamanho],
    larguraTotal && "w-full",
    className,
  );
}

type BotaoLinkProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
type BotaoButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

export function Botao(props: BotaoLinkProps | BotaoButtonProps) {
  const {
    children,
    variante,
    tamanho,
    larguraTotal,
    className,
    ...rest
  } = props;
  const classes = classesBotao({ children, variante, tamanho, larguraTotal, className });

  if ("href" in props && props.href !== undefined) {
    const { href, ...anchorRest } = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a className={classes} href={href} {...anchorRest}>
        {children}
      </a>
    );
  }

  return (
    <button
      className={classes}
      type={(rest as ButtonHTMLAttributes<HTMLButtonElement>).type ?? "button"}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
}
