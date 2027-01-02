"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { WhatsAppIcon } from "@/components/ui/icons";
import { montarLinkWhatsApp, mensagemContatoGeral } from "@/lib/whatsapp";

/**
 * Botão flutuante de WhatsApp (52px), canto inferior direito.
 * Aparece após o início da rolagem; some quando outro CTA de WhatsApp
 * real está visível na viewport — evita dois botões competindo.
 * Respeita safe areas de dispositivos com notch/gestos.
 */
export function FloatingWhatsApp() {
  const [rolou, setRolou] = useState(false);
  const [ctaVisivel, setCtaVisivel] = useState(false);
  const reduz = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setRolou(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Observa CTAs de WhatsApp da página (cards, modal, formulário...).
  useEffect(() => {
    let observer: IntersectionObserver | null = null;
    let mapa = new Map<Element, IntersectionObserverEntry>();

    const atualizar = () => {
      let visivel = false;
      for (const entrada of mapa.values()) {
        if (entrada.isIntersecting) {
          visivel = true;
          break;
        }
      }
      setCtaVisivel(visivel);
    };

    const observar = () => {
      // O próprio botão flutuante fica fora da observação (senão ele se escondia).
      const alvos = document.querySelectorAll(
        '[data-whats-cta]:not([data-whats-cta="flutuante"])',
      );
      if (!alvos.length) return;
      observer?.disconnect();
      mapa = new Map();
      observer = new IntersectionObserver(
        (entradas) => {
          for (const entrada of entradas) mapa.set(entrada.target, entrada);
          atualizar();
        },
        { rootMargin: "-80px 0px -10%" },
      );
      alvos.forEach((el) => observer!.observe(el));
    };

    observar();
    const mutacao = new MutationObserver(observar);
    mutacao.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer?.disconnect();
      mutacao.disconnect();
    };
  }, []);

  const visivel = rolou && !ctaVisivel;
  const href = montarLinkWhatsApp(mensagemContatoGeral());

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-whats-cta="flutuante"
      aria-label="Falar com a PRIMORDY pelo WhatsApp"
      aria-hidden={!visivel}
      tabIndex={visivel ? 0 : -1}
      initial={false}
      animate={{
        opacity: visivel ? 1 : 0,
        y: visivel ? 0 : 16,
        pointerEvents: visivel ? "auto" : "none",
      }}
      transition={{ duration: reduz ? 0 : 0.28, ease: [0.22, 0.61, 0.36, 1] }}
      whileHover={reduz ? undefined : { scale: 1.05 }}
      whileTap={{ scale: 0.96 }}
      className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-[max(1.25rem,env(safe-area-inset-right))] z-40 flex size-[52px] items-center justify-center rounded-full border-2 border-pergaminho bg-fossil text-osso shadow-[0_6px_20px_rgba(33,28,24,0.28)] ring-1 ring-black/5 focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <WhatsAppIcon className="size-[26px]" />
      <span className="sr-only">Falar no WhatsApp</span>
    </motion.a>
  );
}
