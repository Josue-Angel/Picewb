import Link from "next/link";
import { ProjectExplorer } from "@/components/ui/ProjectExplorer";
import { ArrowLeft } from "lucide-react";

export default function ProjectsPage() {
  return (
    <div className="space-y-10 py-6">
      {/* Breadcrumb Header */}
      <div className="border-b border-line pb-6 space-y-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-accent hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Volver al Inicio</span>
        </Link>
        <h1 className="font-serif text-3xl sm:text-5xl font-normal text-slate-100 tracking-tight">
          Atlas de Proyectos y Montajes Opto-Mecatrónicos
        </h1>
        <p className="text-ink-muted max-w-3xl text-sm sm:text-base font-sans">
          Expedientes completos de instrumentación física, metrología interferométrica sub-micrométrica y bancos de prueba experimental validados.
        </p>
      </div>

      {/* Interactive Projects Explorer & Comparator */}
      <ProjectExplorer showTitle={false} />
    </div>
  );
}

