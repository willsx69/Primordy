"use client";

import { Fragment, useEffect, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";
import { Menu, X } from "lucide-react";
import { GlifoPrimordy, WhatsAppIcon } from "@/components/ui/icons";
import { siteConfig } from "@/config/site.config";
import { montarLinkWhatsApp, mensagemContatoGeral } from "@/lib/whatsapp";
import { useAgora } from "@/lib/useAgora";

/**
 * 24/12/2026 às 00:00 — horário de Manaus (UTC-4, sem horário de verão).
 * Offset fixo na ISO: o instante-alvo é o mesmo para todos os visitantes,
 * e o restante é recalculado a partir de Date.now() — atualizar a página
 * não reinicia nada.
 */
const ALVO = new Date("2026-12-24T00:00:00-04:00");

const UNIDADES = [
  { label: "Dias", divisor: 86_400 },
  { label: "Horas", divisor: 3_600 },
  { label: "Minutos", divisor: 60 },
  { label: "Segundos", divisor: 1 },
];

function partesDoRestante(segundosTotais: number) {
  let resto = segundosTotais;
  return UNIDADES.map(({ divisor }) => {
    const valor = Math.floor(resto / divisor);
    resto -= valor * divisor;
    return valor;
  });
}

/* ── Número com transição vertical a cada troca ─────────────────────── */

function Digito({ valor, reduz }: { valor: number | null; reduz: boolean }) {
  const texto = valor === null ? "--" : String(valor).padStart(2, "0");
  return (
    <span className="relative block h-[1.05em] w-[2.1ch] overflow-hidden">
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span
          key={texto}
          aria-hidden="true"
          initial={reduz ? { opacity: 0 } : { y: "38%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={reduz ? { opacity: 0 } : { y: "-38%", opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 0.61, 0.36, 1] }}
          className="block font-display text-[64px] leading-[1.05] font-semibold italic text-ouro tabular-nums sm:text-[84px] lg:text-[104px]"
        >
          {texto}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/* ── Contador / mensagem de abertura ────────────────────────────────── */

function Contagem() {
  const agora = useAgora();
  const reduz = useReducedMotion() ?? false;

  const segundosRestantes =
    agora === null ? null : Math.max(Math.floor(ALVO.getTime() / 1000) - agora, 0);
  const abriu = segundosRestantes === 0;
  const valores =
    segundosRestantes === null || segundosRestantes === 0
      ? null
      : partesDoRestante(segundosRestantes);

  const descricao = valores
    ? `Faltam ${valores[0]} dias, ${valores[1]} horas, ${valores[2]} minutos e ${valores[3]} segundos para 24 de dezembro de 2026.`
    : "Contagem regressiva até 24 de dezembro de 2026.";

  if (abriu) {
    return (
      <div className="flex flex-col items-center gap-6 text-center">
        <p className="font-display text-[40px] leading-tight italic text-ouro sm:text-5xl">
          O arquivo está aberto.
        </p>
        <Link
          href="/"
          className="font-inter text-[13px] font-medium tracking-[0.08em] text-ancestral uppercase transition-colors hover:text-ouro"
        >
          Explorar a coleção&nbsp;&rarr;
        </Link>
      </div>
    );
  }

  return (
    <dl
      role="timer"
      aria-live="off"
      className="flex items-start justify-center gap-4 sm:gap-8 lg:gap-10"
    >
      <span className="sr-only">{descricao}</span>
      {UNIDADES.map(({ label }, i) => (
        <Fragment key={label}>
          {i > 0 && (
            <span
              aria-hidden="true"
              className="mt-[0.32em] hidden h-[0.62em] w-px bg-ouro/30 sm:block"
            />
          )}
          <div className="flex flex-col items-center gap-3 sm:gap-4">
            <Digito valor={valores ? valores[i] : null} reduz={reduz} />
            <dt className="font-inter text-[13px] font-medium tracking-[0.08em] text-ancestral uppercase">
              {label}
            </dt>
          </div>
        </Fragment>
      ))}
    </dl>
  );
}

/* ── Menu (painel discreto, mesma mecânica do header oficial) ──────── */

function MenuConvite() {
  const [aberto, setAberto] = useState(false);
  const reduz = useReducedMotion();
  const linkWhats = montarLinkWhatsApp(mensagemContatoGeral());

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setAberto(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = aberto ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [aberto]);

  const itens = siteConfig.navegacao.map((item) => ({
    ...item,
    href: item.href.startsWith("/") ? item.href : `/${item.href}`,
  }));

  return (
    <>
      <button
        type="button"
        onClick={() => setAberto((v) => !v)}
        aria-label={aberto ? "Fechar menu" : "Abrir menu"}
        aria-expanded={aberto}
        aria-controls="menu-convite"
        className="absolute top-1/2 right-1 z-20 inline-flex size-11 -translate-y-1/2 items-center justify-center text-sepia transition-colors hover:text-ouro"
      >
        {aberto ? <X className="size-5" /> : <Menu className="size-5" />}
      </button>

      <AnimatePresence initial={false}>
        {aberto && (
          <motion.nav
            id="menu-convite"
            aria-label="Navegação"
            initial={reduz ? { opacity: 0 } : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduz ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.22, 0.61, 0.36, 1] }}
            className="fixed inset-x-0 top-[97px] bottom-0 z-10 bg-marfim/95 backdrop-blur-sm"
          >
            <ul className="flex flex-col items-center gap-2 pt-14">
              {itens.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setAberto(false)}
                    className="block px-6 py-3 font-display text-[26px] text-ancestral transition-colors hover:text-ouro"
                  >
                    {item.rotulo}
                  </a>
                </li>
              ))}
              <li className="mt-6">
                <a
                  href={linkWhats}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setAberto(false)}
                  className="inline-flex min-h-[44px] items-center gap-2 font-inter text-[13px] font-medium tracking-[0.08em] text-ancestral uppercase transition-colors hover:text-ouro"
                >
                  <WhatsAppIcon className="size-4" />
                  Falar no WhatsApp
                </a>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}

/* ── Página-convite ─────────────────────────────────────────────────── */

/**
 * Convite de pré-lançamento da PRIMORDY — contagem regressiva como
 * protagonista absoluta, em marfim, dourado envelhecido e sépia.
 */
export function ConviteEmBreve() {
  const reduz = useReducedMotion() ?? false;

  const agenda = {
    hidden: { opacity: 0, y: reduz ? 0 : 14 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 1.1, ease: [0.22, 0.61, 0.36, 1] as const },
    },
  };
  const cadencia = { hidden: {}, show: { transition: { staggerChildren: 0.18, delayChildren: 0.1 } } };

  return (
    <div className="font-inter flex min-h-dvh flex-col bg-marfim text-mineral">
      {/* ── Cabeçalho ── */}
      <header className="relative border-b border-ouro/25">
        <div className="relative flex h-24 items-center justify-center sm:h-28">
          <Link
            href="/"
            aria-label={`${siteConfig.marca.nome} — início`}
            className="flex min-h-[44px] flex-col items-center gap-1 rounded-[3px] focus-visible:outline-2"
          >
            <GlifoPrimordy className="size-5 text-ouro" />
            <span className="font-display text-[20px] font-semibold tracking-[0.42em] text-ancestral sm:text-[22px]">
              {siteConfig.marca.nome}
            </span>
            <span className="font-inter text-[11px] font-medium tracking-[0.12em] text-ancestral/80 uppercase">
              {siteConfig.marca.assinatura}
            </span>
          </Link>
          <MenuConvite />
        </div>
      </header>

      {/* ── Área principal ── */}
      <motion.main
        id="conteudo"
        variants={cadencia}
        initial="hidden"
        animate="show"
        className="flex flex-1 flex-col items-center justify-center gap-10 px-5 py-14 text-center sm:gap-12 lg:gap-14"
      >
        <motion.p
          variants={agenda}
          className="font-display text-[17px] italic text-ancestral sm:text-[19px]"
        >
          uma nova descoberta está chegando
        </motion.p>

        <motion.h1
          variants={agenda}
          className="max-w-[16ch] font-display text-[40px] leading-[1.08] tracking-[-0.01em] text-ancestral sm:text-[54px] lg:text-[62px]"
        >
          O tempo revela novos mundos.
        </motion.h1>

        <motion.div variants={agenda} className="w-full pt-2">
          <Contagem />
        </motion.div>

        <motion.div
          variants={agenda}
          className="flex flex-col items-center gap-3 pt-2"
        >
          <span
            aria-hidden="true"
            className="inline-block size-[6px] rotate-45 border border-ouro/70"
          />
          <p className="font-inter text-[13px] font-medium tracking-[0.14em] text-ancestral uppercase">
            24 de dezembro de 2026
          </p>
          <p className="max-w-[34ch] font-display text-[18px] italic leading-relaxed text-ancestral/90 sm:text-[20px]">
            Prepare-se para explorar nosso arquivo de descobertas.
          </p>
        </motion.div>
      </motion.main>

      {/* ── Rodapé ── */}
      <motion.footer
        variants={agenda}
        initial="hidden"
        animate="show"
        transition={{ delay: 0.8, duration: 1.1 }}
        className="border-t border-ouro/25 py-7"
      >
        <p className="text-center font-inter text-[13px] font-medium tracking-[0.14em] text-ancestral/80 uppercase">
          Feito para os curiosos
        </p>
      </motion.footer>
    </div>
  );
}
