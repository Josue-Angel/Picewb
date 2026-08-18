"use client";

import { useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Activity, Radio, Zap, Sliders } from "lucide-react";

export function LaserBenchSimulation() {
  const [wavelength, setWavelength] = useState(632.8);
  const [phaseOffset, setPhaseOffset] = useState(0);
  const [isMeasuring, setIsMeasuring] = useState(true);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isMeasuring || prefersReducedMotion) return;
    const interval = setInterval(() => {
      setPhaseOffset((prev) => (prev + 0.05) % (2 * Math.PI));
    }, 50);
    return () => clearInterval(interval);
  }, [isMeasuring, prefersReducedMotion]);

  return (
    <div className="w-full bg-paper-raised border border-line rounded-xl p-6 relative overflow-hidden shadow-2xl">
      {/* Dynamic Laser Beam Background Grid */}
      <div className="absolute inset-0 optical-grid opacity-30 pointer-events-none" />

      {/* Header controls bar */}
      <div className="flex flex-wrap items-center justify-between border-b border-[#262b35] pb-4 mb-6 gap-4 font-mono text-xs">
        <div className="flex items-center gap-2 text-[#38bdf8] font-semibold">
          <Activity className="w-4 h-4 animate-pulse text-[#ef4444]" />
          <span>
            BANCO DE PRUEBAS OPTOMECATRÓNICO // SIMULACIÓN DE FRANZAS Y
            INTERFEROMETRÍA
          </span>
        </div>
        <div className="flex items-center gap-4 text-slate-400">
          <span className="flex items-center gap-1.5">
            <Radio className="w-3.5 h-3.5 text-[#10b981]" /> ESTADO: EN LÍNEA
          </span>
          <button
            onClick={() => setIsMeasuring(!isMeasuring)}
            className="px-2.5 py-1 rounded bg-[#1e293b] hover:bg-[#334155] text-slate-200 border border-[#38bdf8]/30 flex items-center gap-1 transition-colors"
          >
            <Sliders className="w-3 h-3 text-[#38bdf8]" />
            {isMeasuring ? "PAUSAR LÁSER" : "REANUDAR LÁSER"}
          </button>
        </div>
      </div>

      {/* Main Bench Visualizer */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center relative z-10">
        {/* Left: Optical Parameters */}
        <div className="space-y-4 font-mono text-xs bg-[#0b0d10]/80 border border-[#1e293b] p-4 rounded-lg">
          <div className="text-slate-300 font-semibold uppercase text-[11px] text-[#38bdf8]">
            [01] Parámetros del Montaje
          </div>
          <div>
            <div className="flex justify-between text-slate-400 mb-1">
              <span>Longitud de Onda (λ):</span>
              <span className="text-slate-100 font-bold">
                {wavelength.toFixed(1)} nm
              </span>
            </div>
            <input
              type="range"
              min="400"
              max="900"
              step="0.5"
              value={wavelength}
              onChange={(e) => setWavelength(parseFloat(e.target.value))}
              className="w-full accent-[#38bdf8] cursor-pointer"
            />
          </div>
          <div className="flex justify-between text-slate-400 border-t border-[#1e293b] pt-2">
            <span>Desplazamiento Piezo:</span>
            <span className="text-[#10b981] font-bold">
              {(Math.sin(phaseOffset) * 2.5).toFixed(3)} µm
            </span>
          </div>
          <div className="flex justify-between text-slate-400 border-t border-[#1e293b] pt-2">
            <span>Contraste de Franja (V):</span>
            <span className="text-[#38bdf8] font-bold">0.942</span>
          </div>
        </div>

        {/* Center: Interactive Optical SVG Diagram */}
        <div className="lg:col-span-2 bg-[#0a0c10] border border-[#1e293b] p-4 rounded-lg flex flex-col items-center">
          <svg viewBox="0 0 600 180" className="w-full h-auto overflow-visible">
            {/* Axis grid */}
            <line
              x1="0"
              y1="90"
              x2="600"
              y2="90"
              stroke="#1e293b"
              strokeDasharray="3 3"
            />

            {/* Pulsing Laser Source */}
            <rect
              x="10"
              y="70"
              width="80"
              height="40"
              stroke="#38bdf8"
              strokeWidth="1.5"
              fill="#0f172a"
              rx="4"
            />
            <text
              x="50"
              y="94"
              fill="#f8fafc"
              fontSize="10"
              textAnchor="middle"
              fontFamily="monospace"
            >
              LÁSER
            </text>

            {/* Emitted laser ray */}
            <line
              x1="90"
              y1="90"
              x2="250"
              y2="90"
              stroke="#ef4444"
              strokeWidth="3"
            />
            <motion.circle
              cx={90 + ((phaseOffset * 50) % 160)}
              cy="90"
              r="4"
              fill="#ef4444"
            />

            {/* Beam Splitter */}
            <polygon
              points="230,60 270,90 230,120"
              stroke="#38bdf8"
              strokeWidth="2"
              fill="#1e293b"
            />
            <text
              x="250"
              y="140"
              fill="#94a3b8"
              fontSize="9"
              textAnchor="middle"
              fontFamily="sans-serif"
            >
              BS 50/50
            </text>

            {/* Reference Arm (Piezo) */}
            <line
              x1="250"
              y1="90"
              x2="250"
              y2="160"
              stroke="#ef4444"
              strokeWidth="2"
            />
            <rect
              x="210"
              y="155"
              width="80"
              height="20"
              stroke="#10b981"
              strokeWidth="1.5"
              fill="#022c22"
              rx="2"
            />
            <text
              x="250"
              y="169"
              fill="#10b981"
              fontSize="9"
              textAnchor="middle"
              fontFamily="monospace"
            >
              PIEZO
            </text>

            {/* Object Arm (Tissue Sample) */}
            <line
              x1="250"
              y1="90"
              x2="450"
              y2="90"
              stroke="#38bdf8"
              strokeWidth="2.5"
            />
            <circle
              cx="460"
              cy="90"
              r="22"
              stroke="#38bdf8"
              strokeWidth="2"
              fill="#0369a1"
              fillOpacity="0.4"
            />
            <text
              x="460"
              y="93"
              fill="#f8fafc"
              fontSize="9"
              textAnchor="middle"
              fontFamily="sans-serif"
            >
              TEJIDO
            </text>

            {/* Interference Waveform Representation */}
            <path
              d={`M 480 90 Q 510 ${90 + Math.sin(phaseOffset) * 25}, 540 90 T 600 90`}
              fill="none"
              stroke="#10b981"
              strokeWidth="2"
            />
          </svg>

          <div className="flex justify-between items-center w-full mt-3 font-mono text-[11px] text-slate-400">
            <span className="flex items-center gap-1">
              <Zap className="w-3 h-3 text-amber-400" />
              Lectura en Tiempo Real: Modo Interferométrico Activo
            </span>
            <span className="text-[#10b981] font-semibold">
              SNR Estabilidad: 98.6%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
