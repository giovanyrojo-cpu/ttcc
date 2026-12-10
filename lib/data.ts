import { createClient } from "@/lib/supabase-server";
import { Lead, Comision, Property, Meta } from "@/types/domain";
import {
  seedLeads,
  seedProperties,
  seedComisiones,
  seedMetas,
} from "@/lib/seed-data";
import { MODO_DEMO } from "@/lib/modo";

// Next lanza este error a propósito al detectar `cookies()`; no es un fallo de datos.
function esErrorDinamicoDeNext(e: unknown) {
  return (e as { digest?: string } | null)?.digest === "DYNAMIC_SERVER_USAGE";
}

// Los datos semilla solo se usan en MODO_DEMO. Si Supabase falla, se devuelve
// una lista vacía y se registra el error: nunca se muestran datos de ejemplo
// como si fueran reales.

export async function getLeads(): Promise<Lead[]> {
  if (MODO_DEMO) return seedLeads;
  try {
    const supabase = createClient();
    const { data, error } = await supabase.from("leads").select("*");
    if (error || !data) {
      console.error("getLeads: no se pudo leer Supabase", error?.message);
      return [];
    }
    return data as Lead[];
  } catch (e) {
    if (esErrorDinamicoDeNext(e)) throw e;
    console.error("getLeads: excepción al leer Supabase", e);
    return [];
  }
}

export async function getProperties(): Promise<Property[]> {
  if (MODO_DEMO) return seedProperties;
  try {
    const supabase = createClient();
    const { data, error } = await supabase.from("properties").select("*");
    if (error || !data) {
      console.error("getProperties: no se pudo leer Supabase", error?.message);
      return [];
    }
    return data as Property[];
  } catch (e) {
    if (esErrorDinamicoDeNext(e)) throw e;
    console.error("getProperties: excepción al leer Supabase", e);
    return [];
  }
}

export async function getComisiones(): Promise<Comision[]> {
  if (MODO_DEMO) return seedComisiones;
  try {
    const supabase = createClient();
    const { data, error } = await supabase.from("comisiones").select("*");
    // Dinero: ante un error NO se muestran datos de ejemplo como si fueran reales.
    if (error || !data) {
      console.error("getComisiones: no se pudo leer Supabase", error?.message);
      return [];
    }
    return data as Comision[];
  } catch (e) {
    if (esErrorDinamicoDeNext(e)) throw e;
    console.error("getComisiones: excepción al leer Supabase", e);
    return [];
  }
}

export async function getMetas(): Promise<Meta[]> {
  if (MODO_DEMO) return seedMetas;
  try {
    const supabase = createClient();
    const { data, error } = await supabase.from("metas").select("*");
    if (error || !data) {
      console.error("getMetas: no se pudo leer Supabase", error?.message);
      return [];
    }
    return data as Meta[];
  } catch (e) {
    if (esErrorDinamicoDeNext(e)) throw e;
    console.error("getMetas: excepción al leer Supabase", e);
    return [];
  }
}
