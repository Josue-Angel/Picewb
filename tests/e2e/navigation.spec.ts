import { expect, test } from "@playwright/test";

test("carga la página DEMO y navega al bloque de verificación", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("/");

  await expect(
    page.getByRole("heading", { name: "Base técnica reproducible" }),
  ).toBeVisible();
  await expect(page.getByText("DEMO · Fase 1")).toBeVisible();

  const navigationLink = page.getByRole("link", { name: "Verificación" });
  await navigationLink.focus();
  await expect(navigationLink).toBeFocused();
  await navigationLink.press("Enter");
  await expect(page).toHaveURL(/#verificacion$/);
  await expect(
    page.getByRole("heading", { name: "Comprobaciones visibles" }),
  ).toBeVisible();

  const hasHorizontalOverflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth >
      document.documentElement.clientWidth,
  );
  expect(hasHorizontalOverflow).toBe(false);
});
