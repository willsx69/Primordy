import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

export type VarianteBotao =
  | "primario" // terracota — CTA principal em fundo claro
  | "secundario" // contorno ancestral — secundário
  | "whatsapp" // verde fóssil — atendimento (ícone à esquerda)
  | "dourado"; // dourado — CTA sobre fundo escuro

interface BaseProps {
  children: ReactNode;
  variante?: VarianteBotao;
  /** Seta à direita — apenas em botões que levam a outra página/seção. */
  seta?: boolean;
  larguraTotal?: boolean;
  className?: string;
}

/*
 * Movimento em 200ms: hover eleva 3px com sombra suave (a seta anda 5px);
 * clique assenta e encolhe a 95%. O `hover:` do Tailwind v4 já só vale em
 * aparelhos com mouse (@media (hover: hover)); com prefers-reduced-motion os
 * transforms/sombras são suprimidos (motion-safe) e sobra apenas a troca de
 * cor, que segue o `transition-all`.
 */
const base = cn(
  "group/botao inline-flex min-h-[48px] items-center justify-center gap-2.5",
  "whitespace-nowrap rounded-full bg-transparent px-7 text-[16px] font-semibold",
  "select-none transition-all duration-200",
  "motion-safe:hover:-translate-y-[3px] motion-safe:hover:shadow-[0_10px_24px_rgba(26,21,18,0.22)]",
  "motion-safe:active:translate-y-0 motion-safe:active:scale-95",
  "focus-visible:outline-3 focus-visible:outline-offset-3",
  "disabled:cursor-not-allowed disabled:opacity-55",
);

const variantes: Record<VarianteBotao, string> = {
  primario:
    "bg-terracota text-pergaminho hover:bg-ancestral focus-visible:outline-ambar",
  secundario:
    "border-2 border-ancestral text-ancestral hover:bg-ancestral hover:text-pergaminho focus-visible:outline-ambar",
  whatsapp:
    "bg-fossil text-pergaminho hover:bg-[#2b3b22] focus-visible:outline-ambar",
  dourado:
    "bg-dourado text-mineral hover:bg-pergaminho focus-visible:outline-pergaminho",
};

function corpo({
  children,
  variante,
  seta,
}: BaseProps): ReactNode {
  return (
    <>
      {variante === "whatsapp" && (
        <WhatsAppIcon className="size-[18px] shrink-0" aria-hidden="true" />
      )}
      {children}
      {seta && (
        <ArrowRight
          className="size-[18px] shrink-0 transition-transform duration-200 motion-safe:group-hover/botao:translate-x-[5px]"
          aria-hidden="true"
        />
      )}
    </>
  );
}

function classesBotao({ variante, larguraTotal, className }: BaseProps): string {
  return cn(
    base,
    variantes[variante ?? "primario"],
    larguraTotal && "w-full",
    className,
  );
}

type BotaoLinkProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
type BotaoButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

export function Botao(props: BotaoLinkProps | BotaoButtonProps) {
  const { children, variante, seta, larguraTotal, className, ...rest } = props;
  const classes = classesBotao({
    children,
    variante,
    seta,
    larguraTotal,
    className,
  });

  if ("href" in props && props.href !== undefined) {
    const { href, ...anchorRest } = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a className={classes} href={href} {...anchorRest}>
        {corpo({ children, variante, seta })}
      </a>
    );
  }

  return (
    <button
      className={classes}
      type={(rest as ButtonHTMLAttributes<HTMLButtonElement>).type ?? "button"}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {corpo({ children, variante, seta })}
    </button>
  );
}
