"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AlertCircle, Check, ClipboardList, Tag, X } from "lucide-react";
import { toast } from "sonner";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/ui/icons";
import {
  coresInstitucionais,
  itensDesejados,
  temas,
  tiposProduto,
} from "@/data/formulario";
import { kitPorSlug } from "@/data/catalog";
import { siteConfig } from "@/config/site.config";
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
  temaOutro: string;
  itens: string[];
  itensOutro: string;
  observacoes: string;
  /** Slug do kit de referência (pré-selecionado via "Personalizar este kit"). */
  kitRef: string;
}

const ESTADO_INICIAL: EstadoFormulario = {
  nome: "",
  tema: "",
  temaOutro: "",
  tipo: "",
  itens: [],
  itensOutro: "",
  quantidade: "1",
  cores: [],
  coresTexto: "",
  observacoes: "",
  orcamento: "",
  kitRef: "",
};

/** Chave do rascunho no localStorage — sobrevive a recarregamentos. */
const CHAVE_RASCUNHO = "primordy:rascunho-monte-seu-kit";

function lerRascunho(): EstadoFormulario | null {
  try {
    const bruto = window.localStorage.getItem(CHAVE_RASCUNHO);
    if (!bruto) return null;
    const dados = JSON.parse(bruto) as Partial<EstadoFormulario>;
    return { ...ESTADO_INICIAL, ...dados };
  } catch {
    return null;
  }
}

/** true quando o rascunho tem algo além dos valores iniciais. */
function temConteudo(e: EstadoFormulario): boolean {
  return JSON.stringify(e) !== JSON.stringify(ESTADO_INICIAL);
}

type CampoObrigatorio = "nome" | "tema" | "itens" | "quantidade";
type Erros = Partial<Record<CampoObrigatorio, string>>;

const ROTULO_CAMPO: Record<CampoObrigatorio, string> = {
  nome: "campo-nome",
  tema: "chip-tema-0",
  itens: "chip-item-0",
  quantidade: "campo-quantidade",
};

/* ── Rate limit do envio ─────────────────────────────────────
 * Site estático: o limite é por aba/sessão, no cliente.
 * Máx. 3 fichas por minuto, com 15s de intervalo mínimo entre
 * disparos — evita spam de abas do WhatsApp no atendimento. */
const LIMITE_ENVIO = { maximo: 3, janelaMs: 60_000, intervaloMinimoMs: 15_000 };

/* ────────────────────────────────────────────────────────── */

interface ChipProps {
  rotulo: string;
  ativo: boolean;
  aoAlternar: () => void;
  id?: string;
}

/** Chip de seleção (tema/tipo) — acessível por teclado. */
function Chip({ rotulo, ativo, aoAlternar, id }: ChipProps) {
  return (
    <button
      type="button"
      id={id}
      onClick={aoAlternar}
      aria-pressed={ativo}
      className={cn(
        "inline-flex min-h-[44px] items-center gap-1.5 rounded-full border px-4 text-[13px] font-medium transition-all duration-200",
        ativo
          ? "border-ancestral bg-ancestral text-pergaminho"
          : "border-pedra/60 bg-pergaminho text-mineral/75 hover:border-ancestral/60",
      )}
    >
      {ativo && <Check className="size-3.5" aria-hidden="true" />}
      {rotulo}
    </button>
  );
}

/** Chip com amostra de cor (paleta institucional). */
function ChipCor({ cor, ativo, aoAlternar }: {
  cor: (typeof coresInstitucionais)[number];
  ativo: boolean;
  aoAlternar: () => void;
}) {
  return (
    <button
      type="button"
      onClick={aoAlternar}
      aria-pressed={ativo}
      className={cn(
        "inline-flex min-h-[44px] items-center gap-2 rounded-full border py-1 pl-1.5 pr-3.5 text-[12px] transition-all duration-200",
        ativo
          ? "border-ancestral bg-ancestral/10 text-mineral"
          : "border-pedra/50 text-mineral/65 hover:border-ancestral/50",
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "size-5 rounded-full border",
          ativo ? "border-ancestral ring-1 ring-ancestral/40" : "border-mineral/25",
        )}
        style={{ backgroundColor: cor.hex }}
      />
      {cor.nome}
    </button>
  );
}

function ErroDeCampo({ id, children }: { id: string; children: string }) {
  return (
    <p
      id={id}
      role="alert"
      className="mt-2 flex items-center gap-1.5 text-[12.5px] font-medium text-terracota"
    >
      <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
      {children}
    </p>
  );
}

function Rotulo({
  htmlFor,
  numero,
  texto,
  opcional,
}: {
  htmlFor?: string;
  numero: string;
  texto: string;
  opcional?: boolean;
}) {
  return (
    <div className="flex items-baseline gap-2.5">
      <span aria-hidden="true" className="catalogo text-ambar">
        {numero}
      </span>
      {htmlFor ? (
        <label htmlFor={htmlFor} className="catalogo text-ancestral">
          {texto}
          {opcional ? (
            <span className="ml-2 text-pedra normal-case tracking-normal">
              (opcional)
            </span>
          ) : (
            <span className="ml-1 text-terracota" aria-hidden="true">
              *
            </span>
          )}
        </label>
      ) : (
        <p
          className="catalogo text-ancestral"
          id={`rotulo-${numero.replace(/\W/g, "")}`}
        >
          {texto}
          {opcional ? (
            <span className="ml-2 text-pedra normal-case tracking-normal">
              (opcional)
            </span>
          ) : (
            <span className="ml-1 text-terracota" aria-hidden="true">
              *
            </span>
          )}
        </p>
      )}
    </div>
  );
}

const inputBase =
  "mt-2.5 w-full min-h-[46px] border border-pedra/50 bg-pergaminho px-3.5 py-2.5 text-[15px] text-mineral placeholder:text-mineral/35 transition-colors focus:border-ancestral";

/* ────────────────────────────────────────────────────────── */

/**
 * "Monte seu arquivo" — formulário de personalização com resumo dinâmico.
 * Sem checkout: gera uma ficha e abre o WhatsApp com a mensagem pronta.
 * Envios protegidos por rate limit em janela deslizante (ver lib/rateLimit).
 */
export function MonteSeuKit() {
  const [estado, setEstado] = useState<EstadoFormulario>(ESTADO_INICIAL);
  const [erros, setErros] = useState<Erros>({});
  const [abriu, setAbriu] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const timerRef = useRef<number | null>(null);
  const [limitador] = useState(() => new JanelaDeslizante(LIMITE_ENVIO));
  const busca = useSearchParams();

  /* ── Rascunho: restaura ao montar, grava a cada mudança ───────────── */
  useEffect(() => {
    const rascunho = lerRascunho();
    if (rascunho && temConteudo(rascunho)) {
      // Sincronização com sistema externo (localStorage) após hidratação —
      // não pode vir do estado inicial sem divergir do HTML do servidor.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setEstado((atual) => (temConteudo(atual) ? atual : rascunho));
    }
  }, []);

  useEffect(() => {
    try {
      if (temConteudo(estado)) {
        window.localStorage.setItem(CHAVE_RASCUNHO, JSON.stringify(estado));
      } else {
        window.localStorage.removeItem(CHAVE_RASCUNHO);
      }
    } catch {
      /* modo privado/sem storage — formulário segue funcionando em memória */
    }
  }, [estado]);

  /* ── Pré-seleção via /?personalizar=slug (modal e página do kit) ──── */
  const personalizar = busca.get("personalizar");
  useEffect(() => {
    if (!personalizar) return;
    const kit = kitPorSlug(personalizar);
    if (!kit) return;
    // Sincronização com sistema externo (URL) após hidratação.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setEstado((e) =>
      e.kitRef === kit.slug
        ? e
        : {
            ...e,
            kitRef: kit.slug,
            tema: e.tema || kit.temas?.[0] || "",
            tipo: e.tipo || "Kit misto",
          },
    );
  }, [personalizar]);

  const kitReferencia = estado.kitRef ? kitPorSlug(estado.kitRef) : undefined;

  /* Contagem regressiva do rate limit — decrementa a cada segundo. */
  const temCooldown = cooldown > 0;
  useEffect(() => {
    if (!temCooldown) return;
    const id = window.setInterval(() => {
      setCooldown((s) => (s <= 1 ? 0 : s - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [temCooldown]);

  const temFaixas = siteConfig.faixasDeOrcamento.length > 0;

  const atualizar = <K extends keyof EstadoFormulario>(
    campo: K,
    valor: EstadoFormulario[K],
  ) => {
    setEstado((e) => ({ ...e, [campo]: valor }));
    if (campo in ROTULO_CAMPO) {
      setErros((errs) => {
        if (!(campo in errs)) return errs;
        const novo = { ...errs };
        delete novo[campo as CampoObrigatorio];
        return novo;
      });
    }
  };

  const alternarItem = (item: string) =>
    setEstado((e) => ({
      ...e,
      itens: e.itens.includes(item)
        ? e.itens.filter((i) => i !== item)
        : [...e.itens, item],
    }));

  const alternarCor = (nome: string) =>
    setEstado((e) => ({
      ...e,
      cores: e.cores.includes(nome)
        ? e.cores.filter((c) => c !== nome)
        : [...e.cores, nome],
    }));

  const valida = (): Erros => {
    const novos: Erros = {};
    if (!estado.nome.trim())
      novos.nome = "Informe seu nome para identificar a ficha.";
    if (!estado.tema) novos.tema = "Escolha ao menos um tema para o arquivo.";
    if (estado.itens.length === 0)
      novos.itens = "Selecione ao menos um item desejado.";
    const qtd = Number(estado.quantidade);
    if (!estado.quantidade || Number.isNaN(qtd) || qtd < 1)
      novos.quantidade = "A quantidade mínima é 1 kit.";
    return novos;
  };

  const prontaEnvio = useMemo(
    () =>
      Boolean(
        estado.nome.trim() &&
          estado.tema &&
          estado.itens.length > 0 &&
          Number(estado.quantidade) >= 1,
      ),
    [estado],
  );

  const aoSubmeter = async (e: React.FormEvent) => {
    e.preventDefault();
    const novos = valida();
    setErros(novos);

    const primeiroErro = (Object.keys(novos) as CampoObrigatorio[])[0];
    if (primeiroErro) {
      document.getElementById(ROTULO_CAMPO[primeiroErro])?.focus();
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

    const temaFinal =
      estado.tema === "Outro" && estado.temaOutro.trim()
        ? `Outro — ${estado.temaOutro.trim()}`
        : estado.tema;

    const itensFinais = estado.itens.map((item) =>
      item === "Outros" && estado.itensOutro.trim()
        ? `Outros (${estado.itensOutro.trim()})`
        : item,
    );

    const coresResumo = [
      estado.cores.join(", "),
      estado.coresTexto.trim(),
    ]
      .filter(Boolean)
      .join(" · ");

    const mensagem = mensagemKitPersonalizado({
      nome: estado.nome.trim(),
      tema: temaFinal,
      tipo: estado.tipo || undefined,
      itens: itensFinais,
      quantidade: Number(estado.quantidade),
      coresEstilo: coresResumo || undefined,
      observacoes: estado.observacoes.trim() || undefined,
      orcamento: estado.orcamento || undefined,
      kitReferencia: kitReferencia
        ? {
            codigo: kitReferencia.codigo,
            colecao: kitReferencia.colecao,
            nome: kitReferencia.nome,
          }
        : undefined,
    });

    // A ficha SEMPRE vai no ?text= do deep link — é o que garante os valores
    // do formulário chegarem pré-preenchidos no WhatsApp (em celular a área
    // de transferência é pouco confiável entre abas). A cópia é só um reforço:
    // se funcionar, o aviso sugere colar também, mas a mensagem nunca
    // depende dela.
    const copiou = await copiarParaAreaDeTransferencia(mensagem);

    // Âncora real + click(): mesmo caminho dos demais botões do site.
    // window.open com "noopener,noreferrer" faz o Chrome tratar o deep link
    // do wa.me como partilha genérica — a mensagem não chegava pré-preenchida.
    const link = document.createElement("a");
    link.href = montarLinkWhatsApp(mensagem);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    link.remove();

    // Botão entra em contagem até o próximo disparo permitido pela janela.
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

    // Evento de conversão + limpeza do rascunho: a ficha já foi entregue.
    registrarEvento("ficha_gerada", {
      kit: estado.kitRef || undefined,
      origem: "formulario",
    });
    try {
      window.localStorage.removeItem(CHAVE_RASCUNHO);
    } catch {
      /* sem storage — nada a limpar */
    }
    setEstado(ESTADO_INICIAL);
    setErros({});
  };

  // Limpa o timer do aviso "ficha gerada" ao desmontar.
  useEffect(
    () => () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    },
    [],
  );

  return (
    <section
      id="monte-seu-kit"
      aria-label="Monte seu próprio arquivo"
      className="mt-16 scroll-mt-24 border-y border-pedra/40 bg-osso/40 py-16 lg:mt-32 lg:py-24"
    >
      <Container tamanho="ampla">
        <SectionHeading
          numero="II"
          rotulo="Monte seu próprio arquivo"
          titulo={
            <>
              Desenterre o kit{" "}
              <span className="italic">que você imagina.</span>
            </>
          }
          descricao="Descreva a descoberta que você procura. A ficha preenchida aqui se transforma numa mensagem pronta para o nosso atendimento — sem checkout, sem preços automáticos."
        />

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14">
          {/* Formulário */}
          <Reveal>
            <form onSubmit={aoSubmeter} noValidate className="space-y-9">
              {/* Kit de referência — vindo de "Personalizar este kit" */}
              {kitReferencia && (
                <div className="flex flex-wrap items-center justify-between gap-3 border border-terracota/40 bg-osso/70 px-4 py-3">
                  <p className="flex items-center gap-2.5 text-[14px] text-ancestral">
                    <Tag className="size-4 shrink-0 text-terracota" aria-hidden="true" />
                    <span>
                      {`Partindo da ficha `}
                      <strong className="font-semibold">
                        {`${kitReferencia.nome} · Kit ${kitReferencia.codigo}`}
                      </strong>
                    </span>
                  </p>
                  <button
                    type="button"
                    onClick={() => setEstado((e) => ({ ...e, kitRef: "" }))}
                    aria-label={`Remover kit ${kitReferencia.nome} da referência`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[2px] text-[12px] text-mineral/60 transition-colors hover:text-terracota focus-visible:outline-2 focus-visible:outline-offset-2"
                  >
                    <X className="size-3.5" aria-hidden="true" />
                    Remover
                  </button>
                </div>
              )}

              {/* 1 · Nome */}
              <div>
                <Rotulo htmlFor="campo-nome" numero="01" texto="Seu nome" />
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
                {erros.nome && <ErroDeCampo id="erro-nome">{erros.nome}</ErroDeCampo>}
              </div>

              {/* 2 · Tema */}
              <fieldset
                aria-labelledby="rotulo-02"
                aria-describedby={erros.tema ? "erro-tema" : undefined}
              >
                <Rotulo numero="02" texto="Tema desejado" />
                <div
                  role="group"
                  aria-label="Temas disponíveis"
                  className="mt-3 flex flex-wrap gap-2"
                >
                  {temas.map((t, i) => (
                    <Chip
                      key={t.valor}
                      id={i === 0 ? "chip-tema-0" : undefined}
                      rotulo={t.rotulo}
                      ativo={estado.tema === t.valor}
                      aoAlternar={() =>
                        atualizar("tema", estado.tema === t.valor ? "" : t.valor)
                      }
                    />
                  ))}
                </div>
                {erros.tema && <ErroDeCampo id="erro-tema">{erros.tema}</ErroDeCampo>}
                {estado.tema === "Outro" && (
                  <div className="mt-3">
                    <label
                      htmlFor="campo-tema-outro"
                      className="catalogo text-pedra"
                    >
                      Descreva o tema
                    </label>
                    <input
                      id="campo-tema-outro"
                      type="text"
                      placeholder="Ex.: bioluminescenza marinha"
                      value={estado.temaOutro}
                      onChange={(e) => atualizar("temaOutro", e.target.value)}
                      className={inputBase}
                    />
                  </div>
                )}
              </fieldset>

              {/* 3 · Tipo de produto */}
              <fieldset aria-labelledby="rotulo-03">
                <Rotulo numero="03" texto="Tipo de produto" opcional />
                <div
                  role="group"
                  aria-label="Tipos de produto"
                  className="mt-3 flex flex-wrap gap-2"
                >
                  {tiposProduto.map((tipo) => (
                    <Chip
                      key={tipo}
                      rotulo={tipo}
                      ativo={estado.tipo === tipo}
                      aoAlternar={() =>
                        atualizar("tipo", estado.tipo === tipo ? "" : tipo)
                      }
                    />
                  ))}
                </div>
              </fieldset>

              {/* 4 · Itens desejados */}
              <fieldset
                aria-labelledby="rotulo-04"
                aria-describedby={erros.itens ? "erro-itens" : undefined}
              >
                <Rotulo numero="04" texto="Itens desejados" />
                <p className="mt-1 text-[12.5px] text-mineral/50">
                  Selecione quantos quiser.
                </p>
                <div
                  role="group"
                  aria-label="Itens desejados"
                  className="mt-3 flex flex-wrap gap-2"
                >
                  {itensDesejados.map((item, i) => (
                    <button
                      key={item}
                      type="button"
                      id={i === 0 ? "chip-item-0" : undefined}
                      onClick={() => alternarItem(item)}
                      aria-pressed={estado.itens.includes(item)}
                      className={cn(
                        "inline-flex min-h-[44px] items-center gap-2 rounded-[3px] border px-4 text-[13px] font-medium transition-all duration-200",
                        estado.itens.includes(item)
                          ? "border-fossil bg-fossil/10 text-fossil"
                          : "border-pedra/60 bg-pergaminho text-mineral/75 hover:border-fossil/50",
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "grid size-4 place-items-center border",
                          estado.itens.includes(item)
                            ? "border-fossil bg-fossil text-pergaminho"
                            : "border-pedra",
                        )}
                      >
                        {estado.itens.includes(item) && (
                          <Check className="size-3" strokeWidth={3} />
                        )}
                      </span>
                      {item}
                    </button>
                  ))}
                </div>
                {erros.itens && (
                  <ErroDeCampo id="erro-itens">{erros.itens}</ErroDeCampo>
                )}
                {estado.itens.includes("Outros") && (
                  <div className="mt-3">
                    <label
                      htmlFor="campo-itens-outro"
                      className="catalogo text-pedra"
                    >
                      Quais itens?
                    </label>
                    <input
                      id="campo-itens-outro"
                      type="text"
                      placeholder="Ex.: cartões-postais, carimbos, envelopes"
                      value={estado.itensOutro}
                      onChange={(e) => atualizar("itensOutro", e.target.value)}
                      className={inputBase}
                    />
                  </div>
                )}
              </fieldset>

              {/* 5 · Quantidade */}
              <div className="max-w-xs">
                <Rotulo
                  htmlFor="campo-quantidade"
                  numero="05"
                  texto="Quantidade"
                />
                <input
                  id="campo-quantidade"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  step={1}
                  value={estado.quantidade}
                  onChange={(e) => atualizar("quantidade", e.target.value)}
                  aria-required="true"
                  aria-invalid={Boolean(erros.quantidade)}
                  aria-describedby={
                    erros.quantidade ? "erro-quantidade" : undefined
                  }
                  className={cn(inputBase, erros.quantidade && "border-terracota")}
                />
                {erros.quantidade && (
                  <ErroDeCampo id="erro-quantidade">
                    {erros.quantidade}
                  </ErroDeCampo>
                )}
              </div>

              {/* 6 · Cores ou estilo */}
              <fieldset aria-labelledby="rotulo-06">
                <Rotulo numero="06" texto="Cores ou estilo" opcional />
                <div
                  role="group"
                  aria-label="Paleta institucional"
                  className="mt-3 flex flex-wrap gap-2"
                >
                  {coresInstitucionais.map((cor) => (
                    <ChipCor
                      key={cor.nome}
                      cor={cor}
                      ativo={estado.cores.includes(cor.nome)}
                      aoAlternar={() => alternarCor(cor.nome)}
                    />
                  ))}
                </div>
                <label htmlFor="campo-cores" className="sr-only">
                  Complemento de cores ou estilo desejado
                </label>
                <input
                  id="campo-cores"
                  type="text"
                  placeholder="Ou descreva: ex. tons terrosos e verde fóssil"
                  value={estado.coresTexto}
                  onChange={(e) => atualizar("coresTexto", e.target.value)}
                  className={inputBase}
                />
              </fieldset>

              {/* 7 · Observações */}
              <div>
                <Rotulo
                  htmlFor="campo-obs"
                  numero="07"
                  texto="Observações"
                  opcional
                />
                <textarea
                  id="campo-obs"
                  rows={3}
                  placeholder="Conte a história por trás da encomenda — ocasião, presente, referências…"
                  value={estado.observacoes}
                  onChange={(e) => atualizar("observacoes", e.target.value)}
                  className={cn(inputBase, "resize-y")}
                />
              </div>

              {/* 8 · Faixa de orçamento (só se a marca cadastrar opções) */}
              {temFaixas && (
                <div className="max-w-sm">
                  <Rotulo
                    htmlFor="campo-orcamento"
                    numero="08"
                    texto="Faixa de orçamento"
                    opcional
                  />
                  <select
                    id="campo-orcamento"
                    value={estado.orcamento}
                    onChange={(e) => atualizar("orcamento", e.target.value)}
                    className={inputBase}
                  >
                    <option value="">Prefiro definir no atendimento</option>
                    {siteConfig.faixasDeOrcamento.map((faixa) => (
                      <option key={faixa} value={faixa}>
                        {faixa}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Ação */}
              <div>
                <button
                  type="submit"
                  disabled={cooldown > 0}
                  data-whats-cta="formulario"
                  className="inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-[3px] bg-terracota px-8 text-[13px] font-semibold uppercase tracking-[0.14em] text-osso transition-all duration-200 hover:bg-[#7d3a1f] focus-visible:outline-2 focus-visible:outline-offset-2 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-55 disabled:hover:bg-terracota sm:w-auto"
                >
                  <WhatsAppIcon className="size-5" />
                  {cooldown > 0 ? `Aguarde ${cooldown}s` : "Solicitar orçamento"}
                </button>

                <p
                  role="status"
                  aria-live="polite"
                  className={cn(
                    "mt-3 flex items-center gap-2 text-[13px] text-fossil transition-opacity duration-300",
                    abriu ? "opacity-100" : "opacity-0",
                  )}
                >
                  <ClipboardList className="size-4" aria-hidden="true" />
                  WhatsApp aberto com a ficha do formulário pronta — é só enviar.
                </p>
              </div>
            </form>
          </Reveal>

          {/* Resumo lateral (mobile: abaixo dos campos) */}
          <div className="lg:sticky lg:top-24">
            <FichaResumo estado={estado} prontaEnvio={prontaEnvio} />
          </div>
        </div>
      </Container>
    </section>
  );
}
