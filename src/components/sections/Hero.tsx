import { Botao } from "@/components/ui/Botao";
import { Container } from "@/components/ui/Container";
import { KitVisual } from "@/components/catalog/KitVisual";
import { WhatsAppIcon } from "@/components/ui/icons";
import { colecaoAtual, kitDestaque } from "@/data/catalog";
import { montarLinkWhatsApp, mensagemContatoGeral } from "@/lib/whatsapp";
import { siteConfig } from "@/config/site.config";

export function Hero() {
  const whats = montarLinkWhatsApp(mensagemContatoGeral());

  return (
    <section id="inicio" aria-label="Apresentação" className="pt-28 lg:pt-36">
      <Container tamanho="ampla">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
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

            <h1 className="mt-7 font-display text-[46px] leading-[1.02] tracking-[-0.015em] text-ancestral sm:text-[60px] lg:text-[68px]">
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

            <p className="mt-7 max-w-md text-[16px] leading-relaxed text-mineral/70">
              Explore coleções de papelaria e objetos colecionáveis inspirados
              nos mundos antigos, na ciência e no imaginário.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Botao href="#colecoes" variante="primario" tamanho="lg">
                Explorar coleções
              </Botao>
              <Botao href="#monte-seu-kit" variante="contorno" tamanho="lg">
                Criar meu kit
              </Botao>
            </div>

            <div className="linha-historica mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 pt-5">
              <a
                href={whats}
                target="_blank"
                rel="noopener noreferrer"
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

          {/* Vitrine — kit em destaque (mobile: título primeiro, foto abaixo) */}
          <div className="relative">
            <div className="relative mx-auto max-w-[420px]">
              <span
                aria-hidden="true"
                className="absolute -inset-3 border border-pedra/30"
              />
              <KitVisual kit={kitDestaque!} prioridade />
              <span className="catalogo absolute -left-3 top-1/2 hidden -translate-y-1/2 -rotate-90 bg-pergaminho px-2 text-pedra lg:block">
                Prancha 001 — Destaque
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
