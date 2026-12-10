import { describe, it, expect, vi, afterEach } from "vitest";

afterEach(() => { vi.unstubAllEnvs(); vi.resetModules(); });

async function cargar() {
  vi.resetModules();
  return (await import("@/lib/modo")).MODO_DEMO;
}

describe("MODO_DEMO", () => {
  it("se activa en desarrollo con NEXT_PUBLIC_TTCC_DEMO=1", async () => {
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("NEXT_PUBLIC_TTCC_DEMO", "1");
    expect(await cargar()).toBe(true);
  });
  it("se ignora en producción aunque la variable esté en 1", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_TTCC_DEMO", "1");
    expect(await cargar()).toBe(false);
  });
  it("apagado con la variable en 0", async () => {
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("NEXT_PUBLIC_TTCC_DEMO", "0");
    expect(await cargar()).toBe(false);
  });
});
