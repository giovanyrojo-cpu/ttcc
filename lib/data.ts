import { createClient } from "@/lib/supabase-server";
import { Lead, Comision, Property, Meta } from "@/types/domain";
import {
  seedLeads,
  seedProperties,
  seedComisiones,
  seedMetas,
} from "@/lib/seed-data";
import { MODO_DEMO } from "@/lib/modo";

// Si Supabase no está configurado (o la tabla aún no existe), el dashboard
// sigue funcionando con datos semilla en vez de romperse. Quita el fallback
// cuando la migración real esté cargada.

export async function getLeads(): Promise<Lead[]> {
  if (MODO_DEMO) return seedLeads;
  try {
    const supabase = createClient();
    const { data, error } = await supabase.from("leads").select("*");
    if (error || !data || data.length === 0) return seedLeads;
    return data as Lead[];
  } catch {
    return seedLeads;
  }
}

export async function getProperties(): Promise<Property[]> {
  if (MODO_DEMO) return seedProperties;
  try {
    const supabase = createClient();
    const { data, error } = await supabase.from("properties").select("*");
    if (error || !data || data.length === 0) return seedProperties;
    return data as Property[];
  } catch {
    return seedProperties;
  }
}

export async function getComisiones(): Promise<Comision[]> {
  if (MODO_DEMO) return seedComisiones;
  try {
    const supabase = createClient();
    const { data, error } = await supabase.from("comisiones").select("*");
    if (error || !data) return seedComisiones;
    return data as Comision[];
  } catch {
    return seedComisiones;
  }
}

export async function getMetas(): Promise<Meta[]> {
  if (MODO_DEMO) return seedMetas;
  try {
    const supabase = createClient();
    const { data, error } = await supabase.from("metas").select("*");
    if (error || !data || data.length === 0) return seedMetas;
    return data as Meta[];
  } catch {
    return seedMetas;
  }
}

// --- Piloto Superposición ---
import { Destino, Senal, Colapso } from "@/lib/superposicion";
import { seedDestinos, seedSenales, seedColapsos } from "@/lib/seed-data";

async function leerTabla<T>(tabla: string, semilla: T[]): Promise<T[]> {
  if (MODO_DEMO) return semilla;
  try {
    const supabase = createClient();
    const { data, error } = await supabase.from(tabla).select("*");
    // Si la tabla aún no existe (migración sin aplicar), usa el ejemplo.
    if (error || !data) return semilla;
    return data as T[];
  } catch {
    return semilla;
  }
}

export const getDestinos = () => leerTabla<Destino>("lead_destinos", seedDestinos);
export const getSenales = () => leerTabla<Senal>("lead_senales", seedSenales);
export const getColapsos = () => leerTabla<Colapso>("lead_colapsos", seedColapsos);
