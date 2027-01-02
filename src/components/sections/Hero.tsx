import Image from "next/image";
import { Botao } from "@/components/ui/Botao";
import { Container } from "@/components/ui/Container";
import { FotoKit } from "@/components/catalog/FotoKit";
import { WhatsAppIcon } from "@/components/ui/icons";
import { colecaoAtual, kitDestaque } from "@/data/catalog";
import { montarLinkWhatsApp, mensagemContatoGeral } from "@/lib/whatsapp";
import { siteConfig } from "@/config/site.config";
import { BLUR_DATA_URL } from "@/data/imagens-blur";

export function Hero() {
  const whats = montarLinkWhatsApp(mensagemContatoGeral());

  return (
    <section
      id="inicio"
      aria-label="Apresentação"
      className="relative isolate flex min-h-[100svh] flex-1 items-center overflow-hidden pt-20 md:pt-28 lg:pt-32"
    >
      {/* Fundo — tempestade de areia com raptor alado, velado em pergaminho.
          Limitado à primeira tela: em telas onde o hero passa da dobra, a
          ilustração não continua descendo junto com o texto. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[100svh] overflow-hidden"
      >
        <Image
          src="/img/tempestade-de-areia-raptor.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          placeholder="blur"
          blurDataURL={BLUR_DATA_URL["/img/tempestade-de-areia-raptor.webp"]}
          className="object-cover object-[20%_45%] lg:object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-pergaminho/95 via-pergaminho/80 to-pergaminho lg:from-pergaminho/90 lg:via-pergaminho/70" />
      </div>

      <Container tamanho="ampla" className="relative">
        <div className="grid items-center gap-6 md:gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          {/* Coluna editorial */}
          <div>
            <h1 className="font-display text-[46px] leading-[1.02] font-semibold tracking-[-0.015em] text-ancestral sm:text-[58px] lg:text-[64px] xl:text-[72px]">
              Cada descoberta
              <br className="hidden sm:block" /> guarda uma{" "}
              <em className="relative not-italic">
                história
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 h-px w-full bg-terracota/50"
                />
              </em>
              .
            </h1>

            <p className="mt-4 max-w-[520px] text-[18px] leading-[1.6] text-mineral/85 md:mt-5">
              Explore coleções de papelaria e objetos colecionáveis inspirados
              nos mundos antigos, na ciência e no imaginário.
            </p>

            <div className="mt-4 flex flex-col gap-3 md:mt-6 sm:flex-row sm:items-center">
              <Botao href="/catalogo" variante="primario" seta>
                Ver catálogo e preços
              </Botao>
              <Botao href="/monte-seu-kit" variante="secundario">
                Criar meu kit
              </Botao>
            </div>

            <div className="linha-historica mt-4 flex flex-wrap items-center gap-x-4 pt-3 md:mt-6 md:pt-4 md:gap-x-6 gap-y-2">
              <a
                href={whats}
                target="_blank"
                rel="noopener noreferrer"
                data-whats-cta="hero"
                className="inline-flex min-h-[44px] items-center gap-2 text-[14px] font-medium tracking-wide text-fossil transition-colors hover:text-ancestral"
              >
                <WhatsAppIcon className="size-4" />
                Atendimento via WhatsApp
              </a>
              <span className="catalogo text-pedra">{`Catálogo aberto · ${colecaoAtual?.kits.length ?? 0} kits`}</span>
              <span className="catalogo hidden text-pedra sm:inline">
                {siteConfig.marca.nome}
              </span>
            </div>
          </div>

          {/* Vitrine — arte oficial da coleção (mobile: título primeiro, foto abaixo) */}
          <div className="relative">
            <div className="relative mx-auto w-full max-w-[410px] lg:max-w-[min(440px,52vh)]">
              <span
                aria-hidden="true"
                className="absolute -inset-3 border border-pedra/30"
              />
              <div className="relative isolate aspect-[4/5] overflow-hidden border border-pedra/45 bg-osso">
                <FotoKit
                  src="/img/Hero_PRIMORDY_4x5.webp"
                  alt={`Arte da ${colecaoAtual?.titulo} — destaque ${kitDestaque?.nome}`}
                  sizes="(min-width: 1024px) 440px, 92vw"
                  prioridade
                />
                {/* Véu quente — harmoniza o fundo cinza da foto com o pergaminho */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-ambar/10 mix-blend-multiply"
                />
              </div>
              {/* Etiqueta ancorada na moldura: wrapper 0×0 na borda, texto gira ao redor dela */}
              <span className="absolute -left-3 top-1/2 hidden size-0 -translate-y-1/2 lg:block">
                <span className="catalogo absolute left-0 top-0 block -translate-x-1/2 -translate-y-1/2 -rotate-90 whitespace-nowrap bg-pergaminho px-2 text-mineral/80">
                  Prancha 001 — Destaque
                </span>
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
