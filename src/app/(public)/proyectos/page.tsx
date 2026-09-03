import Link from "next/link";
import { ProjectDossierExplorer } from "@/components/ui/ProjectDossierExplorer";
import { ArrowLeft, FileText } from "lucide-react";

export default function ProjectsPage() {
  return (
    <div className="space-y-10 py-6">
      {/* Breadcrumb Header */}
      <div className="border-b border-line pb-6 space-y-4">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-accent hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Volver al Inicio</span>
          </Link>

          <Link
            href="/fichas"
            className="inline-flex items-center gap-2 font-mono text-xs text-amber-400 hover:text-amber-300 font-bold"
          >
            <FileText className="w-4 h-4" />
            <span>Generador de Fichas PDF</span>
          </Link>
        </div>

        <h1 className="font-serif text-3xl sm:text-5xl font-normal text-slate-100 tracking-tight">
          Atlas de Proyectos & Desarrollo Tecnológico
        </h1>
        <p className="text-ink-muted max-w-3xl text-sm sm:text-base font-sans">
          Expedientes de investigación del Dr. Raúl Castro Ortega en la Universidad Politécnica de Tulancingo (UPT): termografía dinámica con redes de atención presentada en SPIE Europa (Francia), biometría vascular infrarroja y análisis fractal satelital.
        </p>
      </div>

      {/* Interactive Projects Explorer */}
      <ProjectDossierExplorer />
    </div>
  );
}


