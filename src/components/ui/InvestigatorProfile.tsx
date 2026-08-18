import {
  Building2,
  Mail,
  Microscope,
  ShieldCheck,
  GraduationCap,
} from "lucide-react";

import { DEMO_INSTITUTIONS } from "@/domain/data/demo-content";

export function InvestigatorProfile() {
  return (
    <section className="editorial-card p-6 sm:p-10 relative overflow-hidden space-y-8">
      {/* Decorative subtle ambient light */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header section with human credentials */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-line pb-8">
        <div className="flex items-start gap-5">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 border border-accent/30 flex items-center justify-center text-accent shrink-0 shadow-lg">
            <GraduationCap className="w-8 h-8 sm:w-10 sm:h-10 text-sky-400" />
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="badge-warm">INVESTIGADOR PRINCIPAL</span>
              <span className="font-mono text-xs text-ink-muted">ORCID: 0009-0004-DEMO-2026</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl text-slate-100 font-medium">
              Laboratorio de Óptica Biomédica e Inteligencia Artificial
            </h2>
            <p className="font-sans text-sm text-ink-muted">
              Caracterización óptica sub-micrométrica de tejidos biológicos · Modelos de IA informados físicamente (PINNs)
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="mailto:contacto.laboratorio@demo-investigador.org"
            className="px-4 py-2.5 rounded-lg bg-paper-deep border border-line hover:border-accent text-slate-200 font-mono text-xs flex items-center gap-2 transition-all hover:text-accent shadow-sm"
          >
            <Mail className="w-4 h-4 text-accent" />
            <span>Contacto Profesional</span>
          </a>
        </div>
      </div>

      {/* Narrative Philosophy & Methodology */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Col 1 & 2: Statement of Human Research Purpose */}
        <div className="lg:col-span-2 space-y-5">
          <div className="section-label">Filosofía Experimental & Clínica</div>
          <h3 className="font-serif text-xl sm:text-2xl text-slate-100 leading-snug font-normal">
            «La física de la luz antes que la caja negra: modelos de diagnóstico clínico donde cada predicción es trazable a una longitud de onda comprobada.»
          </h3>
          <div className="space-y-3 font-sans text-sm text-slate-300 leading-relaxed">
            <p>
              El laboratorio se enfoca en resolver el dilema fundamental del diagnóstico oftalmológico y tisular: cómo obtener precisión de nivel nanométrico sin alterar ni destruir la estructura biológica viva.
            </p>
            <p className="text-ink-muted">
              Combinamos instrumentación opto-mecánica de bucle cerrado (interferometría de speckle con retroalimentación piezoeléctrica síncrona a 1 kHz) con redes neuronales guiadas por las ecuaciones de propagación electromagnética (PINNs). Esto garantiza que la IA no invente datos ni alucine bordes inexistentes en la córnea o la retina.
            </p>
          </div>

          {/* Core Scientific Tenets */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-lg bg-paper-deep border border-line-subtle space-y-1.5">
              <div className="flex items-center gap-2 font-mono text-xs text-sky-400 font-bold">
                <ShieldCheck className="w-4 h-4" />
                <span>Supervisión Humana Permanente</span>
              </div>
              <p className="font-sans text-xs text-ink-muted">
                Ninguna transición clínica o publicación se genera autónomamente sin validación y firma del investigador.
              </p>
            </div>
            <div className="p-4 rounded-lg bg-paper-deep border border-line-subtle space-y-1.5">
              <div className="flex items-center gap-2 font-mono text-xs text-emerald-400 font-bold">
                <Microscope className="w-4 h-4" />
                <span>Metrología Cuantitativa</span>
              </div>
              <p className="font-sans text-xs text-ink-muted">
                Límites de incertidumbre explícitos expresados en fracciones de longitud de onda (λ) y micras físicas.
              </p>
            </div>
          </div>
        </div>

        {/* Col 3: Academic Affiliations & Metrics */}
        <div className="space-y-6 bg-paper-deep/60 p-6 rounded-xl border border-line">
          <div className="section-label">Afiliaciones & Trayectoria</div>
          
          <div className="space-y-4">
            {DEMO_INSTITUTIONS.map((inst) => (
              <div key={inst.id} className="space-y-1 border-b border-line-subtle pb-3 last:border-0 last:pb-0">
                <div className="flex items-center gap-2 font-sans font-medium text-xs text-slate-200">
                  <Building2 className="w-3.5 h-3.5 text-accent shrink-0" />
                  <span>{inst.name}</span>
                </div>
                <div className="font-mono text-[11px] text-ink-muted pl-5">
                  {inst.role} · {inst.startDate} - {inst.endDate ?? "Actual"}
                </div>
                <div className="font-mono text-[10px] text-ink-faint pl-5">
                  Ubicación: {inst.location}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Quantitative Facts */}
          <div className="pt-2 border-t border-line-subtle space-y-3 font-mono text-xs">
            <div className="flex justify-between items-center text-ink-muted">
              <span>Resolución Axial:</span>
              <span className="text-slate-100 font-bold">Sub-micrométrica (0.1 µm)</span>
            </div>
            <div className="flex justify-between items-center text-ink-muted">
              <span>Longitud de Onda Base:</span>
              <span className="text-slate-100 font-bold">632.8 nm (He-Ne / Diodo)</span>
            </div>
            <div className="flex justify-between items-center text-ink-muted">
              <span>Fidelidad de Modelo DICE:</span>
              <span className="text-emerald-400 font-bold">0.948 (N=450 B-scans)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
