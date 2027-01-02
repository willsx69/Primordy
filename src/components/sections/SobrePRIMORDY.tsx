import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Motivo } from "@/components/ui/Prancha";
import { totalKits } from "@/data/catalog";
import { siteConfig } from "@/config/site.config";

const fatos = [
  { rotulo: "Kits no arquivo", valor: String(totalKits).padStart(2, "0") },
  { rotulo: "Atendimento", valor: "WhatsApp" },
  { rotulo: "Origem", valor: "Brasil" },
];

/**
 * Seção institucional — manifesto da marca em três parágrafos
 * + destaque editorial, composta como uma ficha de museu.
 */
export function SobrePRIMORDY() {
  return (
    <section id="sobre" aria-label="Sobre a PRIMORDY" className="secao-escura mt-16 scroll-mt-24 bg-mineral py-16 lg:mt-32 lg:py-24">
      <Container tamanho="ampla">
        <SectionHeading
          escura
          numero="IV"
          rotulo="Sobre a PRIMORDY"
          titulo={
            <>
              Um museu que cabe{" "}
              <span className="italic">na palma da mão.</span>
            </>
          }
        />

        <div className="mt-12 grid items-start gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          {/* Texto */}
          <Reveal>
            <div className="max-w-[62ch] space-y-6 text-[17px] leading-[1.6] text-pergaminho/85">
              <p className="first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-[64px] first-letter:leading-[0.85] first-letter:text-dourado">
                A PRIMORDY nasceu do desejo de preservar histórias que o tempo
                quase apagou. Cada peça que criamos — papelaria autoral, fichas
                ilustradas, objetos colecionáveis — é um fragmento catalogado de
                mundos que existiram antes de nós.
              </p>
              <p>
                Nossas coleções bebem direto da história natural, da
                paleontologia, da mitologia, do folclore e das civilizações
                antigas. Unimos o rigor de um arquivo de museu à liberdade da
                fantasia: no mesmo dossiê podem conviver uma amonita do
                Cretáceo e um dragão medieval.
              </p>
              <p>
                Tudo é projetado em pequenos lotes, com ilustração própria e
                acabamento artesanal. Mais do que adquirir um kit, você recebe
                uma descoberta — embalada como quem entrega um documento raro.
              </p>

              {/* Destaque editorial */}
              <figure className="mt-10 border-l-2 border-pergaminho/25 pl-6">
                <blockquote className="font-display text-[26px] italic leading-snug text-pergaminho sm:text-[30px]">
                  “Cada coleção é um novo arquivo.
                  <br />
                  Cada detalhe, uma descoberta.”
                </blockquote>
                <figcaption className="catalogo mt-3 text-dourado">
                  {siteConfig.marca.nome} — {siteConfig.marca.assinatura}
                </figcaption>
              </figure>
            </div>
          </Reveal>

          {/* Ficha do acervo */}
          <Reveal delay={0.1}>
            <div className="relative border border-pergaminho/25 bg-pergaminho/10 p-6 sm:p-8">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-2 border border-pergaminho/15"
              />

              <div className="relative flex items-center justify-between">
                <Eyebrow marcador escura>Registro da marca</Eyebrow>
                <Motivo
                  motivo="bussola"
                  className="size-12 text-dourado"
                />
              </div>

              <dl className="relative mt-6 divide-y divide-pergaminho/25">
                {fatos.map((fato) => (
                  <div
                    key={fato.rotulo}
                    className="flex items-baseline justify-between gap-4 py-3.5"
                  >
                    <dt className="catalogo text-dourado">{fato.rotulo}</dt>
                    <dd className="font-display text-xl text-pergaminho">
                      {fato.valor}
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="relative mt-6 text-[17px] leading-[1.6] text-pergaminho/85">
                O catálogo completo — composições, tiragens e datas de
                lançamento — é apresentado pelo atendimento. Consulte a
                disponibilidade de qualquer peça e monte também o seu arquivo
                personalizado.
              </p>

              <a
                href="/catalogo"
                className="catalogo relative mt-4 inline-flex min-h-[44px] items-center gap-2 text-pergaminho transition-colors hover:text-dourado"
              >
                Voltar ao catálogo
                <span aria-hidden="true">↑</span>
              </a>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
