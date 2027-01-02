"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { CartaoKit } from "@/components/catalog/CartaoKit";
import { todosKits } from "@/data/catalog";
import { temas } from "@/data/formulario";
import { registrarEvento } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const TODOS = "todos";

/**
 * Grade completa de kits com filtro por tema sincronizado à URL (?tema=),
 * exibida em /catalogo.
 *
 * O filtro é um aprofundamento progressivo: sem JavaScript o servidor
 * pré-renderiza todos os kits (bom para SEO); após a hidratação o ?tema=
 * da URL é relido e os cliques usam history.replaceState — nada depende
 * de useSearchParams, que sob PPR deixaria a grade de fora do HTML.
 */
export function CatalogoKits() {
  const [filtro, setFiltro] = useState<string>(TODOS);

  // Lê o ?tema= inicial no cliente (URLs profundas compartilháveis).
  useEffect(() => {
    const tema = new URLSearchParams(window.location.search).get("tema");
    if (tema && temas.some((t) => t.valor === tema)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFiltro(tema);
    }
  }, []);

  const aplicarFiltro = (valor: string) => {
    if (valor === filtro) return;
    setFiltro(valor);
    registrarEvento("filtro_tema", { tema: valor });
    const params = new URLSearchParams(window.location.search);
    if (valor === TODOS) params.delete("tema");
    else params.set("tema", valor);
    const consulta = params.size ? `?${params}` : "";
    window.history.replaceState(null, "", `${window.location.pathname}${consulta}`);
  };

  const kitsVisiveis = useMemo(
    () =>
      filtro === TODOS
        ? todosKits
        : todosKits.filter((k) => k.temas?.includes(filtro)),
    [filtro],
  );

  // Celular: o filtro ativo fica sempre visível na rolagem lateral.
  const filtrosRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.innerWidth >= 768) return;
    filtrosRef.current
      ?.querySelector('[aria-pressed="true"]')
      ?.scrollIntoView({
        behavior: "smooth",
        inline: "nearest",
        block: "nearest",
      });
  }, [filtro]);

  const opcoes: Array<{ value: string; rotulo: string }> = [
    { value: TODOS, rotulo: "Todos" },
    ...temas
      .filter((t) => t.valor !== "Outro")
      .map((t) => ({ value: t.valor, rotulo: t.rotulo })),
  ];

  return (
    <section id="kits" aria-label="Kits disponíveis" className="scroll-mt-24">
      <Container tamanho="ampla">
        {/*
          Barra de controle em 3 linhas de altura fixa (rótulo / chips /
          contagem). O painel de serviços replica exatamente esta grade,
          garantindo que os cartões comecem no mesmo pixel nas duas abas.
        */}
        <div className="mt-6 grid grid-rows-[20px_46px_24px] gap-y-3">
          <p className="catalogo flex items-center text-pedra">
            Filtrar por tema
          </p>
          {/* Chips — uma linha rolável em qualquer largura (altura constante) */}
          <div
            ref={filtrosRef}
            role="group"
            aria-label="Filtrar kits por tema"
            className="no-scrollbar -mx-5 flex items-center gap-2.5 overflow-x-auto px-5 sm:-mx-8 sm:px-8"
          >
            {opcoes.map((opcao) => {
              const ativo = filtro === opcao.value;
              return (
                <button
                  key={opcao.value}
                  type="button"
                  aria-pressed={ativo}
                  onClick={() => aplicarFiltro(opcao.value)}
                  className={cn(
                    "inline-flex h-[46px] shrink-0 snap-start items-center rounded-full border-[1.5px] px-5 text-[16px] font-semibold transition-colors duration-200 focus-visible:outline-3 focus-visible:outline-offset-3",
                    ativo
                      ? "border-terracota bg-terracota text-pergaminho"
                      : "cursor-pointer border-pedra/60 text-mineral hover:bg-osso",
                  )}
                >
                  {opcao.rotulo}
                </button>
              );
            })}
          </div>
          <p
            role="status"
            aria-live="polite"
            className="flex items-center text-[16px] leading-[24px] text-pedra"
          >
            {kitsVisiveis.length}{" "}
            {kitsVisiveis.length === 1 ? "kit" : "kits"}
            {filtro !== TODOS && ` em ${filtro}`}
          </p>
        </div>

        {/* Grade — 2 colunas no celular, 3 de 768px em diante (mesma da aba serviços) */}
        <ul className="mt-3 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 motion-safe:animate-in motion-safe:fade-in motion-safe:duration-150">
          {kitsVisiveis.map((kit, i) => (
            <li key={kit.codigo} className="flex min-w-0">
              <div className="flex w-full">
                <CartaoKit kit={kit} prioridade={i < 4} />
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
