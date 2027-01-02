import type { Metadata } from "next";
import Image from "next/image";
import { Home, Layers } from "lucide-react";
import { Botao } from "@/components/ui/Botao";
import { Logo } from "@/components/ui/Logo";
import { Container } from "@/components/ui/Container";
import { BLUR_DATA_URL } from "@/data/imagens-blur";

export const metadata: Metadata = {
  title: "Página não encontrada",
  description:
    "O arquivo que você procura não existe neste acervo ou foi movido para outra gaveta.",
  robots: { index: false, follow: false },
};

/**
 * 404 — "Nas areias do tempo". Arte institucional de fundo (texto removido
 * do protótipo) com o conteúdo real em HTML: indexável, acessível e
 * responsivo, reproduzindo a composição do protótipo.
 */
export default function NaoEncontrado() {
  return (
    <main className="relative isolate flex min-h-dvh flex-col justify-center overflow-hidden bg-pergaminho py-24">
      {/* Fundo — cena das areias com bússola e amonita */}
      <Image
        src="/img/erro-404-nas-areias-do-tempo.webp"
        alt=""
        aria-hidden="true"
        fill
        priority
        sizes="100vw"
        placeholder="blur"
        blurDataURL={BLUR_DATA_URL["/img/erro-404-nas-areias-do-tempo.webp"]}
        className="object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-pergaminho/20 via-transparent to-pergaminho/40"
      />

      <Container
        tamanho="ampla"
        className="relative flex flex-col items-center text-center"
      >
        <Logo compacto={false} />

        <p
          aria-hidden="true"
          className="mt-8 font-display text-[104px] leading-[0.9] font-semibold tracking-[0.02em] text-ancestral sm:text-[152px]"
        >
          404
        </p>
        <h1 className="mt-1 font-display text-[34px] leading-tight text-ancestral sm:text-[44px]">
          Página não encontrada
        </h1>

        <div aria-hidden="true" className="mt-8 flex items-center gap-3">
          <span className="h-px w-16 bg-gradient-to-r from-transparent to-terracota/60 sm:w-24" />
          <span className="inline-block size-2.5 rotate-45 border border-terracota/70" />
          <span className="h-px w-16 bg-gradient-to-l from-transparent to-terracota/60 sm:w-24" />
        </div>

        <p className="mt-8 max-w-md font-display text-[21px] italic leading-snug text-ancestral/85 sm:text-[24px]">
          Parece que este arquivo se perdeu nas areias do tempo.
        </p>

        <div className="mt-10 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
          <Botao href="/" variante="primario" seta>
            <Home className="size-4" />
            Voltar ao início
          </Botao>
          <Botao
            href="/catalogo"
            variante="secundario"
            seta
            className="bg-pergaminho/55 backdrop-blur-[1px]"
          >
            <Layers className="size-4" />
            Ver catálogo
          </Botao>
        </div>

        <p className="catalogo mt-12 text-pedra">
          FICHA 404 · ARQUIVO NÃO LOCALIZADO NA ESTANTE
        </p>
      </Container>
    </main>
  );
}
