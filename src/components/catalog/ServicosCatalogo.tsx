import { Container } from "@/components/ui/Container";
import { CartaoServico } from "@/components/catalog/CartaoServico";
import type { Servico } from "@/data/servicos";

/** Mesmos fundos lisos alternados da vitrine da home, p/ consistência. */
const FUNDOS = ["bg-osso", "bg-[#e8dcc2]", "bg-[#efe4cf]"];

/**
 * Painel "Serviços e preços" do /catalogo.
 *
 * Replica a grade de 3 linhas da toolbar de kits (20/46/24px) para que o
 * primeiro cartão comece exatamente no mesmo pixel ao trocar de aba; a linha
 * dos filtros mostra aqui a nota sobre variação de valores. Sem faixa osso
 * nem bordas — o fundo é o pergaminho da página, como na aba Kits.
 * (Componente de servidor: os cartões já saem indexáveis no HTML.)
 */
export function ServicosCatalogo({ lista }: { lista: Servico[] }) {
  return (
    <section aria-label="Serviços e preços">
      {/* Título só para leitores de tela — o seletor já nomeia a aba. */}
      <h2 className="sr-only">Serviços e preços</h2>
      <Container tamanho="ampla">
        <div className="mt-6 grid grid-rows-[20px_46px_24px] gap-y-3">
          <span aria-hidden="true" />
          <p className="flex items-center text-[16px] text-pedra">
            Quantidade, materiais e acabamento podem mudar o valor final.
          </p>
          <span aria-hidden="true" />
        </div>

        <ul className="mt-3 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 motion-safe:animate-in motion-safe:fade-in motion-safe:duration-150">
          {lista.map((servico, i) => (
            <li key={servico.id} className="flex min-w-0">
              <div className="flex w-full">
                <CartaoServico
                  servico={servico}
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
