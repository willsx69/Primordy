/**
 * Rate limit client-side em janela deslizante.
 *
 * O site é 100% estático — não há servidor para intermediar os envios —,
 * então a proteção vive aqui, por aba/sessão: impede disparos em série
 * do deep link do WhatsApp (spam de fichas no atendimento).
 */

export type ResultadoLimite =
  | { liberado: true }
  | { liberado: false; esperaMs: number };

export interface OpcoesLimite {
  /** Máximo de disparos dentro da janela. */
  maximo: number;
  /** Duração da janela deslizante, em ms. */
  janelaMs: number;
  /** Intervalo mínimo entre dois disparos consecutivos, em ms. */
  intervaloMinimoMs?: number;
}

export class JanelaDeslizante {
  private envios: number[] = [];

  constructor(private readonly opcoes: OpcoesLimite) {}

  /** Avalia sem registrar — base de tentar() e esperaAtual(). */
  private avaliar(agora: number): ResultadoLimite {
    const { maximo, janelaMs, intervaloMinimoMs = 0 } = this.opcoes;
    this.envios = this.envios.filter((t) => agora - t < janelaMs);

    const ultimo = this.envios[this.envios.length - 1];
    const esperaJanela =
      this.envios.length >= maximo ? this.envios[0] + janelaMs - agora : 0;
    const esperaMinima =
      ultimo !== undefined ? intervaloMinimoMs - (agora - ultimo) : 0;

    const espera = Math.max(esperaJanela, esperaMinima, 0);
    if (espera > 0) return { liberado: false, esperaMs: espera };
    return { liberado: true };
  }

  /** Registra o disparo se dentro do limite; caso contrário, informa a espera restante. */
  tentar(agora: number = Date.now()): ResultadoLimite {
    const resultado = this.avaliar(agora);
    if (resultado.liberado) this.envios.push(agora);
    return resultado;
  }

  /** Quantos segundos faltam para o próximo disparo (0 se liberado). Somente leitura. */
  esperaAtual(agora: number = Date.now()): number {
    const resultado = this.avaliar(agora);
    return resultado.liberado ? 0 : Math.ceil(resultado.esperaMs / 1000);
  }
}
