"use client";

import { useMemo, useState } from "react";
import { AnimatePresence } from "motion/react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { KitCard } from "@/components/catalog/KitCard";
import { KitModal } from "@/components/catalog/KitModal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { colecoes } from "@/data/catalog";
import { temas } from "@/data/formulario";
import type { Kit } from "@/types/catalog";

/** Nº romanos por índice de coleção (COL. 01 → I). */
const ROMANOS = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

const TODOS = "todos";

/** Opções do filtro — temas cadastráveis + "Todos"; "Outro" é do formulário. */
const opcoesFiltro: Array<{ value: string; rotulo: string }> = [
  { value: TODOS, rotulo: "Todos os arquivos" },
  ...temas
    .filter((t) => t.valor !== "Outro")
    .map((t) => ({ value: t.valor, rotulo: t.rotulo })),
];

/**
 * Catálogo de coleções — lê `src/data/catalog.ts`.
 * Adicionar uma coleção nova não exige alterar este componente;
 * o filtro por tema (Tabs) é derivado dos dados (`kit.temas`).
 */
export function CatalogoColecoes() {
  const [aberto, setAberto] = useState<{ kit: Kit; idxColecao: number } | null>(
    null,
  );
  const [filtro, setFiltro] = useState<string>(TODOS);

  const colecoesFiltradas = useMemo(
    () =>
      colecoes.map((colecao) => ({
        colecao,
        kits:
          filtro === TODOS
            ? colecao.kits
            : colecao.kits.filter((k) => k.temas?.includes(filtro)),
      })),
    [filtro],
  );

  const totalVisivel = colecoesFiltradas.reduce(
    (soma, c) => soma + c.kits.length,
    0,
  );

  return (
    <section
      id="colecoes"
      aria-label="Catálogo de coleções"
      className="mt-16 scroll-mt-24 lg:mt-32"
    >
      <Container tamanho="ampla">
        <SectionHeading
          numero="I"
          rotulo="Catálogo de coleções"
          titulo={
            <>
              Os arquivos <span className="italic">estão abertos.</span>
            </>
          }
          descricao="Cada kit é uma gaveta do arquivo — catalogada, datada e pronta para ser explorada. Consulte a disponibilidade de qualquer peça pelo WhatsApp."
        />

        {/* Filtro por tema — Tabs (shadcn/Base UI) */}
        <Tabs
          value={filtro}
          onValueChange={(v) => setFiltro(String(v))}
          className="mt-10"
        >
          <TabsList
            variant="line"
            aria-label="Filtrar kits por tema"
            className="no-scrollbar h-auto w-full flex-wrap justify-start gap-1 rounded-none border-b border-pedra/40 bg-transparent p-0 group-data-horizontal/tabs:h-auto"
          >
            {opcoesFiltro.map((opcao) => (
              <TabsTrigger
                key={opcao.value}
                value={opcao.value}
                className="catalogo h-11 shrink-0 rounded-none border-0 px-4 text-[11px] text-ancestral/60 group-data-horizontal/tabs:after:bottom-0 group-data-horizontal/tabs:after:h-px after:bg-terracota data-active:text-terracota data-active:shadow-none data-active:after:opacity-100"
              >
                {opcao.rotulo}
                {opcao.value !== TODOS && (
                  <span className="ml-1.5 text-[9px] text-pedra">
                    {colecoes
                      .flatMap((c) => c.kits)
                      .filter((k) => k.temas?.includes(opcao.value)).length}
                  </span>
                )}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <p aria-live="polite" className="catalogo mt-3 text-pedra">
          {totalVisivel} {totalVisivel === 1 ? "peça catalogada" : "peças catalogadas"}
          {filtro !== TODOS && ` — tema: ${filtro}`}
        </p>

        {colecoesFiltradas.map(({ colecao, kits }, idxColecao) => {
          if (kits.length === 0) return null;
          return (
            <div key={colecao.codigo} className="mt-10 lg:mt-14">
              {/* Cabeçalho da coleção */}
              <Reveal className="border border-pedra/40 bg-osso/40">
                <div className="flex flex-col gap-4 p-6 md:flex-row md:items-center md:justify-between md:p-8">
                  <div className="flex items-start gap-5">
                    <span
                      aria-hidden="true"
                      className="font-display text-6xl leading-none text-terracota/25 lg:text-7xl"
                    >
                      {ROMANOS[idxColecao] ?? "I"}
                    </span>
                    <div>
                      <Eyebrow marcador destaque>{`Coleção ${colecao.codigo.replace("COL. ", "")} — ${colecao.titulo}`}</Eyebrow>
                      {colecao.subtitulo && (
                        <p className="mt-2 font-display text-2xl italic text-ancestral">
                          {colecao.subtitulo}
                        </p>
                      )}
                    </div>
                  </div>
                  {colecao.descricao && (
                    <p className="max-w-sm text-sm leading-relaxed text-mineral/60">
                      {colecao.descricao}
                    </p>
                  )}
                </div>
              </Reveal>

              {/* Grade de kits */}
              <ul className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {kits.map((kit, i) => (
                  <li key={kit.codigo} className="flex">
                    <Reveal className="flex w-full" delay={Math.min(i, 4) * 0.06}>
                      <div className="flex w-full">
                        <KitCard
                          kit={kit}
                          aoAbrir={() => setAberto({ kit, idxColecao })}
                        />
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </Container>

      <AnimatePresence>
        {aberto && (
          <KitModal
            kit={aberto.kit}
            colecao={colecoes[aberto.idxColecao]!}
            aoFechar={() => setAberto(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
