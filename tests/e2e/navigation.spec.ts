import { expect, test } from "@playwright/test";
const viewports = [
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1440, height: 900 },
];
for (const viewport of viewports) {
  test(`recorrido público sin desbordamiento a ${viewport.width}px`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.goto("/");
    await expect(
      page.getByRole("heading", { name: /Hacer visible la evidencia/i }),
    ).toBeVisible();
    await expect(page.getByText(/Contenido DEMO/).first()).toBeVisible();
    const link = page.getByRole("link", { name: "Investigaciones" });
    await link.focus();
    await expect(link).toBeFocused();
    await link.press("Enter");
    await expect(page).toHaveURL(/\/investigaciones$/);
    await page
      .getByRole("link", {
        name: /Investigación demostrativa de un sistema óptico/i,
      })
      .click();
    await expect(
      page.getByRole("heading", {
        name: /Investigación demostrativa de un sistema óptico/i,
      }),
    ).toBeVisible();
    expect(
      await page.evaluate(
        () =>
          document.documentElement.scrollWidth >
          document.documentElement.clientWidth,
      ),
    ).toBe(false);
  });
}
