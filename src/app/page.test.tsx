import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "./page";
describe("inicio público demostrativo", () => {
  it("presenta el recorrido y marca el contenido DEMO", () => {
    render(<Home />);
    expect(
      screen.getByRole("heading", {
        name: /Hacer visible la evidencia/i,
        level: 1,
      }),
    ).toBeInTheDocument();
    expect(screen.getAllByText(/DEMO/).length).toBeGreaterThan(0);
    expect(
      screen.getByRole("link", { name: /Abrir contacto profesional/i }),
    ).toHaveAttribute("href", "/contacto");
  });
});
