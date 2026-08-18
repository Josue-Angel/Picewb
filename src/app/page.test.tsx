import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

// Mock next/navigation for Navbar (client component)
vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

// Mock BiomedicalOpticsLab to avoid JSDOM canvas getContext warnings
vi.mock("@/components/ui/BiomedicalOpticsLab", () => ({
  BiomedicalOpticsLab: () => (
    <div data-testid="biomedical-optics-lab">
      Laboratorio Experimental de Metrología Óptica (mock)
    </div>
  ),
}));

// Mock framer-motion to avoid JSDOM animation issues
vi.mock("framer-motion", () => {
  function createEl(tag: string) {
    function MotionEl(props: Record<string, unknown>) {
      const {
        children,
        whileInView,
        initial,
        animate,
        transition,
        viewport,
        ...rest
      } = props;
      return React.createElement(tag, rest, children as React.ReactNode);
    }
    MotionEl.displayName = `motion.${tag}`;
    return MotionEl;
  }
  return {
    motion: {
      h1: createEl("h1"),
      p: createEl("p"),
      div: createEl("div"),
      circle: createEl("circle"),
      path: createEl("path"),
    },
    AnimatePresence: ({ children }: { children: React.ReactNode }) => children,
    useReducedMotion: () => false,
  };
});


import HomePage from "@/app/(public)/page";

describe("Página de Inicio del Cuaderno Óptico Científico", () => {
  it("renderiza el titular principal y la etiqueta DEMO", () => {
    render(<HomePage />);

    expect(
      screen.getByRole("heading", {
        name: /Metrología Óptica.*Procesamiento de Imágenes/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getAllByText(
        /PLATAFORMA CIENTÍFICA & MÉDICA · ROTULADA DEMO/i,
      )[0],
    ).toBeInTheDocument();
  });

  it("renderiza las secciones de investigación, modelos de IA y publicaciones", () => {
    render(<HomePage />);

    expect(
      screen.getAllByText(/Opto-mecatrónica y Metrología Óptica/i)[0],
    ).toBeInTheDocument();
    expect(screen.getAllByText(/OCT-Boundary-PINN/i)[0]).toBeInTheDocument();
    expect(
      screen.getAllByText(/Dynamic Speckle Interferometry for Sub-Micron/i)[0],
    ).toBeInTheDocument();
  });
});

