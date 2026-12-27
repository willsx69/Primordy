import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { KitModal } from "@/components/catalog/KitModal";
import { TooltipProvider } from "@/components/ui/tooltip";
import type { Colecao, Kit } from "@/types/catalog";

const kit: Kit = {
  codigo: "001",
  slug: "estratos-do-tempo",
  colecao: "Col. 01",
  nome: "Estratos do Tempo",
  descricao: "As camadas da Terra traduzidas em papel.",
  conceito: "Tempo profundo em cada folha.",
  composicao: ["Caderno A5", "Fichas ilustradas"],
  preco: "R$ 240",
  status: "disponivel",
  imagens: [
    { src: "/img/Kit_01_Estratos_do_Tempo.webp", alt: "Arte do kit Estratos do Tempo" },
  ],
};

const colecao: Colecao = {
  codigo: "COL. 01",
  titulo: "Arquivos do Mundo Esquecido",
  kits: [kit],
};

function abrir(props: Partial<React.ComponentProps<typeof KitModal>> = {}) {
  const aoFechar = vi.fn();
  const utils = render(
    <TooltipProvider>
      <KitModal kit={kit} colecao={colecao} aoFechar={aoFechar} {...props} />
    </TooltipProvider>,
  );
  return { ...utils, aoFechar };
}

describe("KitModal", () => {
  it("é um dialog acessível rotulado pelo nome do kit", () => {
    abrir();
    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(
      screen.getByRole("heading", { name: "Estratos do Tempo" }),
    ).toBeInTheDocument();
  });

  it("foca o botão de fechar ao abrir", () => {
    abrir();
    expect(screen.getByRole("button", { name: "Fechar" })).toHaveFocus();
  });

  it("fecha com ESC e com clique no fundo", () => {
    const { aoFechar } = abrir();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(aoFechar).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole("button", { name: "Fechar detalhes do kit" }));
    expect(aoFechar).toHaveBeenCalledTimes(2);
  });

  it("mostra composição e investimento quando cadastrados", () => {
    abrir();
    expect(screen.getByText("Caderno A5")).toBeInTheDocument();
    expect(screen.getByText("R$ 240")).toBeInTheDocument();
  });

  it("oculta campos sem cadastro (regra da ficha)", () => {
    const vazio: Kit = { codigo: "042", slug: "kit-nu", colecao: "Col. 01", nome: "Kit Nu" };
    abrir({ kit: vazio });
    expect(screen.queryByText("Composição")).toBeNull();
    expect(screen.queryByText("Investimento")).toBeNull();
    expect(screen.queryByText("Conceito")).toBeNull();
  });

  it("CTA leva ao WhatsApp com a mensagem do kit na URL", () => {
    abrir();
    const link = screen.getByRole("link", { name: /Solicitar pelo WhatsApp/ });
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
    const text = new URL(link.getAttribute("href")!).searchParams.get("text")!;
    expect(text).toContain("kit Estratos do Tempo (Col. 01 · Kit 001)");
  });

  it("devolve o scroll do body ao desmontar", () => {
    const { unmount } = abrir();
    expect(document.body.style.overflow).toBe("hidden");
    unmount();
    expect(document.body.style.overflow).toBe("");
  });
});
