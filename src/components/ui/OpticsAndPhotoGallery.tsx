"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Camera,
  Maximize2,
  X,
  Aperture,
} from "lucide-react";
import { DEMO_PHOTOGRAPHY_GALLERY } from "@/domain/data/demo-content";
import { PhotographyWork } from "@/domain/types/scientific-content";


export function OpticsAndPhotoGallery() {
  const [selectedWork, setSelectedWork] = useState<PhotographyWork | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const works = DEMO_PHOTOGRAPHY_GALLERY;

  const filteredWorks =
    activeFilter === "all"
      ? works
      : works.filter((w) => w.visualTheme === activeFilter);

  return (
    <>
      <section id="fotografia" className="py-16 lg:py-24 border-b border-line relative">
        <div className="space-y-10">
          {/* Header */}
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs text-sky-400 uppercase tracking-widest font-semibold">
                <Camera className="w-4 h-4" />
                <span>DIMENSIÓN VISUAL · LA ÓPTICA A TRAVÉS DEL LENTE</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-slate-100 tracking-tight">
                Fotografía & Fenómenos Ópticos
              </h2>
              <p className="font-sans text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
                Para el Dr. Raúl Castro Ortega, la fotografía no es sólo arte: es la práctica directa de los mismos principios físicos que rigen la visión por computadora: control de la difracción, diafragmas, polarización y la persistencia de la luz sobre el sensor.
              </p>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-paper-deep border border-line font-mono text-xs">
              <button
                onClick={() => setActiveFilter("all")}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  activeFilter === "all"
                    ? "bg-accent text-slate-950 font-bold shadow-sm"
                    : "text-ink-muted hover:text-slate-100"
                }`}
              >
                Todas las Obras ({works.length})
              </button>
              <button
                onClick={() => setActiveFilter("optica")}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  activeFilter === "optica"
                    ? "bg-accent text-slate-950 font-bold shadow-sm"
                    : "text-ink-muted hover:text-slate-100"
                }`}
              >
                Óptica & Refracción
              </button>
              <button
                onClick={() => setActiveFilter("luz")}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  activeFilter === "luz"
                    ? "bg-accent text-slate-950 font-bold shadow-sm"
                    : "text-ink-muted hover:text-slate-100"
                }`}
              >
                Luz Natural
              </button>
              <button
                onClick={() => setActiveFilter("textura")}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  activeFilter === "textura"
                    ? "bg-accent text-slate-950 font-bold shadow-sm"
                    : "text-ink-muted hover:text-slate-100"
                }`}
              >
                Micro-Texturas
              </button>
            </div>
          </div>

          {/* Photo Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredWorks.map((item, idx) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  onClick={() => setSelectedWork(item)}
                  className="editorial-card group cursor-pointer overflow-hidden p-5 flex flex-col justify-between space-y-4 hover:border-accent/60 transition-all shadow-md"
                >
                  {/* Photo Visual Frame */}
                  <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-slate-950 border border-line flex flex-col justify-between p-4 group-hover:scale-[1.01] transition-transform">
                    {/* Artistic gradient simulating optical phenomenon */}
                    <div
                      className={`absolute inset-0 opacity-80 transition-opacity group-hover:opacity-95 ${
                        item.colorTone === "cyan-amber"
                          ? "bg-gradient-to-tr from-sky-950 via-slate-900 to-amber-900/60"
                          : item.colorTone === "warm-ember"
                          ? "bg-gradient-to-tr from-amber-950 via-rose-950 to-orange-950"
                          : item.colorTone === "emerald-violet"
                          ? "bg-gradient-to-tr from-emerald-950 via-slate-900 to-purple-950"
                          : item.colorTone === "electric-blue"
                          ? "bg-gradient-to-tr from-blue-950 via-indigo-950 to-cyan-950"
                          : item.colorTone === "rainbow-iridescent"
                          ? "bg-gradient-to-tr from-rose-950 via-teal-900 to-amber-900/70"
                          : "bg-gradient-to-tr from-slate-900 via-stone-900 to-amber-950/60"
                      }`}
                    />

                    {/* Subtle Optical Wave/Interference SVG graphic */}
                    <svg
                      viewBox="0 0 240 160"
                      className="absolute inset-0 w-full h-full opacity-35 mix-blend-screen pointer-events-none"
                    >
                      <path
                        d="M 10 80 Q 60 20 120 80 T 230 80"
                        stroke="#ffffff"
                        strokeWidth="1.5"
                        fill="none"
                        strokeDasharray="2 4"
                      />
                      <circle cx="120" cy="80" r="35" stroke="#f59e0b" strokeWidth="1" fill="none" opacity="0.6" />
                      <circle cx="120" cy="80" r="60" stroke="#38bdf8" strokeWidth="0.8" fill="none" opacity="0.4" />
                    </svg>

                    {/* Top Overlay Bar */}
                    <div className="relative z-10 flex items-center justify-between font-mono text-[10px] text-slate-300">
                      <span className="px-2 py-0.5 rounded bg-slate-950/70 border border-white/10 uppercase tracking-wider">
                        {item.opticalConcept}
                      </span>
                      <Maximize2 className="w-3.5 h-3.5 text-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>

                    {/* Bottom EXIF overlay tag */}
                    <div className="relative z-10 font-mono text-[10px] text-amber-200/90 flex items-center gap-2">
                      <Aperture className="w-3.5 h-3.5 text-amber-400" />
                      <span>
                        {item.technicalExif.lens} · {item.technicalExif.aperture} · {item.technicalExif.shutterSpeed}
                      </span>
                    </div>
                  </div>

                  {/* Title & Caption */}
                  <div className="space-y-1.5">
                    <h3 className="font-serif text-lg font-medium text-slate-100 group-hover:text-accent transition-colors">
                      {item.title}
                    </h3>
                    <p className="font-sans text-xs text-ink-muted line-clamp-2 leading-relaxed">
                      {item.caption}
                    </p>
                  </div>

                  {/* Location & Metadata */}
                  <div className="pt-2 border-t border-line flex items-center justify-between font-mono text-[11px] text-ink-muted">
                    <span>{item.location}</span>
                    <span className="text-accent group-hover:underline flex items-center gap-1">
                      <span>Ver Parámetros Ópticos</span>
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedWork && (
          <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-3xl bg-paper-raised border border-line rounded-2xl shadow-2xl overflow-hidden p-6 sm:p-8 space-y-6"
            >
              {/* Top Modal Header */}
              <div className="flex items-center justify-between border-b border-line pb-4">
                <div className="flex items-center gap-2 text-accent font-mono text-xs uppercase">
                  <Camera className="w-4 h-4" />
                  <span>FICHA FOTOGRÁFICA & CONCEPTO ÓPTICO</span>
                </div>
                <button
                  onClick={() => setSelectedWork(null)}
                  className="p-1.5 rounded-lg text-ink-muted hover:text-slate-100 hover:bg-paper-deep transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Visual Preview */}
              <div className="relative aspect-[16/9] w-full rounded-xl bg-slate-950 border border-line overflow-hidden flex items-center justify-center p-6">
                <div
                  className={`absolute inset-0 opacity-85 ${
                    selectedWork.colorTone === "cyan-amber"
                      ? "bg-gradient-to-tr from-sky-950 via-slate-900 to-amber-900/70"
                      : selectedWork.colorTone === "warm-ember"
                      ? "bg-gradient-to-tr from-amber-950 via-rose-950 to-orange-950"
                      : selectedWork.colorTone === "emerald-violet"
                      ? "bg-gradient-to-tr from-emerald-950 via-slate-900 to-purple-950"
                      : selectedWork.colorTone === "electric-blue"
                      ? "bg-gradient-to-tr from-blue-950 via-indigo-950 to-cyan-950"
                      : "bg-gradient-to-tr from-slate-900 via-stone-900 to-amber-950/70"
                  }`}
                />

                <div className="relative z-10 text-center space-y-2">
                  <Aperture className="w-12 h-12 text-amber-400 mx-auto animate-pulse" />
                  <div className="font-serif text-2xl text-slate-100 font-medium">
                    {selectedWork.title}
                  </div>
                  <div className="font-mono text-xs text-sky-300">
                    {selectedWork.opticalConcept}
                  </div>
                </div>
              </div>

              {/* Description & Technical Breakdown */}
              <div className="space-y-4">
                <p className="font-sans text-sm text-slate-300 leading-relaxed">
                  {selectedWork.caption}
                </p>

                {/* EXIF Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 p-4 rounded-xl bg-paper-deep border border-line font-mono text-xs text-center">
                  <div>
                    <div className="text-[10px] text-ink-muted uppercase">Objetivo</div>
                    <div className="font-bold text-slate-200 mt-0.5">{selectedWork.technicalExif.lens}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-ink-muted uppercase">Apertura</div>
                    <div className="font-bold text-amber-400 mt-0.5">{selectedWork.technicalExif.aperture}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-ink-muted uppercase">Velocidad</div>
                    <div className="font-bold text-sky-400 mt-0.5">{selectedWork.technicalExif.shutterSpeed}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-ink-muted uppercase">Sensibilidad</div>
                    <div className="font-bold text-emerald-400 mt-0.5">ISO {selectedWork.technicalExif.iso}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-ink-muted uppercase">Ubicación</div>
                    <div className="font-bold text-purple-300 mt-0.5">{selectedWork.location}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
