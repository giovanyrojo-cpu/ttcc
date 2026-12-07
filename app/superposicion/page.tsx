import { getLeads, getDestinos, getSenales, getColapsos } from "@/lib/data";
import {
  aplicarSenales,
  coherencia,
  accionCuantica,
  tasaAcierto,
} from "@/lib/superposicion";

// Piloto "Prospecto en superposición": cada lead con sus destinos posibles
// y el % actual después de aplicar las señales reales.
export default async function SuperposicionPage() {
  const [leads, destinos, senales, colapsos] = await Promise.all([
    getLeads(),
    getDestinos(),
    getSenales(),
    getColapsos(),
  ]);

  const acierto = tasaAcierto(colapsos);
  const conDestinos = leads.filter((l) => destinos.some((d) => d.lead_id === l.id));

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-lg font-bold text-gold">Superposición</h1>
        <p className="text-xs text-gray-400">
          Piloto: {conDestinos.length}/20 prospectos · Acierto en citas:{" "}
          {acierto === null ? "sin citas aún" : `${acierto}% (${colapsos.length} citas)`}
        </p>
      </div>

      {conDestinos.length === 0 && (
        <p className="text-xs text-gray-500">
          Sin destinos capturados todavía. Carga los 20 prospectos del piloto.
        </p>
      )}

      <div className="space-y-2">
        {conDestinos.map((lead) => {
          const propios = destinos.filter((d) => d.lead_id === lead.id);
          const estado = aplicarSenales(
            propios,
            senales.filter((s) => s.lead_id === lead.id)
          ).sort((a, b) => b.peso - a.peso);
          const coh = coherencia(lead);
          return (
            <div key={lead.id} className="bg-panel border border-line rounded-xl p-3">
              <div className="flex justify-between items-start">
                <div className="font-semibold">{lead.empresa_o_persona}</div>
                <span
                  className={`text-[10px] px-2 py-1 rounded-full bg-line ${
                    coh < 50 ? "text-red-400" : "text-gray-300"
                  }`}
                >
                  Coherencia {coh}
                </span>
              </div>
              <div className="mt-2 space-y-1">
                {estado.map((d) => (
                  <div key={d.id}>
                    <div className="flex justify-between text-xs text-gray-300">
                      <span>{d.destino}</span>
                      <span>{Math.round(d.peso)}%</span>
                    </div>
                    <div className="h-1.5 bg-line rounded-full">
                      <div
                        className="h-1.5 bg-gold rounded-full"
                        style={{ width: `${Math.round(d.peso)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-xs text-gold mt-2">→ {accionCuantica(estado, coh)}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
