"use client";

import { motion } from "framer-motion";
import { Microscope, Cpu, BookOpen, Sparkles } from "lucide-react";

interface ResearchCardPreviewProps {
  data: Record<string, unknown>;
  taskId: string;
}

function getIcon(taskId: string) {
  if (taskId.includes("modelo")) return Cpu;
  if (taskId.includes("evidencia")) return BookOpen;
  return Microscope;
}

function formatField(key: string): string {
  return key
    .replace(/([A-Z])/g, " $1")
    .replace(/_/g, " ")
    .replace(/^\w/, (c) => c.toUpperCase())
    .trim();
}

export function ResearchCardPreview({
  data,
  taskId,
}: ResearchCardPreviewProps) {
  const Icon = getIcon(taskId);
  const entries = Object.entries(data).filter(
    ([, v]) => v !== null && v !== undefined && v !== "",
  );

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-xl border border-line bg-paper-raised tech-border"
    >
      {/* Header strip */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-line bg-paper-deep">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded bg-[#1e293b] border border-accent/40 flex items-center justify-center">
            <Icon className="w-3.5 h-3.5 text-accent" />
          </div>
          <span className="font-mono text-xs text-accent uppercase tracking-wider font-bold">
            Tarjeta Editorial Generada
          </span>
        </div>
        <div className="flex items-center gap-1 font-mono text-[10px] text-accent-em">
          <Sparkles className="w-3 h-3" />
          <span>IA · REVISIÓN PENDIENTE</span>
        </div>
      </div>

      {/* Card body */}
      <div className="p-5 space-y-4">
        {entries.map(([key, value], idx) => (
          <motion.div
            key={key}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.06 }}
            className="space-y-1"
          >
            <div className="font-mono text-[10px] text-muted uppercase tracking-wider">
              {formatField(key)}
            </div>
            <div className="text-sm text-ink font-sans leading-relaxed">
              {Array.isArray(value) ? (
                <ul className="list-disc list-inside space-y-0.5 text-muted">
                  {value.map((item, i) => (
                    <li key={i}>{String(item)}</li>
                  ))}
                </ul>
              ) : typeof value === "object" ? (
                <pre className="font-mono text-xs text-muted overflow-x-auto">
                  {JSON.stringify(value, null, 2)}
                </pre>
              ) : (
                String(value)
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Footer watermark */}
      <div className="px-5 py-2 border-t border-line bg-amber-950/30 font-mono text-[10px] text-amber-400">
        DEMO · Requiere aprobación humana antes de publicar
      </div>
    </motion.div>
  );
}
