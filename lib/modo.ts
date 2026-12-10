// Modo DEMO: se activa con NEXT_PUBLIC_TTCC_DEMO=1 (lo pone el launcher de
// Pinokio en "Abrir DEMO", que corre `next dev`). En DEMO no hay login ni
// conexión a Supabase: solo se muestran los datos de ejemplo de lib/seed-data.ts.
// Seguridad: en producción el modo DEMO se ignora, para que una variable mal
// copiada no apague el login.
export const MODO_DEMO =
  process.env.NODE_ENV !== "production" &&
  process.env.NEXT_PUBLIC_TTCC_DEMO === "1";
