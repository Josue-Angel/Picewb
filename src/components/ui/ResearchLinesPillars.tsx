"use client";

import { motion } from "framer-motion";
import {
  Flame,
  Fingerprint,
  Layers,
  Cpu,
  HelpCircle,
  Binary,
} from "lucide-react";
import { DEMO_RESEARCH_AREAS } from "@/domain/data/demo-content";


export function ResearchLinesPillars() {
  const areas = DEMO_RESEARCH_AREAS;

  const icons = [
    <Flame key="1" className="w-5 h-5 text-amber-400" />,
    <Fingerprint key="2" className="w-5 h-5 text-sky-400" />,
    <Layers key="3" className="w-5 h-5 text-emerald-400" />,
    <Cpu key="4" className="w-5 h-5 text-purple-400" />,
  ];

  return (
    <section id="lineas-investigacion" className="py-16 lg:py-24 border-b border-line relative">
      <div className="space-y-12">
        {/* Header */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 font-mono text-xs text-accent uppercase tracking-widest font-semibold">
            <Binary className="w-4 h-4" />
            <span>LÍNEAS DE INVESTIGACIÓN · POSGRADO UPT</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-slate-100 tracking-tight">
            Pilares de Investigación Científica
          </h2>
          <p className="font-sans text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
            Áreas de frontera que nutren el Doctorado en Optomecatrónica y la Maestría en Computación Óptica de la Universidad Politécnica de Tulancingo.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {areas.map((area, idx) => (
            <motion.div
              key={area.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="editorial-card p-6 sm:p-8 flex flex-col justify-between space-y-6 hover:border-accent/60 transition-all shadow-md group"
            >
              <div className="space-y-4">
                {/* Header Icon & Index */}
                <div className="flex items-center justify-between border-b border-line pb-4">
                  <div className="w-10 h-10 rounded-xl bg-paper-deep border border-line flex items-center justify-center">
                    {icons[idx % icons.length]}
                  </div>
                  <span className="font-mono text-xs text-ink-muted">
                    PILAR 0{idx + 1}
                  </span>
                </div>

                <h3 className="font-serif text-xl sm:text-2xl font-medium text-slate-100 group-hover:text-accent transition-colors">
                  {area.title}
                </h3>

                {/* Core Question */}
                <div className="p-4 rounded-xl bg-paper-deep border border-line space-y-1.5">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] text-accent uppercase font-bold">
                    <HelpCircle className="w-3.5 h-3.5" />
                    <span>Pregunta Científica Fundamental:</span>
                  </div>
                  <p className="font-serif italic text-sm text-slate-200">
                    &ldquo;{area.coreQuestion}&rdquo;
                  </p>
                </div>

                <p className="font-sans text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {area.summary}
                </p>
              </div>

              {/* Methodology & Evidence Footer */}
              <div className="pt-4 border-t border-line space-y-2 font-mono text-xs">
                <div className="text-ink-muted">
                  <strong className="text-slate-300">Metodología:</strong> {area.methodology}
                </div>
                <div className="text-emerald-400 font-sans text-xs flex items-center gap-1.5">
                  <span>✦</span>
                  <span>{area.evidenceReference}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
