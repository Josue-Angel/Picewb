"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  GraduationCap,
  Building2,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { DEMO_CAREER_MILESTONES } from "@/domain/data/demo-content";


export function CareerMilestonesTimeline() {
  const milestones = DEMO_CAREER_MILESTONES;
  const [expandedId, setExpandedId] = useState<string | null>(milestones[0]?.id || null);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="trayectoria" className="py-16 lg:py-24 border-b border-line relative">
      <div className="space-y-12">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2 font-mono text-xs text-emerald-400 uppercase tracking-widest font-semibold">
              <GraduationCap className="w-4 h-4" />
              <span>TRAYECTORIA CIENTÍFICA & HITOS ACADÉMICOS</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-slate-100 tracking-tight">
              Evolución & Reconocimientos
            </h2>
            <p className="font-sans text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
              De la investigación doctoral en optomecatrónica a la consolidación del Laboratorio de Visión por Computadora en la UPT y la proyección internacional en Europa.
            </p>
          </div>
        </div>

        {/* Timeline Container */}
        <div className="relative pl-6 sm:pl-10 border-l border-line-subtle space-y-8">
          {milestones.map((m, idx) => {
            const isExpanded = expandedId === m.id;
            return (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="relative group"
              >
                {/* Node on the vertical line */}
                <div
                  className={`absolute -left-[31px] sm:-left-[47px] top-4 w-4 h-4 rounded-full border-2 transition-all ${
                    m.type === "academic"
                      ? "bg-amber-500 border-amber-300 shadow-md shadow-amber-500/30"
                      : m.type === "award"
                      ? "bg-emerald-500 border-emerald-300 shadow-md shadow-emerald-500/30"
                      : "bg-sky-500 border-sky-300 shadow-md shadow-sky-500/30"
                  }`}
                />

                {/* Milestone Card */}
                <div
                  onClick={() => toggleExpand(m.id)}
                  className={`editorial-card p-6 cursor-pointer transition-all duration-300 ${
                    isExpanded ? "border-accent/60 shadow-xl" : "hover:border-line"
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                        <span className="font-bold text-accent px-2.5 py-0.5 rounded bg-paper-deep border border-line">
                          {m.year}
                        </span>
                        {m.badgeText && (
                          <span className="text-[11px] px-2 py-0.5 rounded bg-paper-deep text-ink-muted border border-line uppercase">
                            {m.badgeText}
                          </span>
                        )}
                      </div>

                      <h3 className="font-serif text-xl sm:text-2xl font-medium text-slate-100 group-hover:text-accent transition-colors">
                        {m.title}
                      </h3>

                      <div className="flex items-center gap-1.5 text-xs text-ink-muted font-sans">
                        <Building2 className="w-3.5 h-3.5 text-accent" />
                        <span>{m.institution}</span>
                      </div>
                    </div>

                    <button className="p-1 rounded-lg text-ink-muted hover:text-slate-100 transition-colors">
                      {isExpanded ? (
                        <ChevronUp className="w-5 h-5 text-accent" />
                      ) : (
                        <ChevronDown className="w-5 h-5" />
                      )}
                    </button>
                  </div>

                  <p className="font-sans text-sm text-slate-300 mt-3 leading-relaxed">
                    {m.description}
                  </p>

                  {/* Expanded Highlights */}
                  {isExpanded && m.highlights && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="mt-4 pt-4 border-t border-line space-y-2 text-xs font-mono"
                    >
                      <span className="text-accent uppercase font-bold block">
                        Aspectos Destacados:
                      </span>
                      <ul className="space-y-1.5 text-slate-300">
                        {m.highlights.map((h, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-emerald-400 mt-0.5">✦</span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
