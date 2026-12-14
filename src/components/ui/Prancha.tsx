import type { ReactNode } from "react";
import type { MotivoPrancha } from "@/types/catalog";
import { cn } from "@/lib/utils";

/* ============================================================
   Pranchas ilustrativas — gravuras em traço fino, no espírito
   das tábuas de catálogos científicos antigos.
   Usadas como identidade visual dos kits enquanto a marca não
   fornece fotografia. Nenhuma delas afirma composição real.
   ============================================================ */

/** Espiral logarítmica determinística (mesma saída em SSR/CSR). */
function espiral(a: number, b: number, thetaMax: number, passo = 0.09): string {
  const pontos: string[] = [];
  for (let t = 0; t <= thetaMax; t += passo) {
    const r = a * Math.exp(b * t);
    const x = 60 + r * Math.cos(t);
    const y = 60 - r * Math.sin(t);
    pontos.push(`${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return `M${pontos.join(" L")}`;
}

/** Costelas da amonita — radiais na volta externa, limitadas ao vão. */
function costelas(
  a: number,
  b: number,
  de: number,
  ate: number,
  passo: number,
): string[] {
  const linhas: string[] = [];
  for (let t = de; t <= ate; t += passo) {
    const r = a * Math.exp(b * t);
    const interna = a * Math.exp(b * (t - 2 * Math.PI));
    const comp = Math.min(6.5, (r - interna) * 0.42);
    const x1 = 60 + (r - 0.8) * Math.cos(t);
    const y1 = 60 - (r - 0.8) * Math.sin(t);
    const x2 = 60 + (r - 0.8 - comp) * Math.cos(t + 0.14);
    const y2 = 60 - (r - 0.8 - comp) * Math.sin(t + 0.14);
    linhas.push(`M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}`);
  }
  return linhas;
}

const AMONITA_ESPIRAL = espiral(4.15, 0.115, 21.99);
const AMONITA_COSTELAS = costelas(4.15, 0.115, 9, 21.6, 0.46);

/** Folhas da samambaia — pinas alternadas decrescendo até o ápice. */
const PINAS: ReactNode[] = Array.from({ length: 9 }, (_, i) => {
  const t = i;
  const bx = 63 - 1.5 * Math.sin(t * 0.6);
  const by = 98 - 9.3 * t;
  const L = 27 - 2.7 * t;
  const esquerda = `M${bx.toFixed(1)} ${by.toFixed(1)} Q${(bx - 0.55 * L).toFixed(1)} ${(by - 4).toFixed(1)} ${(bx - L).toFixed(1)} ${(by - 0.45 * L).toFixed(1)}`;
  const direita = `M${bx.toFixed(1)} ${by.toFixed(1)} Q${(bx + 0.5 * L).toFixed(1)} ${(by - 5).toFixed(1)} ${(bx + 0.88 * L).toFixed(1)} ${(by - 0.58 * L).toFixed(1)}`;
  return (
    <g key={`p${i}`} opacity={0.85}>
      <path d={esquerda} />
      <path d={direita} />
    </g>
  );
});

/** Raios do sol petroglifo. */
const RAIOS: ReactNode[] = Array.from({ length: 8 }, (_, i) => {
  const ang = (i * Math.PI) / 4;
  const x1 = 60 + 15 * Math.cos(ang);
  const y1 = 40 + 15 * Math.sin(ang);
  const x2 = 60 + 21.5 * Math.cos(ang);
  const y2 = 40 + 21.5 * Math.sin(ang);
  return (
    <line
      key={`r${i}`}
      x1={x1.toFixed(1)}
      y1={y1.toFixed(1)}
      x2={x2.toFixed(1)}
      y2={y2.toFixed(1)}
    />
  );
});

/** Segmentos torácicos do trilobita. */
const SEGMENTOS: ReactNode[] = Array.from({ length: 6 }, (_, i) => {
  const y = 50 + i * 6;
  return (
    <path key={`s${i}`} d={`M42 ${y} Q60 ${(y + 4.5).toFixed(1)} 78 ${y}`} opacity={0.55} />
  );
});

const MOTIVOS: Record<MotivoPrancha, ReactNode> = {
  amonita: (
    <g>
      <path d={AMONITA_ESPIRAL} />
      {AMONITA_COSTELAS.map((d, i) => (
        <path key={`costela-${i}`} d={d} opacity={0.75} />
      ))}
      <circle cx="60" cy="60" r="1.4" fill="currentColor" stroke="none" />
    </g>
  ),
  estratos: (
    <g>
      <path d="M8 32C24 26 42 38 60 31S94 25 112 30" />
      <path d="M8 50C26 44 44 56 62 49S96 43 112 48" />
      <path d="M8 68C28 62 46 74 64 67S96 61 112 66" />
      <path d="M8 86C26 80 42 91 60 85S94 79 112 84" opacity={0.6} />
      <circle cx="38" cy="41" r="3.6" />
      <circle cx="38" cy="41" r="1.1" fill="currentColor" stroke="none" />
      <path d="M94 42l4 1-2 4z" opacity={0.8} />
      <circle cx="24" cy="59" r="1" fill="currentColor" stroke="none" opacity={0.6} />
      <circle cx="92" cy="75" r="1" fill="currentColor" stroke="none" opacity={0.6} />
      <path d="M104 14V104" strokeDasharray="1 5" opacity={0.5} />
    </g>
  ),
  dente: (
    <g>
      {/* Dente de terópode — raiz, esmalte curvo e serrote */}
      <g transform="translate(58 52)">
        <path d="M-16 -36 C-4 -42 12 -38 20 -30 C12 -8 0 18 -6 44 C-14 22 -20 -4 -16 -36Z" />
        <path d="M-16 -36 C-8 -31 6 -31 20 -30" opacity={0.6} />
        <path d="M17 -24l4 1M11 -8l4 1M4 8l4 1M-1 24l3.5 .5" opacity={0.55} />
        <path d="M-10 -20C-8 -8 -4 6 -2 18" opacity={0.35} />
      </g>
      <path d="M14 102H106" opacity={0.4} />
      <path d="M30 102L36 94M62 102L58 96" opacity={0.35} />
      <circle cx="94" cy="86" r="1.2" fill="currentColor" stroke="none" opacity={0.5} />
      <circle cx="22" cy="78" r="1" fill="currentColor" stroke="none" opacity={0.5} />
    </g>
  ),
  petroglifo: (
    <g>
      <circle cx="60" cy="40" r="10.5" />
      <circle cx="60" cy="40" r="5" opacity={0.7} />
      {RAIOS}
      <path d="M10 84L24 76 38 86 52 76 66 87 80 77 94 87 110 79" />
      <circle cx="60" cy="66" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="52" cy="70" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="68" cy="70" r="1.3" fill="currentColor" stroke="none" />
    </g>
  ),
  trilobita: (
    <g>
      <path d="M60 22C75 22 83 38 83 58 83 78 72 94 60 99 48 94 37 78 37 58 37 38 45 22 60 22Z" />
      <path d="M41 40Q60 31 79 40" />
      <circle cx="50.5" cy="43.5" r="2" fill="currentColor" stroke="none" />
      <circle cx="69.5" cy="43.5" r="2" fill="currentColor" stroke="none" />
      <path d="M53 47V86" opacity={0.5} />
      <path d="M67 47V86" opacity={0.5} />
      {SEGMENTOS}
      <path d="M49 91Q60 97 71 91" />
      <circle cx="24" cy="30" r="1.6" opacity={0.5} />
      <circle cx="97" cy="52" r="1.3" opacity={0.5} />
      <circle cx="18" cy="74" r="1.1" opacity={0.5} />
      <path
        d="M12 108Q22 103.5 32 108T52 108T72 108T92 108T112 108"
        opacity={0.35}
      />
    </g>
  ),
  samambaia: (
    <g>
      <path d="M64 106C62 86 60 66 63 48 65 36 69 27 75 18" />
      {PINAS}
      <path d="M75 18C78 15 80 15 82 17" opacity={0.8} />
      <path d="M40 106H88" opacity={0.4} />
    </g>
  ),
  cranio: (
    <g>
      {/* Crânio de drago em perfil — calota, focinho dentado, presas e chifres */}
      <g transform="translate(8 14)">
        <ellipse cx="40" cy="44" rx="17" ry="15" />
        <path d="M52 38 L96 46 L96 54 L54 56 Z" />
        <path d="M88 54l-1.5 4M79 55l-1.5 4M70 56l-1.5 3.5" opacity={0.75} />
        <path d="M56 62 C70 64 86 60 94 54" />
        <circle cx="44" cy="42" r="4.5" />
        <path d="M92 47q2.5 1.5 0 3.5" opacity={0.7} />
        <path d="M28 32C18 24 10 22 4 24" />
        <path d="M31 38C22 33 14 32 7 33" />
        <path d="M36 54L28 62" opacity={0.7} />
        <path d="M50 40C48 48 48 52 52 56" opacity={0.5} />
      </g>
    </g>
  ),
  serpente: (
    <g>
      <path
        d="M22 98C40 98 44 80 34 68 26 58 32 42 50 42 62 42 66 56 78 56 90 56 94 44 90 34"
        strokeWidth={3.4}
      />
      <ellipse cx="91" cy="25.5" rx="5.5" ry="4" transform="rotate(-15 91 25.5)" />
      <circle cx="92.5" cy="24.5" r="0.9" fill="currentColor" stroke="none" />
      <path d="M90.5 20.5C90.5 17 92.5 15 95.5 14" opacity={0.8} />
      <path d="M95.5 14l2.5-1M95.5 14l2 2.2" opacity={0.8} />
      <path
        d="M12 107Q22 102.5 32 107T52 107T72 107T92 107T112 107"
        opacity={0.35}
      />
    </g>
  ),
  ankh: (
    <g>
      <path d="M60 17C52.5 17 47 25 47 33 47 41 53.5 47 60 47 66.5 47 73 41 73 33 73 25 67.5 17 60 17" />
      <path d="M60 47V103" />
      <path d="M41 61H79" />
      <path d="M20 26V96" opacity={0.45} />
      <path d="M100 26V96" opacity={0.45} />
      <circle cx="20" cy="36" r="1.8" opacity={0.6} />
      <path d="M16 48H24" opacity={0.6} />
      <path d="M16 60C18 56 22 56 24 60" opacity={0.6} />
      <path d="M17 72H23" opacity={0.6} />
      <circle cx="20" cy="84" r="1.8" fill="currentColor" stroke="none" opacity={0.6} />
      <path d="M96 40C98 36 102 36 104 40" opacity={0.6} />
      <circle cx="100" cy="52" r="1.8" opacity={0.6} />
      <path d="M96 64H104" opacity={0.6} />
      <path d="M97 76H103" opacity={0.6} />
      <circle cx="100" cy="88" r="1.8" fill="currentColor" stroke="none" opacity={0.6} />
    </g>
  ),
  scriptorium: (
    <g>
      <path d="M31 103V58C31 39 42 26 60 17 78 26 89 39 89 58V103" />
      <path d="M38 103V59C38 43 47 32 60 24.5 73 32 82 43 82 59V103" opacity={0.7} />
      <path d="M22 103H98" />
      <circle cx="60" cy="42" r="5.5" />
      <path d="M60 37.5V46.5M55.5 42H64.5" opacity={0.7} />
      <path d="M50 58H70" opacity={0.55} />
      <path d="M47 68H73" opacity={0.55} />
      <path d="M47 78H73" opacity={0.55} />
      <path d="M51 88H69" opacity={0.55} />
    </g>
  ),
  torii: (
    <g>
      <path d="M39 99L42 46" />
      <path d="M81 99L78 46" />
      <path d="M34 99H45" />
      <path d="M75 99H86" />
      <path d="M22 37C40 28 80 28 98 37" />
      <path d="M26 43H94" />
      <path d="M32 52H88" opacity={0.7} />
      <circle cx="24" cy="70" r="3.2" opacity={0.65} />
      <path d="M24 73.2C22.5 77 26 79.5 24.5 84" opacity={0.65} />
      <circle cx="96" cy="74" r="2.8" opacity={0.65} />
      <path d="M96 76.8C94.7 80 98 82 96.5 86" opacity={0.65} />
      <circle cx="89" cy="18" r="5.5" strokeDasharray="1 3" opacity={0.5} />
    </g>
  ),
  bussola: (
    <g>
      <circle cx="60" cy="60" r="45" opacity={0.4} />
      <circle cx="60" cy="60" r="38" opacity={0.6} />
      <path d="M60 12L66.5 53.5 108 60 66.5 66.5 60 108 53.5 66.5 12 60 53.5 53.5Z" />
      <path d="M81 39L66.5 53.5" opacity={0.5} />
      <path d="M39 39L53.5 53.5" opacity={0.5} />
      <path d="M81 81L66.5 66.5" opacity={0.5} />
      <path d="M39 81L53.5 66.5" opacity={0.5} />
      <circle cx="60" cy="60" r="3" fill="currentColor" stroke="none" />
    </g>
  ),
};

export function Motivo({
  motivo,
  className,
}: {
  motivo: MotivoPrancha;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {MOTIVOS[motivo]}
    </svg>
  );
}

/* ============================================================
   Prancha — o "cartão de espécime" do arquivo.
   ============================================================ */

interface PranchaProps {
  /** Rótulo da coleção, ex.: "COL. 01". */
  colecao: string;
  /** Código do kit, ex.: "001". */
  codigo: string;
  motivo: MotivoPrancha;
  /** Termo que legenda a gravura, ex.: "Estratigrafia". */
  legenda?: string;
  /** Nome do kit — compõe a descrição acessível da prancha. */
  nome?: string;
  className?: string;
  /** Proporção da moldura (card usa 4:5). */
  proporcao?: "4-5" | "quadrada";
}

export function Prancha({
  colecao,
  codigo,
  motivo,
  legenda,
  nome,
  className,
  proporcao = "4-5",
}: PranchaProps) {
  return (
    <figure
      role="img"
      aria-label={`Prancha ilustrativa do kit ${nome ?? codigo} — ${legenda ?? colecao}`}
      className={cn(
        "relative flex flex-col overflow-hidden border border-pedra/45 bg-pergaminho px-4 pt-3.5 pb-3",
        proporcao === "4-5" ? "aspect-[4/5]" : "aspect-square",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-[7px] border border-pedra/30"
      />
      <div className="catalogo relative z-10 flex items-center justify-between text-pedra">
        <span>{colecao}</span>
        <span>{`PRAN. ${codigo}`}</span>
      </div>
      <div className="relative z-10 flex flex-1 items-center justify-center py-2">
        <Motivo motivo={motivo} className="h-auto w-[62%] max-h-full text-ancestral/75" />
      </div>
      <figcaption className="catalogo relative z-10 text-center text-[10px] tracking-[0.24em] text-pedra normal-case">
        {legenda ?? "Arquivo visual"}
      </figcaption>
    </figure>
  );
}
