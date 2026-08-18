"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BiomedicalOpticsLab } from "@/components/ui/BiomedicalOpticsLab";
import { InvestigatorProfile } from "@/components/ui/InvestigatorProfile";
import { ProjectExplorer } from "@/components/ui/ProjectExplorer";
import { AIUncertaintyCalculator } from "@/components/ui/AIUncertaintyCalculator";
import { CitationTools } from "@/components/ui/CitationTools";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import {
  DEMO_RESEARCH_AREAS,
  DEMO_PUBLICATIONS,
} from "@/domain/data/demo-content";
import {
  ArrowRight,
  Microscope,
  Cpu,
  Sparkles,
} from "lucide-react";


export default function HomePage() {
  return (
    <div className="space-y-24 py-4">
      {/* 1. HERO UMBRAL EDITORIAL */}
      <section className="relative pt-6 pb-14 border-b border-line">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-amber-950/40 border border-amber-500/30 text-amber-300 font-mono text-xs mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400" />
          </span>
          <span>PLATAFORMA CIENTÍFICA & MÉDICA · ROTULADA DEMO</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-slate-100 tracking-tight leading-[1.12] max-w-5xl mb-6"
        >
          Metrología Óptica, <span className="gradient-text">Procesamiento de Imágenes</span> e Inteligencia Artificial Médica
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="text-lg sm:text-xl text-ink-muted font-light max-w-3xl leading-relaxed mb-10 font-sans"
        >
          Investigación experimental orientada a la caracterización no invasiva de tejidos biológicos, interferometría sub-micrométrica y modelos de aprendizaje profundo restringidos por las leyes de la física óptica.
        </motion.p>

        {/* Optical scale line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.25, duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-4 mb-10 font-mono text-xs text-ink-muted origin-left"
        >
          <span className="text-sky-400">0 nm (Origen)</span>
          <div className="flex-1 h-px bg-gradient-to-r from-accent via-emerald-400 to-line" />
          <span className="text-emerald-400">λ 632.8 nm (He-Ne)</span>
          <div className="flex-1 h-px bg-gradient-to-r from-emerald-400 via-amber-400 to-line" />
          <span className="text-amber-400">850 nm (OCT NIR)</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="flex flex-wrap gap-4 font-mono text-xs"
        >
          <Link
            href="/proyectos"
            className="px-5 py-3 rounded-lg bg-accent text-slate-950 font-bold hover:bg-sky-300 transition-all flex items-center gap-2 shadow-lg shadow-accent/15"
          >
            <span>Explorar Atlas de Proyectos</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/modelos"
            className="px-5 py-3 rounded-lg bg-paper-deep text-slate-200 border border-line hover:border-accent hover:text-accent transition-all flex items-center gap-2"
          >
            <Cpu className="w-4 h-4 text-accent" />
            <span>Fichas de Modelos PINN</span>
          </Link>
          <Link
            href="/admin"
            className="px-5 py-3 rounded-lg bg-paper-deep text-emerald-300 border border-emerald-500/30 hover:border-emerald-500 hover:bg-emerald-950/30 transition-all flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span>Asistente Editorial IA</span>
          </Link>
        </motion.div>
      </section>

      {/* 2. INVESTIGATOR & LABORATORY MONOGRAPH */}
      <RevealOnScroll>
        <InvestigatorProfile />
      </RevealOnScroll>

      {/* 3. INTERACTIVE OPTICAL LAB SIMULATOR */}
      <section className="space-y-6">
        <RevealOnScroll>
          <div className="flex justify-between items-baseline border-b border-line pb-4">
            <div>
              <div className="section-label mb-1">01 // Experimentación en Vivo</div>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-slate-100">
                Banco de Pruebas & Metrología Óptica
              </h2>
            </div>
            <span className="font-mono text-xs text-ink-muted hidden sm:inline">
              Simulación de Propagación de Ondas y Deformación Tisular
            </span>
          </div>
        </RevealOnScroll>

        <RevealOnScroll>
          <BiomedicalOpticsLab />
        </RevealOnScroll>
      </section>

      {/* 4. LÍNEAS DE INVESTIGACIÓN */}
      <section className="space-y-8">
        <RevealOnScroll>
          <div className="flex justify-between items-baseline border-b border-line pb-4">
            <div>
              <div className="section-label mb-1">02 // Preguntas Fundamentales</div>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-slate-100">
                Líneas de Investigación Principal
              </h2>
            </div>
            <Link
              href="/investigacion"
              className="font-mono text-xs text-accent hover:underline flex items-center gap-1"
            >
              <span>Ver Detalle de Líneas</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {DEMO_RESEARCH_AREAS.map((area, idx) => (
            <RevealOnScroll key={area.id} delay={idx * 0.1}>
              <div className="h-full editorial-card p-6 flex flex-col justify-between space-y-6 group">
                <div className="space-y-4">
                  <div className="font-mono text-xs text-ink-muted flex items-center gap-2">
                    <Microscope className="w-4 h-4 text-accent" />
                    <span>LÍNEA CIENTÍFICA 0{idx + 1}</span>
                  </div>
                  <h3 className="font-serif text-xl font-medium text-slate-100 group-hover:text-accent transition-colors">
                    {area.title}
                  </h3>
                  <div className="p-3.5 rounded-lg bg-paper-deep border border-line-subtle text-xs text-slate-300 leading-relaxed font-sans">
                    <strong className="font-mono text-sky-400 block mb-1 uppercase text-[10px]">
                      Hipótesis / Pregunta Guía:
                    </strong>
                    {area.coreQuestion}
                  </div>
                  <p className="text-xs text-ink-muted leading-relaxed font-sans">
                    {area.summary}
                  </p>
                </div>
                <div className="font-mono text-[11px] text-ink-muted bg-paper-deep p-3 border border-line rounded-lg">
                  {area.evidenceReference}
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* 5. EXPLORADOR INTERACTIVO DE PROYECTOS & COMPARADOR */}
      <section>
        <RevealOnScroll>
          <ProjectExplorer showTitle={true} />
        </RevealOnScroll>
      </section>

      {/* 6. CALCULADORA DE INCERTIDUMBRE DE IA INFORMADA FÍSICAMENTE */}
      <section className="space-y-6">
        <RevealOnScroll>
          <div className="flex justify-between items-baseline border-b border-line pb-4">
            <div>
              <div className="section-label mb-1">03 // Restricciones Físicas</div>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-slate-100">
                Inferencia Informada por la Física (PINNs)
              </h2>
            </div>
            <Link
              href="/modelos"
              className="font-mono text-xs text-accent hover:underline flex items-center gap-1"
            >
              <span>Ver Catálogo de Modelos</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </RevealOnScroll>

        <RevealOnScroll>
          <AIUncertaintyCalculator />
        </RevealOnScroll>
      </section>

      {/* 7. PUBLICACIONES CIENTÍFICAS & EXPORTADOR BIBTEX */}
      <section className="space-y-8">
        <RevealOnScroll>
          <div className="flex justify-between items-baseline border-b border-line pb-4">
            <div>
              <div className="section-label mb-1">04 // Registro Bibliográfico</div>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-slate-100">
                Publicaciones en Revistas Q1 e IEEE
              </h2>
            </div>
            <Link
              href="/publicaciones"
              className="font-mono text-xs text-accent hover:underline flex items-center gap-1"
            >
              <span>Ver Toda la Bibliografía</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {DEMO_PUBLICATIONS.map((pub) => (
            <RevealOnScroll key={pub.id}>
              <div className="editorial-card p-6 sm:p-7 flex flex-col justify-between space-y-5">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between font-mono text-xs text-ink-muted">
                    <span className="badge-warm">AÑO {pub.year}</span>
                    <span className="uppercase text-[11px] text-accent">
                      {pub.category}
                    </span>
                  </div>
                  <h3 className="font-serif text-lg sm:text-xl font-medium text-slate-100">
                    {pub.title}
                  </h3>
                  <p className="font-sans text-xs text-slate-300">
                    {pub.authors.join(", ")}
                  </p>
                  <p className="font-sans text-xs text-ink-muted italic">
                    {pub.journalOrVenue}
                  </p>
                </div>

                <div className="pt-4 border-t border-line">
                  <CitationTools publication={pub} />
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>
    </div>
  );
}

