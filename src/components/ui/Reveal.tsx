"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Atraso em segundos (para escalonar elementos de um grid). */
  delay?: number;
  /** Deslocamento vertical do slide-up, em px. */
  distancia?: number;
}

/**
 * Fade-in + slide-up curto ao entrar na viewport.
 * Duração discreta (≤ 300ms) e neutra quando o usuário prefere menos movimento.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  distancia = 14,
}: RevealProps) {
  const reduzir = useReducedMotion();

  const inicial = reduzir ? { opacity: 0 } : { opacity: 0, y: distancia };
  const final = { opacity: 1, y: 0 };

  const variantes: Variants = {
    inicial,
    final: {
      ...final,
      transition: { duration: reduzir ? 0.2 : 0.3, delay, ease: [0.22, 0.61, 0.36, 1] },
    },
  };

  return (
    <motion.div
      className={className}
      variants={variantes}
      initial="inicial"
      whileInView="final"
      viewport={{ once: true, amount: 0.25 }}
    >
      {children}
    </motion.div>
  );
}
