import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { AbasCatalogo } from "@/components/catalog/AbasCatalogo";

function renderAbas() {
  return render(
    <AbasCatalogo
      totalKits={10}
      totalServicos={5}
      painelKits={<div>conteudo-dos-kits</div>}
      painelServicos={<div>conteudo-dos-servicos</div>}
    />,
  );
}

afterEach(() => {
  window.history.replaceState(null, "", "/catalogo");
});

describe("AbasCatalogo", () => {
  it("monta tablist/tab/tabpanel com o padrão ARIA e contagens", () => {
    renderAbas();
    expect(screen.getByRole("tablist", { name: "Seções do catálogo" })).toBeInTheDocument();

    const kits = screen.getByRole("tab", { name: /Kits prontos\s*10/ });
    const sv = screen.getByRole("tab", { name: /Serviços e preços\s*5/ });
    expect(kits).toHaveAttribute("aria-selected", "true");
    expect(kits).toHaveAttribute("aria-controls", "painel-kits");
    expect(sv).toHaveAttribute("aria-selected", "false");
    expect(sv).toHaveAttribute("tabindex", "-1");

    // Os DOIS painéis estão no DOM (SEO); o inativo fica apenas oculto.
    expect(document.getElementById("painel-kits")).toBeVisible();
    expect(document.getElementById("painel-servicos")).not.toBeVisible();
    expect(document.getElementById("painel-servicos")).toContainElement(
      screen.getByText("conteudo-dos-servicos"),
    );
  });

  it("troca o painel e reflete ?ver=servicos na URL", () => {
    renderAbas();
    fireEvent.click(screen.getByRole("tab", { name: /Serviços e preços/ }));
    expect(screen.getByRole("tab", { name: /Serviços e preços/ })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(document.getElementById("painel-kits")).not.toBeVisible();
    expect(document.getElementById("painel-servicos")).toBeVisible();
    expect(window.location.search).toBe("?ver=servicos");
  });

  it("abre direto em serviços via ?ver=servicos e via #servicos", async () => {
    window.history.replaceState(null, "", "/catalogo?ver=servicos");
    renderAbas();
    // Sincronizado no mount.
    await Promise.resolve();
    expect(screen.getByRole("tab", { name: /Serviços e preços/ })).toHaveAttribute(
      "aria-selected",
      "true",
    );

    window.history.replaceState(null, "", "/catalogo#servicos");
    renderAbas();
    await Promise.resolve();
    expect(screen.getAllByRole("tab", { name: /Serviços e preços/ })).toHaveLength(2);
  });

  it("setas do teclado movem e ativam a aba (roving tabindex)", () => {
    renderAbas();
    const kits = screen.getByRole("tab", { name: /Kits prontos/ });
    kits.focus();
    fireEvent.keyDown(kits, { key: "ArrowRight" });
    expect(screen.getByRole("tab", { name: /Serviços e preços/ })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    fireEvent.keyDown(screen.getByRole("tab", { name: /Serviços e preços/ }), {
      key: "ArrowLeft",
    });
    expect(screen.getByRole("tab", { name: /Kits prontos/ })).toHaveAttribute(
      "aria-selected",
      "true",
    );
  });

  it("botão Voltar do navegador volta para a aba anterior (popstate)", async () => {
    const { waitFor } = await import("@testing-library/react");
    renderAbas();
    fireEvent.click(screen.getByRole("tab", { name: /Serviços e preços/ }));
    expect(window.location.search).toBe("?ver=servicos");

    // Back de verdade: o histórico volta para /catalogo e o popstate re-sincroniza.
    window.history.back();
    await waitFor(() =>
      expect(screen.getByRole("tab", { name: /Kits prontos/ })).toHaveAttribute(
        "aria-selected",
        "true",
      ),
    );
  });
});
