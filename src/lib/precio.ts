/**
 * Formatação de preços — única saída monetária do site.
 * Valores sempre armazenados como número (centavos em decimal) nas
 * camadas de dados; a exibição é localizada em pt-BR (BRL).
 */

const brl = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

/** Ex.: 79.9 -> "R$ 79,90". */
export function formatarPreco(valor: number): string {
  return brl.format(valor);
}

/** Ex.: 79.9–99.9 -> "R$ 79,90 a R$ 99,90". */
export function formatarFaixaPreco(valor: number, ate?: number): string {
  return ate !== undefined
    ? `${formatarPreco(valor)} a ${formatarPreco(ate)}`
    : formatarPreco(valor);
}
