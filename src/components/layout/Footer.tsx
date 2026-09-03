import Link from "next/link";
import { ShieldCheck, Mail, Camera, Flame, GraduationCap } from "lucide-react";


export function Footer() {
  return (
    <footer className="border-t border-line bg-paper-deep text-ink-muted font-mono text-xs py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-slate-100 font-serif text-base font-medium">
            <Camera className="w-4 h-4 text-amber-400" />
            <span>Dr. Raúl Castro Ortega</span>
          </div>
          <p className="text-ink-muted text-xs font-sans leading-relaxed">
            Doctor en Optomecatrónica · Profesor Investigador de Tiempo Completo en la Universidad Politécnica de Tulancingo (UPT). Laboratorio de Visión por Computadora.
          </p>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-amber-950/40 border border-amber-500/40 text-amber-300 text-[10px]">
            <Flame className="w-3 h-3 text-amber-400" />
            <span>SPIE Photonics Europe 2026</span>
          </div>
        </div>

        <div>
          <div className="text-accent uppercase tracking-wider text-xs mb-3 font-semibold">
            Navegación
          </div>
          <ul className="space-y-2">
            <li>
              <Link href="/#proyecto-francia" className="hover:text-slate-200 transition-colors">
                SPIE Francia (Termografía)
              </Link>
            </li>
            <li>
              <Link href="/investigacion" className="hover:text-slate-200 transition-colors">
                Líneas de Investigación
              </Link>
            </li>
            <li>
              <Link href="/proyectos" className="hover:text-slate-200 transition-colors">
                Proyectos & Desarrollo
              </Link>
            </li>
            <li>
              <Link href="/#fotografia" className="hover:text-slate-200 transition-colors">
                Fotografía & Óptica
              </Link>
            </li>
            <li>
              <Link href="/fichas" className="hover:text-amber-300 transition-colors text-amber-400 font-bold">
                Exportar Fichas PDF
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <div className="text-accent uppercase tracking-wider text-xs mb-3 font-semibold">
            Afiliación & Acreditación
          </div>
          <ul className="space-y-2.5">
            <li className="flex items-center gap-2 text-ink-muted">
              <GraduationCap className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Universidad Politécnica de Tulancingo (UPT)</span>
            </li>
            <li className="flex items-center gap-2 text-ink-muted">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>SNII / CONAHCYT Investigador</span>
            </li>
            <li className="flex items-center gap-2 text-ink-muted">
              <Flame className="w-3.5 h-3.5 text-sky-400 shrink-0" />
              <span>Miembro SPIE (Optics & Photonics)</span>
            </li>
          </ul>
        </div>

        <div>
          <div className="text-accent uppercase tracking-wider text-xs mb-3 font-semibold">
            Contacto de Laboratorio
          </div>
          <a
            href="mailto:raul.castro@upt.edu.mx"
            className="flex items-center gap-1.5 text-slate-300 hover:text-accent mb-3 transition-colors"
          >
            <Mail className="w-3.5 h-3.5 text-amber-400" />
            <span>raul.castro@upt.edu.mx</span>
          </a>
          <p className="text-[11px] text-ink-faint font-sans leading-relaxed">
            Laboratorio de Visión por Computadora · Universidad Politécnica de Tulancingo. Calle Ingenierías #1, Huapalcalco, Tulancingo de Bravo, Hidalgo, México.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-ink-faint">
        <div>
          © {new Date().getFullYear()} Dr. Raúl Castro Ortega · Universidad Politécnica de Tulancingo (UPT).
        </div>
        <div className="flex items-center gap-4">
          <span>Doctor en Optomecatrónica</span>
          <span>·</span>
          <span>SPIE Member</span>
          <span>·</span>
          <span>SNII CONAHCYT</span>
        </div>
      </div>
    </footer>
  );
}
