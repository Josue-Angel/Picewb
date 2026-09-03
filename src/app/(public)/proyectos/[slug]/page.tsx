import Link from "next/link";
import { notFound } from "next/navigation";
import { DEMO_PROJECTS, DEMO_PUBLICATIONS } from "@/domain/data/demo-content";
import {
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  FileText,
  Cpu,
} from "lucide-react";

interface ProjectSlugPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return DEMO_PROJECTS.map((p) => ({ slug: p.slug }));
}

export default async function ProjectSlugPage({
  params,
}: ProjectSlugPageProps) {
  const { slug } = await params;
  const project = DEMO_PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }


  const relatedPublications = DEMO_PUBLICATIONS.filter((pub) =>
    project.publicationIds.includes(pub.id),
  );

  return (
    <div className="space-y-12 py-6">
      {/* Breadcrumb Header */}
      <div className="border-b border-[#262b35] pb-6 space-y-4">
        <Link
          href="/proyectos"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-[#38bdf8] hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Volver al Atlas de Proyectos</span>
        </Link>

        <div className="flex flex-wrap justify-between items-center gap-4">
          <span className="font-mono text-xs text-[#38bdf8] bg-[#1e293b] px-3 py-1 rounded border border-[#38bdf8]/30">
            FICHA TÉCNICA REPRODUCIBLE // PROYECTO #{project.id}
          </span>
          <span className="font-mono text-xs text-amber-400 bg-amber-950/40 border border-amber-800/40 px-2 py-0.5 rounded">
            DEMO · DATOS DE MUESTRA ROTULADOS
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-light text-slate-100 tracking-tight">
          {project.title}
        </h1>
      </div>

      {/* Main Spec Sheet Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Content and Diagram */}
        <div className="lg:col-span-2 space-y-8">
          {/* Optical Diagram Card */}
          <div className="bg-[#141822] border border-[#262c36] p-6 rounded-xl space-y-4">
            <div className="flex items-center gap-2 font-mono text-xs text-[#38bdf8]">
              <Cpu className="w-4 h-4" />
              <span>MONTAJE OPTO-MECÁNICO Y ESQUEMA DE INTERFEROMETRÍA</span>
            </div>
            {project.opticalDiagramSvg && (
              <div
                className="bg-[#0b0d10] border border-[#1e293b] p-4 rounded-lg flex items-center justify-center overflow-x-auto"
                dangerouslySetInnerHTML={{ __html: project.opticalDiagramSvg }}
              />
            )}
            <div className="font-mono text-[11px] text-slate-400 text-center">
              FIGURA DE PRECISIÓN — Esquema funcional del interferómetro
              dinámico con espejo piezoeléctrico de compensación ocular.
            </div>
          </div>

          {/* Problem & Solution Breakdown */}
          <div className="bg-[#141822] border border-[#262c36] p-6 sm:p-8 rounded-xl space-y-6">
            <h2 className="text-xl font-medium text-slate-100 border-b border-[#262c36] pb-3">
              Planteamiento del Problema Científico
            </h2>
            <p className="text-slate-300 font-sans leading-relaxed text-base">
              {project.problemStatement}
            </p>

            <h2 className="text-xl font-medium text-slate-100 border-b border-[#262c36] pb-3 pt-2">
              Desarrollo Mecatrónico y Proceso Óptico
            </h2>
            <p className="text-slate-300 font-sans leading-relaxed text-base">
              {project.deviceProcessDescription}
            </p>
          </div>
        </div>

        {/* Right Col: Evidence, Limitations & Publications */}
        <div className="space-y-6">
          {/* Evidence Highlight */}
          <div className="bg-[#022c22]/80 border border-[#10b981]/50 p-6 rounded-xl space-y-3 font-mono text-xs">
            <div className="flex items-center gap-2 text-[#10b981] font-bold text-sm">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <span>EVIDENCIA Y RESULTADO</span>
            </div>
            <p className="text-slate-200 font-sans text-sm leading-relaxed">
              {project.evidenceSummary}
            </p>
          </div>

          {/* Boundary Conditions */}
          <div className="bg-[#141822] border border-[#262c36] p-6 rounded-xl space-y-4 font-mono text-xs">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>CONDICIONES LÍMITE</span>
            </div>
            <ul className="space-y-2 text-slate-300">
              {project.boundaryConditions.map((cond, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#38bdf8] font-bold">•</span>
                  <span>{cond}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Related Publications */}
          <div className="bg-[#141822] border border-[#262c36] p-6 rounded-xl space-y-4 font-mono text-xs">
            <div className="flex items-center gap-2 text-[#38bdf8] font-bold text-sm">
              <FileText className="w-4 h-4 shrink-0" />
              <span>PUBLICACIONES ASOCIADAS</span>
            </div>
            {relatedPublications.map((pub) => (
              <div
                key={pub.id}
                className="border-t border-[#262c36] pt-3 space-y-1"
              >
                <div className="text-slate-100 font-semibold">{pub.title}</div>
                <div className="text-slate-400 text-[11px] font-sans">
                  {pub.journalOrVenue} ({pub.year})
                </div>
                {pub.doi && (
                  <a
                    href={pub.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#38bdf8] hover:underline block"
                  >
                    [DOI: {pub.doi}]
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
