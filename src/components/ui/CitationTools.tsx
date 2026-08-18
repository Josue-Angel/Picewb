"use client";

import { useState } from "react";
import {
  Check,
  ExternalLink,
  FileCode,
  Quote,
} from "lucide-react";

import { Publication } from "@/domain/types/scientific-content";

export function CitationTools({ publication }: { publication: Publication }) {
  const [copiedFormat, setCopiedFormat] = useState<string | null>(null);

  const bibtex = `@article{${publication.id}_${publication.year},
  author = {${publication.authors.join(" and ")}},
  title = {${publication.title}},
  journal = {${publication.journalOrVenue}},
  year = {${publication.year}},
  doi = {${publication.doi ?? "10.1000/demo"}}
}`;

  const apa = `${publication.authors.join(", ")} (${publication.year}). ${publication.title}. ${publication.journalOrVenue}.${publication.doi ? ` https://doi.org/${publication.doi}` : ""}`;

  const copyToClipboard = (text: string, format: string) => {
    navigator.clipboard.writeText(text);
    setCopiedFormat(format);
    setTimeout(() => {
      setCopiedFormat(null);
    }, 2000);
  };

  return (
    <div className="flex items-center gap-2 flex-wrap font-mono text-xs">
      <button
        onClick={() => copyToClipboard(bibtex, "bibtex")}
        className={`px-3 py-1.5 rounded-md border flex items-center gap-1.5 transition-all ${
          copiedFormat === "bibtex"
            ? "bg-emerald-950/80 border-emerald-500 text-emerald-300"
            : "bg-paper-deep border-line text-ink-muted hover:text-slate-100 hover:border-slate-600"
        }`}
        title="Copiar entrada BibTeX"
      >
        {copiedFormat === "bibtex" ? (
          <>
            <Check className="w-3.5 h-3.5 text-emerald-400" />
            <span>BibTeX Copiado</span>
          </>
        ) : (
          <>
            <FileCode className="w-3.5 h-3.5 text-sky-400" />
            <span>Copiar BibTeX</span>
          </>
        )}
      </button>

      <button
        onClick={() => copyToClipboard(apa, "apa")}
        className={`px-3 py-1.5 rounded-md border flex items-center gap-1.5 transition-all ${
          copiedFormat === "apa"
            ? "bg-emerald-950/80 border-emerald-500 text-emerald-300"
            : "bg-paper-deep border-line text-ink-muted hover:text-slate-100 hover:border-slate-600"
        }`}
        title="Copiar cita en formato APA"
      >
        {copiedFormat === "apa" ? (
          <>
            <Check className="w-3.5 h-3.5 text-emerald-400" />
            <span>Cita Copiada</span>
          </>
        ) : (
          <>
            <Quote className="w-3.5 h-3.5 text-amber-400" />
            <span>Cita APA</span>
          </>
        )}
      </button>

      {publication.externalUrl && (
        <a
          href={publication.externalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-3 py-1.5 rounded-md bg-paper-deep border border-line text-ink-muted hover:text-accent hover:border-accent flex items-center gap-1.5 transition-all"
        >
          <span>DOI Resolver</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      )}
    </div>
  );
}
