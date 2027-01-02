"use cache";

import { Mail } from "lucide-react";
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
    <footer className="secao-escura border-t border-pergaminho/25 bg-ancestral">
      <Container tamanho="ampla" className="py-14 lg:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* Marca */}
          <div>
            <Logo escura />
            <p className="mt-5 max-w-xs text-[16px] leading-[1.6] text-pergaminho/85">
              {siteConfig.marca.descricao}
            </p>
            <p className="eyebrow mt-6 text-dourado">
              {siteConfig.marca.frase}
            </p>
          </div>

          {/* Navegação */}
          <nav aria-label="Rodapé — navegação">
            <h3 className="catalogo text-dourado">Navegar</h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {siteConfig.navegacao.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-flex min-h-[44px] items-center text-[16px] text-pergaminho/90 transition-colors hover:text-pergaminho"
                  >
                    {item.rotulo}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contato / redes */}
          <div>
            <h3 className="catalogo text-dourado">Arquivo aberto</h3>
            <ul className="mt-4 flex flex-col gap-3">
              <li>
                <a
                  href={whats}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-whats-cta="footer"
                  className="inline-flex min-h-[44px] items-center gap-2.5 text-[16px] text-pergaminho/90 transition-colors hover:text-pergaminho focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <WhatsAppIcon className="size-[18px] text-dourado" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2.5 text-[16px] text-pergaminho/90 transition-colors hover:text-pergaminho"
                >
                  <InstagramIcon className="size-[18px] text-dourado" />
                  Instagram
                  <span className="catalogo text-pergaminho/80">
                    @{siteConfig.instagram.usuario}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex min-h-[44px] items-center gap-2.5 text-[16px] text-pergaminho/90 transition-colors hover:text-pergaminho"
                >
                  <Mail className="size-[18px] text-dourado" aria-hidden="true" />
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Aviso + LGPD + copyright */}
        <div className="mt-12 flex flex-col gap-4 border-t border-pergaminho/25 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-md space-y-2">
            <p className="text-[16px] leading-[1.6] text-pergaminho/85">
              Pedidos e orçamentos são feitos pelo atendimento via WhatsApp.
            </p>
            <p className="text-[16px] leading-[1.6] text-pergaminho/85">
              Este site não coleta dados pessoais nem instala cookies de
              rastreamento; a conversa no WhatsApp segue a{" "}
              <abbr title="Lei Geral de Proteção de Dados — Lei nº 13.709/2018">
                LGPD
              </abbr>
              .
            </p>
          </div>
          <p className="catalogo text-dourado">
            © {ano} {siteConfig.marca.nome}. Todos os direitos reservados.
          </p>
        </div>
      </Container>
    </footer>
  );
}
