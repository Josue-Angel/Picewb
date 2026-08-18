"use client";

import { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  HelpCircle,
  Cpu,
  Sliders,
} from "lucide-react";

import { DEMO_AI_MODELS } from "@/domain/data/demo-content";

export function AIUncertaintyCalculator() {
  const [selectedModelId, setSelectedModelId] = useState<string>("model-1");
  const [inputSNR, setInputSNR] = useState<number>(18); // dB (from 5 to 35)
  const [mediaOpacity, setMediaOpacity] = useState<number>(1); // Grade 1 to 4
  const [axialSampling, setAxialSampling] = useState<number>(2.0); // micrometers/pixel

  const selectedModel =
    DEMO_AI_MODELS.find((m) => m.id === selectedModelId) ?? DEMO_AI_MODELS[0]!;

  // Dynamic physical calculation of predicted DICE score and error bound
  const isOutOfBounds = mediaOpacity >= 4 || inputSNR < 8;

  // DICE score decays with low SNR and high media opacity
  const predictedDice = isOutOfBounds
    ? (0.65 + inputSNR * 0.005).toFixed(3)
    : Math.min(
        0.985,
        0.955 - (mediaOpacity - 1) * 0.025 + (inputSNR - 15) * 0.002
      ).toFixed(3);

  // Thickness error in micrometers
  const predictedThicknessError = (
    1.4 +
    (mediaOpacity - 1) * 0.8 +
    Math.max(0, 15 - inputSNR) * 0.15 +
    (axialSampling - 1.5) * 0.4
  ).toFixed(2);

  // Bayesian confidence level percentage
  const bayesianConfidence = isOutOfBounds
    ? Math.max(30, 45 + inputSNR)
    : Math.min(99, Math.round(92 - (mediaOpacity - 1) * 6 + (inputSNR - 15) * 0.5));

  return (
    <div className="editorial-card p-6 sm:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-line pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-sky-950/60 border border-accent/40 flex items-center justify-center text-accent">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-serif text-xl text-slate-100 font-medium">
              Calculadora de Incertidumbre y Restricciones Clínicas
            </h3>
            <p className="font-sans text-xs text-ink-muted">
              Evaluación interactiva de propagación de error y límites de validez física (PINNs)
            </p>
          </div>
        </div>

        {/* Model selector */}
        <select
          value={selectedModelId}
          onChange={(e) => setSelectedModelId(e.target.value)}
          className="bg-paper-deep border border-line rounded-lg px-3 py-1.5 font-mono text-xs text-slate-200 focus:outline-none focus:border-accent"
        >
          {DEMO_AI_MODELS.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name} (v{m.version})
            </option>
          ))}
        </select>
      </div>

      {/* Interactive Controls & Output Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Input Conditions (6 cols) */}
        <div className="lg:col-span-6 space-y-5 font-mono text-xs">
          <div className="text-slate-300 font-semibold uppercase text-[11px] flex items-center gap-2">
            <Sliders className="w-3.5 h-3.5 text-accent" />
            Condiciones de Captura de la Muestra
          </div>

          {/* Slider 1: Input SNR */}
          <div className="bg-paper-deep p-3.5 rounded-lg border border-line-subtle space-y-1.5">
            <div className="flex justify-between text-ink-muted">
              <span>Relación Señal/Ruido de Entrada (SNR):</span>
              <span className="text-slate-100 font-bold">{inputSNR} dB</span>
            </div>
            <input
              type="range"
              min="5"
              max="35"
              step="1"
              value={inputSNR}
              onChange={(e) => setInputSNR(parseInt(e.target.value))}
              className="w-full accent-accent cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-ink-faint">
              <span>5 dB (Extremo Ruido)</span>
              <span>18 dB (Típico Clínico)</span>
              <span>35 dB (Óptimo Lab)</span>
            </div>
          </div>

          {/* Slider 2: Opacity of Media */}
          <div className="bg-paper-deep p-3.5 rounded-lg border border-line-subtle space-y-1.5">
            <div className="flex justify-between text-ink-muted">
              <span>Opacidad de Medios / Catarata:</span>
              <span className="text-amber-400 font-bold">Grado {mediaOpacity}</span>
            </div>
            <input
              type="range"
              min="1"
              max="4"
              step="1"
              value={mediaOpacity}
              onChange={(e) => setMediaOpacity(parseInt(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-ink-faint">
              <span>G1 (Transparente)</span>
              <span>G2 (Moderada)</span>
              <span>G3 (Severa)</span>
              <span>G4 (Bloqueante)</span>
            </div>
          </div>

          {/* Slider 3: Axial Sampling */}
          <div className="bg-paper-deep p-3.5 rounded-lg border border-line-subtle space-y-1.5">
            <div className="flex justify-between text-ink-muted">
              <span>Paso de Muestreo Axial:</span>
              <span className="text-emerald-400 font-bold">{axialSampling.toFixed(1)} µm/px</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="5.0"
              step="0.5"
              value={axialSampling}
              onChange={(e) => setAxialSampling(parseFloat(e.target.value))}
              className="w-full accent-emerald-500 cursor-pointer"
            />
          </div>
        </div>

        {/* Right: Real-time Evaluation Results (6 cols) */}
        <div className="lg:col-span-6 space-y-4">
          <div className="p-5 rounded-xl bg-paper-deep border border-line space-y-4 font-mono text-xs">
            <div className="flex justify-between items-center border-b border-line-subtle pb-3">
              <span className="text-slate-300 font-semibold uppercase text-[11px]">
                Inferencia Predicha & Intervalo de Confianza
              </span>
              <span
                className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                  isOutOfBounds
                    ? "bg-rose-950/60 border border-rose-500/40 text-rose-400"
                    : "bg-emerald-950/60 border border-emerald-500/40 text-emerald-400"
                }`}
              >
                {isOutOfBounds ? "FUERA DE DOMINIO" : "DOMINIO VÁLIDO"}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-lg bg-paper-raised border border-line-subtle">
                <span className="text-ink-faint block text-[10px]">Coeficiente DICE Predicho:</span>
                <span className={`text-lg font-bold ${isOutOfBounds ? "text-rose-400" : "text-slate-100"}`}>
                  {predictedDice}
                </span>
              </div>
              <div className="p-3 rounded-lg bg-paper-raised border border-line-subtle">
                <span className="text-ink-faint block text-[10px]">Error Espesor Tisular:</span>
                <span className={`text-lg font-bold ${isOutOfBounds ? "text-amber-400" : "text-emerald-400"}`}>
                  ± {predictedThicknessError} µm
                </span>
              </div>
            </div>

            {/* Confidence Bar */}
            <div className="space-y-1.5 pt-1">
              <div className="flex justify-between text-[11px] text-ink-muted">
                <span>Confianza Bayesiana del Modelo:</span>
                <span className="text-accent font-bold">{bayesianConfidence}%</span>
              </div>
              <div className="h-2 w-full bg-paper-raised rounded-full overflow-hidden border border-line-subtle">
                <div
                  className={`h-full transition-all duration-300 ${
                    isOutOfBounds
                      ? "bg-rose-500"
                      : bayesianConfidence > 80
                        ? "bg-emerald-500"
                        : "bg-amber-500"
                  }`}
                  style={{ width: `${bayesianConfidence}%` }}
                />
              </div>
            </div>

            {/* Warning or Acceptance Banner */}
            {isOutOfBounds ? (
              <div className="p-3.5 rounded-lg bg-rose-950/30 border border-rose-500/30 text-rose-300 font-sans text-xs flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 shrink-0 text-rose-400 mt-0.5" />
                <div>
                  <strong className="font-mono text-rose-200 block text-[11px] uppercase">
                    Alerta de Restricción Física:
                  </strong>
                  Las condiciones de entrada infringen el dominio de entrenamiento del modelo ({selectedModel.limitations[0]}). La inferencia no debe utilizarse para diagnóstico clínico directo sin recalibración.
                </div>
              </div>
            ) : (
              <div className="p-3.5 rounded-lg bg-emerald-950/30 border border-emerald-500/30 text-emerald-300 font-sans text-xs flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400 mt-0.5" />
                <div>
                  <strong className="font-mono text-emerald-200 block text-[11px] uppercase">
                    Inferencia Aceptada:
                  </strong>
                  Parámetros dentro de los márgenes garantizados por la física de propagación de la luz.
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
