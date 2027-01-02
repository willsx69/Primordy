import { siteConfig } from "@/config/site.config";
import type { Kit } from "@/types/catalog";
import { rotuloStatus } from "@/types/catalog";

/**
 * Integração central com o WhatsApp.
 * Toda a montagem de link/mensagem passa por aqui — nenhum componente
 * deve duplicar essa lógica.
 */

export interface DadosKitPersonalizado {
  nome: string;
  tema: string;
  itens: string[];
  quantidade: number;
  /** Cor institucional escolhida (nome). */
  cor?: string;
  /** Complemento livre de cores/estilo ("Ou descreva"). */
  estilo?: string;
  observacoes?: string;
  /** Kit do catálogo usado como ponto de partida (pré-seleção do modal). */
  kitReferencia?: { codigo: string; colecao: string; nome: string };
}

/** Monta a URL final do WhatsApp com a mensagem codificada. */
export function montarLinkWhatsApp(mensagem: string): string {
  const texto = encodeURIComponent(mensagem.trim());
  const numero = siteConfig.whatsappNumero;
  // Sem número configurado, api.whatsapp.com mantém a mensagem pronta
  // e permite escolher o contato manualmente.
  const base = numero ? `https://wa.me/${numero}` : "https://api.whatsapp.com/send";
  return `${base}?text=${texto}`;
}

/**
 * URL de contato sem mensagem — abre a conversa com a URL limpa.
 * Usada quando a ficha vai para a área de transferência em vez da URL.
 */
export function montarLinkWhatsAppContato(): string {
  const numero = siteConfig.whatsappNumero;
  return numero ? `https://wa.me/${numero}` : "https://api.whatsapp.com/send";
}

/** Copia texto para a área de transferência; false se indisponível/negado. */
export async function copiarParaAreaDeTransferencia(
  texto: string,
): Promise<boolean> {
  try {
    if (typeof navigator === "undefined" || !navigator.clipboard) return false;
    await navigator.clipboard.writeText(texto);
    return true;
  } catch {
    return false;
  }
}

/** Identificação canônica do kit para as mensagens: Col. 01 · Kit 001. */
function idKit(kit: Kit): string {
  return `${kit.colecao} · Kit ${kit.codigo}`;
}

/** Consulta de disponibilidade de um kit específico (botão do card). */export function mensagemDisponibilidade(kit: Kit): string {
  const linhas = [
    `Olá! Gostaria de saber a disponibilidade do kit ${kit.nome} (${idKit(kit)}).`,
  ];
  if ((kit.status ?? "sob_consulta") !== "sob_consulta") {
    linhas.push(`No site está marcado como: ${rotuloStatus(kit)}.`);
  }
  linhas.push("", "(Enviado pelo site PRIMORDY)");
  return linhas.join("\n");
}

/** CTA do modal — solicitar o kit pelo WhatsApp. */
export function mensagemSolicitarKit(kit: Kit): string {
  return [
    `Olá, PRIMORDY! Gostaria de solicitar o kit ${kit.nome} (${idKit(kit)}).`,
    "Poderiam me contar mais sobre disponibilidade e composição?",
    "",
    "(Enviado pelo site PRIMORDY)",
  ].join("\n");
}

/** Pedido direto de um kit (botão "Pedir no WhatsApp" do cartão). */
export function mensagemPedirKit(nome: string): string {
  return [
    `Olá, PRIMORDY! Quero pedir o kit ${nome}.`,
    "",
    "(Enviado pelo site PRIMORDY)",
  ].join("\n");
}

/** Pedido de orçamento de um serviço do catálogo (botão do cartão). */
export function mensagemPedirServico(nome: string): string {
  return [
    `Olá, PRIMORDY! Quero um orçamento de ${nome.toLowerCase()}.`,
    "",
    "(Enviado pelo site PRIMORDY)",
  ].join("\n");
}

/** Contato geral (header, footer, botão flutuante). */
export function mensagemContatoGeral(): string {
  return [
    "Olá, PRIMORDY! Vim pelo site e gostaria de conversar sobre os arquivos.",
    "",
    "(Enviado pelo site PRIMORDY)",
  ].join("\n");
}

/**
 * Solicitação de kit personalizado (formulário "Monte seu arquivo").
 * Um dado por linha, na ordem do protótipo: nome, tema, itens,
 * quantidade, cor/estilo e observações — campos opcionais vazios
 * recebem os padrões "A definir" / "Nenhuma".
 */
export function mensagemKitPersonalizado(dados: DadosKitPersonalizado): string {
  const itens = dados.itens.filter(Boolean).join(", ");
  const cores = [dados.cor, dados.estilo?.trim()].filter(Boolean).join(", ");
  const linhas: string[] = [
    "Olá, PRIMORDY! Gostaria de solicitar um orçamento de kit personalizado.",
    "",
    `Nome: ${dados.nome}`,
    `Tema: ${dados.tema}`,
  ];

  if (dados.kitReferencia)
    linhas.push(
      `Kit de referência: ${dados.kitReferencia.nome} (${dados.kitReferencia.colecao} · Kit ${dados.kitReferencia.codigo})`,
    );
  linhas.push(`Itens: ${itens}`);
  linhas.push(
    `Quantidade: ${dados.quantidade} kit${dados.quantidade > 1 ? "s" : ""}`,
  );
  linhas.push(`Cores / estilo: ${cores || "A definir"}`);
  linhas.push(`Observações: ${dados.observacoes?.trim() || "Nenhuma"}`);
  linhas.push("", "(Enviado pelo site PRIMORDY)");

  return linhas.join("\n");
}
