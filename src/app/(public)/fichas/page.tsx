"use client";

import { useState } from "react";
import {
  Printer,
  FileText,
  Sliders,
  CheckCircle,
  Flame,
} from "lucide-react";
import { DEMO_PROJECTS, DEMO_DOCTOR_PROFILE } from "@/domain/data/demo-content";


export default function FichasPage() {
  const defaultProj = DEMO_PROJECTS[0];
  const [selectedProjectId, setSelectedProjectId] = useState<string>(defaultProj?.id || "proj-1");
  const [targetAudience, setTargetAudience] = useState<string>("Comité de Evaluación Científica & Posgrado");
  const [includeOpticalDiagram, setIncludeOpticalDiagram] = useState<boolean>(true);
  const [includeBoundaryConditions, setIncludeBoundaryConditions] = useState<boolean>(true);
  const [customNotes, setCustomNotes] = useState<string>(
    "Ficha técnica preparada para fines de divulgación académica, vinculación hospitalaria y acreditación institucional."
  );

  const doctor = DEMO_DOCTOR_PROFILE;
  const project = DEMO_PROJECTS.find((p) => p.id === selectedProjectId) || defaultProj;

  if (!project) {
    return null;
  }

  const handlePrint = () => {
    window.print();
  };


  return (
    <div className="py-8 space-y-8">
      {/* Top Header Controls (Hidden during print) */}
      <div className="print:hidden space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2 font-mono text-xs text-amber-400 uppercase font-semibold">
              <FileText className="w-4 h-4" />
              <span>HERRAMIENTA DE DIVULGACIÓN CIENTÍFICA</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl text-slate-100 font-medium">
              Generador de Fichas de Proyecto & Dossier
            </h1>
            <p className="font-sans text-xs sm:text-sm text-ink-muted max-w-2xl">
              Herramienta oficial para generar, personalizar y exportar en formato PDF de alta resolución las fichas de investigación del Dr. Raúl Castro Ortega para presentaciones, congresos o solicitudes de fondos.
            </p>
          </div>

          <button
            onClick={handlePrint}
            className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-bold font-mono text-xs hover:brightness-110 transition-all flex items-center gap-2.5 shadow-lg shadow-amber-500/25"
          >
            <Printer className="w-4 h-4 text-slate-950" />
            <span>Guardar / Imprimir en PDF</span>
          </button>
        </div>

        {/* Customization Control Panel */}
        <div className="editorial-card p-6 space-y-5 bg-paper-deep">
          <div className="flex items-center gap-2 font-mono text-xs text-accent uppercase font-bold">
            <Sliders className="w-4 h-4" />
            <span>Parámetros de la Ficha Técnica</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-sans text-xs">
            {/* Project Selector */}
            <div className="space-y-1.5">
              <label className="font-mono text-ink-muted uppercase">Seleccionar Investigación:</label>
              <select
                value={selectedProjectId}
                onChange={(e) => setSelectedProjectId(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-paper border border-line text-slate-200 focus:outline-none focus:border-accent font-sans text-xs"
              >
                {DEMO_PROJECTS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title}
                  </option>
                ))}
              </select>
            </div>

            {/* Target Committee */}
            <div className="space-y-1.5">
              <label className="font-mono text-ink-muted uppercase">Comité / Audiencia Objetivo:</label>
              <select
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-paper border border-line text-slate-200 focus:outline-none focus:border-accent font-sans text-xs"
              >
                <option value="Comité de Evaluación Científica & Posgrado">
                  Comité Científico / Posgrado UPT
                </option>
                <option value="Dirección Médica & Comité de Bioética Hospitalaria">
                  Dirección Médica & Bioética Hospitalaria
                </option>
                <option value="Comité Internacional SPIE / IEEE">
                  Comité Internacional SPIE / IEEE
                </option>
                <option value="Evaluación de Fondos y Proyectos CONAHCYT">
                  Fondos Públicos CONAHCYT
                </option>
              </select>
            </div>

            {/* Checkboxes */}
            <div className="space-y-2 pt-4 sm:pt-6 font-mono text-xs">
              <label className="flex items-center gap-2 cursor-pointer text-slate-300">
                <input
                  type="checkbox"
                  checked={includeOpticalDiagram}
                  onChange={(e) => setIncludeOpticalDiagram(e.target.checked)}
                  className="rounded border-line bg-paper text-accent focus:ring-0"
                />
                <span>Incluir Montaje Experimental SVG</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer text-slate-300">
                <input
                  type="checkbox"
                  checked={includeBoundaryConditions}
                  onChange={(e) => setIncludeBoundaryConditions(e.target.checked)}
                  className="rounded border-line bg-paper text-accent focus:ring-0"
                />
                <span>Incluir Condiciones Límite</span>
              </label>
            </div>
          </div>

          {/* Custom Notes */}
          <div className="space-y-1.5 font-sans text-xs">
            <label className="font-mono text-ink-muted uppercase">Notas Adicionales del Investigador (Opcional):</label>
            <input
              type="text"
              value={customNotes}
              onChange={(e) => setCustomNotes(e.target.value)}
              placeholder="Añade notas para el comité..."
              className="w-full px-3.5 py-2 rounded-xl bg-paper border border-line text-slate-200 focus:outline-none focus:border-accent"
            />
          </div>
        </div>
      </div>

      {/* PUBLICATION-GRADE PRINTABLE DOSSIER (A4 format) */}
      <div className="editorial-card p-8 sm:p-12 space-y-8 bg-paper-raised print:p-0 print:border-none print:shadow-none print:bg-white print:text-black">
        {/* Official Header */}
        <div className="border-b-2 border-line pb-6 print:border-slate-800 flex flex-wrap justify-between items-start gap-4">
          <div>
            <div className="font-mono text-xs text-accent print:text-sky-800 uppercase font-semibold tracking-wider">
              UNIVERSIDAD POLITÉCNICA DE TULANCINGO · LABORATORIO DE VISIÓN POR COMPUTADORA
            </div>
            <h1 className="font-serif text-3xl font-bold text-slate-100 print:text-slate-950 mt-1">
              {doctor.name}
            </h1>
            <p className="text-xs text-ink-muted print:text-slate-600 font-sans mt-0.5">
              Doctor en Optomecatrónica · {doctor.department}
            </p>
          </div>

          <div className="text-right font-mono text-xs text-ink-muted print:text-slate-600">
            <div className="badge-warm text-[10px] print:bg-slate-100 print:text-slate-800 print:border-slate-300">
              {doctor.sniLevel}
            </div>
            <div className="mt-1">{doctor.location}</div>
            <div className="text-accent print:text-sky-800 font-bold">{doctor.email}</div>
          </div>
        </div>

        {/* Dossier Meta Strip */}
        <div className="p-4 rounded-xl bg-paper-deep border border-line print:bg-slate-50 print:border-slate-300 flex flex-wrap justify-between items-center gap-4 text-xs font-mono">
          <div>
            <span className="text-ink-muted print:text-slate-500 uppercase">EXPEDIENTE CIENTÍFICO:</span>{" "}
            <strong className="text-accent print:text-sky-800">#{project.id.toUpperCase()}</strong>
          </div>
          <div>
            <span className="text-ink-muted print:text-slate-500 uppercase">DESTINADO A:</span>{" "}
            <strong className="text-slate-200 print:text-slate-800">{targetAudience}</strong>
          </div>
          <div>
            <span className="text-ink-muted print:text-slate-500 uppercase">FECHA DE EMISIÓN:</span>{" "}
            <strong className="text-slate-200 print:text-slate-800">{new Date().toLocaleDateString("es-MX")}</strong>
          </div>
        </div>

        {/* Project Core Narrative */}
        <div className="space-y-4">
          <div className="space-y-1">
            {project.featuredInConference && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-amber-950/50 text-amber-300 border border-amber-500/40 text-[11px] font-mono print:bg-amber-50 print:text-amber-900 print:border-amber-300">
                <Flame className="w-3.5 h-3.5" />
                <span>Presentado en {project.featuredInConference} ({project.conferenceLocation})</span>
              </div>
            )}
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-100 print:text-slate-950">
              {project.title}
            </h2>
          </div>

          <p className="font-sans text-sm sm:text-base text-slate-300 print:text-slate-800 leading-relaxed">
            {project.shortSummary || project.deviceProcessDescription}
          </p>
        </div>

        {/* Technical Breakdown: Problem & Solution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs font-sans">
          <div className="p-5 rounded-xl bg-paper-deep border border-line print:bg-white print:border-slate-300 space-y-2">
            <div className="font-mono text-xs font-bold text-amber-400 print:text-amber-800 uppercase">
              1. Planteamiento del Problema Científico / Clínico
            </div>
            <p className="text-slate-300 print:text-slate-800 leading-relaxed">
              {project.problemStatement}
            </p>
          </div>

          <div className="p-5 rounded-xl bg-paper-deep border border-line print:bg-white print:border-slate-300 space-y-2">
            <div className="font-mono text-xs font-bold text-emerald-400 print:text-emerald-800 uppercase">
              2. Metodología Optomecatrónica & Procesamiento
            </div>
            <p className="text-slate-300 print:text-slate-800 leading-relaxed">
              {project.deviceProcessDescription}
            </p>
          </div>
        </div>

        {/* Optical Diagram SVG if included */}
        {includeOpticalDiagram && project.opticalDiagramSvg && (
          <div className="p-5 rounded-xl bg-paper-deep border border-line print:bg-slate-50 print:border-slate-300 space-y-3">
            <div className="font-mono text-[11px] text-ink-muted print:text-slate-600 uppercase font-bold">
              Esquema de Montaje y Flujo Físico de Medición
            </div>
            <div
              dangerouslySetInnerHTML={{ __html: project.opticalDiagramSvg }}
              className="w-full flex items-center justify-center print:invert-0"
            />
          </div>
        )}

        {/* Evidence & Boundary Conditions */}
        <div className="space-y-4">
          <div className="p-5 rounded-xl bg-paper-deep border border-line print:bg-slate-50 print:border-slate-300 space-y-2 font-mono text-xs">
            <div className="flex items-center gap-2 text-emerald-400 print:text-emerald-800 font-bold">
              <CheckCircle className="w-4 h-4" />
              <span>EVIDENCIA EXPERIMENTAL CUANTIFICADA:</span>
            </div>
            <p className="text-slate-200 print:text-slate-900 font-sans text-xs leading-relaxed">
              {project.evidenceSummary}
            </p>
          </div>

          {includeBoundaryConditions && (
            <div className="p-5 rounded-xl bg-paper-deep border border-line print:bg-slate-50 print:border-slate-300 space-y-2 font-mono text-xs">
              <div className="text-accent print:text-sky-800 font-bold uppercase">
                Condiciones Límite y Requisitos de Calibración:
              </div>
              <ul className="list-disc list-inside space-y-1 text-ink-muted print:text-slate-700 font-sans">
                {project.boundaryConditions.map((cond, i) => (
                  <li key={i}>{cond}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Custom Notes */}
        {customNotes && (
          <div className="p-4 rounded-xl border border-dashed border-line print:border-slate-300 font-sans text-xs italic text-ink-muted print:text-slate-600">
            <strong>Nota del Investigador:</strong> {customNotes}
          </div>
        )}

        {/* Institutional Sign-off Footer */}
        <div className="pt-6 border-t-2 border-line print:border-slate-800 flex flex-wrap justify-between items-end text-[10px] font-mono text-ink-muted print:text-slate-600">
          <div>
            <div>Firma Electrónica: UPT-LAB-OPT-2026-AUTH</div>
            <div>Laboratorio de Visión por Computadora · Hidalgo, México</div>
          </div>
          <div className="text-right">
            <div>Doctor en Optomecatrónica · Dr. Raúl Castro Ortega</div>
            <div className="text-accent print:text-sky-800 font-bold">Documento Verificable con Afiliación UPT</div>
          </div>
        </div>
      </div>
    </div>
  );
}
