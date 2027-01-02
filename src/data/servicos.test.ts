import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { servicos, servicosDestaques } from "@/data/servicos";
import { formatarFaixaPreco, formatarPreco } from "@/lib/precio";

describe("serviços — estrutura", () => {
  it("tem os cinco serviços do catálogo", () => {
    expect(servicos.map((s) => s.id)).toEqual([
      "agendas",
      "kits",
      "polaroid",
      "calendarios",
      "adesivos",
    ]);
  });

  it("destaque exatamente em agendas, kits e Polaroid", () => {
    expect(servicosDestaques.map((s) => s.id)).toEqual([
      "agendas",
      "kits",
      "polaroid",
    ]);
  });

  it("todo preço é número positivo e toda faixa tem rótulo", () => {
    for (const servico of servicos) {
      for (const faixa of servico.precos) {
        expect(faixa.rotulo.trim().length, "rótulo vazio").toBeGreaterThan(0);
        expect(faixa.valor).toBeGreaterThan(0);
        if (faixa.ate !== undefined) expect(faixa.ate).toBeGreaterThan(faixa.valor);
      }
    }
  });

  it("imagem cadastrada aponta para arquivo que existe em /public", () => {
    for (const servico of servicos) {
      if (!servico.imagem) continue;
      const disco = path.join(
        process.cwd(),
        "public",
        servico.imagem.src.slice(1),
      );
      expect(fs.existsSync(disco), `falta arquivo: ${servico.imagem.src}`).toBe(
        true,
      );
    }
  });
});

describe("formatação de preços (pt-BR / BRL)", () => {
  /** Intl pt-BR usa NBSP entre "R$" e o número — normaliza p/ comparação. */
  const semNbsp = (s: string) => s.replace(/\u00a0/g, " ");

  it("formata moeda pt-BR com dois decimais", () => {
    expect(semNbsp(formatarPreco(79.9))).toBe("R$ 79,90");
    expect(semNbsp(formatarPreco(1))).toBe("R$ 1,00");
    expect(semNbsp(formatarPreco(0.5))).toBe("R$ 0,50");
  });

  it("formata faixa com 'a'", () => {
    expect(semNbsp(formatarFaixaPreco(79.9, 99.9))).toBe("R$ 79,90 a R$ 99,90");
    expect(semNbsp(formatarFaixaPreco(14.9))).toBe("R$ 14,90");
  });
});
