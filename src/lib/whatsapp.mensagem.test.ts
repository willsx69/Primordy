import { expect, it } from "vitest";
import { mensagemKitPersonalizado, montarLinkWhatsApp } from "@/lib/whatsapp";

/** Espelha o payload final do formulário em 3 etapas (protótipo). */
it("exibe a mensagem final do formulário em 3 etapas", () => {
  const msg = mensagemKitPersonalizado({
    nome: "Ana Ribeiro",
    tema: "Outro — bioluminescência marinha",
    itens: ["Agendas", "Outros (cartões-postais, carimbos)", "Adesivos"],
    quantidade: 2,
    cor: "Terracota",
    estilo: "tons terrosos com verde",
    observacoes: "presente de aniversário",
    kitReferencia: { codigo: "006", colecao: "Col. 01", nome: "Draconis: Anatomia do Mito" },
  });
  console.log("\n───────── MENSAGEM WHATSAPP ─────────\n" + msg + "\n──────────────────────────────────────");
  expect(msg).toContain("Nome: Ana Ribeiro");
  expect(msg).toContain("Tema: Outro — bioluminescência marinha");
  expect(msg).not.toContain("Tipo");
  expect(msg).toContain("Itens: Agendas, Outros (cartões-postais, carimbos), Adesivos");
  expect(msg).toContain("Quantidade: 2 kits");
  expect(msg).toContain("Cores / estilo: Terracota, tons terrosos com verde");
  expect(msg).toContain("Observações: presente de aniversário");
  const url = montarLinkWhatsApp(msg);
  expect(url.startsWith("https://")).toBe(true);
  expect(url.length).toBeLessThan(2000);
});
