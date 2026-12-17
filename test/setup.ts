import { cleanup } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { afterEach, vi } from "vitest";

/* ── Fakes de APIs que o jsdom não implementa ────────────────────────────
 * Motion (useReducedMotion) consulta matchMedia; Embla usa ResizeObserver.
 * Sem elas os componentes de animação quebram fora do navegador. */

if (!window.matchMedia) {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: vi.fn((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
}

if (!("ResizeObserver" in globalThis)) {
  class ResizeObserverFake {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  globalThis.ResizeObserver = ResizeObserverFake;
}

afterEach(() => {
  cleanup();
  vi.unstubAllEnvs();
});
