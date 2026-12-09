import { describe, it, expect, vi, beforeEach } from "vitest";

const getUser = vi.fn();
vi.mock("@supabase/ssr", () => ({
  createServerClient: () => ({ auth: { getUser } }),
}));
vi.mock("@/lib/modo", () => ({ MODO_DEMO: false }));

import { NextRequest } from "next/server";
import { middleware } from "@/middleware";

const req = (path: string) => new NextRequest(`http://localhost${path}`);
beforeEach(() => getUser.mockReset());

describe("middleware de autenticación", () => {
  it("sin sesión en ruta privada -> /login", async () => {
    getUser.mockResolvedValue({ data: { user: null } });
    const res = await middleware(req("/commissions"));
    expect(res.status).toBe(307);
    expect(new URL(res.headers.get("location")!).pathname).toBe("/login");
  });
  it("sin sesión en /login -> pasa", async () => {
    getUser.mockResolvedValue({ data: { user: null } });
    const res = await middleware(req("/login"));
    expect(res.headers.get("location")).toBeNull();
  });
  it("con sesión en /login -> /", async () => {
    getUser.mockResolvedValue({ data: { user: { id: "u" } } });
    const res = await middleware(req("/login"));
    expect(new URL(res.headers.get("location")!).pathname).toBe("/");
  });
  it("con sesión en ruta privada -> pasa", async () => {
    getUser.mockResolvedValue({ data: { user: { id: "u" } } });
    const res = await middleware(req("/leads"));
    expect(res.headers.get("location")).toBeNull();
  });
});
