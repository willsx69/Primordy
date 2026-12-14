"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { KitVisual } from "@/components/catalog/KitVisual";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { WhatsAppIcon } from "@/components/ui/icons";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type { Colecao, Kit } from "@/types/catalog";
import { montarLinkWhatsApp, mensagemSolicitarKit } from "@/lib/whatsapp";

interface KitModalProps {
  kit: Kit;
  colecao: Colecao;
  aoFechar: () => void;
}

const SELETOR_FOCO =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Modal de detalhes do kit — acessível: role dialog, foco preso,
 * ESC fecha, foco retorna ao gatilho. Tela cheia no mobile.
 * Campos sem cadastro (composição, fotos, preço) são ocultados.
 */
export function KitModal({ kit, colecao, aoFechar }: KitModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const reduz = useReducedMotion();

  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;

    const anterior = document.activeElement as HTMLElement | null;
    const inicial = el.querySelector<HTMLElement>("[data-foco-inicial]");
    if (inicial) inicial.focus();
    else el.focus();

    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        aoFechar();
        return;
      }
      if (e.key !== "Tab") return;
      const focaveis = Array.from(el.querySelectorAll<HTMLElement>(SELETOR_FOCO));
      if (focaveis.length === 0) return;
      const primeiro = focaveis[0];
      const ultimo = focaveis[focaveis.length - 1];
      if (e.shiftKey && document.activeElement === primeiro) {
        e.preventDefault();
        ultimo.focus();
      } else if (!e.shiftKey && document.activeElement === ultimo) {
        e.preventDefault();
        primeiro.focus();
      }
    };

    document.addEventListener("keydown", aoTeclar);
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", aoTeclar);
      document.body.style.overflow = overflowAnterior;
      anterior?.focus();
    };
  }, [aoFechar]);

  const imagens = kit.imagens ?? [];
  const temGaleria = imagens.length > 1;
  const temComposicao = (kit.composicao?.length ?? 0) > 0;
  const whats = montarLinkWhatsApp(mensagemSolicitarKit(kit));

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-stretch justify-center md:items-center md:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduz ? 0 : 0.25 }}
    >
      {/* Fundo — fecha ao clique */}
      <button
        type="button"
        aria-label="Fechar detalhes do kit"
        onClick={aoFechar}
        className="absolute inset-0 cursor-default bg-mineral/55 backdrop-blur-[2px]"
        tabIndex={-1}
      />

      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="kit-modal-titulo"
        tabIndex={-1}
        initial={reduz ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reduz ? { opacity: 0 } : { opacity: 0, y: 10 }}
        transition={{ duration: reduz ? 0 : 0.28, ease: [0.22, 0.61, 0.36, 1] }}
        className="relative flex h-full w-full flex-col overflow-hidden bg-pergaminho shadow-[0_24px_70px_rgba(33,28,24,0.35)] md:h-auto md:max-h-[86vh] md:w-auto md:max-w-[920px] md:rounded-[4px] md:border md:border-pedra/50"
      >
        {/* Cabeçalho compacto */}
        <div className="flex shrink-0 items-center justify-between border-b border-pedra/40 px-5 py-3">
          <span className="catalogo text-pedra">
            {`${colecao.codigo} · Ficha ${kit.codigo}`}
          </span>
          <button
            type="button"
            onClick={aoFechar}
            data-foco-inicial
            aria-label="Fechar"
            className="-m-2 inline-flex size-10 items-center justify-center rounded-full text-mineral/60 transition-colors hover:bg-osso hover:text-terracota"
          >
            <X className="size-5" />
          </button>
        </div>

        <div className="grid min-h-0 flex-1 overflow-y-auto md:grid-cols-[minmax(0,340px)_1fr]">
          {/* Visual */}
          <div className="border-b border-pedra/40 p-5 md:border-b-0 md:border-r">
            {temGaleria ? (
              <Carousel
                opts={{ containScroll: "trimSnaps", loop: true }}
                className="w-full"
              >
                <CarouselContent>
                  {imagens.map((img, i) => (
                    <CarouselItem key={img.src + i}>
                      <div className="relative aspect-[4/5] overflow-hidden border border-pedra/45 bg-osso">
                        <Image
                          src={img.src}
                          alt={img.alt}
                          fill
                          sizes="(min-width: 768px) 340px, 92vw"
                          className="object-cover"
                        />
                      </div>
                      <p className="catalogo mt-2 text-center text-pedra">
                        {`${i + 1} / ${imagens.length}`}
                      </p>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="left-2 border-pedra/50 bg-pergaminho text-ancestral hover:bg-osso" />
                <CarouselNext className="right-2 border-pedra/50 bg-pergaminho text-ancestral hover:bg-osso" />
              </Carousel>
            ) : (
              <KitVisual kit={kit} sizes="(min-width: 768px) 340px, 92vw" />
            )}
          </div>

          {/* Conteúdo */}
          <div className="flex flex-col p-6 md:p-8">
            <span className="eyebrow">{colecao.titulo}</span>
            <h3
              id="kit-modal-titulo"
              className="mt-2 font-display text-[34px] leading-[1.05] font-medium text-ancestral md:text-[40px]"
            >
              {kit.nome}
            </h3>
            <p className="catalogo mt-2 text-pedra">
              {`Catalogado como ${kit.colecao} · Kit ${kit.codigo}`}
            </p>

            <div className="mt-6 space-y-5 text-[15px] leading-relaxed text-mineral/80">
              {kit.conceito && (
                <div>
                  <h4 className="catalogo mb-1.5 text-ancestral/70">Conceito</h4>
                  <p className="font-display text-[19px] italic leading-snug text-ancestral">
                    {kit.conceito}
                  </p>
                </div>
              )}

              {kit.descricao && (
                <div>
                  <h4 className="catalogo mb-1.5 text-ancestral/70">Sobre o arquivo</h4>
                  <p>{kit.descricao}</p>
                </div>
              )}

              {temComposicao && (
                <div>
                  <h4 className="catalogo mb-1.5 text-ancestral/70">Composição</h4>
                  <ul className="grid gap-1.5 sm:grid-cols-2">
                    {kit.composicao!.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-[9px] inline-block size-1.5 shrink-0 rotate-45 border border-pedra"
                        />
                        <span className="text-[14px]">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Ficha de disponibilidade / preço */}
            <dl className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-pedra/40 pt-5">
              <div>
                <dt className="catalogo text-pedra">Disponibilidade</dt>
                <dd className="mt-1">
                  <Tooltip>
                    <TooltipTrigger className="inline-flex cursor-help items-center rounded-[2px] underline decoration-dotted decoration-pedra/60 underline-offset-4">
                      <StatusBadge kit={kit} />
                    </TooltipTrigger>
                    <TooltipContent
                      side="bottom"
                      className="rounded-[3px] border border-ancestral/40 bg-mineral font-mono text-[10.5px] tracking-wider text-pergaminho"
                    >
                      Confirmado pela marca no atendimento — nada é exibido como
                      disponível sem aferição.
                    </TooltipContent>
                  </Tooltip>
                </dd>
              </div>
              {kit.preco && (
                <div>
                  <dt className="catalogo text-pedra">Investimento</dt>
                  <dd className="mt-1 font-display text-xl text-ancestral">
                    {kit.preco}
                  </dd>
                </div>
              )}
            </dl>

            <div className="mt-auto pt-7">
              <a
                href={whats}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-[3px] bg-fossil px-6 text-[12px] font-semibold uppercase tracking-[0.14em] text-osso transition-colors duration-200 hover:bg-[#3c4a30] sm:w-auto"
              >
                <WhatsAppIcon className="size-5" />
                Solicitar pelo WhatsApp
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
