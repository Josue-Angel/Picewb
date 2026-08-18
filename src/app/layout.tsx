import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DM_Sans, JetBrains_Mono, Source_Serif_4 } from "next/font/google";

import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  display: "swap",
  weight: ["400", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Cuaderno Óptico — Plataforma Científica",
    template: "%s · Cuaderno Óptico",
  },
  description:
    "Plataforma de evidencia científica en opto-mecatrónica, procesamiento de imágenes e inteligencia artificial médica.",
  openGraph: {
    title: "Cuaderno Óptico — Plataforma Científica",
    description:
      "Investigación, proyectos, modelos de IA y publicaciones en opto-mecatrónica e IA médica.",
    type: "website",
    locale: "es_ES",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="es"
      className={`${dmSans.variable} ${sourceSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
