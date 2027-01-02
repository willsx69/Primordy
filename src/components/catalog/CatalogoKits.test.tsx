import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CatalogoKits } from "@/components/catalog/CatalogoKits";

vi.mock("@/lib/analytics", () => ({ registrarEvento: vi.fn() }));

describe("CatalogoKits", () => {
  it("renderiza os 10 kits com preço e sem cartão extra", () => {
    render(<CatalogoKits />);
    expect(screen.getAllByRole("link", { name: /Conhecer o kit/ })).toHaveLength(
      10,
    );
    expect(screen.getByRole("status").textContent).toBe("10 kits");
    // O cartão de chamada foi removido da grade.
    expect(
      screen.queryByRole("heading", { name: /Não achou o seu mundo/ }),
    ).not.toBeInTheDocument();
  });

  it("filtra os kits por tema e mantém a contagem correta", () => {
    render(<CatalogoKits />);

    fireEvent.click(screen.getByRole("button", { name: "Mitologia" }));
    expect(screen.getByRole("status").textContent).toBe("3 kits em Mitologia");
    expect(screen.getAllByRole("listitem")).toHaveLength(3);

    fireEvent.click(screen.getByRole("button", { name: "Todos" }));
    expect(screen.getByRole("status").textContent).toBe("10 kits");
    expect(screen.getAllByRole("listitem")).toHaveLength(10);
  });
});
