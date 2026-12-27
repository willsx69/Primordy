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
      className="relative isolate flex min-h-0 flex-1 items-center overflow-hidden pt-28 lg:pt-32"
    >
      {/* Fundo — tempestade de areia com raptor alado, velado em pergaminho */}
      <Image
        src="/img/tempestade-de-areia-raptor.webp"
        alt=""
        aria-hidden="true"
        fill
        priority
        sizes="100vw"
        placeholder="blur"
        blurDataURL={BLUR_DATA_URL["/img/tempestade-de-areia-raptor.webp"]}
        className="object-cover object-[20%_45%] lg:object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-pergaminho/85 via-pergaminho/65 to-pergaminho lg:from-pergaminho/75 lg:via-pergaminho/55"
      />
      <Container tamanho="ampla" className="relative">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          {/* Coluna editorial */}
          <div>
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="inline-block size-2 rotate-45 border border-ambar bg-ambar/70"
              />
              <p className="eyebrow">
                {`${colecaoAtual?.codigo} · ${colecaoAtual?.titulo.toUpperCase()}`}
              </p>
            </div>

            <h1 className="mt-6 font-display text-[42px] leading-[1.02] tracking-[-0.015em] text-ancestral sm:text-[54px] lg:text-[58px] xl:text-[64px]">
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

            <p className="mt-5 max-w-md text-[16px] leading-relaxed text-mineral/70">
              Explore coleções de papelaria e objetos colecionáveis inspirados
              nos mundos antigos, na ciência e no imaginário.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Botao href="#colecoes" variante="primario" tamanho="lg">
                Explorar coleções
              </Botao>
              <Botao href="#monte-seu-kit" variante="contorno" tamanho="lg">
                Criar meu kit
              </Botao>
            </div>

            <div className="linha-historica mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 pt-4">
              <a
                href={whats}
                target="_blank"
                rel="noopener noreferrer"
                data-whats-cta="hero"
                className="inline-flex min-h-[44px] items-center gap-2 text-[12px] font-medium tracking-wide text-fossil transition-colors hover:text-ancestral"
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
            <div className="relative mx-auto w-full max-w-[380px] lg:max-w-[min(380px,42vh)]">
              <span
                aria-hidden="true"
                className="absolute -inset-3 border border-pedra/30"
              />
              <div className="relative isolate aspect-[4/5] overflow-hidden border border-pedra/45 bg-osso">
                <FotoKit
                  src="/img/Hero_PRIMORDY_4x5.webp"
                  alt={`Arte da ${colecaoAtual?.titulo} — destaque ${kitDestaque?.nome}`}
                  sizes="(min-width: 1024px) 420px, 92vw"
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
                <span className="catalogo absolute left-0 top-0 block -translate-x-1/2 -translate-y-1/2 -rotate-90 whitespace-nowrap bg-pergaminho px-2 text-mineral/70">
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
