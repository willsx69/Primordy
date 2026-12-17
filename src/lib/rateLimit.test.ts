import { describe, expect, it } from "vitest";
import { JanelaDeslizante } from "@/lib/rateLimit";

describe("JanelaDeslizante", () => {
  it("libera até o máximo da janela e bloqueia o excedente", () => {
    const limite = new JanelaDeslizante({ maximo: 3, janelaMs: 60_000 });
    expect(limite.tentar(0)).toEqual({ liberado: true });
    expect(limite.tentar(1_000)).toEqual({ liberado: true });
    expect(limite.tentar(2_000)).toEqual({ liberado: true });

    const bloqueio = limite.tentar(3_000);
    expect(bloqueio).toEqual({ liberado: false, esperaMs: 57_000 });
  });

  it("a janela desliza: envios antigos saem e liberam novo disparo", () => {
    const limite = new JanelaDeslizante({ maximo: 2, janelaMs: 10_000 });
    limite.tentar(0);
    limite.tentar(1_000);
    expect(limite.tentar(5_000).liberado).toBe(false);
    // em t=10s o envio de t=0 sai da janela → resta 1 < máximo
    expect(limite.tentar(10_000)).toEqual({ liberado: true });
  });

  it("disparo bloqueado não conta para a janela (não pune quem esperou)", () => {
    const limite = new JanelaDeslizante({ maximo: 1, janelaMs: 10_000 });
    limite.tentar(0);
    limite.tentar(1_000); // bloqueado — não deve registrar
    expect(limite.tentar(10_000)).toEqual({ liberado: true });
  });

  it("intervalo mínimo impõe cadência mesmo dentro do máximo", () => {
    const limite = new JanelaDeslizante({
      maximo: 10,
      janelaMs: 60_000,
      intervaloMinimoMs: 5_000,
    });
    expect(limite.tentar(0)).toEqual({ liberado: true });
    expect(limite.tentar(1_000)).toEqual({ liberado: false, esperaMs: 4_000 });
    expect(limite.tentar(5_000)).toEqual({ liberado: true });
  });

  it("esperaAtual reporta segundos arredondados para cima, sem registrar", () => {
    const limite = new JanelaDeslizante({ maximo: 1, janelaMs: 10_000 });
    expect(limite.esperaAtual(0)).toBe(0);
    limite.tentar(0);
    expect(limite.esperaAtual(2_500)).toBe(8); // 7,5s → 8
    // leitura não consome cota: duas leituras iguais, e o envio segue bloqueado
    expect(limite.esperaAtual(2_500)).toBe(8);
    expect(limite.tentar(2_500).liberado).toBe(false);
  });
});
