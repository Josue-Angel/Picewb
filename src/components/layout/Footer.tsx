import Link from "next/link";
import { ShieldCheck, Mail, FileText, Microscope, GraduationCap } from "lucide-react";


export function Footer() {
  return (
    <footer className="border-t border-line bg-paper-deep text-ink-muted font-mono text-xs py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-slate-100 font-serif text-base font-medium">
            <Microscope className="w-4 h-4 text-accent" />
            <span>Laboratorio de Óptica & IA</span>
          </div>
          <p className="text-ink-muted text-xs font-sans leading-relaxed">
            Plataforma de presentación e investigación no invasiva en opto-mecatrónica, procesamiento digital de imágenes biomédicas y modelos PINN informados físicamente.
          </p>
          <div className="badge-warm text-[10px]">
            DEMO · DATOS ROTULADOS
          </div>
        </div>

        <div>
          <div className="text-accent uppercase tracking-wider text-xs mb-3 font-semibold">
            Navegación
          </div>
          <ul className="space-y-2">
            <li>
              <Link href="/investigacion" className="hover:text-slate-200 transition-colors">
                Líneas de Investigación
              </Link>
            </li>
            <li>
              <Link href="/proyectos" className="hover:text-slate-200 transition-colors">
                Atlas de Proyectos
              </Link>
            </li>
            <li>
              <Link href="/modelos" className="hover:text-slate-200 transition-colors">
                Modelos de IA (PINNs)
              </Link>
            </li>
            <li>
              <Link href="/publicaciones" className="hover:text-slate-200 transition-colors">
                Columna Bibliográfica
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <div className="text-accent uppercase tracking-wider text-xs mb-3 font-semibold">
            Gobernanza & Métodos
          </div>
          <ul className="space-y-2.5">
            <li className="flex items-center gap-2 text-ink-muted">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>Validación y Firma Humana</span>
            </li>
            <li className="flex items-center gap-2 text-ink-muted">
              <GraduationCap className="w-3.5 h-3.5 text-sky-400 shrink-0" />
              <span>Metrología Sub-micrométrica</span>
            </li>
            <li className="flex items-center gap-2 text-ink-muted">
              <FileText className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Trazabilidad de Citas & DOI</span>
            </li>
          </ul>
        </div>

        <div>
          <div className="text-accent uppercase tracking-wider text-xs mb-3 font-semibold">
            Contacto de Laboratorio
          </div>
          <a
            href="mailto:contacto.laboratorio@demo-investigador.org"
            className="flex items-center gap-1.5 text-slate-300 hover:text-accent mb-3 transition-colors"
          >
            <Mail className="w-3.5 h-3.5 text-accent" />
            <span>contacto.laboratorio@demo-investigador.org</span>
          </a>
          <p className="text-[11px] text-ink-faint font-sans leading-relaxed">
            Consultas sobre colaboraciones académicas, estancias de investigación y acceso a bancos de datos experimentales.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-line mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center text-[11px] text-ink-faint gap-3">
        <div>
          © 2026 Laboratorio de Óptica Biomédica e Inteligencia Artificial.
        </div>
        <div className="font-mono">
          Next.js 15 · TypeScript · Zod · Supabase / Firebase · Groq
        </div>
      </div>
    </footer>
  );
}
