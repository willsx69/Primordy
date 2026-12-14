import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Motivo } from "@/components/ui/Prancha";
import { colecoes, totalKits } from "@/data/catalog";
import { siteConfig } from "@/config/site.config";

const fatos = [
  { rotulo: "Coleções catalogadas", valor: String(colecoes.length).padStart(2, "0") },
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
    <section id="sobre" aria-label="Sobre a PRIMORDY" className="mt-16 scroll-mt-24 lg:mt-32">
      <Container tamanho="ampla">
        <SectionHeading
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
            <div className="max-w-[62ch] space-y-6 text-[16px] leading-[1.75] text-mineral/80">
              <p className="first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-[64px] first-letter:leading-[0.85] first-letter:text-terracota">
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
              <figure className="mt-10 border-l-2 border-ambar/70 pl-6">
                <blockquote className="font-display text-[26px] italic leading-snug text-ancestral sm:text-[30px]">
                  “Cada coleção é um novo arquivo.
                  <br />
                  Cada detalhe, uma descoberta.”
                </blockquote>
                <figcaption className="catalogo mt-3 text-pedra">
                  {siteConfig.marca.nome} — {siteConfig.marca.assinatura}
                </figcaption>
              </figure>
            </div>
          </Reveal>

          {/* Ficha do acervo */}
          <Reveal delay={0.1}>
            <div className="relative border border-pedra/50 bg-osso/50 p-6 sm:p-8">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-2 border border-pedra/30"
              />

              <div className="relative flex items-center justify-between">
                <Eyebrow marcador>Registro da marca</Eyebrow>
                <Motivo
                  motivo="bussola"
                  className="size-12 text-terracota/60"
                />
              </div>

              <dl className="relative mt-6 divide-y divide-pedra/40">
                {fatos.map((fato) => (
                  <div
                    key={fato.rotulo}
                    className="flex items-baseline justify-between gap-4 py-3.5"
                  >
                    <dt className="catalogo text-pedra">{fato.rotulo}</dt>
                    <dd className="font-display text-xl text-ancestral">
                      {fato.valor}
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="relative mt-6 text-[13.5px] leading-relaxed text-mineral/60">
                O catálogo completo — composições, tiragens e datas de
                lançamento — é apresentado pelo atendimento. Consulte a
                disponibilidade de qualquer peça e monte também o seu arquivo
                personalizado.
              </p>

              <a
                href="#colecoes"
                className="catalogo relative mt-4 inline-flex min-h-[44px] items-center gap-2 text-terracota transition-colors hover:text-ancestral"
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
