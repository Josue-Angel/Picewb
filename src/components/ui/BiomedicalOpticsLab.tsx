"use client";

import { useState, useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import {
  Activity,
  Sliders,
  Eye,
  Microscope,
  RotateCcw,
  Zap,
} from "lucide-react";

type LabMode = "interferometry" | "phase-unwrapping" | "oct-cross-section";

export function BiomedicalOpticsLab() {
  const [mode, setMode] = useState<LabMode>("interferometry");
  const [wavelength, setWavelength] = useState<number>(632.8); // nm
  const [fringeDensity, setFringeDensity] = useState<number>(16);
  const [piezoPhase, setPiezoPhase] = useState<number>(0);
  const [noiseLevel, setNoiseLevel] = useState<number>(0.12);
  const [tissueDeformation, setTissueDeformation] = useState<number>(1.45); // micrometers
  const [isSimulating, setIsSimulating] = useState<boolean>(true);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // Animation loop for phase stepping & dynamic speckle
  useEffect(() => {
    if (!isSimulating || prefersReducedMotion) return;
    const interval = setInterval(() => {
      setPiezoPhase((prev) => (prev + 0.05) % (2 * Math.PI));
    }, 40);
    return () => clearInterval(interval);
  }, [isSimulating, prefersReducedMotion]);

  // Real-time canvas rendering of optical interference and tissue topography
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const imgData = ctx.createImageData(width, height);
    const data = imgData.data;

    const k = (2 * Math.PI) / (wavelength * 1e-3);
    const phaseShift = piezoPhase;

    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const nx = (x / width) * 2 - 1;
        const ny = (y / height) * 2 - 1;
        const r2 = nx * nx + ny * ny;

        let intensity = 0;

        if (mode === "interferometry") {
          const tissueElevation = tissueDeformation * Math.exp(-r2 * 3.5);
          const opticalPhase =
            (x / width) * fringeDensity * Math.PI +
            tissueElevation * k +
            phaseShift;
          const speckle =
            (Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1;
          const cleanFringe = 0.5 + 0.5 * Math.cos(opticalPhase);
          intensity = cleanFringe * (1 - noiseLevel) + speckle * noiseLevel;
        } else if (mode === "phase-unwrapping") {
          const truePhase =
            (Math.atan2(ny, nx) + Math.PI) * 2 + Math.exp(-r2 * 4) * 8;
          const wrapped = ((truePhase + phaseShift) % (2 * Math.PI)) / (2 * Math.PI);
          intensity = wrapped;
        } else {
          const depthNorm = y / height;
          const cornealCurvature = 0.25 + 0.15 * Math.sin(nx * Math.PI);
          const layer1 = Math.exp(-Math.pow((depthNorm - cornealCurvature) * 25, 2));
          const layer2 = Math.exp(-Math.pow((depthNorm - (cornealCurvature + 0.25)) * 30, 2));
          const layer3 = Math.exp(-Math.pow((depthNorm - (cornealCurvature + 0.45)) * 20, 2));
          const noise = (((x * 37 + y * 91) % 100) / 100) * noiseLevel * 0.5;
          intensity = Math.min(1, layer1 * 0.9 + layer2 * 0.7 + layer3 * 0.85 + noise);
        }

        const idx = (y * width + x) * 4;
        if (mode === "oct-cross-section") {
          data[idx] = Math.floor(intensity * 240);
          data[idx + 1] = Math.floor(intensity * 190);
          data[idx + 2] = Math.floor(intensity * 140);
        } else if (mode === "phase-unwrapping") {
          data[idx] = Math.floor(intensity * 56);
          data[idx + 1] = Math.floor(intensity * 189);
          data[idx + 2] = Math.floor(255 * (1 - intensity * 0.5));
        } else {
          data[idx] = Math.floor(intensity * 30);
          data[idx + 1] = Math.floor(intensity * 180);
          data[idx + 2] = Math.floor(intensity * 245);
        }
        data[idx + 3] = 255;
      }
    }

    ctx.putImageData(imgData, 0, 0);
  }, [mode, wavelength, fringeDensity, piezoPhase, noiseLevel, tissueDeformation]);

  const calculatedPhaseError = (0.012 + noiseLevel * 0.08).toFixed(3);
  const opticalSNR = (28.5 - noiseLevel * 45).toFixed(1);
  const estimatedThickness = (tissueDeformation * 1.002).toFixed(3);

  const resetParams = () => {
    setWavelength(632.8);
    setTissueDeformation(1.45);
    setNoiseLevel(0.12);
    setFringeDensity(16);
  };

  return (
    <div className="w-full editorial-card overflow-hidden shadow-2xl relative">
      {/* Header bar with prestigious academic lab styling */}
      <div className="p-5 sm:p-6 border-b border-line bg-paper-raised/90 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-sky-950/60 border border-accent/40 flex items-center justify-center text-accent">
            <Microscope className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-serif text-lg text-slate-100 font-medium">
                Laboratorio Experimental de Metrología Óptica
              </span>
              <span className="badge-warm hidden sm:inline-flex">
                INTERACTIVO
              </span>
            </div>
            <p className="font-sans text-xs text-ink-muted">
              Simulador computacional de interferometría speckle, fase cuantitativa y tomografía tisular
            </p>
          </div>
        </div>

        {/* Mode selector pills */}
        <div className="flex items-center gap-1.5 p-1 bg-paper-deep border border-line rounded-lg font-mono text-xs">
          <button
            onClick={() => setMode("interferometry")}
            className={`px-3 py-1.5 rounded-md transition-all ${
              mode === "interferometry"
                ? "bg-accent text-slate-950 font-bold shadow-sm"
                : "text-ink-muted hover:text-slate-200"
            }`}
          >
            Interferometría Speckle
          </button>
          <button
            onClick={() => setMode("phase-unwrapping")}
            className={`px-3 py-1.5 rounded-md transition-all ${
              mode === "phase-unwrapping"
                ? "bg-accent text-slate-950 font-bold shadow-sm"
                : "text-ink-muted hover:text-slate-200"
            }`}
          >
            Fase Cuantitativa
          </button>
          <button
            onClick={() => setMode("oct-cross-section")}
            className={`px-3 py-1.5 rounded-md transition-all ${
              mode === "oct-cross-section"
                ? "bg-accent text-slate-950 font-bold shadow-sm"
                : "text-ink-muted hover:text-slate-200"
            }`}
          >
            Corte Tomográfico OCT
          </button>
        </div>
      </div>

      {/* Main interactive grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
        {/* Left Column: Physical Controls (5 cols) */}
        <div className="lg:col-span-5 p-5 sm:p-6 bg-paper-raised/40 border-b lg:border-b-0 lg:border-r border-line space-y-6 font-mono text-xs">
          <div className="flex items-center justify-between">
            <span className="text-slate-300 font-semibold uppercase text-[11px] flex items-center gap-2">
              <Sliders className="w-3.5 h-3.5 text-accent" />
              Parámetros Físicos del Montaje
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={resetParams}
                className="p-1 rounded bg-paper-deep hover:bg-slate-800 text-ink-muted hover:text-slate-200 border border-line transition-colors"
                title="Restablecer valores"
              >
                <RotateCcw className="w-3 h-3" />
              </button>
              <button
                onClick={() => setIsSimulating(!isSimulating)}
                className="px-2.5 py-1 rounded bg-paper-deep hover:bg-slate-800 text-slate-300 border border-line text-[10px] transition-colors"
              >
                {isSimulating ? "PAUSAR" : "REANUDAR"}
              </button>
            </div>
          </div>

          {/* Slider 1: Wavelength */}
          <div className="space-y-1.5 bg-paper-deep/60 p-3 rounded-lg border border-line-subtle">
            <div className="flex justify-between text-ink-muted">
              <span>Longitud de Onda Láser (λ):</span>
              <span className="text-slate-100 font-bold">{wavelength.toFixed(1)} nm</span>
            </div>
            <input
              type="range"
              min="405"
              max="850"
              step="1"
              value={wavelength}
              onChange={(e) => setWavelength(parseFloat(e.target.value))}
              className="w-full accent-accent cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-ink-faint">
              <span>405 nm (Azul)</span>
              <span>632.8 nm (He-Ne)</span>
              <span>850 nm (NIR OCT)</span>
            </div>
          </div>

          {/* Slider 2: Tissue Deformation / Elevation */}
          <div className="space-y-1.5 bg-paper-deep/60 p-3 rounded-lg border border-line-subtle">
            <div className="flex justify-between text-ink-muted">
              <span>Elevación / Deformación Tisular:</span>
              <span className="text-emerald-400 font-bold">{tissueDeformation.toFixed(2)} µm</span>
            </div>
            <input
              type="range"
              min="0.1"
              max="5.0"
              step="0.05"
              value={tissueDeformation}
              onChange={(e) => setTissueDeformation(parseFloat(e.target.value))}
              className="w-full accent-emerald-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-ink-faint">
              <span>0.1 µm (Sub-micra)</span>
              <span>2.5 µm</span>
              <span>5.0 µm (Macroscópico)</span>
            </div>
          </div>

          {/* Slider 3: Noise Ratio & Speckle */}
          <div className="space-y-1.5 bg-paper-deep/60 p-3 rounded-lg border border-line-subtle">
            <div className="flex justify-between text-ink-muted">
              <span>Ruido de Dispersión / Speckle (η):</span>
              <span className="text-amber-400 font-bold">{(noiseLevel * 100).toFixed(0)}%</span>
            </div>
            <input
              type="range"
              min="0.0"
              max="0.5"
              step="0.02"
              value={noiseLevel}
              onChange={(e) => setNoiseLevel(parseFloat(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>

          {/* Calculated Output Metrics Card */}
          <div className="p-4 rounded-lg bg-paper-deep border border-line space-y-2.5">
            <div className="text-[11px] font-bold text-accent uppercase tracking-wider">
              Metrología Calculada en Tiempo Real
            </div>
            <div className="grid grid-cols-2 gap-3 text-[11px]">
              <div className="p-2 rounded bg-paper-raised border border-line-subtle">
                <span className="text-ink-faint block text-[10px]">Relación Señal/Ruido</span>
                <span className="text-slate-100 font-bold text-sm">{opticalSNR} dB</span>
              </div>
              <div className="p-2 rounded bg-paper-raised border border-line-subtle">
                <span className="text-ink-faint block text-[10px]">Incertidumbre de Fase</span>
                <span className="text-emerald-400 font-bold text-sm">± {calculatedPhaseError} λ</span>
              </div>
              <div className="p-2 rounded bg-paper-raised border border-line-subtle">
                <span className="text-ink-faint block text-[10px]">Espesor Reconstruido</span>
                <span className="text-accent font-bold text-sm">{estimatedThickness} µm</span>
              </div>
              <div className="p-2 rounded bg-paper-raised border border-line-subtle">
                <span className="text-ink-faint block text-[10px]">Desplazamiento Piezo</span>
                <span className="text-amber-400 font-bold text-sm">{(Math.sin(piezoPhase) * 1.25).toFixed(2)} nm</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Canvas & Topography Profile (7 cols) */}
        <div className="lg:col-span-7 p-5 sm:p-6 flex flex-col justify-between space-y-6 bg-paper-deep/40">
          <div className="space-y-3">
            <div className="flex justify-between items-center text-xs font-mono text-ink-muted">
              <span className="flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5 text-accent" />
                <span>Patrón de Franjas y Densidad Óptica (280 × 160 px)</span>
              </span>
              <span className="text-[11px] text-emerald-400">
                ● Sensor Activo 120 FPS
              </span>
            </div>

            {/* Canvas screen frame */}
            <div className="relative rounded-lg overflow-hidden border border-line bg-black flex items-center justify-center">
              <canvas
                ref={canvasRef}
                width={280}
                height={160}
                className="w-full h-auto max-h-[220px] object-cover"
              />
              <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/70 border border-white/10 font-mono text-[10px] text-slate-300 backdrop-blur-sm">
                MODO: {mode.toUpperCase()}
              </div>
            </div>
          </div>

          {/* Interactive Cross-Section Topography Profile Chart */}
          <div className="bg-paper-deep p-4 rounded-lg border border-line space-y-3">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-slate-200 font-semibold flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-accent" />
                Perfil de Elevación Tisular 1D [Eje Central X]
              </span>
              <span className="text-ink-muted text-[10px]">
                Escala: Nanómetros (nm)
              </span>
            </div>

            {/* Simulated live SVG profile curve */}
            <div className="h-16 w-full relative">
              <svg viewBox="0 0 300 60" className="w-full h-full overflow-visible">
                {/* Horizontal baseline */}
                <line x1="0" y1="50" x2="300" y2="50" stroke="#222c3d" strokeWidth="1" />
                <line x1="0" y1="20" x2="300" y2="20" stroke="#222c3d" strokeDasharray="2 2" strokeWidth="0.5" />
                
                {/* Profile line based on gaussian tissue deformation */}
                <path
                  d={`M 0 48 Q 75 48, 120 ${48 - tissueDeformation * 7.5} T 150 ${48 - tissueDeformation * 8.5} T 180 ${48 - tissueDeformation * 7.5} T 300 48`}
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="2"
                />
                {/* Shaded area under curve */}
                <path
                  d={`M 0 48 Q 75 48, 120 ${48 - tissueDeformation * 7.5} T 150 ${48 - tissueDeformation * 8.5} T 180 ${48 - tissueDeformation * 7.5} T 300 48 L 300 50 L 0 50 Z`}
                  fill="rgba(56, 189, 248, 0.12)"
                />
                {/* Peak point indicator */}
                <circle cx="150" cy={48 - tissueDeformation * 8.5} r="3" fill="#f59e0b" />
                <text
                  x="150"
                  y={Math.max(12, 40 - tissueDeformation * 8.5)}
                  fill="#f8fafc"
                  fontSize="8"
                  textAnchor="middle"
                  fontFamily="monospace"
                >
                  +{tissueDeformation.toFixed(2)} µm
                </text>
              </svg>
            </div>
            
            <p className="font-sans text-[11px] text-ink-muted leading-relaxed">
              <strong>Principio Físico:</strong> La modulación de fase óptica síncrona permite aislar la información de relieve nanométrico de los artefactos de speckle sin tocar mecánicamente la muestra biológica.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
