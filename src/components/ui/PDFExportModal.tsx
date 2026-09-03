"use client";

import { useState } from "react";
import {
  Printer,
  X,
  FileText,
  CheckCircle,
} from "lucide-react";
import { ResearchProject, DoctorProfile } from "@/domain/types/scientific-content";
import { DEMO_DOCTOR_PROFILE } from "@/domain/data/demo-content";


interface PDFExportModalProps {
  project?: ResearchProject;
  doctor?: DoctorProfile;
  isOpen: boolean;
  onClose: () => void;
  mode?: "project" | "full-cv";
}

export function PDFExportModal({
  project,
  doctor = DEMO_DOCTOR_PROFILE,
  isOpen,
  onClose,
  mode = "project",
}: PDFExportModalProps) {
  const [isPrinting, setIsPrinting] = useState(false);

  if (!isOpen) return null;

  const handlePrint = () => {
    setIsPrinting(true);
    setTimeout(() => {
      window.print();
      setIsPrinting(false);
    }, 150);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-6 print:p-0 print:bg-white print:static">
      <div className="relative w-full max-w-4xl bg-paper-raised border border-line rounded-2xl shadow-2xl overflow-hidden print:border-none print:shadow-none print:bg-white print:text-black">
        {/* Modal Top Bar (Hidden when printing) */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-line bg-paper-deep print:hidden">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-accent" />
            <span className="font-serif text-slate-100 font-medium text-sm">
              {mode === "project"
                ? "Ficha Técnica Exportable a PDF (Formato Oficial)"
                : "Curriculum Vitae Científico & Monografía (PDF)"}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="px-4 py-2 rounded-lg bg-accent text-slate-950 font-bold font-mono text-xs hover:bg-sky-300 transition-all flex items-center gap-2 shadow-md shadow-accent/20"
            >
              <Printer className="w-4 h-4" />
              <span>{isPrinting ? "Preparando..." : "Imprimir / Guardar en PDF"}</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-ink-muted hover:text-slate-100 hover:bg-paper transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Document Content - Publication / Printable Sheet */}
        <div className="p-8 sm:p-12 space-y-8 max-h-[80vh] overflow-y-auto print:max-h-none print:overflow-visible print:p-0 print:text-slate-900 bg-paper print:bg-white">
          {/* Official Letterhead */}
          <div className="border-b-2 border-line pb-6 print:border-slate-800">
            <div className="flex flex-wrap justify-between items-start gap-4">
              <div>
                <div className="font-mono text-xs text-accent print:text-sky-800 uppercase font-semibold tracking-wider">
                  UNIVERSIDAD POLITÉCNICA DE TULANCINGO · LABORATORIO DE VISIÓN POR COMPUTADORA
                </div>
                <h1 className="font-serif text-2xl sm:text-3xl font-bold text-slate-100 print:text-slate-950 mt-1">
                  {doctor.name}
                </h1>
                <p className="text-xs text-ink-muted print:text-slate-600 font-sans mt-0.5">
                  {doctor.role} — {doctor.affiliation}
                </p>
              </div>

              <div className="text-right font-mono text-xs text-ink-muted print:text-slate-600">
                <div className="badge-warm text-[10px] print:bg-slate-100 print:text-slate-800 print:border-slate-300">
                  {doctor.sniLevel}
                </div>
                <div className="mt-1">{doctor.location}</div>
                <div>{doctor.email}</div>
              </div>
            </div>
          </div>

          {/* PROJECT DOSSIER VIEW */}
          {mode === "project" && project && (
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2 font-mono text-xs text-accent print:text-sky-700">
                  <span>EXPEDIENTE TÉCNICO #{project.id.toUpperCase()}</span>
                  <span>·</span>
                  <span className="uppercase">ÁREA: {project.areaSlug}</span>
                </div>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-100 print:text-slate-900 leading-tight">
                  {project.title}
                </h2>
              </div>

              {/* Optical Schematic SVG */}
              {project.opticalDiagramSvg && (
                <div className="p-4 rounded-xl bg-paper-deep border border-line print:border-slate-300 print:bg-slate-50">
                  <div className="font-mono text-[10px] text-ink-muted print:text-slate-600 uppercase mb-2">
                    ESQUEMA DEL MONTAJE OPTO-MECATRÓNICO & BANCO EXPERIMENTAL
                  </div>
                  <div
                    dangerouslySetInnerHTML={{ __html: project.opticalDiagramSvg }}
                    className="w-full flex items-center justify-center print:invert-0"
                  />
                </div>
              )}

              {/* Technical Breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
                <div className="p-5 rounded-xl bg-paper-deep border border-line print:border-slate-300 print:bg-white space-y-2">
                  <h3 className="font-mono text-xs font-bold text-accent print:text-sky-800 uppercase">
                    1. Planteamiento del Problema Físico / Clínico
                  </h3>
                  <p className="text-slate-300 print:text-slate-800 font-sans leading-relaxed">
                    {project.problemStatement}
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-paper-deep border border-line print:border-slate-300 print:bg-white space-y-2">
                  <h3 className="font-mono text-xs font-bold text-emerald-400 print:text-emerald-800 uppercase">
                    2. Solución Opto-Mecatrónica Desarrollada
                  </h3>
                  <p className="text-slate-300 print:text-slate-800 font-sans leading-relaxed">
                    {project.deviceProcessDescription}
                  </p>
                </div>
              </div>

              {/* Evidence and Boundary Conditions */}
              <div className="p-5 rounded-xl bg-paper-deep border border-line print:border-slate-300 print:bg-slate-50 space-y-3 font-mono text-xs">
                <div className="flex items-center gap-2 text-emerald-400 print:text-emerald-800 font-bold">
                  <CheckCircle className="w-4 h-4" />
                  <span>EVIDENCIA CIENTÍFICA CUANTIFICADA</span>
                </div>
                <p className="text-slate-200 print:text-slate-900 font-sans">
                  {project.evidenceSummary}
                </p>

                <div className="pt-3 border-t border-line print:border-slate-200">
                  <span className="text-accent print:text-sky-800 font-bold block mb-1">
                    Condiciones Límite y Rango de Calibración:
                  </span>
                  <ul className="list-disc list-inside space-y-1 text-ink-muted print:text-slate-700">
                    {project.boundaryConditions.map((cond, i) => (
                      <li key={i}>{cond}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* FULL CV VIEW */}
          {mode === "full-cv" && (
            <div className="space-y-6 text-xs font-sans">
              <div className="space-y-3">
                <h2 className="font-serif text-lg font-bold text-slate-100 print:text-slate-900 uppercase tracking-wider font-mono">
                  I. Resumen Ejecutivo y Trayectoria
                </h2>
                {doctor.biography.map((bio, i) => (
                  <p key={i} className="text-slate-300 print:text-slate-800 leading-relaxed">
                    {bio}
                  </p>
                ))}
              </div>

              <div className="space-y-3 pt-4 border-t border-line print:border-slate-300">
                <h2 className="font-serif text-lg font-bold text-slate-100 print:text-slate-900 uppercase tracking-wider font-mono">
                  II. Indicadores Cuantitativos de Impacto
                </h2>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 font-mono text-center">
                  <div className="p-3 bg-paper-deep rounded-lg border border-line print:border-slate-300 print:bg-slate-50">
                    <div className="text-base font-bold text-accent print:text-sky-800">
                      {doctor.keyMetrics.yearsExperience}+
                    </div>
                    <div className="text-[10px] text-ink-muted print:text-slate-600">Años Exp.</div>
                  </div>
                  <div className="p-3 bg-paper-deep rounded-lg border border-line print:border-slate-300 print:bg-slate-50">
                    <div className="text-base font-bold text-accent print:text-sky-800">
                      {doctor.keyMetrics.peerReviewedPublications}
                    </div>
                    <div className="text-[10px] text-ink-muted print:text-slate-600">Artículos Q1</div>
                  </div>
                  <div className="p-3 bg-paper-deep rounded-lg border border-line print:border-slate-300 print:bg-slate-50">
                    <div className="text-base font-bold text-accent print:text-sky-800">
                      {doctor.keyMetrics.grantedPatents}
                    </div>
                    <div className="text-[10px] text-ink-muted print:text-slate-600">Patentes</div>
                  </div>
                  <div className="p-3 bg-paper-deep rounded-lg border border-line print:border-slate-300 print:bg-slate-50">
                    <div className="text-base font-bold text-accent print:text-sky-800">
                      {doctor.keyMetrics.directedTheses}
                    </div>
                    <div className="text-[10px] text-ink-muted print:text-slate-600">Tesis Dirigidas</div>
                  </div>
                  <div className="p-3 bg-paper-deep rounded-lg border border-line print:border-slate-300 print:bg-slate-50">
                    <div className="text-base font-bold text-accent print:text-sky-800">
                      {doctor.keyMetrics.hIndex}
                    </div>
                    <div className="text-[10px] text-ink-muted print:text-slate-600">h-Index</div>
                  </div>
                  <div className="p-3 bg-paper-deep rounded-lg border border-line print:border-slate-300 print:bg-slate-50">
                    <div className="text-base font-bold text-accent print:text-sky-800">
                      {doctor.keyMetrics.researchGrantsUSD}
                    </div>
                    <div className="text-[10px] text-ink-muted print:text-slate-600">Fondos</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Legal / Sign-off Footer */}
          <div className="pt-6 border-t-2 border-line print:border-slate-800 flex flex-wrap justify-between items-end text-[10px] font-mono text-ink-muted print:text-slate-600">
            <div>
              <div>Registro y Firma Digital: UPT-LAB-OPT-2026-AUTH</div>
              <div>Universidad Politécnica de Tulancingo · Laboratorio de Visión por Computadora</div>
            </div>
            <div className="text-right">
              <div>Fecha de Emisión: {new Date().toLocaleDateString("es-MX")}</div>
              <div className="text-accent print:text-sky-800 font-bold">Verificable con Afiliación UPT & Memoria SPIE</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
