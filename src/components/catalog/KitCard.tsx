"use client";

import { motion, useReducedMotion } from "motion/react";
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
      className="group flex h-full flex-col border border-pedra/40 bg-osso/60 p-3 transition-colors duration-200 hover:border-ancestral/45"
    >
      <div className="overflow-hidden">
        <div className="transition-transform duration-300 ease-out group-hover:scale-[1.02]">
          <KitVisual kit={kit} sizes="(min-width: 1280px) 23vw, (min-width: 640px) 46vw, 92vw" />
        </div>
      </div>

      <div className="flex flex-1 flex-col px-1 pb-1 pt-4">
        <div className="flex items-center justify-between gap-2">
          <Tooltip>
            <TooltipTrigger className="catalogo inline-flex cursor-help items-center gap-1 text-ambar underline decoration-pedra/40 decoration-dotted underline-offset-4">
              {`Kit ${kit.codigo}`}
            </TooltipTrigger>
            <TooltipContent
              side="top"
              className="max-w-56 rounded-[3px] border border-ancestral/40 bg-mineral font-mono text-[10.5px] tracking-wider text-pergaminho"
            >
              {`Ficha ${kit.codigo} do arquivo ${kit.colecao}`}
            </TooltipContent>
          </Tooltip>
          <StatusBadge kit={kit} />
        </div>

        <h3 className="mt-2 font-display text-[24px] leading-[1.08] font-medium text-ancestral">
          {kit.nome}
        </h3>

        {kit.descricao && (
          <p className="mt-2 line-clamp-3 text-[13.5px] leading-relaxed text-mineral/60">
            {kit.descricao}
          </p>
        )}

        <div className="mt-5 flex flex-col gap-2 pt-1">
          <button
            type="button"
            onClick={() => aoAbrir(kit)}
            aria-label={`Conhecer o kit ${kit.nome}`}
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[3px] bg-terracota px-4 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-osso transition-colors duration-200 hover:bg-[#8f411f] active:translate-y-px"
          >
            Conhecer kit
          </button>
          <a
            href={whats}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Consultar disponibilidade do kit ${kit.nome} pelo WhatsApp`}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[3px] border border-pedra/60 px-4 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-mineral/70 transition-colors duration-200 hover:border-fossil hover:text-fossil"
          >
            <WhatsAppIcon className="size-4" />
            Consultar disponibilidade
          </a>
        </div>
      </div>
    </motion.article>
  );
}
