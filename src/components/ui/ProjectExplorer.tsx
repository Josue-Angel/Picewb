"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  CheckCircle2,
  Columns,
  X,
  Plus,
  Minus,
  ArrowRight,
  Filter,
} from "lucide-react";
import { DEMO_PROJECTS, DEMO_RESEARCH_AREAS } from "@/domain/data/demo-content";


export function ProjectExplorer({ showTitle = true }: { showTitle?: boolean }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedArea, setSelectedArea] = useState<string>("all");
  const [comparedProjectIds, setComparedProjectIds] = useState<string[]>([]);
  const [isCompareOpen, setIsCompareOpen] = useState(false);

  // Filter projects by search term and selected area
  const filteredProjects = useMemo(() => {
    return DEMO_PROJECTS.filter((proj) => {
      const matchesArea =
        selectedArea === "all" || proj.areaSlug === selectedArea;
      const searchLower = searchTerm.toLowerCase();
      const matchesSearch =
        !searchTerm ||
        proj.title.toLowerCase().includes(searchLower) ||
        proj.problemStatement.toLowerCase().includes(searchLower) ||
        proj.deviceProcessDescription.toLowerCase().includes(searchLower) ||
        proj.evidenceSummary.toLowerCase().includes(searchLower);
      return matchesArea && matchesSearch;
    });
  }, [searchTerm, selectedArea]);

  const toggleCompare = (id: string) => {
    setComparedProjectIds((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const comparedProjects = useMemo(() => {
    return DEMO_PROJECTS.filter((p) => comparedProjectIds.includes(p.id));
  }, [comparedProjectIds]);

  return (
    <div className="space-y-8">
      {showTitle && (
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-line pb-6">
          <div>
            <div className="section-label mb-1">02 // Expedientes de Laboratorio</div>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-slate-100">
              Atlas de Proyectos y Montajes
            </h2>
            <p className="text-ink-muted text-sm mt-1 max-w-2xl font-sans">
              Explora instrumentación física, montajes interferométricos y protocolos de validación experimental.
            </p>
          </div>

          {comparedProjectIds.length > 0 && (
            <button
              onClick={() => setIsCompareOpen(true)}
              className="px-4 py-2.5 rounded-lg bg-accent text-slate-950 font-mono text-xs font-bold hover:bg-sky-300 transition-all flex items-center gap-2 shadow-lg shadow-accent/10 shrink-0"
            >
              <Columns className="w-4 h-4" />
              <span>Comparar Expedientes ({comparedProjectIds.length})</span>
            </button>
          )}
        </div>
      )}

      {/* Filter and Search Controls Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 p-3 bg-paper-raised border border-line rounded-xl font-mono text-xs">
        {/* Search input */}
        <div className="sm:col-span-6 relative flex items-center">
          <Search className="w-4 h-4 text-ink-muted absolute left-3.5" />
          <input
            type="text"
            placeholder="Buscar por problema, método o instrumento..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-paper-deep border border-line rounded-lg pl-9 pr-8 py-2 text-slate-100 placeholder:text-ink-faint focus:outline-none focus:border-accent text-xs font-sans"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm("")}
              className="absolute right-3 text-ink-muted hover:text-slate-100"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Category filter pills */}
        <div className="sm:col-span-6 flex items-center gap-2 overflow-x-auto">
          <Filter className="w-3.5 h-3.5 text-accent shrink-0 hidden sm:block" />
          <button
            onClick={() => setSelectedArea("all")}
            className={`px-3 py-1.5 rounded-md whitespace-nowrap transition-all ${
              selectedArea === "all"
                ? "bg-paper-deep border border-accent text-accent font-bold"
                : "text-ink-muted hover:text-slate-200"
            }`}
          >
            Todas las Áreas
          </button>
          {DEMO_RESEARCH_AREAS.map((area) => (
            <button
              key={area.slug}
              onClick={() => setSelectedArea(area.slug)}
              className={`px-3 py-1.5 rounded-md whitespace-nowrap transition-all ${
                selectedArea === area.slug
                  ? "bg-paper-deep border border-accent text-accent font-bold"
                  : "text-ink-muted hover:text-slate-200"
              }`}
            >
              {area.slug.split("-")[0]?.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Cards Grid */}
      {filteredProjects.length === 0 ? (
        <div className="p-12 text-center border border-dashed border-line rounded-xl bg-paper-deep/50 space-y-2">
          <p className="text-slate-300 font-medium">No se encontraron expedientes coincidentes.</p>
          <button
            onClick={() => {
              setSearchTerm("");
              setSelectedArea("all");
            }}
            className="text-accent text-xs font-mono underline"
          >
            Restablecer filtros de búsqueda
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredProjects.map((proj) => {
            const isCompared = comparedProjectIds.includes(proj.id);
            return (
              <div
                key={proj.id}
                className="editorial-card p-6 sm:p-7 flex flex-col justify-between space-y-6 hover:border-accent/60 transition-all"
              >
                <div className="space-y-4">
                  {/* Top metadata badge */}
                  <div className="flex justify-between items-start gap-2">
                    <div className="flex items-center gap-2">
                      <span className="badge-warm">
                        EXPEDIENTE #{proj.id}
                      </span>
                      <span className="font-mono text-[11px] text-ink-muted">
                        ÁREA: {proj.areaSlug}
                      </span>
                    </div>

                    <button
                      onClick={() => toggleCompare(proj.id)}
                      className={`p-1.5 rounded-md border font-mono text-[11px] flex items-center gap-1 transition-colors ${
                        isCompared
                          ? "bg-accent/20 border-accent text-accent"
                          : "border-line text-ink-muted hover:text-slate-200 hover:border-slate-600"
                      }`}
                      title={isCompared ? "Quitar de comparador" : "Agregar a comparador"}
                    >
                      {isCompared ? (
                        <>
                          <Minus className="w-3 h-3" />
                          <span className="hidden sm:inline">Comparando</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3 h-3" />
                          <span className="hidden sm:inline">Comparar</span>
                        </>
                      )}
                    </button>
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl font-normal text-slate-100">
                    {proj.title}
                  </h3>

                  <div className="space-y-3 font-sans text-xs">
                    <div className="bg-paper-deep p-3.5 rounded-lg border border-line-subtle space-y-1">
                      <strong className="font-mono text-[11px] text-ink-muted uppercase block">
                        Desafío Clínico / Planteamiento:
                      </strong>
                      <p className="text-slate-300 leading-relaxed">
                        {proj.problemStatement}
                      </p>
                    </div>

                    <div className="bg-paper-deep p-3.5 rounded-lg border border-line-subtle space-y-1">
                      <strong className="font-mono text-[11px] text-ink-muted uppercase block">
                        Solución Instrumental & Algorítmica:
                      </strong>
                      <p className="text-slate-300 leading-relaxed">
                        {proj.deviceProcessDescription}
                      </p>
                    </div>
                  </div>

                  {/* Evidence result highlight */}
                  <div className="bg-emerald-950/30 border border-emerald-500/30 p-3 rounded-lg font-mono text-xs text-emerald-400 flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{proj.evidenceSummary}</span>
                  </div>
                </div>

                {/* Footer action */}
                <div className="pt-4 border-t border-line flex justify-between items-center font-mono text-xs">
                  <Link
                    href={`/proyectos/${proj.slug}`}
                    className="text-accent hover:text-sky-300 font-bold flex items-center gap-1.5 group"
                  >
                    <span>VER MONOGRAFÍA COMPLETA</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                  <span className="text-ink-faint text-[11px]">
                    REF PUB: {proj.publicationIds[0] ?? "DEMO-REF"}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Side-by-Side Comparison Modal / Drawer */}
      {isCompareOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6">
          <div className="bg-paper-raised border border-line rounded-2xl w-full max-w-5xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
            {/* Modal Header */}
            <div className="p-5 border-b border-line flex justify-between items-center bg-paper-deep">
              <div className="flex items-center gap-2">
                <Columns className="w-5 h-5 text-accent" />
                <h3 className="font-serif text-xl text-slate-100 font-medium">
                  Comparador Científico de Expedientes ({comparedProjects.length})
                </h3>
              </div>
              <button
                onClick={() => setIsCompareOpen(false)}
                className="p-1.5 rounded-lg bg-paper-raised hover:bg-slate-800 text-ink-muted hover:text-slate-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body: Side-by-side Table */}
            <div className="p-6 overflow-y-auto space-y-6">
              {comparedProjects.length < 2 ? (
                <div className="text-center py-8 text-ink-muted font-sans text-sm space-y-2">
                  <p>Selecciona al menos 2 proyectos para realizar una comparación exhaustiva.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-sans text-xs">
                  {comparedProjects.map((proj) => (
                    <div
                      key={proj.id}
                      className="p-5 rounded-xl bg-paper-deep border border-line space-y-4"
                    >
                      <div className="flex justify-between items-start">
                        <span className="badge-warm">#{proj.id}</span>
                        <button
                          onClick={() => toggleCompare(proj.id)}
                          className="text-ink-muted hover:text-rose-400 font-mono text-[11px]"
                        >
                          Quitar
                        </button>
                      </div>

                      <h4 className="font-serif text-lg text-slate-100 font-medium">
                        {proj.title}
                      </h4>

                      <div className="space-y-3 font-mono text-[11px]">
                        <div className="border-b border-line-subtle pb-2">
                          <span className="text-ink-faint block uppercase">Problema:</span>
                          <p className="text-slate-300 font-sans mt-0.5">{proj.problemStatement}</p>
                        </div>
                        <div className="border-b border-line-subtle pb-2">
                          <span className="text-ink-faint block uppercase">Instrumento / Montaje:</span>
                          <p className="text-slate-300 font-sans mt-0.5">{proj.deviceProcessDescription}</p>
                        </div>
                        <div className="border-b border-line-subtle pb-2">
                          <span className="text-emerald-400 block uppercase font-bold">Evidencia:</span>
                          <p className="text-slate-300 font-sans mt-0.5">{proj.evidenceSummary}</p>
                        </div>
                        <div>
                          <span className="text-ink-faint block uppercase">Condiciones Límite:</span>
                          <ul className="list-disc list-inside text-slate-400 mt-1 space-y-0.5">
                            {proj.boundaryConditions.map((b, i) => (
                              <li key={i}>{b}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-line bg-paper-deep flex justify-end">
              <button
                onClick={() => setIsCompareOpen(false)}
                className="px-4 py-2 rounded-lg bg-paper-raised border border-line text-slate-200 font-mono text-xs hover:bg-slate-800"
              >
                Cerrar Comparador
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
