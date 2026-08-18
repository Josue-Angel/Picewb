import Link from "next/link";
import { DEMO_AI_MODELS } from "@/domain/data/demo-content";
import { AIUncertaintyCalculator } from "@/components/ui/AIUncertaintyCalculator";
import { ArrowLeft, Cpu, ExternalLink, ShieldCheck } from "lucide-react";


export default function AIModelsPage() {
  return (
    <div className="space-y-12 py-6">
      {/* Breadcrumb Header */}
      <div className="border-b border-line pb-6 space-y-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-accent hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Volver al Inicio</span>
        </Link>
        <h1 className="font-serif text-3xl sm:text-5xl font-normal text-slate-100 tracking-tight">
          Fichas de Precisión de Modelos de IA Médica
        </h1>
        <p className="text-ink-muted max-w-3xl text-sm sm:text-base font-sans">
          Especificaciones técnicas, métricas de incertidumbre bayesiana y restricciones de inferencia física para redes neuronales informadas físicamente (PINNs).
        </p>
      </div>

      {/* Interactive Uncertainty & Clinical Bounds Tool */}
      <div className="space-y-4">
        <div className="section-label">Simulador de Incertidumbre en Tiempo Real</div>
        <AIUncertaintyCalculator />
      </div>

      {/* Models List */}
      <div className="space-y-8">
        <div className="section-label">Catálogo de Modelos Registrados</div>

        <div className="grid grid-cols-1 gap-8">
          {DEMO_AI_MODELS.map((model) => (
            <div
              key={model.id}
              className="editorial-card p-6 sm:p-8 space-y-6 hover:border-accent/60 transition-all"
            >
              <div className="flex flex-wrap justify-between items-start gap-4 border-b border-line pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-paper-deep border border-accent/40 flex items-center justify-center">
                    <Cpu className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h2 className="font-serif text-2xl font-medium text-slate-100 flex items-center gap-2">
                      {model.name}{" "}
                      <span className="font-mono text-xs text-accent">
                        v{model.version}
                      </span>
                    </h2>
                    <div className="font-mono text-xs text-ink-muted">
                      Fuente de Datos: {model.datasetSource}
                    </div>
                  </div>
                </div>

                <Link
                  href={`/modelos/${model.slug}`}
                  className="px-4 py-2 rounded-lg bg-paper-deep text-accent border border-accent/30 font-mono text-xs font-bold hover:bg-accent hover:text-slate-950 transition-all flex items-center gap-1.5"
                >
                  <span>VER ESPECIFICACIÓN COMPLETA</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              </div>

              <p className="text-slate-300 font-sans text-sm sm:text-base leading-relaxed">
                {model.intendedUse}
              </p>

              {/* Spec Table */}
              <div className="overflow-x-auto bg-paper-deep rounded-xl border border-line-subtle p-3">
                <table className="w-full text-left font-mono text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-line text-ink-muted uppercase">
                      <th className="py-2.5 px-3">Métrica / Parámetro</th>
                      <th className="py-2.5 px-3">Valor de Evaluación</th>
                      <th className="py-2.5 px-3">Entrada Requerida</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(model.precisionMetrics).map(
                      ([metric, val], idx) => (
                        <tr key={idx} className="border-b border-line-subtle last:border-0">
                          <td className="py-2.5 px-3 text-slate-200">{metric}</td>
                          <td className="py-2.5 px-3 text-accent font-bold">
                            {val}
                          </td>
                          <td className="py-2.5 px-3 text-ink-muted">
                            {model.inputs[0]}
                          </td>
                        </tr>
                      ),
                    )}
                  </tbody>
                </table>
              </div>

              <div className="flex items-center gap-2 font-mono text-xs text-emerald-400 bg-emerald-950/30 border border-emerald-500/30 p-3.5 rounded-lg">
                <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-400" />
                <span>Restricción de Inferencia: {model.limitations[0]}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

