import { describe, it, expect, vi, beforeEach } from "vitest";

const from = vi.fn();
vi.mock("@/lib/supabase-server", () => ({ createClient: () => ({ from }) }));
vi.mock("@/lib/modo", () => ({ MODO_DEMO: false }));

import { getLeads, getComisiones } from "@/lib/data";

const resp = (r: unknown) => ({ select: async () => r });
beforeEach(() => from.mockReset());

describe("lib/data fallback", () => {
  it("devuelve datos reales cuando existen", async () => {
    const real = [{ id: "real" }];
    from.mockReturnValue(resp({ data: real, error: null }));
    expect(await getLeads()).toEqual(real);
  });
  it("error de Supabase -> lista vacía, no semilla", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    from.mockReturnValue(resp({ data: null, error: { message: "x" } }));
    expect(await getLeads()).toEqual([]);
  });
  it("tabla vacía real -> lista vacía", async () => {
    from.mockReturnValue(resp({ data: [], error: null }));
    expect(await getLeads()).toEqual([]);
  });
  it("excepción -> lista vacía", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    from.mockReturnValue({ select: async () => { throw new Error("boom"); } });
    expect(await getLeads()).toEqual([]);
  });
  it("comisiones: lista vacía real se respeta", async () => {
    from.mockReturnValue(resp({ data: [], error: null }));
    expect(await getComisiones()).toEqual([]);
  });
  it("error en comisiones -> lista vacía, nunca datos de ejemplo", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    from.mockReturnValue(resp({ data: null, error: { message: "x" } }));
    expect(await getComisiones()).toEqual([]);
  });
  it("excepción en comisiones -> lista vacía", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    from.mockReturnValue({ select: async () => { throw new Error("boom"); } });
    expect(await getComisiones()).toEqual([]);
  });
});
