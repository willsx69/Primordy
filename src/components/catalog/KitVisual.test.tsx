import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { KitVisual } from "@/components/catalog/KitVisual";
import type { Kit } from "@/types/catalog";

const comFoto: Kit = {
  codigo: "001",
  colecao: "Col. 01",
  nome: "Estratos do Tempo",
  motivo: "estratos",
  imagens: [
    {
      src: "/Kit_01_Estratos_do_Tempo.svg",
      alt: "Arte do kit Estratos do Tempo — camadas geológicas",
    },
  ],
};

const semFoto: Kit = {
  codigo: "999",
  colecao: "Col. 01",
  nome: "Kit Hipotético",
  motivo: "amonita",
  legenda: "Teste",
};

describe("KitVisual", () => {
  it("exibe a imagem cadastrada quando o kit tem fotos", () => {
    render(<KitVisual kit={comFoto} sizes="50vw" />);
    const img = screen.getByAltText(comFoto.imagens![0].alt);
    expect(img).toBeInTheDocument();
    // SVG é servido direto (unoptimized) — sem wrapper do otimizador.
    expect(img.getAttribute("src")).toContain("Kit_01_Estratos_do_Tempo.svg");
  });

  it("cai na prancha ilustrativa quando não há foto", () => {
    render(<KitVisual kit={semFoto} sizes="50vw" />);
    const prancha = screen.getByRole("img", { name: /Prancha ilustrativa/ });
    expect(prancha).toBeInTheDocument();
    expect(prancha).toHaveAccessibleName(/Kit Hipotético/);
    expect(screen.queryByRole("presentation")).toBeNull();
  });
});
