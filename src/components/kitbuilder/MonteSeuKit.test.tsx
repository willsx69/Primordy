import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { MonteSeuKit } from "@/components/kitbuilder/MonteSeuKit";

const CHAVE = "primordy:rascunho-monte-seu-kit";

beforeEach(() => {
  localStorage.clear();
  vi.restoreAllMocks();
});

/** Captura os href dos <a> criados pelo envio do WhatsApp. */
function capturarLinks(): string[] {
  const links: string[] = [];
  vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(
    function (this: HTMLAnchorElement) {
      links.push(decodeURIComponent(this.href));
    },
  );
  return links;
}

vi.mock("sonner", () => ({
  toast: { error: vi.fn(), success: vi.fn() },
}));

const etapaAtual = (nome: string) =>
  expect(
    screen.getByRole("group", { name: `Etapa ${nome}` }),
  ).toBeInTheDocument();

describe("MonteSeuKit — fluxo em 3 etapas (protótipo)", () => {
  it("mostra os campos 01–02, passos travados e ficha recolhida", () => {
    render(<MonteSeuKit />);
    expect(screen.getByLabelText(/Seu nome/)).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "Mitologia" })).toBeInTheDocument();
    expect(screen.queryByText(/Tipo de produto/i)).not.toBeInTheDocument();

    // Passo atual marcado; próximos bloqueados (só "Feito" é clicável).
    expect(
      screen.getByRole("button", { name: /Passo 1/ }),
    ).toHaveAttribute("aria-current", "step");
    expect(
      screen.getByRole("button", { name: /Os detalhes/ }),
    ).toBeDisabled();

    // Ficha recolhida com botão acessível no topo.
    expect(screen.getByRole("button", { name: /Ver ficha/i })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  });

  it("só avança com obrigatórios preenchidos, com aviso abaixo do campo", () => {
    render(<MonteSeuKit />);
    fireEvent.click(screen.getByRole("button", { name: "Continuar" }));
    const alertas = screen.getAllByRole("alert");
    expect(
      alertas.some((a) =>
        a.textContent?.includes("Informe seu nome para identificar a ficha."),
      ),
    ).toBe(true);
    expect(screen.getByLabelText(/Seu nome/)).toHaveAttribute(
      "aria-invalid",
      "true",
    );
    etapaAtual("1 de 3: A descoberta");
  });

  it("'Outro' exige o tema livre antes de avançar", () => {
    render(<MonteSeuKit />);
    fireEvent.change(screen.getByLabelText(/Seu nome/), {
      target: { value: "Ana" },
    });
    fireEvent.click(screen.getByRole("radio", { name: "Outro" }));
    fireEvent.click(screen.getByRole("button", { name: "Continuar" }));
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Conte qual tema você imagina.",
    );
    fireEvent.change(screen.getByLabelText("Qual tema você imagina?"), {
      target: { value: "bioluminescência" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Continuar" }));
    etapaAtual("2 de 3: O conteúdo");
  });

  it("percorre as três etapas e abre o WhatsApp sem linha de Tipo", async () => {
    const links = capturarLinks();
    render(<MonteSeuKit />);

    // Etapa 1 — nome + tema.
    fireEvent.change(screen.getByLabelText(/Seu nome/), {
      target: { value: "Ana Ribeiro" },
    });
    fireEvent.click(screen.getByRole("radio", { name: "Mitologia" }));
    fireEvent.click(screen.getByRole("button", { name: "Continuar" }));

    // Etapa 2 — itens + quantidade via botões +/−.
    etapaAtual("2 de 3: O conteúdo");
    // Passo anterior vira "Feito" e continua clicável.
    expect(screen.getByRole("button", { name: /Feito/ })).toBeEnabled();
    fireEvent.click(screen.getByRole("button", { name: "Agendas" }));
    fireEvent.click(screen.getByRole("button", { name: "Adesivos" }));
    fireEvent.click(
      screen.getByRole("button", { name: "Aumentar quantidade" }),
    );
    expect(screen.getByLabelText(/Quantidade/)).toHaveValue(2);
    fireEvent.click(screen.getByRole("button", { name: "Continuar" }));

    // Etapa 3 — cor (seleção única com remoção) + observações separadas.
    etapaAtual("3 de 3: Os detalhes");
    const terracota = screen.getByRole("button", { name: "Terracota" });
    fireEvent.click(terracota);
    expect(terracota).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(terracota); // clicar de novo remove
    expect(terracota).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(screen.getByRole("button", { name: "Âmbar" }));
    fireEvent.change(screen.getByLabelText(/Complemento de cores/), {
      target: { value: "tons terrosos" },
    });
    fireEvent.change(screen.getByPlaceholderText(/Conte a história por trás/), {
      target: { value: "presente de aniversário" },
    });

    // Respostas preservadas ao voltar e avançar.
    fireEvent.click(screen.getByRole("button", { name: "Voltar" }));
    expect(screen.getByRole("button", { name: "Agendas" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    fireEvent.click(screen.getByRole("button", { name: "Continuar" }));
    etapaAtual("3 de 3: Os detalhes");

    // Resumo da ficha recolhida no celular ("Mitologia · 2 itens · 2 kits").
    expect(
      screen.getByRole("button", { name: /Mitologia · 2 itens · 2 kits/ }),
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: "Solicitar orçamento" }),
    );
    await waitFor(() => expect(links).toHaveLength(1));

    const msg = links[0];
    expect(msg).toContain("Olá, PRIMORDY!");
    expect(msg).toContain("Nome: Ana Ribeiro");
    expect(msg).toContain("Tema: Mitologia");
    expect(msg).toContain("Itens: Agendas, Adesivos");
    expect(msg).toContain("Quantidade: 2 kits");
    expect(msg).toContain("Cores / estilo: Âmbar, tons terrosos");
    expect(msg).toContain("Observações: presente de aniversário");
    expect(msg).not.toContain("Tipo:");
  });

  it("sobrevive a rascunho antigo com 'tipo' e tema fora da lista", () => {
    localStorage.setItem(
      CHAVE,
      JSON.stringify({
        estado: {
          nome: "Velho",
          tema: "Tema extinto",
          tipo: "Kit misto",
          itens: ["Item inexistente"],
          quantidade: "3",
          cor: "Cor sumida",
          estilo: "",
          obs: "oi",
        },
        etapa: 2,
      }),
    );
    render(<MonteSeuKit />);
    // Rascunho é reutilizado sem erro; opções inválidas são limpas.
    etapaAtual("2 de 3: O conteúdo");
    expect(screen.getByLabelText(/Quantidade/)).toHaveValue(3);
    expect(screen.queryByText(/Tipo de produto/i)).not.toBeInTheDocument();
  });
});
