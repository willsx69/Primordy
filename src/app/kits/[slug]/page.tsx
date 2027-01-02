import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MessageSquareQuote } from "lucide-react";
import { Botao } from "@/components/ui/Botao";
import { Container } from "@/components/ui/Container";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { RastreamentoView } from "@/components/kitbuilder/RastreamentoView";
import { BLUR_DATA_URL } from "@/data/imagens-blur";
import { colecaoDoKit, kitPorSlug, todosKits } from "@/data/catalog";
import { siteConfig } from "@/config/site.config";
import { montarLinkWhatsApp, mensagemSolicitarKit } from "@/lib/whatsapp";
import { formatarPreco } from "@/lib/precio";
import { social } from "@/lib/social";
import { abs } from "@/lib/url";

/** Slugs válidos — derivados da fonte única do catálogo. */
export function generateStaticParams() {
  return todosKits.map((kit) => ({ slug: kit.slug }));
}

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const kit = kitPorSlug(slug);
  if (!kit) return { title: "Kit não encontrado" };

  const colecao = colecaoDoKit(slug);
  const descricao =
    kit.descricao ??
    `${kit.nome} — kit de papelaria autoral da ${colecao?.titulo ?? siteConfig.marca.nome}. ${
      kit.precoAPartirDe != null
        ? `A partir de ${formatarPreco(kit.precoAPartirDe)}.`
        : "Sob consulta."
    } Pedidos pelo WhatsApp.`;

  return {
    title: `Kit ${kit.codigo} — ${kit.nome}`,
    description: descricao,
    // Palavras-chave temáticas da ficha — substituem as genéricas da raiz.
    keywords: [
      ...new Set(["papelaria autoral", "colecionáveis", ...(kit.temas ?? [])]),
      kit.nome,
      siteConfig.marca.nome,
    ],
    alternates: { canonical: `/kits/${kit.slug}` },
    ...social({
      title: `${kit.nome} — ${siteConfig.marca.nome}`,
      description: descricao,
      url: `/kits/${kit.slug}`,
      image: `/kits/${kit.slug}/opengraph-image`,
      imageAlt: `Card do kit ${kit.nome} — ${siteConfig.marca.nome}`,
      type: "article",
    }),
  };
}

/** Linha da ficha comercial — nunca inventa: sem dado, "a confirmar". */
function FichaItem({ rotulo, valor }: { rotulo: string; valor?: string }) {
  return (
    <div className="min-w-40">
      <dt className="catalogo text-pedra">{rotulo}</dt>
      <dd
        className={
          valor
            ? "mt-1 text-[16px] text-mineral/90"
            : "mt-1 text-[16px] italic text-pedra"
        }
      >
        {valor || "A confirmar no atendimento"}
      </dd>
    </div>
  );
}

export default async function PaginaKit({ params }: Props) {
  const { slug } = await params;
  const kit = kitPorSlug(slug);
  if (!kit) notFound();

  const colecao = colecaoDoKit(slug)!;
  const imagem = kit.imagens?.[0];
  const whats = montarLinkWhatsApp(mensagemSolicitarKit(kit));
  const relacionados = colecao.kits
    .filter((k) => k.slug !== kit.slug)
    .slice(0, 3);

  /* Dados estruturados do produto — sem offers: preço é do atendimento. */
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: kit.nome,
    description: kit.descricao ?? kit.conceito,
    sku: kit.codigo,
    category: kit.temas?.join(", ") ?? "Papelaria autoral",
    url: abs(`/kits/${kit.slug}`),
    brand: { "@type": "Brand", name: siteConfig.marca.nome },
    ...(imagem
      ? { image: [abs(imagem.src)], logo: abs("/icon.svg") }
      : {}),
    ...(siteConfig.instagram.url
      ? { sameAs: [siteConfig.instagram.url] }
      : {}),
  };

  /* Migalha de pão estruturada — reforça a hierarquia Início › Kit. */
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: abs("/") },
      {
        "@type": "ListItem",
        position: 2,
        name: colecao.titulo,
        item: abs("/catalogo"),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: kit.nome,
        item: abs(`/kits/${kit.slug}`),
      },
    ],
  };

  return (
    <>
      <RastreamentoView kit={kit.slug} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main id="conteudo" className="flex-1 pb-20 pt-28 lg:pb-24 lg:pt-32">
        <Container tamanho="ampla">
          {/* Trilha de arquivo */}
          <nav aria-label="Trilha de navegação" className="catalogo text-pedra">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center gap-2 transition-colors hover:text-terracota"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              {colecao.titulo}
            </Link>
          </nav>

          <div className="mt-4 grid gap-10 lg:grid-cols-[minmax(0,440px)_minmax(0,1fr)] lg:gap-16">
            {/* Prancha */}
            <div>
              <div className="relative isolate aspect-[4/5] overflow-hidden border border-pedra/45 bg-osso">
                {imagem ? (
                  <Image
                    src={imagem.src}
                    alt={imagem.alt}
                    fill
                    priority
                    sizes="(min-width: 1024px) 440px, 92vw"
                    className="object-cover"
                    placeholder="blur"
                    blurDataURL={BLUR_DATA_URL[imagem.src]}
                  />
                ) : (
                  <span className="catalogo grid h-full place-items-center text-pedra">
                    Prancha ilustrativa em catálogo
                  </span>
                )}
              </div>
              <p className="catalogo mt-3 text-center text-pedra">
                {`Ficha ${kit.codigo}`}
              </p>
            </div>

            {/* Dossiê */}
            <article>
              <h1 className="mt-3 font-display text-[40px] leading-[1.03] font-semibold text-ancestral sm:text-[52px]">
                {kit.nome}
              </h1>

              <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
                <StatusBadge kit={kit} />
                {kit.precoAPartirDe !== null &&
                  kit.precoAPartirDe !== undefined && (
                    <p>
                      <span className="mr-1.5 text-[15px] text-pedra">
                        A partir de
                      </span>
                      <span className="text-[23px] font-semibold text-terracota">
                        {formatarPreco(kit.precoAPartirDe)}
                      </span>
                    </p>
                  )}
                {kit.temas && kit.temas.length > 0 && (
                  <p className="catalogo text-pedra">
                    {`Temas: ${kit.temas.join(" · ")}`}
                  </p>
                )}
              </div>

              {kit.conceito && (
                <p className="mt-8 font-display text-[21px] italic leading-snug text-ancestral">
                  {kit.conceito}
                </p>
              )}

              {kit.descricao && (
                <p className="mt-5 text-[16px] leading-[1.6] text-mineral/85">
                  {kit.descricao}
                </p>
              )}

              {/* Itens inclusos */}
              <section aria-label="Itens inclusos" className="mt-8">
                <h2 className="catalogo text-ancestral/70">Itens inclusos</h2>
                {kit.composicao && kit.composicao.length > 0 ? (
                  <ul className="mt-3 grid gap-1.5 sm:grid-cols-2">
                    {kit.composicao.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-[9px] inline-block size-1.5 shrink-0 rotate-45 border border-pedra"
                        />
                        <span className="text-[16px] text-mineral/90">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-[16px] italic leading-[1.6] text-pedra">
                    Composição detalhada no atendimento — peça a peça, como no
                    balcão do arquivo.
                  </p>
                )}
              </section>

              {/* Ficha comercial — centralizada em siteConfig.comercial */}
              <section aria-label="Informações comerciais">
                <h2 className="catalogo mt-9 text-ancestral/70">
                  Ficha de atendimento
                </h2>
                <dl className="mt-3 flex flex-wrap gap-x-10 gap-y-4 border-t border-pedra/40 pt-5">
                  <FichaItem rotulo="Disponibilidade" valor="Sob consulta — confirmada no atendimento" />
                  <FichaItem
                    rotulo="Investimento"
                    valor={
                      kit.precoAPartirDe !== null &&
                      kit.precoAPartirDe !== undefined
                        ? `A partir de ${formatarPreco(kit.precoAPartirDe)}`
                        : "Sob consulta"
                    }
                  />
                  <FichaItem
                    rotulo="Prazo de produção"
                    valor={siteConfig.comercial.prazoProducao}
                  />
                  <FichaItem
                    rotulo="Entrega"
                    valor={siteConfig.comercial.entrega}
                  />
                  <FichaItem
                    rotulo="Pagamento"
                    valor={siteConfig.comercial.formasPagamento}
                  />
                  <FichaItem
                    rotulo="Personalização"
                    valor={siteConfig.comercial.personalizacao}
                  />
                </dl>
              </section>

              {/* Ações */}
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Botao
                  href={whats}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-whats-cta="kit-page"
                  variante="whatsapp"
                  className="w-fit max-w-full"
                >
                  Solicitar pelo WhatsApp
                </Botao>
                <Botao
                  href={`/monte-seu-kit?personalizar=${kit.slug}`}
                  variante="secundario"
                  seta
                  className="w-fit max-w-full"
                >
                  Personalizar a partir deste kit
                </Botao>
              </div>

              <p className="mt-6 flex items-start gap-2 text-[14px] leading-[1.6] text-mineral/85">
                <MessageSquareQuote
                  className="mt-0.5 size-4 shrink-0 text-pedra"
                  aria-hidden="true"
                />
                {siteConfig.marca.nome} produz em pequenos lotes e converte
                pedidos pelo WhatsApp — nada é exibido como disponível sem
                aferição da marca.
              </p>
            </article>
          </div>

          {/* Outros arquivos da coleção */}
          {relacionados.length > 0 && (
            <section aria-label="Outros kits da coleção" className="mt-20 lg:mt-28">
              <h2 className="catalogo text-ancestral/70">
                Outros arquivos desta coleção
              </h2>
              <ul className="mt-5 grid gap-4 sm:grid-cols-3">
                {relacionados.map((outro) => (
                  <li key={outro.slug}>
                    <Link
                      href={`/kits/${outro.slug}`}
                      className="flex min-h-[44px] items-center justify-between gap-3 border border-pedra/40 bg-osso/50 px-5 py-4 transition-colors hover:border-ancestral/50 hover:bg-osso focus-visible:outline-2 focus-visible:outline-offset-2"
                    >
                      <span className="font-display text-[19px] text-ancestral">
                        {outro.nome}
                      </span>
                      <span className="catalogo text-pedra">
                        {`Kit ${outro.codigo}`}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </Container>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
