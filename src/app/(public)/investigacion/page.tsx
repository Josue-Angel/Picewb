import Link from "next/link";
import { DEMO_RESEARCH_AREAS } from "@/domain/data/demo-content";
import { Microscope, ArrowLeft, ArrowRight, Activity, Cpu, CheckCircle2 } from "lucide-react";


export default function ResearchAreasPage() {
  return (
    <div className="space-y-12 py-6">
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
          Líneas de Investigación y Metodología Óptica
        </h1>
        <p className="text-ink-muted max-w-3xl text-sm sm:text-base font-sans">
          Líneas científicas lideradas por el Dr. Raúl Castro Ortega en la Universidad Politécnica de Tulancingo (UPT): termografía dinámica con redes de atención, biometría vascular, análisis fractal y optomecatrónica.
        </p>
      </div>

      {/* Areas Detailed List */}
      <div className="space-y-10">
        {DEMO_RESEARCH_AREAS.map((area, idx) => (
          <div
            key={area.id}
            id={area.slug}
            className="editorial-card p-6 sm:p-8 space-y-6 hover:border-accent/60 transition-all"
          >
            <div className="flex flex-wrap justify-between items-start gap-4">
              <div className="flex items-center gap-2 font-mono text-xs text-accent bg-paper-deep px-3 py-1.5 rounded-lg border border-line">
                {idx === 0 && <Microscope className="w-4 h-4 text-accent" />}
                {idx === 1 && <Activity className="w-4 h-4 text-emerald-400" />}
                {idx === 2 && <Cpu className="w-4 h-4 text-sky-400" />}
                <span>LÍNEA DE INVESTIGACIÓN 0{idx + 1}</span>
              </div>
              <span className="badge-warm">
                CONTENIDO VALIDADO
              </span>
            </div>

            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-slate-100 mb-3">
                {area.title}
              </h2>
              <div className="p-4 bg-paper-deep border-l-4 border-l-accent rounded-r-lg text-slate-200 font-serif text-base sm:text-lg italic leading-relaxed">
                &quot;{area.coreQuestion}&quot;
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-slate-300">
              <div className="p-4 rounded-xl bg-paper-deep border border-line-subtle space-y-2">
                <h3 className="font-mono text-xs uppercase text-accent font-bold">
                  Resumen de la Línea:
                </h3>
                <p className="leading-relaxed font-sans text-xs text-slate-300">{area.summary}</p>
              </div>

              <div className="p-4 rounded-xl bg-paper-deep border border-line-subtle space-y-2">
                <h3 className="font-mono text-xs uppercase text-emerald-400 font-bold">
                  Metodología Implementada:
                </h3>
                <p className="leading-relaxed font-sans text-xs text-slate-300">{area.methodology}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-line flex flex-wrap justify-between items-center text-xs font-mono text-ink-muted gap-4">
              <div className="flex items-center gap-2 text-emerald-400">
                <CheckCircle2 className="w-4 h-4" />
                <span>{area.evidenceReference}</span>
              </div>
              <Link
                href="/proyectos"
                className="text-accent hover:underline flex items-center gap-1 font-bold"
              >
                <span>Ver Proyectos Relacionados</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

