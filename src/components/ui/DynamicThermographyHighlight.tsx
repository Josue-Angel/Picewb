"use client";

import { useState } from "react";
import {
  Globe,
  Award,
  FileText,
  Activity,
  ExternalLink,
} from "lucide-react";
import { DEMO_PROJECTS } from "@/domain/data/demo-content";
import { PDFExportModal } from "./PDFExportModal";


export function DynamicThermographyHighlight() {
  const [activeColormap, setActiveColormap] = useState<"ironbow" | "jet" | "grayscale">("ironbow");
  const [isPDFModalOpen, setIsPDFModalOpen] = useState(false);

  const spieProject = DEMO_PROJECTS[0]; // Breast cancer dynamic thermography

  return (
    <>
      <section id="proyecto-francia" className="py-16 lg:py-24 border-b border-line relative overflow-hidden">
        {/* Glow ambient */}
        <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="space-y-12">
          {/* Header Tag */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2 font-mono text-xs text-amber-400 uppercase tracking-widest font-semibold">
                <Globe className="w-4 h-4" />
                <span>INVESTIGACIÓN INTERNACIONAL DESTACADA · FRANCIA 2026</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-slate-100 tracking-tight">
                Termografía Dinámica & Detección Temprana
              </h2>
              <p className="font-sans text-slate-300 text-sm sm:text-base max-w-2xl">
                Presentado en <strong className="text-amber-300">SPIE Photonics Europe 2026</strong> (Estrasburgo, Francia).
                Un modelo computacional que fusiona la física del calor con redes neuronales con atención.
              </p>
            </div>

            <button
              onClick={() => setIsPDFModalOpen(true)}
              className="px-5 py-3 rounded-xl bg-paper-deep border border-amber-500/40 hover:border-amber-400 text-amber-300 font-mono text-xs hover:bg-amber-950/30 transition-all flex items-center gap-2 shadow-sm"
            >
              <FileText className="w-4 h-4" />
              <span>Exportar Ficha Técnica (PDF)</span>
            </button>
          </div>

          {/* Core Interactive Showcase Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left: Interactive Thermal Colormap Simulator */}
            <div className="lg:col-span-7 editorial-card p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
                <div className="flex items-center gap-2 font-mono text-xs text-ink-muted">
                  <Activity className="w-4 h-4 text-emerald-400" />
                  <span>SIMULADOR DE RESPUESTA TÉRMICA TRANSITORIA</span>
                </div>

                {/* Colormap Buttons */}
                <div className="flex items-center gap-1.5 font-mono text-[11px] bg-paper-deep p-1 rounded-lg border border-line">
                  <button
                    onClick={() => setActiveColormap("ironbow")}
                    className={`px-2.5 py-1 rounded-md transition-all ${
                      activeColormap === "ironbow"
                        ? "bg-amber-500 text-slate-950 font-bold shadow-sm"
                        : "text-ink-muted hover:text-slate-100"
                    }`}
                  >
                    Ironbow
                  </button>
                  <button
                    onClick={() => setActiveColormap("jet")}
                    className={`px-2.5 py-1 rounded-md transition-all ${
                      activeColormap === "jet"
                        ? "bg-sky-500 text-slate-950 font-bold shadow-sm"
                        : "text-ink-muted hover:text-slate-100"
                    }`}
                  >
                    Rainbow/Jet
                  </button>
                  <button
                    onClick={() => setActiveColormap("grayscale")}
                    className={`px-2.5 py-1 rounded-md transition-all ${
                      activeColormap === "grayscale"
                        ? "bg-slate-200 text-slate-950 font-bold shadow-sm"
                        : "text-ink-muted hover:text-slate-100"
                    }`}
                  >
                    Escala Gris
                  </button>
                </div>
              </div>

              {/* Thermal SVG Canvas */}
              <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-slate-950 border border-line flex items-center justify-center p-4">
                <svg viewBox="0 0 500 300" className="w-full h-full">
                  <defs>
                    {/* Ironbow Gradient */}
                    <radialGradient id="ironbowHotspot" cx="58%" cy="45%" r="40%">
                      <stop offset="0%" stopColor="#ffffff" />
                      <stop offset="25%" stopColor="#f43f5e" />
                      <stop offset="55%" stopColor="#f59e0b" />
                      <stop offset="85%" stopColor="#6366f1" />
                      <stop offset="100%" stopColor="#0f172a" />
                    </radialGradient>

                    {/* Jet Gradient */}
                    <radialGradient id="jetHotspot" cx="58%" cy="45%" r="40%">
                      <stop offset="0%" stopColor="#ef4444" />
                      <stop offset="25%" stopColor="#eab308" />
                      <stop offset="55%" stopColor="#22c55e" />
                      <stop offset="85%" stopColor="#06b6d4" />
                      <stop offset="100%" stopColor="#082f49" />
                    </radialGradient>

                    {/* Grayscale Gradient */}
                    <radialGradient id="grayHotspot" cx="58%" cy="45%" r="40%">
                      <stop offset="0%" stopColor="#ffffff" />
                      <stop offset="35%" stopColor="#cbd5e1" />
                      <stop offset="70%" stopColor="#475569" />
                      <stop offset="100%" stopColor="#020617" />
                    </radialGradient>
                  </defs>

                  {/* Tissue Contour */}
                  <path
                    d="M 60 150 Q 150 40 250 80 Q 360 40 440 150 Q 400 260 250 250 Q 100 260 60 150 Z"
                    fill={
                      activeColormap === "ironbow"
                        ? "url(#ironbowHotspot)"
                        : activeColormap === "jet"
                        ? "url(#jetHotspot)"
                        : "url(#grayHotspot)"
                    }
                    opacity="0.9"
                  />

                  {/* Attention ROI Bounding Ellipse */}
                  <ellipse
                    cx="290"
                    cy="135"
                    rx="45"
                    ry="35"
                    stroke="#22c55e"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                    fill="none"
                    className="animate-pulse"
                  />

                  {/* ROI Crosshairs */}
                  <line x1="290" y1="90" x2="290" y2="180" stroke="#22c55e" strokeWidth="1" strokeDasharray="2 2" />
                  <line x1="240" y1="135" x2="340" y2="135" stroke="#22c55e" strokeWidth="1" strokeDasharray="2 2" />

                  {/* Labels on SVG */}
                  <text x="290" y="80" fill="#22c55e" fontSize="11" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                    ROI ATENCIÓN TÉRMICA: ΔT = +1.8 °C
                  </text>

                  {/* Normal Tissue Marker */}
                  <circle cx="160" cy="160" r="4" fill="#38bdf8" />
                  <text x="160" y="180" fill="#94a3b8" fontSize="10" fontFamily="sans-serif" textAnchor="middle">
                    Tejido Fisiológico Estable
                  </text>
                </svg>

                {/* Thermal Bar Legend */}
                <div className="absolute right-4 top-4 bottom-4 w-4 rounded-full overflow-hidden border border-line flex flex-col justify-between items-center py-2 font-mono text-[9px] text-white">
                  <div className="w-full h-full bg-gradient-to-b from-rose-500 via-amber-400 to-sky-600 rounded-full" />
                </div>
                <div className="absolute right-10 top-4 font-mono text-[10px] text-amber-300">37.8 °C</div>
                <div className="absolute right-10 bottom-4 font-mono text-[10px] text-sky-400">32.0 °C</div>
              </div>

              {/* Thermal Diffusion Callout */}
              <div className="p-4 rounded-xl bg-paper-deep border border-line space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-amber-400 font-bold uppercase">
                    Ecuación de Difusión Bio-Térmica (Pennes / Fourier):
                  </span>
                  <span className="text-emerald-400 font-mono">Resuelta en Tiempo Real</span>
                </div>
                <p className="font-serif italic text-base sm:text-lg text-slate-100 text-center py-1">
                  ∂T / ∂t = α ∇²T + (q_metabólica + q_perfusión) / (ρ · c)
                </p>
                <p className="font-sans text-xs text-ink-muted leading-relaxed">
                  Al resolver cómo se disipa el calor tras un leve estímulo de enfriamiento controlado, la red neuronal aísla la hipertermia generada por neo-vascularización tumoral con respecto al tejido fibro-glandular benigno.
                </p>
              </div>
            </div>

            {/* Right: Scientific Impact & Milestones */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <div className="editorial-card p-6 sm:p-7 space-y-5">
                <div className="flex items-center gap-2 font-mono text-xs text-amber-400 uppercase font-semibold">
                  <Award className="w-4 h-4" />
                  <span>LOGROS CIENTÍFICOS CLAVE</span>
                </div>

                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-paper-deep border border-line space-y-1">
                    <div className="font-serif text-3xl font-bold text-emerald-400">
                      90.0% de Precisión
                    </div>
                    <div className="font-sans text-xs text-slate-300">
                      Clasificación automatizada validada clínicamente, superando la variabilidad de la inspección manual.
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-paper-deep border border-line space-y-1">
                    <div className="font-mono text-xs text-accent uppercase font-semibold">
                      0% Radiación Ionizante
                    </div>
                    <div className="font-sans text-xs text-slate-300">
                      Técnica pasiva completamente inocua y sin compresión mecánica, idónea para seguimiento preventivo en mamas densas.
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-paper-deep border border-line space-y-1">
                    <div className="font-mono text-xs text-purple-400 uppercase font-semibold">
                      SPIE Photonics Europe 2026
                    </div>
                    <div className="font-sans text-xs text-slate-300">
                      Presentado en Estrasburgo ante los líderes internacionales en fotónica biomédica e instrumentación óptica.
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-line">
                  <a
                    href="https://spie.org/photonics-europe"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-mono text-accent hover:underline"
                  >
                    <span>Ver Memoria Oficial en SPIE Proceedings</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Institutional Endorsement */}
              <div className="p-5 rounded-2xl bg-paper-deep border border-line text-xs font-mono text-ink-muted space-y-2">
                <div className="text-slate-200 font-bold">
                  UNIVERSIDAD POLITÉCNICA DE TULANCINGO
                </div>
                <div>Laboratorio de Visión por Computadora · Hidalgo, México</div>
                <div className="text-amber-400 font-sans">
                  Investigación con impacto social para la salud pública de México.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PDF Export Modal for this Project */}
      <PDFExportModal
        project={spieProject}
        isOpen={isPDFModalOpen}
        onClose={() => setIsPDFModalOpen(false)}
        mode="project"
      />
    </>
  );
}
