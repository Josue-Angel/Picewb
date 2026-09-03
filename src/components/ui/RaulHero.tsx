"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Camera,
  Flame,
  Award,
  FileText,
  ArrowRight,
} from "lucide-react";
import { DEMO_DOCTOR_PROFILE } from "@/domain/data/demo-content";
import { PDFExportModal } from "./PDFExportModal";


export function RaulHero() {
  const [isCVModalOpen, setIsCVModalOpen] = useState(false);
  const doc = DEMO_DOCTOR_PROFILE;

  return (
    <>
      <section className="relative pt-6 pb-16 lg:pb-24 border-b border-line overflow-hidden">
        {/* Subtle Ambient Optics Glows */}
        <div className="absolute -top-32 right-1/4 w-[550px] h-[550px] bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 -left-20 w-[450px] h-[450px] bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative space-y-10">
          {/* Top Credentials and International Reach Badges */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-950/40 border border-amber-500/40 text-amber-300 font-mono text-xs shadow-sm"
              >
                <Flame className="w-3.5 h-3.5 text-amber-400" />
                <span>SPIE Photonics Europe · Estrasburgo, Francia</span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-950/40 border border-sky-500/40 text-sky-300 font-mono text-xs"
              >
                <Award className="w-3.5 h-3.5 text-sky-400" />
                <span>SNII / CONAHCYT</span>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              className="font-mono text-xs text-ink-muted flex items-center gap-2"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>UPT HIDALGO · LAB. VISIÓN POR COMPUTADORA</span>
            </motion.div>
          </div>

          {/* Main Hero Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left: Bio & Editorial Title */}
            <div className="lg:col-span-8 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55 }}
                className="space-y-3"
              >
                <div className="font-mono text-xs text-accent uppercase tracking-widest font-semibold flex items-center gap-2">
                  <span>PORTAFOLIO CIENTÍFICO & CREATIVO</span>
                  <span className="w-8 h-px bg-accent/60" />
                  <span>DOCTOR EN OPTOMECATRÓNICA</span>
                </div>

                <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal text-slate-100 tracking-tight leading-[1.08]">
                  {doc.name}
                </h1>

                <p className="font-serif text-xl sm:text-2xl text-slate-300 font-light italic leading-snug">
                  La física de la luz como diagnóstico médico, y la mirada fotográfica como expresión del mundo.
                </p>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.55 }}
                className="text-base sm:text-lg text-slate-300 font-sans leading-relaxed max-w-3xl"
              >
                Profesor Investigador de Tiempo Completo en la{" "}
                <strong className="text-slate-100 font-medium">
                  Universidad Politécnica de Tulancingo (UPT)
                </strong>
                . Autor del modelo de detección temprana de cáncer de mama mediante{" "}
                <strong className="text-amber-300 font-medium">
                  termografía dinámica y ecuación de difusión del calor
                </strong>
                , presentado en el congreso mundial{" "}
                <strong className="text-sky-300 font-medium">SPIE Photonics Europe (Francia)</strong>.
                Apasionado por la fotografía óptica, la biometría vascular y la visión computacional.
              </motion.p>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="flex flex-wrap items-center gap-4 pt-2 font-mono text-xs"
              >
                <Link
                  href="#proyecto-francia"
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-bold hover:brightness-110 transition-all flex items-center gap-2.5 shadow-lg shadow-amber-500/20"
                >
                  <Flame className="w-4 h-4 text-slate-950" />
                  <span>Ver Proyecto SPIE Francia</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <button
                  onClick={() => setIsCVModalOpen(true)}
                  className="px-6 py-3.5 rounded-xl bg-paper-deep text-slate-100 border border-line hover:border-accent hover:text-accent transition-all flex items-center gap-2.5 shadow-sm"
                >
                  <FileText className="w-4 h-4 text-accent" />
                  <span>Ficha Curricular / PDF</span>
                </button>

                <Link
                  href="#fotografia"
                  className="px-5 py-3.5 rounded-xl text-ink-muted hover:text-slate-100 hover:bg-paper-deep transition-all flex items-center gap-2 border border-transparent hover:border-line"
                >
                  <Camera className="w-4 h-4 text-sky-400" />
                  <span>Galería Fotográfica</span>
                </Link>
              </motion.div>
            </div>

            {/* Right: Interactive Lens / Photographic Vignette */}
            <div className="lg:col-span-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="editorial-card p-6 sm:p-7 relative overflow-hidden space-y-6 group"
              >
                {/* Visual Lens Shutter Graphic */}
                <div className="relative aspect-square w-full rounded-2xl bg-paper-deep border border-line flex flex-col items-center justify-center overflow-hidden p-6">
                  {/* Rotating Lens Aperture Blades (SVG) */}
                  <svg
                    viewBox="0 0 200 200"
                    className="w-48 h-48 animate-spin-slow transition-transform duration-700 group-hover:scale-105"
                  >
                    <circle
                      cx="100"
                      cy="100"
                      r="90"
                      stroke="#38bdf8"
                      strokeWidth="1.5"
                      strokeDasharray="4 6"
                      fill="none"
                      opacity="0.3"
                    />
                    <circle
                      cx="100"
                      cy="100"
                      r="70"
                      stroke="#f59e0b"
                      strokeWidth="1"
                      fill="none"
                      opacity="0.4"
                    />

                    {/* Aperture Iris Polygon Blades */}
                    <g stroke="#38bdf8" strokeWidth="1.2" opacity="0.65" fill="none">
                      <line x1="100" y1="30" x2="160" y2="80" />
                      <line x1="160" y1="80" x2="150" y2="150" />
                      <line x1="150" y1="150" x2="80" y2="160" />
                      <line x1="80" y1="160" x2="40" y2="100" />
                      <line x1="40" y1="100" x2="100" y2="30" />
                    </g>

                    {/* Central Pupil Indicator */}
                    <circle cx="100" cy="100" r="32" fill="#0f172a" stroke="#f59e0b" strokeWidth="2" />
                    <circle cx="100" cy="100" r="8" fill="#f59e0b" />
                  </svg>

                  {/* Viewfinder Overlay Texts */}
                  <div className="absolute inset-x-4 top-4 flex justify-between font-mono text-[10px] text-ink-muted">
                    <span>[AF-C · 50mm]</span>
                    <span className="text-amber-400 font-bold">F/1.4 · 1/250s</span>
                  </div>

                  <div className="absolute inset-x-4 bottom-4 flex justify-between font-mono text-[10px] text-ink-muted">
                    <span>ISO 100</span>
                    <span className="text-sky-400">LWIR 7.5-14µm</span>
                  </div>
                </div>

                {/* Focus Callout */}
                <div className="space-y-1.5 text-center">
                  <div className="font-serif text-slate-100 font-medium text-base">
                    Óptica, Visión y Fotografía
                  </div>
                  <p className="text-xs text-ink-muted font-sans">
                    Doctor en Optomecatrónica por la UPT. Investigador de luz visible e infrarroja.
                  </p>
                </div>

                {/* Direct Contact Button */}
                <div className="pt-3 border-t border-line flex items-center justify-between font-mono text-xs text-ink-muted">
                  <span className="text-[11px]">Tulancingo, Hidalgo</span>
                  <a
                    href={`mailto:${doc.email}`}
                    className="text-accent hover:underline flex items-center gap-1 font-bold"
                  >
                    <span>{doc.email}</span>
                  </a>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Quantitative Impact Strip */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.5 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-line"
          >
            <div className="p-4 rounded-xl bg-paper-deep border border-line-subtle text-center space-y-1">
              <div className="font-serif text-3xl sm:text-4xl font-bold text-amber-400">
                90%
              </div>
              <div className="font-mono text-[11px] text-ink-muted uppercase">
                Precisión en Termografía Mamaria
              </div>
            </div>

            <div className="p-4 rounded-xl bg-paper-deep border border-line-subtle text-center space-y-1">
              <div className="font-serif text-3xl sm:text-4xl font-bold text-sky-400">
                {doc.keyMetrics.peerReviewedPublications}+
              </div>
              <div className="font-mono text-[11px] text-ink-muted uppercase">
                Publicaciones Científicas
              </div>
            </div>

            <div className="p-4 rounded-xl bg-paper-deep border border-line-subtle text-center space-y-1">
              <div className="font-serif text-3xl sm:text-4xl font-bold text-emerald-400">
                {doc.keyMetrics.directedTheses}
              </div>
              <div className="font-mono text-[11px] text-ink-muted uppercase">
                Tesis de Posgrado y Pregrado
              </div>
            </div>

            <div className="p-4 rounded-xl bg-paper-deep border border-line-subtle text-center space-y-1">
              <div className="font-serif text-3xl sm:text-4xl font-bold text-purple-400">
                14+
              </div>
              <div className="font-mono text-[11px] text-ink-muted uppercase">
                Años de Trayectoria Científica
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PDF Export Modal */}
      <PDFExportModal
        doctor={doc}
        isOpen={isCVModalOpen}
        onClose={() => setIsCVModalOpen(false)}
        mode="full-cv"
      />
    </>
  );
}
