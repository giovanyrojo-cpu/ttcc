// Modo DEMO: se activa con NEXT_PUBLIC_TTCC_DEMO=1 (lo pone el launcher de
// Pinokio en "Abrir DEMO"). En DEMO no hay login ni conexión a Supabase:
// solo se muestran los datos de ejemplo de lib/seed-data.ts.
export const MODO_DEMO = process.env.NEXT_PUBLIC_TTCC_DEMO === "1";
