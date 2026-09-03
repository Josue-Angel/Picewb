"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Camera, FileText, Flame } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/#proyecto-francia", label: "SPIE Francia", badge: true },
  { href: "/investigacion", label: "Líneas de Investigación" },
  { href: "/proyectos", label: "Proyectos" },
  { href: "/#fotografia", label: "Fotografía & Óptica" },
  { href: "/publicaciones", label: "Publicaciones" },
  { href: "/#trayectoria", label: "Trayectoria" },
  { href: "/fichas", label: "Exportar Fichas PDF", highlight: true },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-paper/95 backdrop-blur-md border-b border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand logo with prestigious scientific & artistic identity */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-lg bg-paper-deep border border-amber-500/40 flex items-center justify-center text-amber-400 group-hover:border-amber-300 transition-colors shadow-sm">
            <Camera className="w-4 h-4" />
          </div>
          <div>
            <div className="font-serif text-sm text-slate-100 font-medium tracking-tight group-hover:text-accent transition-colors">
              Dr. Raúl Castro Ortega
            </div>
            <div className="text-[10px] text-ink-muted font-mono tracking-wider">
              OPTOMECATRÓNICA · UPT / SPIE
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1 font-mono text-xs tracking-wider">
          {NAV_LINKS.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.href !== "/" && !link.href.includes("#") && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-3 py-1.5 rounded-lg transition-colors ${
                  isActive
                    ? "text-accent font-bold bg-paper-deep border border-accent/30"
                    : link.highlight
                      ? "bg-amber-500 text-slate-950 font-bold hover:bg-amber-400 shadow-sm shadow-amber-500/20"
                      : link.badge
                      ? "text-amber-300 hover:text-amber-200 hover:bg-amber-950/30 font-semibold"
                      : "text-ink-muted hover:text-slate-100 hover:bg-paper-deep/50"
                }`}
              >
                <span className="relative z-10 flex items-center gap-1.5">
                  {link.highlight && <FileText className="w-3.5 h-3.5" />}
                  {link.badge && <Flame className="w-3 h-3 text-amber-400" />}
                  {link.label}
                </span>
              </Link>
            );
          })}
        </nav>


        {/* Mobile menu trigger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 text-ink-muted hover:text-slate-100"
          aria-label="Abrir menú"
        >
          {mobileOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-b border-line bg-paper-raised px-4 py-4 space-y-2 font-mono text-sm"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2 rounded-lg text-slate-300 hover:bg-paper-deep hover:text-accent"
              >
                {link.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

