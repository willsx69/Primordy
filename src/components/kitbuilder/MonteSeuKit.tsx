"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { toast } from "sonner";
import { Container } from "@/components/ui/Container";
import { Botao } from "@/components/ui/Botao";
import { WhatsAppIcon } from "@/components/ui/icons";
import {
  coresInstitucionais,
  itensDesejados,
  temas,
} from "@/data/formulario";
import { kitPorSlug } from "@/data/catalog";
import {
  copiarParaAreaDeTransferencia,
  mensagemKitPersonalizado,
  montarLinkWhatsApp,
} from "@/lib/whatsapp";
import { registrarEvento } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { JanelaDeslizante } from "@/lib/rateLimit";
import { FichaResumo, type EstadoFicha } from "@/components/kitbuilder/FichaResumo";

/* ────────────────────────────────────────────────────────── */

interface EstadoFormulario extends EstadoFicha {
  /** 06 · Observações. */
  obs: string;
}

const ESTADO_INICIAL: EstadoFormulario = {
  nome: "",
  tema: "",
  temaOutro: "",
  itens: [],
  quantidade: "1",
  cor: "",
  estilo: "",
  obs: "",
};

/** Etapas do protótipo: título + campos exibidos (numeração 01–06). */
type Campo = "nome" | "tema" | "itens" | "quantidade" | "cor" | "obs";

const ETAPAS: Array<{ titulo: string; campos: Campo[] }> = [
  { titulo: "A descoberta", campos: ["nome", "tema"] },
  { titulo: "O conteúdo", campos: ["itens", "quantidade"] },
  { titulo: "Os detalhes", campos: ["cor", "obs"] },
];

/** Chave do rascunho no localStorage — sobrevive a recarregamentos. */
const CHAVE_RASCUNHO = "primordy:rascunho-monte-seu-kit";

interface Rascunho {
  estado: EstadoFormulario;
  etapa: number;
}

/** Normaliza opções que deixaram a paleta (ex.: temas mesclados). */
function sanearEstado(e: EstadoFormulario): EstadoFormulario {
  const out = { ...e };
  if (!temas.some((t) => t.valor === out.tema)) {
    out.tema = "";
    out.temaOutro = "";
  }
  if (!coresInstitucionais.some((c) => c.nome === out.cor)) out.cor = "";
  return out;
}

function lerRascunho(): Rascunho | null {
  try {
    const bruto = window.localStorage.getItem(CHAVE_RASCUNHO);
    if (!bruto) return null;
    const dados = JSON.parse(bruto) as Partial<Rascunho>;
    return {
      estado: sanearEstado({ ...ESTADO_INICIAL, ...dados.estado }),
      etapa: dados.etapa === 2 || dados.etapa === 3 ? dados.etapa : 1,
    };
  } catch {
    return null;
  }
}

/** true quando o rascunho tem algo além dos valores iniciais. */
function temConteudo(e: EstadoFormulario, etapa: number): boolean {
  return etapa !== 1 || JSON.stringify(e) !== JSON.stringify(ESTADO_INICIAL);
}

/** Compara ?tema= com as opções ignorando acentos e maiúsculas. */
function normalizar(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase();
}

/* ── Validação por campo (mensagens do protótipo) ─────────── */

const VALIDA: Record<Campo, (e: EstadoFormulario) => string | null> = {
  nome: (e) =>
    e.nome.trim() ? null : "Informe seu nome para identificar a ficha.",
  tema: (e) =>
    !e.tema
      ? "Escolha um tema para o arquivo."
      : e.tema === "Outro" && !e.temaOutro.trim()
        ? "Conte qual tema você imagina."
        : null,
  itens: (e) => (e.itens.length ? null : "Selecione ao menos um item."),
  quantidade: (e) =>
    /^\d+$/.test(e.quantidade) && Number(e.quantidade) > 0
      ? null
      : "Informe uma quantidade a partir de 1.",
  // cor e obs são opcionais.
  cor: () => null,
  obs: () => null,
};

/** Alvo de foco quando o campo está inválido. */
function alvoDeFoco(campo: Campo, e: EstadoFormulario): string | null {
  if (campo === "nome") return "campo-nome";
  if (campo === "tema")
    return e.tema === "Outro"
      ? "campo-tema-outro"
      : temas.findIndex((t) => t.valor === e.tema) >= 0
        ? `chip-tema-${temas.findIndex((t) => t.valor === e.tema)}`
        : "chip-tema-0";
  if (campo === "itens") return "chip-item-0";
  if (campo === "quantidade") return "campo-quantidade";
  return null;
}

/* ── Rate limit do envio ─────────────────────────────────────
 * Site estático: o limite é por aba/sessão, no cliente.
 * Máx. 3 fichas por minuto, com 15s de intervalo mínimo entre
 * disparos — evita spam de abas do WhatsApp no atendimento. */
const LIMITE_ENVIO = { maximo: 3, janelaMs: 60_000, intervaloMinimoMs: 15_000 };

/* ──────────────────────────────────────────────────────────
   Visual (protótipo → tokens do projeto)
   ────────────────────────────────────────────────────────── */

const pillBase =
  "inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border px-4 text-[15px] font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2";

/** Tema selecionado: Marrom Ancestral com check. */
const pillSelecionado = "border-ancestral bg-ancestral text-pergaminho";
const pillNeutro =
  "border-pedra/60 bg-pergaminho text-mineral hover:border-ancestral";

/** Itens selecionado: Verde Fóssil com caixinha marcada (cantos 12px). */
const itemSelecionado = "border-fossil bg-fossil/10 text-fossil";
const itemNeutro =
  "border-pedra/60 bg-pergaminho text-mineral hover:border-ancestral";

const inputBase =
  "mt-2.5 w-full min-h-[46px] rounded-xl border-[0.8px] border-pedra/50 bg-[#fffdf7] px-3.5 py-2.5 text-[16px] leading-normal text-mineral placeholder:text-mineral/70 transition-colors focus:border-ancestral";

/* ────────────────────────────────────────────────────────── */

function Rotulo({
  id,
  numero,
  texto,
  opcional,
  htmlFor,
}: {
  id: string;
  numero: string;
  texto: string;
  opcional?: boolean;
  htmlFor?: string;
}) {
  const conteudo = (
    <>
      <i className="mr-2.5 font-mono not-italic text-ambar">{numero}</i>
      {texto}
      {opcional ? (
        <u className="ml-2 tracking-[0.05em] text-mineral/85 no-underline normal-case">
          (opcional)
        </u>
      ) : (
        <b className="ml-1 font-normal text-terracota" aria-hidden="true">
          *
        </b>
      )}
    </>
  );
  return htmlFor ? (
    <label htmlFor={htmlFor} id={id} className="catalogo block text-ancestral">
      {conteudo}
    </label>
  ) : (
    <span id={id} className="catalogo block text-ancestral">
      {conteudo}
    </span>
  );
}

function Erro({ id, texto }: { id: string; texto?: string }) {
  if (!texto) return null;
  return (
    <p
      id={id}
      role="alert"
      className="mt-2 flex items-center gap-1.5 text-[14px] font-semibold text-terracota"
    >
      {texto}
    </p>
  );
}

/* ────────────────────────────────────────────────────────── */

/**
 * Assistente "Monte seu kit" em três etapas — A descoberta, O conteúdo e
 * Os detalhes — realizado do protótipo (prototipo-monte-seu-kit (2).html,
 * removido do projeto após a implementação). Sem checkout: gera a ficha e
 * abre o WhatsApp com a mensagem pronta. Sem animação de entrada nos campos.
 *
 * Abaixo de 820px: a ficha vai para o topo recolhida ("Ver ficha") e a
 * navegação vira uma barra fixa na base do formulário (sticky), respeitando
 * env(safe-area-inset-bottom) e mantendo o campo em foco visível com o
 * teclado aberto.
 */
export function MonteSeuKit() {
  const [estado, setEstado] = useState<EstadoFormulario>(ESTADO_INICIAL);
  const [etapa, setEtapa] = useState<number>(1);
  const [erros, setErros] = useState<Partial<Record<Campo, string>>>({});
  const [abriu, setAbriu] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const timerRef = useRef<number | null>(null);
  const indicadorRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const montadoRef = useRef(false);
  const [limitador] = useState(() => new JanelaDeslizante(LIMITE_ENVIO));

  /* ── Mobile (<820px): barra fixa, teclado e ficha colapsável ─────────── */
  const [mobile, setMobile] = useState(false);
  const [fichaAberta, setFichaAberta] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 819.98px)");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMobile(mq.matches);
    const on = (e: MediaQueryListEvent) => setMobile(e.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  // Com o teclado aberto, centraliza o campo focado para a barra não cobri-lo.
  useEffect(() => {
    if (!mobile) return;
    const onFocusIn = (e: FocusEvent) => {
      const alvo = e.target;
      if (
        !(alvo instanceof HTMLElement) ||
        !alvo.matches("input, textarea") ||
        !formRef.current?.contains(alvo)
      )
        return;
      const t = window.setTimeout(
        () => alvo.scrollIntoView({ block: "center" }),
        150,
      );
      return () => window.clearTimeout(t);
    };
    document.addEventListener("focusin", onFocusIn);
    return () => document.removeEventListener("focusin", onFocusIn);
  }, [mobile]);

  /* ── Rascunho ─────────────────────────────────────────────────────────── */
  useEffect(() => {
    const rascunho = lerRascunho();
    if (rascunho && temConteudo(rascunho.estado, rascunho.etapa)) {
      // Sincronização com sistema externo (localStorage) após hidratação —
      // não pode vir do estado inicial sem divergir do HTML do servidor.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setEstado(rascunho.estado);
      setEtapa(rascunho.etapa);
    }
    montadoRef.current = true;
  }, []);

  useEffect(() => {
    if (!montadoRef.current) return;
    try {
      if (temConteudo(estado, etapa)) {
        window.localStorage.setItem(
          CHAVE_RASCUNHO,
          JSON.stringify({ estado, etapa }),
        );
      } else {
        window.localStorage.removeItem(CHAVE_RASCUNHO);
      }
    } catch {
      /* modo privado/sem storage — formulário segue funcionando em memória */
    }
  }, [estado, etapa]);

  /* ── Pré-seleção por URL: ?tema= e ?personalizar= ─────────────────────
   * Lida no mount (não via useSearchParams) para a página inteira sair
   * renderizada no servidor. Valores inválidos são ignorados. */
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const temaParam = p.get("tema");
    const personalizar = p.get("personalizar");
    const opcao = temaParam
      ? temas.find((t) => normalizar(t.valor) === normalizar(temaParam))
      : undefined;
    const kit = personalizar ? kitPorSlug(personalizar) : undefined;
    if (!opcao && !kit) return;
    // Sincronização com sistema externo (URL) após hidratação.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setEstado((e) => {
      let next = e;
      if (opcao && next.tema !== opcao.valor)
        next = { ...next, tema: opcao.valor };
      if (kit && !next.tema) next = { ...next, tema: kit.temas?.[0] ?? "" };
      return next;
    });
  }, []);

  /* ── Cooldown do rate limit ───────────────────────────────────────── */
  const temCooldown = cooldown > 0;
  useEffect(() => {
    if (!temCooldown) return;
    const id = window.setInterval(() => {
      setCooldown((s) => (s <= 1 ? 0 : s - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [temCooldown]);

  useEffect(
    () => () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    },
    [],
  );

  /* ── Navegação entre etapas ────────────────────────────────────────── */

  const atualizar = <K extends keyof EstadoFormulario>(
    campo: K,
    valor: EstadoFormulario[K],
  ) => {
    setEstado((e) => ({ ...e, [campo]: valor }));
    // Limpa o erro do campo assim que ele muda (comportamento do protótipo).
    setErros((errs) => {
      if (!(campo in errs)) return errs;
      const novo = { ...errs };
      delete novo[campo as Campo];
      return novo;
    });
  };

  /** Foco no indicador da etapa; no celular, rola sempre até ele. */
  const focarIndicador = () => {
    requestAnimationFrame(() => {
      const el = indicadorRef.current;
      if (!el) return;
      el.focus({ preventScroll: true });
      if (mobile) {
        // Rolagem para o topo da área visível, respeitando o header fixo
        // (scroll-padding-top: 88px no globals.css).
        el.scrollIntoView({ block: "start" });
        return;
      }
      const y = el.getBoundingClientRect().top;
      if (y < 0 || y > window.innerHeight * 0.6) el.scrollIntoView();
    });
  };

  const irParaEtapa = (n: number) => {
    setEtapa(n);
    focarIndicador();
  };

  const validarEtapa = (alvo: number, base: EstadoFormulario) => {
    const novos: Partial<Record<Campo, string>> = {};
    for (const campo of ETAPAS[alvo - 1].campos) {
      const msg = VALIDA[campo](base);
      if (msg) novos[campo] = msg;
    }
    return novos;
  };

  const alternarItem = (item: string) =>
    setEstado((e) => ({
      ...e,
      // Mantém a ordem das opções (como no protótipo), não a de clique.
      itens: e.itens.includes(item)
        ? e.itens.filter((i) => i !== item)
        : itensDesejados.filter((i) => i === item || e.itens.includes(i)),
    }));

  /** Setas no grupo de tema: percorre e seleciona (padrão radiogroup). */
  const teclasTema = (e: React.KeyboardEvent) => {
    const dir = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[
      e.key
    ];
    if (!dir) return;
    e.preventDefault();
    const atual = temas.findIndex((t) => t.valor === estado.tema);
    const prox = ((atual < 0 ? 0 : atual) + dir + temas.length) % temas.length;
    const valor = temas[prox].valor;
    setEstado((s) => ({ ...s, tema: valor }));
    setErros((errs) => {
      if (!errs.tema) return errs;
      const novo = { ...errs };
      delete novo.tema;
      return novo;
    });
    requestAnimationFrame(() =>
      document.getElementById(`chip-tema-${prox}`)?.focus(),
    );
  };

  const enviar = async () => {
    // Na etapa atual: se faltar algo, mostra o erro e move o foco.
    const novos = validarEtapa(etapa, estado);
    setErros(novos);
    if (Object.keys(novos).length > 0) {
      const primeiro = ETAPAS[etapa - 1].campos.find((c) => novos[c]);
      const alvo = primeiro ? alvoDeFoco(primeiro, estado) : null;
      if (alvo) document.getElementById(alvo)?.focus();
      return;
    }
    if (etapa < ETAPAS.length) {
      irParaEtapa(etapa + 1);
      return;
    }

    // Rate limit: bloqueia disparos em série do deep link do WhatsApp.
    const limite = limitador.tentar();
    if (!limite.liberado) {
      const seg = Math.ceil(limite.esperaMs / 1000);
      setCooldown(seg);
      toast.error("Calma aí — muitas fichas em sequência", {
        description: `Aguarde ${seg}s antes de gerar outra ficha.`,
        duration: 5000,
      });
      return;
    }

    // Campos opcionais vazios viram padrão na mensagem ("A definir"/"Nenhuma").
    const temaFinal =
      estado.tema === "Outro" && estado.temaOutro.trim()
        ? `Outro — ${estado.temaOutro.trim()}`
        : estado.tema;

    const mensagem = mensagemKitPersonalizado({
      nome: estado.nome.trim(),
      tema: temaFinal,
      itens: estado.itens,
      quantidade: Number(estado.quantidade),
      cor: estado.cor || undefined,
      estilo: estado.estilo,
      observacoes: estado.obs,
    });

    // A ficha SEMPRE vai no ?text= do deep link — é o que garante os valores
    // pré-preenchidos no WhatsApp (em celular a área de transferência é
    // pouco confiável entre abas). A cópia é só um reforço.
    const copiou = await copiarParaAreaDeTransferencia(mensagem);

    const link = document.createElement("a");
    link.href = montarLinkWhatsApp(mensagem);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    link.remove();

    setCooldown(limitador.esperaAtual());
    toast.success("Ficha gerada", {
      description: copiou
        ? "O WhatsApp abriu com a ficha pronta para enviar (também foi copiada, se preferir colar)."
        : "O WhatsApp abriu com a mensagem pronta — é só enviar ao atendimento.",
      duration: 6000,
    });
    setAbriu(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setAbriu(false), 6000);

    registrarEvento("ficha_gerada", { origem: "formulario" });
    try {
      window.localStorage.removeItem(CHAVE_RASCUNHO);
    } catch {
      /* sem storage — nada a limpar */
    }
    setEstado(ESTADO_INICIAL);
    setEtapa(1);
    setErros({});
  };

  /* ── Render ───────────────────────────────────────────────────────── */

  const ultima = etapa === ETAPAS.length;
  const etapaAtual = ETAPAS[etapa - 1];

  /** Linha-resumo da ficha no celular (ex.: "Mitologia · 2 itens · 2 kits"). */
  const nItens = estado.itens.length;
  const qtdValida =
    /^\d+$/.test(estado.quantidade) && Number(estado.quantidade) > 0;
  const resumoFicha = [
    estado.tema === "Outro"
      ? estado.temaOutro.trim()
        ? `Outro: ${estado.temaOutro.trim()}`
        : "Outro"
      : estado.tema || "Sua ficha",
    nItens ? `${nItens} ${nItens > 1 ? "itens" : "item"}` : "",
    qtdValida
      ? `${estado.quantidade} kit${Number(estado.quantidade) > 1 ? "s" : ""}`
      : "",
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <section
      id="monte-seu-kit"
      aria-label="Monte seu próprio arquivo"
      className="scroll-mt-24 border-y border-pedra/40 bg-osso/40 pb-16 pt-11"
    >
      <Container tamanho="ampla">
        {/* Abertura — título e promessa dos três passos */}
        <div className="mb-[30px]">
          <h1 className="font-display text-[clamp(34px,4.4vw,48px)] leading-[1.08] font-semibold tracking-[-0.01em] text-ancestral">
            Desenterre o kit <span className="italic">que você imagina.</span>
          </h1>
          <p className="mt-2.5 text-[17px] text-mineral/90">
            Três passos rápidos. No final, seu pedido abre pronto no WhatsApp.
          </p>
        </div>

        <div className="grid items-start gap-[22px] min-[820px]:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] min-[820px]:gap-14">
          {/* Coluna do formulário */}
          <div className="min-w-0">
            {/* Passos no topo — concluídos clicáveis, futuros travados */}
            <div
              ref={indicadorRef}
              tabIndex={-1}
              role="group"
              aria-label={`Etapa ${etapa} de ${ETAPAS.length}: ${etapaAtual.titulo}`}
              className="mb-8 scroll-mt-4 outline-none"
            >
              <ol className="grid grid-cols-3 gap-2.5">
                {ETAPAS.map((e, i) => {
                  const n = i + 1;
                  const atual = n === etapa;
                  const feito = n < etapa;
                  return (
                    <li key={e.titulo}>
                      <button
                        type="button"
                        disabled={!atual && !feito}
                        aria-current={atual ? "step" : undefined}
                        onClick={() => {
                          if (feito) irParaEtapa(n);
                        }}
                        className={cn(
                          "block w-full min-h-[52px] border-t-4 pt-1.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2",
                          atual || feito
                            ? "border-terracota text-mineral"
                            : "border-pedra/35 text-mineral/80",
                          feito ? "cursor-pointer hover:text-terracota" : "cursor-default",
                        )}
                      >
                        <span
                          className={cn(
                            "block pb-0.5 text-[14px] font-normal",
                            feito ? "text-terracota" : "text-mineral/80",
                          )}
                        >
                          {feito ? "Feito" : `Passo ${n}`}
                        </span>
                        <span className="block text-[15px] leading-[1.25] font-semibold min-[820px]:text-[16px]">
                          {e.titulo}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>

            <form
              ref={formRef}
              id="form-monte-kit"
              onSubmit={(e) => {
                e.preventDefault();
                void enviar();
              }}
              noValidate
              aria-label="Ficha do kit"
              className="relative"
            >
              {/* Sentinela — mantém o botão flutuante do WhatsApp escondido
                  enquanto o formulário está na tela. Sem pointer-events, não
                  interfere no clique nem no rastreamento delegados. */}
              <span
                aria-hidden="true"
                data-whats-cta="formulario-pagina"
                className="pointer-events-none absolute inset-0 block"
              />

              {/* ── 01 · Seu nome ── */}
              {etapaAtual.campos.includes("nome") && (
                <div className="mb-9">
                  <Rotulo
                    id="rotulo-nome"
                    htmlFor="campo-nome"
                    numero="01"
                    texto="Seu nome"
                  />
                  <input
                    id="campo-nome"
                    type="text"
                    autoComplete="name"
                    placeholder="Como devemos chamar você?"
                    value={estado.nome}
                    onChange={(e) => atualizar("nome", e.target.value)}
                    aria-required="true"
                    aria-invalid={Boolean(erros.nome)}
                    aria-describedby={erros.nome ? "erro-nome" : undefined}
                    className={cn(inputBase, erros.nome && "border-terracota")}
                  />
                  <Erro id="erro-nome" texto={erros.nome} />
                </div>
              )}

              {/* ── 02 · Tema desejado ── */}
              {etapaAtual.campos.includes("tema") && (
                <fieldset className="mb-9 border-0 p-0">
                  <Rotulo id="rotulo-tema" numero="02" texto="Tema desejado" />
                  <p className="mt-1 text-[14px] text-mineral/85" id="hi-tema">
                    Escolha o tema principal. Quer misturar? Conte nas
                    observações.
                  </p>
                  <div
                    role="radiogroup"
                    aria-label="Tema desejado"
                    aria-required="true"
                    aria-describedby="hi-tema erro-tema"
                    onKeyDown={teclasTema}
                    className="mt-3 flex flex-wrap gap-2"
                  >
                    {temas.map((t, i) => {
                      const sel = estado.tema === t.valor;
                      return (
                        <button
                          key={t.valor}
                          type="button"
                          id={`chip-tema-${i}`}
                          role="radio"
                          aria-checked={sel}
                          tabIndex={sel || (!estado.tema && i === 0) ? 0 : -1}
                          onClick={() => atualizar("tema", t.valor)}
                          className={cn(
                            pillBase,
                            sel ? pillSelecionado : pillNeutro,
                          )}
                        >
                          {sel && (
                            <Check
                              className="size-3.5"
                              strokeWidth={2.5}
                              aria-hidden="true"
                            />
                          )}
                          {t.rotulo}
                        </button>
                      );
                    })}
                  </div>
                  {estado.tema === "Outro" && (
                    <input
                      id="campo-tema-outro"
                      type="text"
                      aria-label="Qual tema você imagina?"
                      placeholder="Qual tema você imagina?"
                      value={estado.temaOutro}
                      onChange={(e) => atualizar("temaOutro", e.target.value)}
                      aria-invalid={Boolean(erros.tema)}
                      className={cn(inputBase, erros.tema && "border-terracota")}
                    />
                  )}
                  <Erro id="erro-tema" texto={erros.tema} />
                </fieldset>
              )}

              {/* ── 03 · Itens desejados ── */}
              {etapaAtual.campos.includes("itens") && (
                <fieldset
                  className="mb-9 border-0 p-0"
                  aria-describedby="hi-itens erro-itens"
                >
                  <Rotulo
                    id="rotulo-itens"
                    numero="03"
                    texto="Itens desejados"
                  />
                  <p className="mt-1 text-[14px] text-mineral/85" id="hi-itens">
                    Selecione quantos quiser.
                  </p>
                  <div
                    role="group"
                    aria-label="Itens desejados"
                    className="mt-3 flex flex-wrap gap-2"
                  >
                    {itensDesejados.map((item, i) => {
                      const sel = estado.itens.includes(item);
                      return (
                        <button
                          key={item}
                          type="button"
                          id={i === 0 ? "chip-item-0" : undefined}
                          aria-pressed={sel}
                          onClick={() => alternarItem(item)}
                          className={cn(
                            pillBase,
                            "gap-2 rounded-xl",
                            sel ? itemSelecionado : itemNeutro,
                          )}
                        >
                          <span
                            aria-hidden="true"
                            className={cn(
                              "grid size-4 place-items-center border",
                              sel
                                ? "border-fossil bg-fossil text-pergaminho"
                                : "border-pedra",
                            )}
                          >
                            {sel && (
                              <Check className="size-3" strokeWidth={3} />
                            )}
                          </span>
                          {item}
                        </button>
                      );
                    })}
                  </div>
                  <Erro id="erro-itens" texto={erros.itens} />
                </fieldset>
              )}

              {/* ── 04 · Quantidade ── */}
              {etapaAtual.campos.includes("quantidade") && (
                <div className="mb-9 max-w-[320px]">
                  <Rotulo
                    id="rotulo-quantidade"
                    htmlFor="campo-quantidade"
                    numero="04"
                    texto="Quantidade"
                  />
                  <div className="mt-2.5 flex w-[190px] gap-1.5 rounded-full border-[0.8px] border-pedra/50 bg-pergaminho p-1.5">
                    <button
                      type="button"
                      aria-label="Diminuir quantidade"
                      disabled={Number(estado.quantidade) <= 1}
                      onClick={() =>
                        atualizar(
                          "quantidade",
                          String(
                            Math.max(1, (Number(estado.quantidade) || 0) - 1),
                          ),
                        )
                      }
                      className="grid size-[46px] shrink-0 place-items-center rounded-full border border-pedra text-[20px] text-mineral transition-colors hover:bg-osso focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-default disabled:opacity-40"
                    >
                      −
                    </button>
                    <input
                      id="campo-quantidade"
                      type="number"
                      min={1}
                      step={1}
                      inputMode="numeric"
                      autoComplete="off"
                      value={estado.quantidade}
                      onChange={(e) => atualizar("quantidade", e.target.value)}
                      aria-invalid={Boolean(erros.quantidade)}
                      aria-describedby="erro-quantidade"
                      className="w-full min-w-0 border-0 bg-transparent p-0 text-center text-[18px] text-mineral [appearance:textfield] focus:outline-none [&::-webkit-inner-spin-button]:appearance-none"
                    />
                    <button
                      type="button"
                      aria-label="Aumentar quantidade"
                      onClick={() =>
                        atualizar(
                          "quantidade",
                          String((Number(estado.quantidade) || 0) + 1),
                        )
                      }
                      className="grid size-[46px] shrink-0 place-items-center rounded-full border border-pedra text-[20px] text-mineral transition-colors hover:bg-osso focus-visible:outline-2 focus-visible:outline-offset-2"
                    >
                      +
                    </button>
                  </div>
                  <Erro id="erro-quantidade" texto={erros.quantidade} />
                </div>
              )}

              {/* ── 05 · Cores ou estilo ── */}
              {etapaAtual.campos.includes("cor") && (
                <fieldset className="mb-9 border-0 p-0">
                  <Rotulo
                    id="rotulo-cores"
                    numero="05"
                    texto="Cores ou estilo"
                    opcional
                  />
                  <p className="mt-1 text-[14px] text-mineral/85">
                    Escolha a cor principal. Quer combinar? Descreva abaixo.
                  </p>
                  <div
                    role="group"
                    aria-label="Paleta institucional"
                    className="mt-3 flex flex-wrap gap-2"
                  >
                    {coresInstitucionais.map((cor) => {
                      const sel = estado.cor === cor.nome;
                      return (
                        <button
                          key={cor.nome}
                          type="button"
                          aria-pressed={sel}
                          onClick={() => atualizar("cor", sel ? "" : cor.nome)}
                          className={cn(
                            pillBase,
                            "gap-2 py-1 pl-1.5 pr-3.5",
                            sel
                              ? "border-ancestral bg-ancestral/10 text-mineral"
                              : "border-pedra/60 bg-transparent text-mineral/80 hover:border-ancestral",
                          )}
                        >
                          <span
                            aria-hidden="true"
                            className={cn(
                              "size-5 rounded-full border border-mineral/25",
                              sel && "ring-2 ring-ancestral/50",
                            )}
                            style={{ backgroundColor: cor.hex }}
                          />
                          {cor.nome}
                        </button>
                      );
                    })}
                  </div>
                  <input
                    id="campo-estilo"
                    type="text"
                    aria-label="Complemento de cores ou estilo desejado"
                    placeholder="Ou descreva: ex. tons terrosos e verde fóssil"
                    value={estado.estilo}
                    onChange={(e) => atualizar("estilo", e.target.value)}
                    className={inputBase}
                  />
                </fieldset>
              )}

              {/* ── 06 · Observações ── */}
              {etapaAtual.campos.includes("obs") && (
                <div className="mb-9">
                  <Rotulo
                    id="rotulo-obs"
                    htmlFor="campo-obs"
                    numero="06"
                    texto="Observações"
                    opcional
                  />
                  <textarea
                    id="campo-obs"
                    rows={3}
                    placeholder="Conte a história por trás da encomenda — ocasião, presente, referências…"
                    value={estado.obs}
                    onChange={(e) => atualizar("obs", e.target.value)}
                    className={cn(inputBase, "min-h-[89px] resize-y")}
                  />
                </div>
              )}

              {/* Navegação — inline no desktop; barra fixa na base no celular */}
              <div
                className={cn(
                  "sticky bottom-0 z-40 -mx-5 flex flex-nowrap items-center gap-3 border-t border-pedra/35 bg-pergaminho/95 px-5 pt-3 pb-[calc(12px+env(safe-area-inset-bottom))] backdrop-blur-md sm:-mx-8 sm:px-8",
                  "min-[820px]:static min-[820px]:z-auto min-[820px]:mx-0 min-[820px]:flex-wrap min-[820px]:gap-3 min-[820px]:border-0 min-[820px]:bg-transparent min-[820px]:px-0 min-[820px]:pt-0 min-[820px]:pb-0 min-[820px]:backdrop-blur-none",
                )}
              >
                {etapa > 1 && (
                  <Botao
                    type="button"
                    variante="secundario"
                    onClick={() => irParaEtapa(etapa - 1)}
                    className="shrink-0 px-5 sm:px-8"
                  >
                    Voltar
                  </Botao>
                )}
                <Botao
                  type="submit"
                  variante="primario"
                  disabled={ultima && cooldown > 0}
                  data-whats-cta={ultima ? "formulario" : undefined}
                  className="min-w-0 flex-1 px-5 sm:px-8"
                >
                  {ultima && (
                    <WhatsAppIcon className="size-5 shrink-0" aria-hidden="true" />
                  )}
                  {ultima
                    ? cooldown > 0
                      ? `Aguarde ${cooldown}s`
                      : "Solicitar orçamento"
                    : "Continuar"}
                </Botao>
              </div>

              <p
                role="status"
                aria-live="polite"
                className={cn(
                  "mt-3.5 text-[14px] font-semibold text-fossil transition-opacity duration-300",
                  abriu ? "opacity-100" : "opacity-0",
                )}
              >
                WhatsApp aberto com a ficha do formulário pronta — é só enviar.
              </p>
            </form>
          </div>

          {/* Ficha — no celular vai ao topo, recolhida ("Ver ficha") */}
          <div className="order-first min-w-0 min-[820px]:sticky min-[820px]:top-24 min-[820px]:order-none">
            <button
              type="button"
              aria-expanded={fichaAberta}
              onClick={() => setFichaAberta((v) => !v)}
              className="flex min-h-[50px] w-full items-center justify-between gap-3 rounded-[14px] border border-pedra/60 bg-osso px-4 text-left transition-colors hover:border-ancestral focus-visible:outline-2 focus-visible:outline-offset-2 min-[820px]:hidden"
            >
              <span className="catalogo min-w-0 flex-1 truncate text-mineral/90">
                {resumoFicha}
              </span>
              <b className="shrink-0 text-[15px] font-semibold text-terracota">
                {fichaAberta ? "Fechar" : "Ver ficha"}
              </b>
            </button>
            <div
              className={cn(
                "mt-3 min-[820px]:visible min-[820px]:block min-[820px]:mt-0",
                !fichaAberta && "hidden",
              )}
            >
              <FichaResumo estado={estado} />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
