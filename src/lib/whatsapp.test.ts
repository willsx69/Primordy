import { describe, expect, it, vi } from "vitest";
import type { Kit } from "@/types/catalog";
import {
  montarLinkWhatsApp,
  montarLinkWhatsAppContato,
  mensagemDisponibilidade,
  mensagemSolicitarKit,
  mensagemKitPersonalizado,
  copiarParaAreaDeTransferencia,
} from "@/lib/whatsapp";

/**
 * `siteConfig` lê o env no momento do import — para testar os dois
 * cenários (com e sem número) recarregamos o módulo com env controlado.
 */
async function whatsappComNumero(numero: string) {
  vi.resetModules();
  vi.stubEnv("NEXT_PUBLIC_WHATSAPP_NUMBER", numero);
  return import("@/lib/whatsapp");
}

const kit: Kit = {
  codigo: "001",
  slug: "estratos-do-tempo",
  colecao: "Col. 01",
  nome: "Estratos do Tempo",
  status: "sob_consulta",
};

describe("montarLinkWhatsApp", () => {
  it("sem número configurado, usa api.whatsapp.com com mensagem pronta", async () => {
    const mod = await whatsappComNumero("");
    const url = new URL(mod.montarLinkWhatsApp("Olá! Tudo bem?"));
    expect(url.origin + url.pathname).toBe("https://api.whatsapp.com/send");
    expect(url.searchParams.get("text")).toBe("Olá! Tudo bem?");
  });

  it("com número, aponta para wa.me/<número>", async () => {
    const mod = await whatsappComNumero("5511999999999");
    const url = new URL(mod.montarLinkWhatsApp("oi"));
    expect(url.origin + url.pathname).toBe("https://wa.me/5511999999999");
    expect(url.searchParams.get("text")).toBe("oi");
  });

  it("codifica acentos e quebras de linha e apara espaços", () => {
    const url = montarLinkWhatsApp("  são josé\ndo  \t ");
    expect(url).toContain(encodeURIComponent("são josé\ndo"));
    expect(url).not.toContain("%20%20");
  });

  it("link de contato não carrega mensagem", () => {
    expect(montarLinkWhatsAppContato()).not.toContain("?text=");
  });
});

describe("mensagens de catálogo", () => {
  it("identifica o kit no formato canônico Col. · Kit", () => {
    expect(mensagemSolicitarKit(kit)).toContain(
      "kit Estratos do Tempo (Col. 01 · Kit 001)",
    );
  });

  it("não cita status quando o kit é 'sob consulta' (é o padrão)", () => {
    expect(mensagemDisponibilidade(kit)).not.toContain("No site está marcado");
  });

  it("cita o rótulo do status quando ele foge do padrão", () => {
    const esgotado = mensagemDisponibilidade({ ...kit, status: "esgotado" });
    expect(esgotado).toContain("No site está marcado como: Esgotado.");
  });

  it("toda mensagem assina a origem (site PRIMORDY)", () => {
    for (const msg of [
      mensagemDisponibilidade(kit),
      mensagemSolicitarKit(kit),
      mensagemKitPersonalizado({
        nome: "Ana",
        tema: "Fósseis e paleontologia",
        itens: [],
        quantidade: 1,
      }),
    ]) {
      expect(msg).toContain("(Enviado pelo site PRIMORDY)");
    }
  });
});

describe("mensagemKitPersonalizado", () => {
  const base = {
    nome: "Ana",
    tema: "Fósseis e paleontologia",
    itens: ["Agendas", "", "Adesivos"],
    quantidade: 2,
  };

  it("traz um dado por linha, na ordem do protótipo", () => {
    const msg = mensagemKitPersonalizado(base);
    expect(msg).toContain("Nome: Ana");
    expect(msg).toContain("Tema: Fósseis e paleontologia");
    expect(msg).toContain("Itens: Agendas, Adesivos");
    expect(msg).toContain("Quantidade: 2 kits");
  });

  it("pluraliza a quantidade de kits", () => {
    expect(
      mensagemKitPersonalizado({ ...base, quantidade: 1 }),
    ).toContain("Quantidade: 1 kit");
  });

  it("usa os padrões do protótipo para opcionais vazios", () => {
    const msg = mensagemKitPersonalizado(base);
    expect(msg).not.toContain("Tipo");
    expect(msg).toContain("Cores / estilo: A definir");
    expect(msg).toContain("Observações: Nenhuma");
  });

  it("junta cor escolhida e descrição livre na linha Cores / estilo", () => {
    const msg = mensagemKitPersonalizado({
      ...base,
      cor: "Terracota",
      estilo: "tons terrosos",
      observacoes: "presente de aniversário",
    });
    expect(msg).toContain("Cores / estilo: Terracota, tons terrosos");
    expect(msg).toContain("Observações: presente de aniversário");
  });

  it("inclui o kit de referência quando o formulário veio de 'Personalizar este kit'", () => {
    const msg = mensagemKitPersonalizado({
      ...base,
      kitReferencia: { codigo: "006", colecao: "Col. 01", nome: "Draconis: Anatomia do Mito" },
    });
    expect(msg).toContain(
      "Kit de referência: Draconis: Anatomia do Mito (Col. 01 · Kit 006)",
    );
  });

  it("omite a linha de referência quando não há kit pré-selecionado", () => {
    expect(mensagemKitPersonalizado(base)).not.toContain("Kit de referência");
  });
});

describe("copiarParaAreaDeTransferencia", () => {
  it("retorna false sem clipboard (permissão indisponível não quebra o envio)", async () => {
    expect(await copiarParaAreaDeTransferencia("x")).toBe(false);
  });

  it("retorna true quando o clipboard resolve", async () => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText: vi.fn().mockResolvedValue(undefined) },
    });
    expect(await copiarParaAreaDeTransferencia("ficha")).toBe(true);
    Reflect.deleteProperty(navigator, "clipboard");
  });

  it("retorna false quando o clipboard rejeita (usuário negou)", async () => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText: vi.fn().mockRejectedValue(new Error("negado")) },
    });
    expect(await copiarParaAreaDeTransferencia("ficha")).toBe(false);
    Reflect.deleteProperty(navigator, "clipboard");
  });
});
