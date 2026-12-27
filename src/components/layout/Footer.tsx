"use cache";

import { InstagramIcon, WhatsAppIcon } from "@/components/ui/icons";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { siteConfig } from "@/config/site.config";
import { montarLinkWhatsApp, mensagemContatoGeral } from "@/lib/whatsapp";
import { cacheLife } from "next/cache";

/**
 * Rodapé institucional — valor de data tratado como cacheável
 * (exigência do modelo Cache Components no prerender).
 */
export async function Footer() {
  cacheLife("weeks");
  const ano = new Date().getFullYear();
  const whats = montarLinkWhatsApp(mensagemContatoGeral());

  return (
    <footer className="mt-16 border-t border-pedra/40 bg-osso/50 lg:mt-24">
      <Container className="py-14 lg:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* Marca */}
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-mineral/65">
              {siteConfig.marca.descricao}
            </p>
            <p className="eyebrow mt-6 text-ancestral/80">
              {siteConfig.marca.frase}
            </p>
          </div>

          {/* Navegação */}
          <nav aria-label="Rodapé — navegação">
            <h3 className="catalogo text-pedra">Navegar</h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {siteConfig.navegacao.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-flex min-h-[44px] items-center text-sm text-mineral/75 transition-colors hover:text-terracota"
                  >
                    {item.rotulo}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contato / redes */}
          <div>
            <h3 className="catalogo text-pedra">Arquivo aberto</h3>
            <ul className="mt-4 flex flex-col gap-3">
              <li>
                <a
                  href={whats}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-whats-cta="footer"
                  className="inline-flex min-h-[44px] items-center gap-2.5 text-sm text-mineral/80 transition-colors hover:text-fossil focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <WhatsAppIcon className="size-[18px] text-fossil" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2.5 text-sm text-mineral/80 transition-colors hover:text-terracota"
                >
                  <InstagramIcon className="size-[18px] text-ancestral" />
                  Instagram
                  <span className="catalogo text-pedra">
                    @{siteConfig.instagram.usuario}
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Aviso + LGPD + copyright */}
        <div className="linha-historica mt-12 flex flex-col gap-4 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-md space-y-2">
            <p className="text-xs leading-relaxed text-mineral/60">
              Pedidos e orçamentos são feitos pelo atendimento via WhatsApp.
            </p>
            <p className="text-xs leading-relaxed text-mineral/50">
              Este site não coleta dados pessoais nem instala cookies de
              rastreamento; a conversa no WhatsApp segue a{" "}
              <abbr title="Lei Geral de Proteção de Dados — Lei nº 13.709/2018">
                LGPD
              </abbr>
              .
            </p>
          </div>
          <p className="catalogo text-pedra">
            © {ano} {siteConfig.marca.nome}. Todos os direitos reservados.
          </p>
        </div>
      </Container>
    </footer>
  );
}
