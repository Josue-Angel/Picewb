"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Microscope, Sparkles } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/investigacion", label: "Líneas" },
  { href: "/proyectos", label: "Proyectos" },
  { href: "/modelos", label: "Modelos PINN" },
  { href: "/publicaciones", label: "Publicaciones" },
  { href: "/admin", label: "Asistente IA", highlight: true },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-paper/95 backdrop-blur-md border-b border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand logo with prestigious laboratory feel */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-lg bg-paper-deep border border-accent/40 flex items-center justify-center text-accent group-hover:border-accent transition-colors shadow-sm">
            <Microscope className="w-4 h-4" />
          </div>
          <div>
            <div className="font-serif text-sm text-slate-100 font-medium tracking-tight">
              Laboratorio de Óptica <span className="text-accent">&</span> IA Médica
            </div>
            <div className="text-[10px] text-ink-muted font-mono tracking-wider">
              PLATAFORMA CIENTÍFICA EXPERIMENTAL
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1 font-mono text-xs tracking-wider">
          {NAV_LINKS.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.href !== "/" && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-3.5 py-1.5 rounded-lg transition-colors ${
                  isActive
                    ? "text-accent font-bold bg-paper-deep border border-accent/30"
                    : link.highlight
                      ? "text-emerald-400 hover:text-emerald-300 hover:bg-emerald-950/20"
                      : "text-ink-muted hover:text-slate-100 hover:bg-paper-deep/50"
                }`}
              >
                <span className="relative z-10 flex items-center gap-1.5">
                  {link.highlight && (
                    <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                  )}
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

