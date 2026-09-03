import Link from "next/link";
import { notFound } from "next/navigation";
import { DEMO_AI_MODELS } from "@/domain/data/demo-content";
import {
  ArrowLeft,
  Cpu,
  AlertTriangle,
  ShieldCheck,
  Database,
  Layers,
} from "lucide-react";

interface ModelSlugPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return DEMO_AI_MODELS.map((m) => ({ slug: m.slug }));
}

export default async function ModelSlugPage({ params }: ModelSlugPageProps) {
  const { slug } = await params;
  const model = DEMO_AI_MODELS.find((m) => m.slug === slug);

  if (!model) {
    notFound();
  }


  return (
    <div className="space-y-12 py-6">
      {/* Breadcrumb Header */}
      <div className="border-b border-[#262b35] pb-6 space-y-4">
        <Link
          href="/modelos"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-[#38bdf8] hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Volver al Catálogo de Modelos</span>
        </Link>

        <div className="flex flex-wrap justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Cpu className="w-6 h-6 text-[#38bdf8]" />
            <h1 className="text-3xl sm:text-4xl font-light text-slate-100 tracking-tight">
              {model.name}{" "}
              <span className="font-mono text-sm text-[#38bdf8]">
                v{model.version}
              </span>
            </h1>
          </div>
          <span className="font-mono text-xs text-amber-400 bg-amber-950/40 border border-amber-800/40 px-2 py-0.5 rounded">
            DEMO · MODELO ROTULADO
          </span>
        </div>
      </div>

      {/* Main Model Spec Details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Intended Use & Inputs/Outputs */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-[#141822] border border-[#262c36] p-6 sm:p-8 rounded-xl space-y-6">
            <h2 className="text-xl font-medium text-slate-100 border-b border-[#262c36] pb-3">
              Uso Previsto y Alcance Médico
            </h2>
            <p className="text-slate-300 font-sans leading-relaxed text-base">
              {model.intendedUse}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 font-mono text-xs">
              <div className="bg-[#0f1115] p-4 rounded border border-[#262c36] space-y-2">
                <div className="flex items-center gap-2 text-[#38bdf8] font-bold">
                  <Layers className="w-4 h-4" />
                  <span>ENTRADAS REQUERIDAS</span>
                </div>
                <ul className="list-disc list-inside space-y-1 text-slate-300">
                  {model.inputs.map((inp, idx) => (
                    <li key={idx}>{inp}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#0f1115] p-4 rounded border border-[#262c36] space-y-2">
                <div className="flex items-center gap-2 text-[#10b981] font-bold">
                  <Layers className="w-4 h-4" />
                  <span>SALIDAS ESTIMADAS</span>
                </div>
                <ul className="list-disc list-inside space-y-1 text-slate-300">
                  {model.outputs.map((out, idx) => (
                    <li key={idx}>{out}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Precision Metrics Table */}
          <div className="bg-[#141822] border border-[#262c36] p-6 sm:p-8 rounded-xl space-y-4 font-mono text-xs">
            <h2 className="text-xl font-medium text-slate-100 border-b border-[#262c36] pb-3 font-sans">
              Evaluación Cuantitativa de Desempeño
            </h2>
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#262c36] text-slate-400 uppercase">
                  <th className="py-2 px-3">Parámetro Evaluado</th>
                  <th className="py-2 px-3">Resultado Medido</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(model.precisionMetrics).map(
                  ([metric, val], idx) => (
                    <tr key={idx} className="border-b border-[#1e293b]">
                      <td className="py-3 px-3 text-slate-300">{metric}</td>
                      <td className="py-3 px-3 text-[#38bdf8] font-bold text-sm">
                        {val}
                      </td>
                    </tr>
                  ),
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Col: Limitations & Provenance */}
        <div className="space-y-6 font-mono text-xs">
          <div className="bg-[#0f1115] border border-[#1e293b] p-6 rounded-xl space-y-3">
            <div className="flex items-center gap-2 text-[#38bdf8] font-bold text-sm">
              <Database className="w-4 h-4" />
              <span>ORIGEN DE DATOS</span>
            </div>
            <p className="text-slate-300 font-sans text-xs leading-relaxed">
              {model.datasetSource}
            </p>
          </div>

          <div className="bg-[#451a03]/50 border border-amber-700/50 p-6 rounded-xl space-y-3">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
              <AlertTriangle className="w-4 h-4" />
              <span>LIMITACIONES Y ADVERTENCIAS</span>
            </div>
            <ul className="space-y-2 text-slate-300 font-sans text-xs">
              {model.limitations.map((lim, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-amber-400 font-bold">•</span>
                  <span>{lim}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#022c22]/60 border border-[#10b981]/30 p-4 rounded-xl text-[#10b981] flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>
              Modelo Físicamente Restringido: Inferencia determinista sin
              alucinaciones espaciales.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
