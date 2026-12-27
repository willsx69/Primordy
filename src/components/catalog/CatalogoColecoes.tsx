"use client";

import { useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence } from "motion/react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { KitCard } from "@/components/catalog/KitCard";
import { KitModal } from "@/components/catalog/KitModal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { colecoes, kitPorSlug } from "@/data/catalog";
import { temas } from "@/data/formulario";
import { registrarEvento } from "@/lib/analytics";
import { cn } from "@/lib/utils";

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
 * Filtro e modal são sincronizados com a URL (`?tema=`, `?kit=`), o que
 * torna cada estado compartilhável e mantém o botão físico como fonte de
 * verdade (botões com aria-pressed, não abas inacessíveis).
 */
export function CatalogoColecoes() {
  const router = useRouter();
  const pathname = usePathname();
  const busca = useSearchParams();

  const filtroParam = busca.get("tema");
  const filtro =
    filtroParam && opcoesFiltro.some((o) => o.value === filtroParam)
      ? filtroParam
      : TODOS;

  const kitParam = busca.get("kit");
  const kitAberto = kitParam ? kitPorSlug(kitParam) : undefined;
  const colecaoAberta = kitAberto
    ? colecoes.find((c) => c.kits.some((k) => k.slug === kitAberto.slug))
    : undefined;

  const aplicarFiltro = (valor: string) => {
    const params = new URLSearchParams(busca.toString());
    if (valor === TODOS) params.delete("tema");
    else params.set("tema", valor);
    params.delete("kit"); // filtro troca o conjunto visível — modal não faz sentido
    registrarEvento("filtro_tema", { tema: valor });
    router.replace(`${pathname}${params.size ? `?${params}` : ""}`, {
      scroll: false,
    });
  };

  const abrirKit = (slug: string) => {
    const params = new URLSearchParams(busca.toString());
    params.set("kit", slug);
    registrarEvento("kit_modal_aberto", { kit: slug });
    router.replace(`${pathname}?${params}`, { scroll: false });
  };

  const fecharKit = () => {
    const params = new URLSearchParams(busca.toString());
    params.delete("kit");
    router.replace(`${pathname}${params.size ? `?${params}` : ""}`, {
      scroll: false,
    });
  };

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
      className="mt-14 scroll-mt-24 lg:mt-32"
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

        {/* Filtro por tema — botões com estado pressionado, rolagem horizontal no mobile */}
        <div
          role="group"
          aria-label="Filtrar kits por tema"
          className="no-scrollbar mt-8 flex snap-x gap-2 overflow-x-auto pb-1 lg:flex-wrap lg:overflow-visible"
        >
          {opcoesFiltro.map((opcao) => {
            const ativo = filtro === opcao.value;
            const contagem =
              opcao.value === TODOS
                ? undefined
                : colecoes
                    .flatMap((c) => c.kits)
                    .filter((k) => k.temas?.includes(opcao.value)).length;
            return (
              <button
                key={opcao.value}
                type="button"
                aria-pressed={ativo}
                onClick={() => aplicarFiltro(opcao.value)}
                className={cn(
                  "catalogo inline-flex h-11 shrink-0 snap-start items-center gap-1.5 rounded-full border px-4 text-[11px] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2",
                  ativo
                    ? "border-terracota bg-terracota/10 text-terracota"
                    : "border-pedra/50 text-mineral/70 hover:border-ancestral/60 hover:text-ancestral",
                )}
              >
                {opcao.rotulo}
                {contagem !== undefined && (
                  <span className="text-[9px] opacity-70">{contagem}</span>
                )}
              </button>
            );
          })}
        </div>

        <p aria-live="polite" className="catalogo mt-3 text-pedra">
          {totalVisivel}{" "}
          {totalVisivel === 1 ? "peça catalogada" : "peças catalogadas"}
          {filtro !== TODOS && ` — tema: ${filtro}`}
        </p>

        {colecoesFiltradas.map(({ colecao, kits }, idxColecao) => {
          if (kits.length === 0) return null;
          return (
            <div key={colecao.codigo} className="mt-8 lg:mt-14">
              {/* Cabeçalho da coleção */}
              <Reveal className="border border-pedra/40 bg-osso/40">
                <div className="flex flex-col gap-4 p-5 md:flex-row md:items-center md:justify-between md:p-8">
                  <div className="flex items-start gap-4 lg:gap-5">
                    <span
                      aria-hidden="true"
                      className="font-display text-5xl leading-none text-terracota/25 lg:text-7xl"
                    >
                      {ROMANOS[idxColecao] ?? "I"}
                    </span>
                    <div>
                      <Eyebrow marcador destaque>{`Coleção ${colecao.codigo.replace("COL. ", "")} — ${colecao.titulo}`}</Eyebrow>
                      {colecao.subtitulo && (
                        <p className="mt-2 font-display text-xl italic text-ancestral lg:text-2xl">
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

              {/* Grade de kits — 2 colunas no mobile, colunas uniformes no desktop */}
              <ul className="mt-5 grid grid-cols-2 gap-3 sm:mt-6 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
                {kits.map((kit, i) => (
                  <li key={kit.codigo} className="flex min-w-0">
                    <Reveal className="flex w-full" delay={Math.min(i, 4) * 0.06}>
                      <div className="flex w-full">
                        <KitCard kit={kit} aoAbrir={() => abrirKit(kit.slug)} />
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
        {kitAberto && colecaoAberta && (
          <KitModal
            kit={kitAberto}
            colecao={colecaoAberta}
            aoFechar={fecharKit}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
