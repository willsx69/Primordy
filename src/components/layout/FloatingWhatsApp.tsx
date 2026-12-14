"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { WhatsAppIcon } from "@/components/ui/icons";
import { montarLinkWhatsApp, mensagemContatoGeral } from "@/lib/whatsapp";

/**
 * Botão flutuante de WhatsApp (52px), canto inferior direito.
 * Aparece após o início da rolagem para não competir com o Hero.
 */
export function FloatingWhatsApp() {
  const [visivel, setVisivel] = useState(false);
  const reduz = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setVisivel(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const href = montarLinkWhatsApp(mensagemContatoGeral());

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a PRIMORDY pelo WhatsApp"
      initial={false}
      animate={{
        opacity: visivel ? 1 : 0,
        y: visivel ? 0 : 16,
        pointerEvents: visivel ? "auto" : "none",
      }}
      transition={{ duration: reduz ? 0 : 0.28, ease: [0.22, 0.61, 0.36, 1] }}
      whileHover={reduz ? undefined : { scale: 1.05 }}
      whileTap={{ scale: 0.96 }}
      className="fixed bottom-5 right-5 z-40 flex size-[52px] items-center justify-center rounded-full bg-fossil text-osso shadow-[0_6px_20px_rgba(33,28,24,0.28)] ring-1 ring-black/5 focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <WhatsAppIcon className="size-[26px]" />
      <span className="sr-only">Falar no WhatsApp</span>
    </motion.a>
  );
}
