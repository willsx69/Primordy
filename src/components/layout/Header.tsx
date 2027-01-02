"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Logo } from "@/components/ui/Logo";
import { Botao } from "@/components/ui/Botao";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/icons";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site.config";
import { montarLinkWhatsApp, mensagemContatoGeral } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const ALTURA_HEADER = 68;

export function Header() {
  const [aberto, setAberto] = useState(false);
  const [rolando, setRolando] = useState(false);
  const reduz = useReducedMotion();
  const refMenu = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setRolando(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAberto(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    // Trava o scroll do documento apenas com o menu mobile aberto.
    document.body.style.overflow = aberto ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [aberto]);

  const linkWhats = montarLinkWhatsApp(mensagemContatoGeral());

  /** Página atual === href exato (itens com âncora nunca ficam "ativos"). */
  const caminho = usePathname();

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200",
        rolando
          ? "border-pedra/40 bg-pergaminho/90 backdrop-blur-md"
          : "border-transparent bg-pergaminho/60 backdrop-blur-sm",
      )}
      style={{ height: ALTURA_HEADER }}
    >
      <Container
        tamanho="ampla"
        className="flex h-full items-center justify-between"
      >
        <Link
          href="/#inicio"
          className="flex min-h-[44px] items-center rounded-[3px] focus-visible:outline-2"
          aria-label={`${siteConfig.marca.nome} — início`}
        >
          <Logo />
        </Link>

        <nav aria-label="Navegação principal" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {siteConfig.navegacao.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={caminho === item.href ? "page" : undefined}
                  className={cn(
                    "group relative py-2 text-base font-medium tracking-wide transition-colors hover:text-mineral",
                    caminho === item.href
                      ? "text-terracota"
                      : "text-mineral/80",
                  )}
                >
                  {item.rotulo}
                  <span
                    className={cn(
                      "absolute inset-x-0 -bottom-px h-px origin-left bg-terracota transition-transform duration-200 group-hover:scale-x-100",
                      caminho === item.href ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={siteConfig.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Instagram da PRIMORDY — @${siteConfig.instagram.usuario}`}
            className="hidden items-center justify-center rounded-full border border-ancestral/30 p-2.5 text-ancestral transition-colors hover:border-terracota hover:text-terracota focus-visible:outline-2 focus-visible:outline-offset-2 lg:inline-flex"
          >
            <InstagramIcon className="size-[18px]" />
          </a>
          <a
            href={linkWhats}
            target="_blank"
            rel="noopener noreferrer"
            data-whats-cta="header"
            aria-label="Falar com a PRIMORDY pelo WhatsApp"
            className="hidden items-center justify-center rounded-full border border-fossil/40 p-2.5 text-fossil transition-colors hover:bg-fossil hover:text-osso focus-visible:outline-2 focus-visible:outline-offset-2 sm:inline-flex"
          >
            <WhatsAppIcon className="size-[18px]" />
          </a>

          <button
            type="button"
            onClick={() => setAberto((v) => !v)}
            aria-label={aberto ? "Fechar menu" : "Abrir menu"}
            aria-expanded={aberto}
            aria-controls="menu-mobile"
            className="inline-flex size-11 items-center justify-center rounded-[3px] border border-pedra/50 text-mineral transition-colors hover:border-terracota hover:text-terracota lg:hidden"
          >
            {aberto ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </Container>

      {/* Menu mobile — painel em tela cheia abaixo do header */}
      <AnimatePresence initial={false}>
        {aberto && (
          <motion.div
            id="menu-mobile"
            ref={refMenu}
            className="absolute inset-x-0 top-full origin-top border-b border-pedra/40 bg-pergaminho lg:hidden"
            style={{ height: `calc(100dvh - ${ALTURA_HEADER}px)` }}
            initial={reduz ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={reduz ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={reduz ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 0.61, 0.36, 1] }}
          >
            <Container
              tamanho="ampla"
              className="flex h-full flex-col pt-6"
            >
              <nav aria-label="Navegação principal (móvel)">
                <ul className="flex flex-col divide-y divide-pedra/30 border-y border-pedra/30">
                  {siteConfig.navegacao.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={() => setAberto(false)}
                        className="flex min-h-[52px] items-center justify-between py-3 font-display text-2xl text-ancestral transition-colors hover:text-terracota"
                      >
                        {item.rotulo}
                        <span className="catalogo text-pedra">↓</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <Botao
                href={linkWhats}
                target="_blank"
                rel="noopener noreferrer"
                data-whats-cta="menu-mobile"
                onClick={() => setAberto(false)}
                variante="whatsapp"
                className="mt-8 w-full"
              >
                Falar no WhatsApp
              </Botao>

              <p className="eyebrow mt-auto pb-8 text-pedra">
                {siteConfig.marca.frase}
              </p>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
