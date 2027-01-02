import { Container } from "@/components/ui/Container";
import { CartaoServico } from "@/components/catalog/CartaoServico";
import { Botao } from "@/components/ui/Botao";
import type { Servico } from "@/data/servicos";
import { servicosDestaques } from "@/data/servicos";

/** Fundos lisos alternados (paleta) para serviços sem foto cadastrada. */
const FUNDOS = ["bg-osso", "bg-[#e8dcc2]", "bg-[#efe4cf]"];

interface GradeProps {
  /** âncora da seção (ex.: "servicos" no catálogo). */
  id?: string;
  ariaLabel: string;
  titulo: string;
  chamada: string;
  /** Ação alinhada à direita do cabeçalho. */
  acao?: { rotulo: string; href: string };
  lista: Servico[];
  /** Margem superior própria quando a grade fecha a home. */
  className?: string;
}

/** Seção-editorial de serviços: título + chamada + grade de cartões. */
export function ServicosGrade({
  id,
  ariaLabel,
  titulo,
  chamada,
  acao,
  lista,
  className,
}: GradeProps) {
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={
        className ??
        "scroll-mt-24 border-y border-pedra/30 bg-osso/70 py-14 lg:py-16"
      }
    >
      <Container tamanho="ampla">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <div>
            <h2 className="font-display text-[clamp(34px,4.5vw,46px)] leading-[1.08] text-ancestral">
              {titulo}
            </h2>
            <p className="mt-2 text-[17px] text-mineral/85">{chamada}</p>
          </div>
          {acao && (
            <Botao href={acao.href} variante="secundario" seta>
              {acao.rotulo}
            </Botao>
          )}
        </div>

        <ul className="mb-4 mt-8 grid gap-3 sm:gap-5 min-[760px]:grid-cols-3">
          {lista.map((servico, i) => (
            <li key={servico.id} className="flex min-w-0">
              <div className="flex w-full">
                <CartaoServico
                  servico={servico}
                  prioridade={i === 0}
                  fundo={FUNDOS[i % FUNDOS.length]}
                />
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/** "Serviços em destaque" da página inicial. */
export function DestaquesServicos() {
  return (
    <ServicosGrade
      ariaLabel="Serviços em destaque"
      titulo="Serviços em destaque"
      chamada="Papelaria feita do seu jeito."
      acao={{ rotulo: "Ver todos os preços", href: "/catalogo?ver=servicos" }}
      lista={servicosDestaques}
    />
  );
}
