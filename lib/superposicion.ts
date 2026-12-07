// PILOTO "PROSPECTO EN SUPERPOSICIÓN" (Paquete Cuántico TTP, dic 2026)
//
// Idea: un prospecto no tiene UNA etiqueta ("quiere bodega"). Tiene varios
// destinos posibles, cada uno con su peso (%), como un qubit en superposición.
// Cada señal real (mensaje, llamada, visita) refuerza o contradice un destino
// (interferencia). La cita es la "medición": ahí se sabe cuál era el bueno y
// medimos si el robot acertó.
//
// Todo es matemática normal y determinística: corre en cualquier computadora,
// no usa IA de pago y cada número se puede explicar.

import { Lead } from "@/types/domain";

export interface Destino {
  id: string;
  lead_id: string;
  destino: string; // p.ej. "Renta bodega 1,000-2,000 m² El Marqués"
  peso: number; // 0-100, todos los destinos de un lead suman 100
}

export interface Senal {
  id: string;
  lead_id: string;
  destino_id: string;
  efecto: "refuerza" | "contradice";
  fuerza: 1 | 2 | 3; // 1 = pista, 2 = dato claro, 3 = lo dijo directo
  nota: string; // evidencia: qué dijo o hizo el prospecto
  fecha: string;
}

export interface Colapso {
  id: string;
  lead_id: string;
  destino_predicho: string; // el más probable justo antes de la cita
  destino_real: string; // lo que el cliente pidió en la cita
  acierto: boolean;
  fecha: string;
}

// Cuánto mueve cada señal. Fuerza 3 que refuerza: x1.75. Fuerza 3 que
// contradice: x0.40. Nunca llega a 0: una posibilidad descartada puede volver.
const REFUERZO = 0.25;
const CONTRADICCION = 0.2;
const PISO = 0.05;

export function normalizar(destinos: Destino[]): Destino[] {
  const total = destinos.reduce((s, d) => s + Math.max(d.peso, 0), 0);
  if (total <= 0) {
    const igual = destinos.length ? 100 / destinos.length : 0;
    return destinos.map((d) => ({ ...d, peso: igual }));
  }
  return destinos.map((d) => ({ ...d, peso: (Math.max(d.peso, 0) / total) * 100 }));
}

// Interferencia: aplica las señales en orden de fecha y vuelve a sumar 100.
export function aplicarSenales(destinos: Destino[], senales: Senal[]): Destino[] {
  let estado = normalizar(destinos);
  const ordenadas = [...senales].sort((a, b) => a.fecha.localeCompare(b.fecha));
  for (const s of ordenadas) {
    estado = estado.map((d) => {
      if (d.id !== s.destino_id) return d;
      const factor =
        s.efecto === "refuerza"
          ? 1 + REFUERZO * s.fuerza
          : Math.max(PISO, 1 - CONTRADICCION * s.fuerza);
      return { ...d, peso: d.peso * factor };
    });
    estado = normalizar(estado);
  }
  return estado;
}

// Decoherencia: el lead pierde "coherencia" con cada día sin contacto.
// 0.95 por día = a los 14 días queda en ~49 (coincide con la alerta de
// reactivación de 14 días de TTP).
export function coherencia(lead: Lead, hoy: Date = new Date()): number {
  if (!lead.ultimo_contacto) return 0;
  const dias = Math.max(
    0,
    Math.floor((hoy.getTime() - new Date(lead.ultimo_contacto).getTime()) / 86_400_000)
  );
  return Math.round(100 * Math.pow(0.95, dias));
}

export function masProbable(destinos: Destino[]): Destino | null {
  if (!destinos.length) return null;
  return [...destinos].sort((a, b) => b.peso - a.peso)[0];
}

// Siguiente acción según el estado. Regla: con ≥ 60 % ya hay a qué ir;
// abajo de eso hay que hacer una pregunta que "colapse" la duda.
export function accionCuantica(destinos: Destino[], coh: number): string {
  const orden = [...destinos].sort((a, b) => b.peso - a.peso);
  if (!orden.length) return "Captura 2-3 destinos posibles con su peso";
  if (coh < 50) return "Se está enfriando: reactiva con un dato útil del Catálogo";
  const [a, b] = orden;
  if (a.peso >= 60) return `Ofrece primero: ${a.destino}`;
  if (b) return `Pregunta que decide: ¿${a.destino} o ${b.destino}?`;
  return `Confirma: ${a.destino}`;
}

// KPI del piloto: % de citas donde el destino más probable fue el real.
export function tasaAcierto(colapsos: Colapso[]): number | null {
  if (!colapsos.length) return null;
  return Math.round((colapsos.filter((c) => c.acierto).length / colapsos.length) * 100);
}
