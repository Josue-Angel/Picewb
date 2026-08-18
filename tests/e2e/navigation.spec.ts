import { expect, test } from "@playwright/test";

test("carga la página del Cuaderno Óptico y navega entre secciones", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("/");

  await expect(
    page.getByRole("heading", { name: /Metrología Óptica.*Procesamiento de Imágenes/i }),
  ).toBeVisible();
  await expect(
    page.getByText(/PLATAFORMA CIENTÍFICA & MÉDICA · ROTULADA DEMO/i),
  ).toBeVisible();


  const navigationLink = page.getByRole("link", { name: "Líneas" });
  await navigationLink.focus();
  await expect(navigationLink).toBeFocused();
  await navigationLink.press("Enter");
  await expect(page).toHaveURL(/\/investigacion$/);
  await expect(
    page.getByRole("heading", {
      name: /Líneas de Investigación y Metodología Óptica/i,
    }),
  ).toBeVisible();

  const hasHorizontalOverflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth >
      document.documentElement.clientWidth,
  );
  expect(hasHorizontalOverflow).toBe(false);
});
