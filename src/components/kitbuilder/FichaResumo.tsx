"use client";

import { useSyncExternalStore } from "react";
import { coresInstitucionais } from "@/data/formulario";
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
  /** Seleção única ("Outro" abre o campo livre). */
  tema: string;
  temaOutro: string;
  /** Múltipla escolha. */
  itens: string[];
  quantidade: string;
  /** Cor institucional (seleção única, opcional). */
  cor: string;
  /** Campo livre "Ou descreva" (opcional). */
  estilo: string;
}

interface FichaResumoProps {
  estado: EstadoFicha;
}

/**
 * Ficha de catalogação — resumo dinâmico da solicitação,
 * com visual de etiqueta de acervo (mono + campos datilografados).
 */
export function FichaResumo({ estado }: FichaResumoProps) {
  // Data do registro preenchida apenas no cliente (evita divergência de hidratação).
  const montado = useMontado();
  const data = montado
    ? new Date().toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      })
    : "";

  const qtdValida = /^\d+$/.test(estado.quantidade) && Number(estado.quantidade) > 0;
  const temaFicha =
    estado.tema === "Outro" && estado.temaOutro.trim()
      ? `Outro: ${estado.temaOutro.trim()}`
      : estado.tema;
  const corEscolhida = coresInstitucionais.find((c) => c.nome === estado.cor);

  const linhas: Array<{ rotulo: string; valor: string; preenchido: boolean }> = [
    { rotulo: "Nome", valor: estado.nome.trim(), preenchido: Boolean(estado.nome.trim()) },
    { rotulo: "Tema", valor: temaFicha, preenchido: Boolean(temaFicha) },
    {
      rotulo: "Itens",
      valor: estado.itens.join(", "),
      preenchido: estado.itens.length > 0,
    },
    {
      rotulo: "Quantidade",
      valor: qtdValida
        ? `${Number(estado.quantidade)} kit${Number(estado.quantidade) > 1 ? "s" : ""}`
        : "",
      preenchido: qtdValida,
    },
    {
      rotulo: "Cores / estilo",
      valor: [estado.cor, estado.estilo.trim()].filter(Boolean).join(", "),
      preenchido: Boolean(estado.cor || estado.estilo.trim()),
    },
    { rotulo: "Orçamento", valor: "A combinar", preenchido: true },
  ];

  return (
    <aside
      aria-label="Ficha de solicitação"
      aria-live="polite"
      className="border border-pedra/60 bg-osso p-1.5"
    >
      <div className="border border-pedra/40 p-4 sm:p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="catalogo text-pedra">Ficha de solicitação</p>
            <h2 className="mt-1 font-display text-[26px] leading-none text-ancestral">
              Monte seu arquivo
            </h2>
          </div>
          <div className="catalogo shrink-0 self-start border border-pedra/50 px-2 py-1 text-center text-pedra">
            Reg.
            <span className="block text-[13px] text-mineral/85">{data || "—"}</span>
          </div>
        </div>

        <dl className="mt-5">
          {linhas.map((linha) => (
            <div key={linha.rotulo} className="mb-3">
              <dt className="catalogo text-pedra">{linha.rotulo}</dt>
              {linha.rotulo === "Cores / estilo" && linha.preenchido && corEscolhida ? (
                <dd className="mt-0.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-b border-dashed border-pedra/50 pb-1.5 text-[16px] text-mineral [overflow-wrap:anywhere]">
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      aria-hidden="true"
                      className="size-4 rounded-full border border-mineral/25"
                      style={{ backgroundColor: corEscolhida.hex }}
                    />
                    {corEscolhida.nome}
                  </span>
                  {estado.estilo.trim() && <span>{estado.estilo.trim()}</span>}
                </dd>
              ) : (
                <dd
                  className={cn(
                    "mt-0.5 border-b border-dashed border-pedra/50 pb-1.5 text-[16px] [overflow-wrap:anywhere]",
                    linha.preenchido ? "text-mineral" : "text-mineral/80",
                  )}
                >
                  {linha.valor || "—"}
                </dd>
              )}
            </div>
          ))}
        </dl>

        {/* Nota + carimbo — microinteração de catalogação */}
        <div className="mt-5 flex items-center justify-between gap-4">
          <p className="max-w-[240px] text-[14px] leading-[1.6] text-mineral/85">
            Nada é enviado automaticamente — o WhatsApp abre com a ficha do
            formulário já escrita na conversa, sem checkout nem pagamento.
          </p>
          <span
            aria-hidden="true"
            className="hidden size-[86px] shrink-0 -rotate-12 place-items-center rounded-full border-2 border-pedra/40 text-center font-mono text-[9px] font-semibold uppercase leading-tight tracking-[0.14em] text-pedra/60 min-[820px]:grid"
          >
            Em catalogação
          </span>
        </div>
      </div>
    </aside>
  );
}
