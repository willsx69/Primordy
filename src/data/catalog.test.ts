import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  colecoes,
  kitDestaque,
  colecaoAtual,
  totalKits,
} from "@/data/catalog";
import { temas as temasFormulario } from "@/data/formulario";
import { ROTULOS_STATUS } from "@/types/catalog";
import type { Kit } from "@/types/catalog";

/**
 * Testes de integridade do catálogo — o arquivo de dados é a fonte única
 * de verdade do site; estas travas evitam cadastro quebrado chegar à UI.
 */

const todosKits: Kit[] = colecoes.flatMap((c) => c.kits);

describe("catálogo — estrutura", () => {
  it("tem ao menos uma coleção com kits", () => {
    expect(colecoes.length).toBeGreaterThan(0);
    for (const colecao of colecoes) {
      expect(colecao.kits.length).toBeGreaterThan(0);
    }
  });

  it("códigos de kit são únicos no catálogo inteiro", () => {
    const codigos = todosKits.map((k) => `${k.colecao}/${k.codigo}`);
    expect(new Set(codigos).size).toBe(codigos.length);
  });

  it("código de kit tem 3 dígitos (formato de ficha)", () => {
    for (const kit of todosKits) {
      expect(kit.codigo).toMatch(/^\d{3}$/);
    }
  });

  it("totalKits bate com a soma real", () => {
    expect(totalKits).toBe(todosKits.length);
    expect(kitDestaque).toBe(colecaoAtual?.kits[0]);
  });
});

describe("catálogo — campos que a UI condiciona", () => {
  it("status, quando cadastrado, é um valor conhecido", () => {
    for (const kit of todosKits) {
      if (kit.status) expect(Object.keys(ROTULOS_STATUS)).toContain(kit.status);
    }
  });

  it("temas dos kits existem nas opções do formulário (filtro)", () => {
    const rotulos = new Set(temasFormulario.map((t) => t.rotulo));
    for (const kit of todosKits) {
      for (const tema of kit.temas ?? []) {
        expect(rotulos.has(tema)).toBe(true);
      }
    }
  });

  it("todo kit tem um visual garantido: imagem cadastrada ou motivo de prancha", () => {
    for (const kit of todosKits) {
      const comImagem = (kit.imagens?.length ?? 0) > 0;
      expect(comImagem || Boolean(kit.motivo)).toBe(true);
    }
  });
});

describe("catálogo — imagens cadastradas", () => {
  it("src é caminho absoluto a partir de /public e o arquivo existe", () => {
    for (const kit of todosKits) {
      for (const img of kit.imagens ?? []) {
        expect(img.src).toMatch(/^\//);
        const disco = path.join(process.cwd(), "public", img.src.slice(1));
        expect(fs.existsSync(disco), `falta arquivo: ${img.src}`).toBe(true);
      }
    }
  });

  it("toda imagem tem alt descritivo (acessibilidade obrigatória)", () => {
    for (const kit of todosKits) {
      for (const img of kit.imagens ?? []) {
        expect(img.alt.trim().length, `alt vazio em ${img.src}`).toBeGreaterThan(
          20,
        );
        expect(img.alt).not.toMatch(/\.(svg|png|jpe?g|webp)$/i);
      }
    }
  });

  it("nenhum nome de arquivo usa espaços ou acentos (seguro em URL)", () => {
    for (const kit of todosKits) {
      for (const img of kit.imagens ?? []) {
        expect(encodeURIComponent(path.basename(img.src))).toBe(
          path.basename(img.src),
        );
      }
    }
  });
});
