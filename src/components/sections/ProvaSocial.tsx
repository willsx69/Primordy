import { MapPin } from "lucide-react";
import { InstagramIcon } from "@/components/ui/icons";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site.config";

/**
 * Prova social e confiança — estruturado para receber dados reais da marca.
 * REGRA: nada aqui é inventado. Enquanto `siteConfig` não trouxer
 * depoimentos/cidade de origem, a seção inteira permanece fora da página.
 *
 * Para ativar: preencher `depoimentos` e `comercial.cidadeOrigem`
 * em `src/config/site.config.ts` (e, idealmente, as fotos reais dos kits
 * em `src/data/catalog.ts`).
 */
export function ProvaSocial() {
  const { depoimentos, comercial, instagram } = siteConfig;
  const temConteudo = depoimentos.length > 0 || Boolean(comercial.cidadeOrigem);
  if (!temConteudo) return null;

  return (
    <section
      id="confianca"
      aria-label="Confiança e prova social"
      className="mt-16 scroll-mt-24 lg:mt-32"
    >
      <Container tamanho="ampla">
        <SectionHeading
          numero="III"
          rotulo="Do ateliê para o seu arquivo"
          titulo={
            <>
              Feito à mão, <span className="italic">catalogado com rigor.</span>
            </>
          }
        />

        <div className="mt-10 grid gap-6 md:grid-cols-[1fr_1.4fr]">
          {/* Quem produz */}
          {comercial.cidadeOrigem && (
            <Reveal>
              <div className="flex h-full flex-col border border-pedra/40 bg-osso/50 p-6">
                <h3 className="font-display text-2xl text-ancestral">
                  Quem produz
                </h3>
                <p className="mt-1 flex items-center gap-2 text-[14px] text-mineral/85">
                  <MapPin className="size-4 text-terracota" aria-hidden="true" />
                  {comercial.cidadeOrigem}
                </p>
                {comercial.prazoProducao && (
                  <p className="catalogo mt-4 text-pedra">
                    {`Produção: ${comercial.prazoProducao}`}
                  </p>
                )}
                <a
                  href={instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex min-h-[44px] items-center gap-2 pt-6 text-[14px] font-medium text-ancestral transition-colors hover:text-terracota focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <InstagramIcon className="size-4 text-terracota" />
                  {`Bastidores no Instagram · @${instagram.usuario}`}
                </a>
              </div>
            </Reveal>
          )}

          {/* Depoimentos reais */}
          {depoimentos.length > 0 && (
            <ul
              className={
                comercial.cidadeOrigem
                  ? "grid gap-4 sm:grid-cols-2"
                  : "grid gap-4 md:grid-cols-3"
              }
            >
              {depoimentos.map((d) => (
                <li
                  key={d.autoria + d.texto}
                  className="flex h-full flex-col border border-pedra/40 bg-osso/50 p-6"
                >
                  <blockquote className="font-display text-[18px] italic leading-snug text-ancestral">
                    “{d.texto}”
                  </blockquote>
                  <footer className="catalogo mt-auto pt-5 text-pedra">
                    {d.autoria}
                    {d.referencia && ` · ${d.referencia}`}
                  </footer>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Container>
    </section>
  );
}
