import { expect, test } from "@playwright/test";

test("carga la página DEMO y navega al bloque de verificación", async ({
  page,
}) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", { name: "Base técnica reproducible" }),
  ).toBeVisible();
  await expect(page.getByText("DEMO · Fase 1")).toBeVisible();

  await page.getByRole("link", { name: "Verificación" }).click();
  await expect(page).toHaveURL(/#verificacion$/);
  await expect(
    page.getByRole("heading", { name: "Comprobaciones visibles" }),
  ).toBeVisible();
});
