import { describe, it, expect } from "vitest";
import { RuleBasedProvider, scoreToPriority } from "@/lib/ai-provider";
import type { Lead } from "@/types/domain";

const base = { estatus_crm: "Nuevo" } as unknown as Lead;
const p = new RuleBasedProvider();

describe("scoreToPriority", () => {
  it.each([
    [100, "A"], [80, "A"], [79, "B"], [65, "B"],
    [64, "C"], [50, "C"], [49, "Nurture"], [0, "Nurture"],
  ])("score %i -> %s", (s, e) => expect(scoreToPriority(s)).toBe(e));
});

describe("RuleBasedProvider.scoreLead", () => {
  it("lead vacío = 0", async () => expect(await p.scoreLead(base)).toBe(0));
  it("nunca pasa de 100", async () => {
    const full = {
      ...base, whatsapp: "x", senal_intencion: "x", cargo: "x",
      propiedad_recomendada: "x", ubicacion: "x", fuente: "x",
      estatus_crm: "Negociación",
    } as unknown as Lead;
    expect(await p.scoreLead(full)).toBe(100);
  });
  it("estatus avanzado suma 15", async () => {
    const l = { ...base, estatus_crm: "Cita" } as unknown as Lead;
    expect(await p.scoreLead(l)).toBe(15);
  });
});

describe("RuleBasedProvider.suggestNextBestAction", () => {
  it("estatus desconocido -> revisión manual", async () => {
    const l = { ...base, estatus_crm: "Otro" } as unknown as Lead;
    expect(await p.suggestNextBestAction(l)).toBe("Revisar manualmente");
  });
  it("Interesado -> Agendar cita", async () => {
    const l = { ...base, estatus_crm: "Interesado" } as unknown as Lead;
    expect(await p.suggestNextBestAction(l)).toBe("Agendar cita");
  });
});
