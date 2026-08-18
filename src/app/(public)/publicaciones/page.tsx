import Link from "next/link";
import { DEMO_PUBLICATIONS } from "@/domain/data/demo-content";
import { CitationTools } from "@/components/ui/CitationTools";
import { ArrowLeft } from "lucide-react";


export default function PublicationsPage() {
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
          Columna Bibliográfica & Producción Científica
        </h1>
        <p className="text-ink-muted max-w-3xl text-sm sm:text-base font-sans">
          Registro cronológico de artículos científicos indexados (JCR Q1), patentes de invención y actas de congresos internacionales con identificadores DOI verificables.
        </p>
      </div>

      {/* Publications Stream */}
      <div className="space-y-6">
        {DEMO_PUBLICATIONS.map((pub) => (
          <div
            key={pub.id}
            className="editorial-card p-6 sm:p-8 flex flex-col md:flex-row gap-6 items-start hover:border-accent/60 transition-all"
          >
            <div className="font-mono text-xl sm:text-2xl font-bold text-accent bg-paper-deep px-4 py-2.5 rounded-xl border border-line shrink-0 text-center min-w-[80px]">
              {pub.year}
            </div>

            <div className="space-y-3 flex-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="badge-warm uppercase">
                  {pub.category}
                </span>
                <span className="font-mono text-[11px] text-ink-muted">
                  REGISTRO REVISADO POR PARES
                </span>
              </div>

              <h2 className="font-serif text-xl sm:text-2xl font-medium text-slate-100 leading-snug">
                {pub.title}
              </h2>

              <p className="text-sm text-slate-300 font-sans leading-relaxed">
                {pub.authors.join(", ")} —{" "}
                <em className="text-slate-100 font-medium">{pub.journalOrVenue}</em>
              </p>

              <div className="pt-3 border-t border-line-subtle">
                <CitationTools publication={pub} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

