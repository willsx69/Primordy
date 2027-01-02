import { Container } from "@/components/ui/Container";
import { CartaoKit } from "@/components/catalog/CartaoKit";
import { Botao } from "@/components/ui/Botao";
import { todosKits } from "@/data/catalog";

/** Kits marcados como destaque na camada de dados (ordem de cadastro). */
const kitsDestaques = todosKits.filter((k) => k.destaque);

/**
 * "Kits em destaque" da página inicial — vitrine curta, sem filtros,
 * apontando para o catálogo completo.
 */
export function DestaquesKits() {
  return (
    <section aria-label="Kits em destaque" className="pt-14 lg:pt-16">
      <Container tamanho="ampla">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <div>
            <h2 className="font-display text-[clamp(34px,4.5vw,46px)] leading-[1.08] text-ancestral">
              Kits em destaque
            </h2>
            <p className="mt-2 text-[17px] text-mineral/85">
              Três mundos para começar a sua coleção.
            </p>
          </div>
          <Botao href="/catalogo" variante="secundario" seta>
            Ver todos os kits
          </Botao>
        </div>

        <ul className="mb-4 mt-8 grid gap-3 sm:gap-5 min-[760px]:grid-cols-3">
          {kitsDestaques.map((kit, i) => (
            <li key={kit.codigo} className="flex min-w-0">
              <div className="flex w-full">
                <CartaoKit kit={kit} prioridade={i === 0} />
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
