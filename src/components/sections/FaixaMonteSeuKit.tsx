import Image from "next/image";
import { Botao } from "@/components/ui/Botao";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { BLUR_DATA_URL } from "@/data/imagens-blur";
import { cn } from "@/lib/utils";

/**
 * Faixa "Monte seu kit" na home — chamada curta para a página dedicada.
 * Mantém id="monte-seu-kit" para os links antigos de âncora.
 *
 * Composição (exemplo-faixa-monte-seu-kit):
 * - Desktop (≥1100px): três colunas verticalmente centradas — texto, fotos, botão.
 * - 768–1100px: duas colunas (texto + botão abaixo | fotos menores).
 * - <768px: empilhado — texto, fotos, botão na largura toda.
 */

/** Cartões em leque — imagens já existentes no acervo (public/img). */
const FOTOS: Array<{
  src: string;
  /** Rotação do cartão; o centro fica reto e à frente. */
  inclinacao: string;
  /** Recuo lateral que produz a leve sobreposição. */
  sobreposicao: string;
  /** Afundamento dos cartões laterais em relação ao centro. */
  deslocamento?: string;
}> = [
  {
    src: "/img/Kit_01_Estratos_do_Tempo.webp",
    inclinacao: "-rotate-8",
    deslocamento: "translate-y-2 md:translate-y-3",
    sobreposicao: "mr-[-36px] md:mr-[-28px] min-[1100px]:mr-[-40px]",
  },
  {
    src: "/img/Kit_04_Abismo_Primordial.webp",
    inclinacao: "",
    sobreposicao: "relative z-10",
  },
  {
    src: "/img/Kit_03_Antes_do_Brasil_Existir.webp",
    inclinacao: "rotate-8",
    deslocamento: "translate-y-2 md:translate-y-3",
    sobreposicao: "ml-[-36px] md:ml-[-28px] min-[1100px]:ml-[-40px]",
  },
];

/** Caixa do cartão de foto em cada faixa de largura. */
const CAIXA_FOTO = cn(
  "block object-cover rounded-xl border-[5px] border-pergaminho",
  "shadow-[0_12px_30px_rgba(20,16,12,0.28)]",
  "h-[140px] w-[122px]",
  "md:h-[158px] md:w-[136px]",
  "min-[1100px]:h-[194px] min-[1100px]:w-[172px]",
);

/** Larguras de renderização por breakpoint (DPR é resolvido pelo srcset). */
const SIZES_FOTO =
  "(min-width: 1100px) 172px, (min-width: 768px) 136px, 122px";

export function FaixaMonteSeuKit() {
  return (
    <section
      id="monte-seu-kit"
      aria-label="Monte seu próprio arquivo"
      className="secao-escura mt-14 scroll-mt-24 overflow-x-clip border-y border-pergaminho/25 bg-fossil lg:mt-20"
    >
      <Container
        tamanho="ampla"
        className="flex flex-col gap-8 py-12 md:grid md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-x-8 lg:py-14 min-[1100px]:grid-cols-[minmax(0,1fr)_auto_auto]"
      >
        {/* ── Texto ── */}
        <div className="min-w-0">
          <Eyebrow marcador destaque escura>
            Monte seu arquivo
          </Eyebrow>
          <h2 className="mt-3 max-w-[430px] font-display text-[35px] leading-[1.1] font-semibold tracking-[-0.01em] text-pergaminho md:text-[40px] min-[1100px]:text-[46px]">
            Desenterre o kit <span className="italic">que você imagina.</span>
          </h2>
          <p className="mt-3 max-w-[430px] text-[18px] leading-[1.6] text-pergaminho/85">
            Escolha o tema, selecione os itens e receba seu orçamento pelo
            WhatsApp.
          </p>
        </div>

        {/* ── Fotos em leque ── */}
        {/* No mobile, o px-3 da invólucro acomoda a projeção das rotações
            (≈10px por lado) sem gerar rolagem lateral em 360px. */}
        <div
          className="mx-auto flex justify-center px-3 md:col-start-2 md:row-span-2 md:row-start-1 md:justify-end md:px-0"
        >
          {FOTOS.map((foto) => (
            <div
              key={foto.src}
              className={cn(
                "leading-none",
                foto.inclinacao,
                foto.deslocamento,
                foto.sobreposicao,
              )}
            >
              <Image
                src={foto.src}
                alt=""
                width={172}
                height={194}
                sizes={SIZES_FOTO}
                placeholder="blur"
                blurDataURL={BLUR_DATA_URL[foto.src]}
                className={CAIXA_FOTO}
              />
            </div>
          ))}
        </div>

        {/* ── Botão ── */}
        <Botao
          href="/monte-seu-kit"
          variante="dourado"
          seta
          className="w-full md:w-auto md:col-start-1 md:row-start-2 md:justify-self-start min-[1100px]:col-start-3 min-[1100px]:row-span-2 min-[1100px]:row-start-1 min-[1100px]:self-center"
        >
          Criar meu kit
        </Botao>
      </Container>
    </section>
  );
}
