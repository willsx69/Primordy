"use client";

import { useSyncExternalStore } from "react";
import { coresInstitucionais } from "@/data/formulario";
import { siteConfig } from "@/config/site.config";
import { cn } from "@/lib/utils";

/** true somente no cliente — evita divergência de hidratação e cálculos no prerender. */
function useMontado(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

export interface EstadoFicha {
  nome: string;
  tema: string;
  tipo: string;
  itens: string[];
  quantidade: string;
  cores: string[];
  coresTexto: string;
  orcamento: string;
}

interface FichaResumoProps {
  estado: EstadoFicha;
  prontaEnvio: boolean;
}

/**
 * Ficha de catalogação — resumo dinâmico da solicitação,
 * com visual de etiqueta de acervo (mono + campos datilografados).
 */
export function FichaResumo({ estado, prontaEnvio }: FichaResumoProps) {
  // Data do registro preenchida apenas no cliente (evita divergência de hidratação).
  const montado = useMontado();
  const data = montado
    ? new Date().toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      })
    : "";

  const coresConhecidas = estado.cores
    .map((nome) => coresInstitucionais.find((c) => c.nome === nome))
    .filter((c): c is (typeof coresInstitucionais)[number] => Boolean(c));

  const linhas: Array<{ rotulo: string; valor: string; preenchido: boolean }> = [
    {
      rotulo: "Cliente",
      valor: estado.nome || "—",
      preenchido: Boolean(estado.nome.trim()),
    },
    {
      rotulo: "Tema",
      valor: estado.tema || "—",
      preenchido: Boolean(estado.tema),
    },
    {
      rotulo: "Tipo",
      valor: estado.tipo || "A definir",
      preenchido: Boolean(estado.tipo),
    },
    {
      rotulo: "Itens",
      valor: estado.itens.length ? estado.itens.join(", ") : "—",
      preenchido: estado.itens.length > 0,
    },
    {
      rotulo: "Quantidade",
      valor:
        estado.quantidade && estado.quantidade !== "0"
          ? `${estado.quantidade} kit${Number(estado.quantidade) > 1 ? "s" : ""}`
          : "—",
      preenchido: Number(estado.quantidade) > 0,
    },
  ];

  return (
    <aside
      aria-label="Resumo da solicitação"
      aria-live="polite"
      className="relative border border-pedra/50 bg-osso/70 p-5 sm:p-6"
    >
      {/* Moldura interna fina, estilo etiqueta de museu */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-[6px] border border-pedra/30"
      />

      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="catalogo text-pedra">Ficha de solicitação</p>
            <h3 className="mt-1 font-display text-[26px] leading-none text-ancestral">
              Monte seu arquivo
            </h3>
          </div>
          <div className="catalogo shrink-0 border border-pedra/50 px-2 py-1 text-center text-pedra">
            REG.
            <span className="block text-[11px] text-mineral/70">{data || "—"}</span>
          </div>
        </div>

        <dl className="mt-5 space-y-3">
          {linhas.map((linha) => (
            <div key={linha.rotulo}>
              <dt className="catalogo text-pedra">{linha.rotulo}</dt>
              <dd
                className={cn(
                  "mt-0.5 border-b border-dashed border-pedra/50 pb-1.5 text-[14px]",
                  linha.preenchido ? "text-mineral" : "text-mineral/35",
                )}
              >
                {linha.valor}
              </dd>
            </div>
          ))}

          {/* Paleta escolhida — swatches */}
          <div>
            <dt className="catalogo text-pedra">Cores / estilo</dt>
            <dd className="mt-2 flex flex-wrap items-center gap-2 border-b border-dashed border-pedra/50 pb-2">
              {coresConhecidas.length === 0 && !estado.coresTexto.trim() ? (
                <span className="text-[14px] text-mineral/35">—</span>
              ) : (
                <>
                  {coresConhecidas.map((c) => (
                    <span
                      key={c.nome}
                      title={c.nome}
                      className="inline-flex items-center gap-1.5"
                    >
                      <span
                        aria-hidden="true"
                        className="size-4 rounded-full border border-mineral/25"
                        style={{ backgroundColor: c.hex }}
                      />
                      <span className="text-[12px] text-mineral/70">{c.nome}</span>
                    </span>
                  ))}
                  {estado.coresTexto.trim() && (
                    <span className="text-[13px] italic text-mineral/70">
                      “{estado.coresTexto.trim()}”
                    </span>
                  )}
                </>
              )}
            </dd>
          </div>

          <div>
            <dt className="catalogo text-pedra">Orçamento</dt>
            <dd className="mt-0.5 border-b border-dashed border-pedra/50 pb-1.5 text-[14px] text-mineral">
              {estado.orcamento ||
                (siteConfig.faixasDeOrcamento.length === 0
                  ? "A combinar"
                  : "—")}
            </dd>
          </div>
        </dl>

        {/* Carimbo de prontidão — microinteração de catalogação */}
        <div className="mt-5 flex items-center justify-between gap-4">
          <p className="max-w-[240px] text-[12px] leading-relaxed text-mineral/55">
            Nada é enviado automaticamente — a ficha é copiada para ser colada
            no WhatsApp, com a URL da conversa limpa, sem checkout nem pagamento.
          </p>
          <span
            aria-hidden="true"
            className={cn(
              "grid size-[86px] shrink-0 -rotate-12 place-items-center rounded-full border-2 text-center font-mono text-[9px] font-semibold uppercase leading-tight tracking-[0.14em] transition-all duration-300",
              prontaEnvio
                ? "border-fossil/70 text-fossil"
                : "border-pedra/40 text-pedra/60",
            )}
          >
            {prontaEnvio ? "Ficha pronta" : "Em catalogação"}
          </span>
        </div>
      </div>
    </aside>
  );
}
