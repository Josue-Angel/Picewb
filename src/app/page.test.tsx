import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import TechnicalVerificationPage from "./page";

describe("página de verificación técnica", () => {
  it("identifica el contenido como DEMO y ofrece navegación accesible", () => {
    render(<TechnicalVerificationPage />);

    expect(
      screen.getByRole("heading", {
        name: "Base técnica reproducible",
        level: 1,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(/DEMO/)).toBeInTheDocument();
    expect(
      screen.getByRole("navigation", { name: "Navegación técnica" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Verificación" })).toHaveAttribute(
      "href",
      "#verificacion",
    );
  });
});
