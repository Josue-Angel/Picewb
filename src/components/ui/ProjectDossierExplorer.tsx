"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  FileText,
  Printer,
  Cpu,
  Flame,
} from "lucide-react";
import { DEMO_PROJECTS, DEMO_RESEARCH_AREAS } from "@/domain/data/demo-content";
import { ResearchProject } from "@/domain/types/scientific-content";
import { PDFExportModal } from "./PDFExportModal";


export function ProjectDossierExplorer() {
  const [selectedProject, setSelectedProject] = useState<ResearchProject | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeAreaFilter, setActiveAreaFilter] = useState<string>("all");

  const projects = DEMO_PROJECTS;
  const areas = DEMO_RESEARCH_AREAS;

  const filteredProjects =
    activeAreaFilter === "all"
      ? projects
      : projects.filter((p) => p.areaSlug === activeAreaFilter);

  const handleOpenPDF = (proj: ResearchProject) => {
    setSelectedProject(proj);
    setIsModalOpen(true);
  };

  return (
    <>
      <section id="proyectos-investigacion" className="py-16 lg:py-24 border-b border-line relative">
        <div className="space-y-10">
          {/* Section Header */}
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs text-accent uppercase tracking-widest font-semibold">
                <Cpu className="w-4 h-4" />
                <span>EXPEDIENTES TÉCNICOS & PROYECTOS DE INVESTIGACIÓN</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-slate-100 tracking-tight">
                Proyectos & Desarrollo Tecnológico
              </h2>
              <p className="font-sans text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
                Cada investigación cuenta con una ficha técnica formal con fundamentos matemáticos, diseño optomecatrónico, resultados empíricos y formato exportable a PDF para comités evaluadores.
              </p>
            </div>

            {/* Filter by Area */}
            <div className="flex flex-wrap gap-2 font-mono text-xs">
              <button
                onClick={() => setActiveAreaFilter("all")}
                className={`px-3 py-1.5 rounded-lg border transition-all ${
                  activeAreaFilter === "all"
                    ? "bg-accent text-slate-950 border-accent font-bold shadow-sm"
                    : "bg-paper-deep text-ink-muted border-line hover:text-slate-100"
                }`}
              >
                Todos ({projects.length})
              </button>
              {areas.map((area) => (
                <button
                  key={area.id}
                  onClick={() => setActiveAreaFilter(area.slug)}
                  className={`px-3 py-1.5 rounded-lg border transition-all ${
                    activeAreaFilter === area.slug
                      ? "bg-accent text-slate-950 border-accent font-bold shadow-sm"
                      : "bg-paper-deep text-ink-muted border-line hover:text-slate-100"
                  }`}
                >
                  {area.slug === "termografia-dinamica-oncologia"
                    ? "Termografía Onco"
                    : area.slug === "vision-computadora-biometria"
                    ? "Biometría Vascular"
                    : area.slug === "teledeteccion-fractalidad"
                    ? "Fractalidad Satelital"
                    : "Optomecatrónica"}
                </button>
              ))}
            </div>
          </div>

          {/* Projects Grid */}
          <div className="space-y-8">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="editorial-card p-6 sm:p-8 space-y-6 hover:border-accent/60 transition-all shadow-md group"
              >
                {/* Top Badge Strip */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4 font-mono text-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-1 rounded bg-paper-deep text-accent font-semibold border border-line">
                      EXPEDIENTE #{project.id.toUpperCase()}
                    </span>
                    {project.featuredInConference && (
                      <span className="px-2.5 py-1 rounded bg-amber-950/50 text-amber-300 border border-amber-500/40 flex items-center gap-1.5">
                        <Flame className="w-3.5 h-3.5 text-amber-400" />
                        <span>{project.featuredInConference} ({project.conferenceLocation})</span>
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-3">
                    {project.accuracyMetric && (
                      <span className="text-emerald-400 font-bold">
                        {project.accuracyMetric}
                      </span>
                    )}
                    <button
                      onClick={() => handleOpenPDF(project)}
                      className="px-3 py-1.5 rounded-lg bg-paper-deep hover:bg-accent hover:text-slate-950 text-slate-200 border border-line transition-all flex items-center gap-1.5 shadow-sm"
                    >
                      <FileText className="w-3.5 h-3.5 text-accent" />
                      <span>Ficha Técnica PDF</span>
                    </button>
                  </div>
                </div>

                {/* Main Content Info */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-8 space-y-4">
                    <h3 className="font-serif text-2xl sm:text-3xl font-medium text-slate-100 group-hover:text-accent transition-colors leading-snug">
                      {project.title}
                    </h3>
                    <p className="font-sans text-sm sm:text-base text-slate-300 leading-relaxed">
                      {project.shortSummary || project.deviceProcessDescription}
                    </p>

                    {/* Problem / Solution Mini-Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-xs font-sans">
                      <div className="p-4 rounded-xl bg-paper-deep border border-line space-y-1.5">
                        <div className="font-mono text-xs text-amber-400 uppercase font-semibold">
                          Problema Abordado:
                        </div>
                        <p className="text-ink-muted leading-relaxed">
                          {project.problemStatement}
                        </p>
                      </div>

                      <div className="p-4 rounded-xl bg-paper-deep border border-line space-y-1.5">
                        <div className="font-mono text-xs text-emerald-400 uppercase font-semibold">
                          Innovación Desarrollada:
                        </div>
                        <p className="text-ink-muted leading-relaxed">
                          {project.evidenceSummary}
                        </p>
                      </div>
                    </div>

                    {/* Tag list */}
                    {project.tagList && (
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {project.tagList.map((tag, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-0.5 rounded-md bg-paper-deep border border-line text-[11px] text-ink-muted font-mono"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Right: Optical / Process Diagram */}
                  <div className="lg:col-span-4 p-4 rounded-xl bg-paper-deep border border-line flex flex-col justify-between space-y-4">
                    <div className="font-mono text-[10px] text-ink-muted uppercase">
                      BANCO Y MONTAJE EXPERIMENTAL
                    </div>

                    {project.opticalDiagramSvg ? (
                      <div
                        dangerouslySetInnerHTML={{ __html: project.opticalDiagramSvg }}
                        className="w-full flex items-center justify-center"
                      />
                    ) : (
                      <div className="aspect-[4/3] rounded-lg bg-slate-950 flex items-center justify-center font-mono text-xs text-ink-muted">
                        Banco de Captura y Procesamiento Óptico UPT
                      </div>
                    )}

                    <div className="pt-2 border-t border-line flex items-center justify-between font-mono text-[11px] text-ink-muted">
                      <span>Lab. Visión por Computadora</span>
                      <button
                        onClick={() => handleOpenPDF(project)}
                        className="text-accent hover:underline flex items-center gap-1 font-bold"
                      >
                        <span>Imprimir Ficha</span>
                        <Printer className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PDF Export Modal */}
      {selectedProject && (
        <PDFExportModal
          project={selectedProject}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          mode="project"
        />
      )}
    </>
  );
}
