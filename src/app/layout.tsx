import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import "./globals.css";
export const metadata: Metadata = {
  title: {
    default: "Picewb — Archivo científico DEMO",
    template: "%s — Picewb",
  },
  description:
    "Primera superficie pública demostrativa. Sin datos reales del investigador.",
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
