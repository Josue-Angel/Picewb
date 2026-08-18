"use client";

import { useState } from "react";
import Link from "next/link";
import { testGroqAssistantAction } from "@/app/actions/groq-actions";
import { EditorialResult } from "@/domain/ports/editorial-assistant";
import { ResearchCardPreview } from "@/components/ui/ResearchCardPreview";
import {
  Sparkles,
  ArrowLeft,
  Play,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Code,
  ShieldAlert,
} from "lucide-react";

const SAMPLE_ABSTRACTS = [
  {
    title: "Muestra 1: Interferómetro Corneal",
    text: "Desarrollo de un interferómetro de Twyman-Green de diodo láser a 632.8 nm con espejo piezoeléctrico de 1 kHz para compensación de movimientos sacádicos. Logró reducir el error de fase un 68% en córneas de modelo sintético.",
  },
  {
    title: "Muestra 2: Modelo PINN Retiniano",
    text: "Red neural PINN entrenada con 450 cortes OCT B-scan para delimitar 9 capas retinianas. Logró un Dice Score de 0.948 y error de espesor de 1.8 micras con latencia de 14 ms.",
  },
];

export default function AdminAITesterPage() {
  const [inputText, setInputText] = useState(SAMPLE_ABSTRACTS[0]!.text);
  const [taskId, setTaskId] = useState("extraer-ficha-proyecto");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<EditorialResult<unknown> | null>(null);

  const handleTestAI = async () => {
    setLoading(true);
    try {
      const res = await testGroqAssistantAction(inputText, taskId);
      setResult(res);
    } catch (err: unknown) {
      setResult({
        status: "provider_unavailable",
        missingFields: [],
        warnings: [String(err)],
        sourceRefs: [],
        providerName: "groq",
        latencyMs: 0,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f1115] text-slate-100 font-sans p-4 sm:p-8 space-y-8">
      {/* Header */}
      <div className="max-w-6xl mx-auto border-b border-[#262b35] pb-6 space-y-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-[#38bdf8] hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Volver al Inicio Público</span>
        </Link>

        <div className="flex flex-wrap justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded bg-emerald-950 border border-emerald-500/40 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-[#10b981]" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-light text-slate-100">
                Probador en Vivo del Asistente Editorial Groq IA
              </h1>
              <div className="font-mono text-xs text-slate-400">
                MOTOR: Groq Cloud (100% Gratuito) · Validador: Zod & Servidor
                Neutral
              </div>
            </div>
          </div>

          <span className="font-mono text-xs text-[#10b981] bg-[#022c22] border border-[#10b981]/40 px-3 py-1 rounded">
            MODO AUDITORÍA ACTIVO
          </span>
        </div>
      </div>

      {/* Main Workspace */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column: Input Form */}
        <div className="bg-[#141822] border border-[#262c36] p-6 rounded-xl space-y-6">
          <div className="space-y-2">
            <label className="font-mono text-xs text-[#38bdf8] uppercase font-bold block">
              1. Seleccionar Tarea Editorial:
            </label>
            <select
              value={taskId}
              onChange={(e) => setTaskId(e.target.value)}
              className="w-full bg-[#0f1115] border border-[#262c36] rounded p-2.5 font-mono text-xs text-slate-200 focus:border-[#38bdf8] outline-none"
            >
              <option value="extraer-ficha-proyecto">
                Extraer Ficha de Proyecto
              </option>
              <option value="extraer-ficha-modelo-ia">
                Extraer Ficha de Modelo IA
              </option>
              <option value="sintetizar-evidencia-medica">
                Sintetizar Evidencia Médica
              </option>
            </select>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="font-mono text-xs text-[#38bdf8] uppercase font-bold">
                2. Texto Científico de Entrada (Raw Abstract):
              </label>
              <div className="flex gap-2">
                {SAMPLE_ABSTRACTS.map((sample, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setInputText(sample.text)}
                    className="font-mono text-[10px] text-slate-400 hover:text-[#38bdf8] underline"
                  >
                    Muestra {idx + 1}
                  </button>
                ))}
              </div>
            </div>

            <textarea
              rows={8}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Pegue aquí el resumen de un artículo o nota de laboratorio..."
              className="w-full bg-[#0f1115] border border-[#262c36] rounded p-3 font-sans text-sm text-slate-200 focus:border-[#38bdf8] outline-none leading-relaxed"
            />
          </div>

          <button
            onClick={handleTestAI}
            disabled={loading}
            className="w-full py-3 rounded bg-[#10b981] text-[#0f1115] font-mono text-xs font-bold hover:bg-[#34d399] transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#10b981]/10 disabled:opacity-50"
          >
            {loading ? (
              <span>PROCESANDO CON GROQ IA...</span>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" />
                <span>EJECUTAR ANÁLISIS EN VIVO CON GROQ</span>
              </>
            )}
          </button>
        </div>

        {/* Right Column: AI Output Inspector */}
        <div className="bg-[#141822] border border-[#262c36] p-6 rounded-xl space-y-6 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center border-b border-[#262c36] pb-3 mb-4">
              <h2 className="font-mono text-xs text-[#38bdf8] uppercase font-bold flex items-center gap-1.5">
                <Code className="w-4 h-4" />
                <span>Respuesta del Asistente (JSON Estructurado)</span>
              </h2>

              {result && (
                <div className="font-mono text-xs flex items-center gap-1 text-slate-400">
                  <Clock className="w-3.5 h-3.5 text-[#38bdf8]" />
                  <span>{result.latencyMs} ms</span>
                </div>
              )}
            </div>

            {!result && !loading && (
              <div className="text-center py-16 text-slate-400 font-mono text-xs space-y-2">
                <div>
                  Haz clic en &quot;EJECUTAR ANÁLISIS EN VIVO CON GROQ&quot;
                  para probar la IA.
                </div>
                <div className="text-[11px] text-slate-400">
                  Si no has configurado GROQ_API_KEY en .env.local, el sistema
                  informará &quot;provider_unavailable&quot; de forma segura.
                </div>
              </div>
            )}

            {result && (
              <div className="space-y-4 font-mono text-xs">
                {/* Status Pill */}
                <div className="flex items-center gap-2">
                  <span className="text-slate-400">Estado:</span>
                  <span
                    className={`px-2 py-0.5 rounded font-bold uppercase ${
                      result.status === "success"
                        ? "bg-[#022c22] text-[#10b981] border border-[#10b981]/40"
                        : "bg-amber-950 text-amber-400 border border-amber-800/40"
                    }`}
                  >
                    {result.status}
                  </span>
                </div>

                {/* Warnings */}
                {result.warnings.length > 0 && (
                  <div className="bg-amber-950/40 border border-amber-800/40 p-3 rounded text-amber-300 space-y-1">
                    <div className="font-bold flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      <span>ADVERTENCIAS DE PROVEEDOR:</span>
                    </div>
                    {result.warnings.map((w: string, i: number) => (
                      <div key={i}>{w}</div>
                    ))}
                  </div>
                )}

                {/* Missing Fields */}
                {result.missingFields.length > 0 && (
                  <div className="bg-[#1e1b4b]/60 border border-purple-800/40 p-3 rounded text-purple-300 space-y-1">
                    <div className="font-bold flex items-center gap-1">
                      <ShieldAlert className="w-3.5 h-3.5 text-purple-400" />
                      <span>CAMPOS NO ENCONTRADOS (REGISTRO AUDITADO):</span>
                    </div>
                    <ul className="list-disc list-inside">
                      {result.missingFields.map((f, i) => (
                        <li key={i}>{f}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Parsed JSON Data */}
                {Boolean(result.data) && (
                  <div className="space-y-4">
                    <div className="text-muted">Vista previa de tarjeta:</div>
                    <ResearchCardPreview
                      data={result.data as Record<string, unknown>}
                      taskId={taskId}
                    />
                    <details className="space-y-1">
                      <summary className="text-muted cursor-pointer hover:text-slate-200">
                        Ver JSON crudo
                      </summary>
                      <pre className="bg-paper-deep border border-[#1e293b] p-3 rounded text-slate-200 overflow-x-auto text-[11px] leading-relaxed mt-2">
                        {JSON.stringify(result.data, null, 2)}
                      </pre>
                    </details>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="border-t border-[#262c36] pt-4 font-mono text-[11px] text-slate-400 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#10b981] shrink-0" />
            <span>
              Gobernanza: Todo resultado de IA requiere aprobación humana antes
              de publicar.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
