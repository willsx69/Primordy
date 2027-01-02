"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { Botao } from "@/components/ui/Botao";
import { KitVisual } from "@/components/catalog/KitVisual";
import type { Kit } from "@/types/catalog";
import { formatarPreco } from "@/lib/precio";
import { montarLinkWhatsApp, mensagemPedirKit } from "@/lib/whatsapp";

interface CartaoKitProps {
  kit: Kit;
  /** Primeira fileira da vitrine → carregar antes. */
  prioridade?: boolean;
}

/**
 * Cartão de kit — ficha resumida com preço "a partir de" e dois caminhos:
 * a página indexável do kit e o pedido direto pelo WhatsApp.
 */
export function CartaoKit({ kit, prioridade }: CartaoKitProps) {
  const reduz = useReducedMotion();
  const whats = montarLinkWhatsApp(mensagemPedirKit(kit.nome));
  const temPreco = kit.precoAPartirDe !== null && kit.precoAPartirDe !== undefined;

  return (
    <motion.article
      whileHover={reduz ? undefined : { y: -4 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="group/card flex h-full w-full flex-col overflow-hidden rounded-2xl border border-pedra/40 bg-[#fffdf7] transition-colors duration-200 hover:border-ancestral/50"
    >
      {/* Imagem — mesma navegação do "Conhecer kit" (sem foco duplicado) */}
      <Link
        href={`/kits/${kit.slug}`}
        tabIndex={-1}
        aria-hidden="true"
        className="block overflow-hidden bg-osso"
      >
        <div className="transition-transform duration-300 ease-out group-hover/card:scale-[1.04]">
          <KitVisual
            kit={kit}
            prioridade={prioridade}
            aspecto="aspect-[1/1.08]"
            sizes="(min-width: 768px) 30vw, 45vw"
          />
        </div>
      </Link>

      <div className="flex flex-1 flex-col px-3 pb-3.5 pt-2.5 sm:px-4.5 sm:pt-3">
        <h3 className="font-display text-[21px] leading-[1.08] text-ancestral sm:text-[26px]">
          <Link
            href={`/kits/${kit.slug}`}
            className="inline-block rounded-[2px] transition-colors hover:text-terracota focus-visible:outline-3 focus-visible:outline-offset-3"
          >
            {kit.nome}
          </Link>
        </h3>

        {kit.descricao && (
          <p className="mt-1.5 text-[15px] leading-[1.4] text-mineral/85 sm:text-[16px]">
            {kit.descricao}
          </p>
        )}

        {/* Preço — "A partir de" + valor; null => "Sob consulta" */}
        <p className="my-3 mt-auto pt-3">
          {temPreco ? (
            <>
              <small className="block text-[15px] leading-[1.2] text-pedra">
                A partir de
              </small>
              <span className="text-[19px] font-semibold text-terracota sm:text-[23px]">
                {formatarPreco(kit.precoAPartirDe!)}
              </span>
            </>
          ) : (
            <span className="text-[19px] font-semibold text-pedra sm:text-[23px]">
              Sob consulta
            </span>
          )}
        </p>

        <div className="flex flex-col gap-2">
          <Botao
            href={`/kits/${kit.slug}`}
            variante="primario"
            aria-label={`Conhecer o kit ${kit.nome}`}
            larguraTotal
            className="max-sm:min-h-[46px] max-sm:px-2 max-sm:text-[15px] sm:px-6"
          >
            Conhecer kit
          </Botao>
          <Botao
            href={whats}
            target="_blank"
            rel="noopener noreferrer"
            data-whats-cta="card"
            aria-label={`Pedir o kit ${kit.nome} no WhatsApp`}
            variante="secundario"
            larguraTotal
            className="max-sm:min-h-[46px] max-sm:px-2 max-sm:text-[15px] sm:px-6"
          >
            Pedir no WhatsApp
          </Botao>
        </div>
      </div>
    </motion.article>
  );
}
