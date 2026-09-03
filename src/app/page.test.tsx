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
    motion: new Proxy(
      {},
      {
        get: (_target, prop: string) => createEl(prop),
      },
    ),
    AnimatePresence: ({ children }: { children: React.ReactNode }) => children,
    useReducedMotion: () => false,
  };
});



import HomePage from "@/app/(public)/page";

describe("Portafolio Científico y Digital del Dr. Raúl Castro Ortega", () => {
  it("renderiza el titular principal del Dr. Raúl Castro Ortega", () => {
    render(<HomePage />);

    expect(
      screen.getByRole("heading", {
        name: /Dr\. Raúl Castro Ortega/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getAllByText(
        /SPIE Photonics Europe · Estrasburgo, Francia/i,
      )[0],
    ).toBeInTheDocument();
  });

  it("renderiza la sección de termografía mamaria, fotografía y líneas de investigación", () => {
    render(<HomePage />);

    expect(
      screen.getAllByText(/Termografía Dinámica & Detección Temprana/i)[0],
    ).toBeInTheDocument();
    expect(
      screen.getAllByText(/Fotografía & Fenómenos Ópticos/i)[0],
    ).toBeInTheDocument();
    expect(
      screen.getAllByText(/Pilares de Investigación Científica/i)[0],
    ).toBeInTheDocument();
  });
});


