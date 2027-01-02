import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ServicosCatalogo } from "@/components/catalog/ServicosCatalogo";
import { servicos } from "@/data/servicos";

describe("ServicosCatalogo", () => {
  it("mantém os serviços e os preços no HTML, com h2 só para leitores de tela", () => {
    render(<ServicosCatalogo lista={servicos} />);
    const h2 = screen.getByRole("heading", {
      level: 2,
      name: "Serviços e preços",
    });
    expect(h2.className).toContain("sr-only");
    expect(
      screen.getByText(/Quantidade, materiais e acabamento/),
    ).toBeInTheDocument();
    for (const preco of ["59,90", "44,90", "39,90", "8,90"]) {
      expect(
        screen.getByText(new RegExp(preco)).closest("ul"),
      ).toBeInTheDocument();
    }
  });

  it("não renderiza cartão extra após o último serviço", () => {
    render(<ServicosCatalogo lista={servicos} />);
    expect(
      screen.queryByRole("heading", { name: "Precisa de outra coisa?" }),
    ).not.toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(servicos.length);
  });
});
