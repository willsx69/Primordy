"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

/**
 * Seletor em abas do /catalogo — troca o conteúdo da página (Kits ⇄ Serviços)
 * em vez de rolar.
 *
 * - ARIA: tablist/tab/tabpanel, aria-selected, navegação por setas (roving).
 * - Estado na URL: /catalogo (kits) e /catalogo?ver=servicos; #servicos também
 *   abre em serviços. pushState + popstate/hashchange => o botão Voltar funciona.
 * - Os dois painéis são SEMPRE renderizados (o inativo só recebe `hidden`),
 *   então todo o conteúdo (serviços e preços) permanece no HTML gerado.
 * - Fade de 150ms apenas nos cartões (animate-in no <ul> de cada painel,
 *   reiniciado quando o painel volta de `hidden` para exibido), desativado
 *   com prefers-reduced-motion.
 * - O seletor fica acima dos painéis e nenhuma troca move a rolagem; as
 *   barras de controle das duas abas usam grade de linhas idêntica
 *   (20/46/24px), então os cartões começam no mesmo pixel nas duas abas.
 */
type Aba = "kits" | "servicos";
const ORDEM: Aba[] = ["kits", "servicos"];

function lerAba(): Aba {
  const p = new URLSearchParams(window.location.search);
  if (p.get("ver") === "servicos") return "servicos";
  if (window.location.hash === "#servicos") return "servicos";
  return "kits";
}

function urlDaAba(v: Aba): string {
  const p = new URLSearchParams(window.location.search);
  p.delete("ver");
  if (v === "servicos") p.set("ver", "servicos");
  const q = p.toString();
  return `/catalogo${q ? `?${q}` : ""}`;
}

interface AbasCatalogoProps {
  totalKits: number;
  totalServicos: number;
  painelKits: ReactNode;
  painelServicos: ReactNode;
}

export function AbasCatalogo({
  totalKits,
  totalServicos,
  painelKits,
  painelServicos,
}: AbasCatalogoProps) {
  const [aba, setAba] = useState<Aba>("kits");
  const botoes = {
    kits: useRef<HTMLButtonElement>(null),
    servicos: useRef<HTMLButtonElement>(null),
  };

  // Espelha a aba na URL (back/forward e deep-link ?ver=/#servicos).
  useEffect(() => {
    const sincronizar = () => setAba(lerAba());
    sincronizar();
    window.addEventListener("popstate", sincronizar);
    window.addEventListener("hashchange", sincronizar);
    return () => {
      window.removeEventListener("popstate", sincronizar);
      window.removeEventListener("hashchange", sincronizar);
    };
  }, []);

  // Troca de conteúdo apenas — a rolagem nunca é movida programaticamente.
  const trocar = (v: Aba) => {
    setAba(v);
    window.history.pushState(null, "", urlDaAba(v));
  };

  const onKeyDown = (e: React.KeyboardEvent, atual: Aba) => {
    const dir =
      e.key === "ArrowRight" || e.key === "ArrowDown"
        ? 1
        : e.key === "ArrowLeft" || e.key === "ArrowUp"
          ? -1
          : 0;
    if (!dir) return;
    e.preventDefault();
    const prox =
      ORDEM[(ORDEM.indexOf(atual) + dir + ORDEM.length) % ORDEM.length];
    trocar(prox);
    botoes[prox].current?.focus();
  };

  const tab = (v: Aba, rotulo: string, total: number) => {
    const selecionada = aba === v;
    return (
      <button
        ref={botoes[v]}
        type="button"
        role="tab"
        id={`tab-${v}`}
        aria-selected={selecionada}
        aria-controls={`painel-${v}`}
        tabIndex={selecionada ? 0 : -1}
        onClick={() => trocar(v)}
        onKeyDown={(e) => onKeyDown(e, v)}
        className={cn(
          "inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full px-3.5 whitespace-nowrap font-semibold transition-colors duration-200 focus-visible:outline-3 focus-visible:outline-offset-3",
          "text-[13.5px] min-[380px]:text-[15px] sm:text-[16px] min-[480px]:flex-none min-[480px]:px-5",
          selecionada
            ? "bg-ancestral text-pergaminho"
            : "cursor-pointer text-ancestral hover:bg-pergaminho/70",
        )}
      >
        {rotulo}
        <span
          className={cn(
            "text-[14px] font-medium tabular-nums",
            selecionada ? "text-pergaminho/80" : "text-pedra",
          )}
        >
          {total}
        </span>
      </button>
    );
  };

  return (
    <div>
      <Container tamanho="ampla">
        {/* Mesma posição do seletor nas duas abas; largura total só <480px */}
        <div
          role="tablist"
          aria-label="Seções do catálogo"
          className="flex w-full gap-1.5 rounded-full bg-osso p-1.5 min-[480px]:w-fit"
        >
          {tab("kits", "Kits prontos", totalKits)}
          {tab("servicos", "Serviços e preços", totalServicos)}
        </div>
      </Container>

      <div
        role="tabpanel"
        id="painel-kits"
        aria-labelledby="tab-kits"
        hidden={aba !== "kits"}
        className="pb-14 lg:pb-16"
      >
        {painelKits}
      </div>
      <div
        role="tabpanel"
        id="painel-servicos"
        aria-labelledby="tab-servicos"
        hidden={aba !== "servicos"}
        className="pb-14 lg:pb-16"
      >
        {painelServicos}
      </div>
    </div>
  );
}
