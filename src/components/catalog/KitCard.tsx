"use client";

import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { KitVisual } from "@/components/catalog/KitVisual";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { WhatsAppIcon } from "@/components/ui/icons";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type { Kit } from "@/types/catalog";
import { montarLinkWhatsApp, mensagemDisponibilidade } from "@/lib/whatsapp";

interface KitCardProps {
  kit: Kit;
  /** Abre o modal de detalhes ("Conhecer kit"). */
  aoAbrir: (kit: Kit) => void;
}

export function KitCard({ kit, aoAbrir }: KitCardProps) {
  const reduz = useReducedMotion();
  const whats = montarLinkWhatsApp(mensagemDisponibilidade(kit));

  return (
    <motion.article
      whileHover={reduz ? undefined : { y: -4 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="group/card flex h-full w-full flex-col border border-pedra/40 bg-osso/60 p-2.5 transition-colors duration-200 hover:border-ancestral/45 sm:p-3"
    >
      {/* Imagem clicável — abre o modal da ficha */}
      <button
        type="button"
        onClick={() => aoAbrir(kit)}
        aria-label={`Abrir a ficha do kit ${kit.nome}`}
        className="block w-full overflow-hidden rounded-[2px] focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        <div className="transition-transform duration-300 ease-out group-hover/card:scale-[1.02]">
          <KitVisual
            kit={kit}
            sizes="(min-width: 1280px) 23vw, (min-width: 1024px) 31vw, (min-width: 640px) 46vw, 45vw"
          />
        </div>
      </button>

      <div className="flex flex-1 flex-col px-0.5 pb-0.5 pt-3 sm:px-1 sm:pt-4">
        <div className="flex items-center justify-between gap-2">
          <Tooltip>
            <TooltipTrigger className="catalogo inline-flex min-h-[32px] cursor-help items-center gap-1 rounded-[2px] text-ambar underline decoration-pedra/40 decoration-dotted underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2">
              {`Kit ${kit.codigo}`}
            </TooltipTrigger>
            <TooltipContent
              side="top"
              className="max-w-56 rounded-[3px] border border-ancestral/40 bg-mineral font-mono text-[10.5px] tracking-wider text-pergaminho"
            >
              {`Ficha ${kit.codigo} do arquivo ${kit.colecao}`}
            </TooltipContent>
          </Tooltip>
          <StatusBadge kit={kit} className="shrink-0" />
        </div>

        {/* Título — link para a página indexável da ficha */}
        <h3 className="mt-2 font-display text-[19px] leading-[1.08] font-medium text-ancestral sm:text-[24px]">
          <Link
            href={`/kits/${kit.slug}`}
            className="rounded-[2px] transition-colors hover:text-terracota focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            {kit.nome}
          </Link>
        </h3>

        {kit.descricao && (
          <p className="mt-2 hidden text-[13.5px] leading-relaxed text-mineral/60 line-clamp-3 sm:block">
            {kit.descricao}
          </p>
        )}

        {/* Ações ancoradas na base — altura uniforme no grid */}
        <div className="mt-auto flex flex-col gap-2 pt-4">
          <button
            type="button"
            onClick={() => aoAbrir(kit)}
            aria-label={`Conhecer o kit ${kit.nome}`}
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[3px] bg-terracota px-3 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-osso transition-colors duration-200 hover:bg-[#7d3a1f] focus-visible:outline-2 focus-visible:outline-offset-2 active:translate-y-px sm:px-4 sm:text-[11.5px] sm:tracking-[0.14em]"
          >
            Conhecer kit
          </button>
          <a
            href={whats}
            target="_blank"
            rel="noopener noreferrer"
            data-whats-cta="card"
            aria-label={`Consultar disponibilidade do kit ${kit.nome} pelo WhatsApp`}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[3px] border border-pedra/60 px-3 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-mineral/75 transition-colors duration-200 hover:border-fossil hover:text-fossil focus-visible:outline-2 focus-visible:outline-offset-2 sm:px-4 sm:text-[11.5px] sm:tracking-[0.14em]"
          >
            <WhatsAppIcon className="size-4 shrink-0" />
            Consultar
          </a>
        </div>
      </div>
    </motion.article>
  );
}
