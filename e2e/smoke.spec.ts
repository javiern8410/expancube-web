import { expect, test } from "@playwright/test";

test("home explains the offer and leads to the contact form", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: /trabajo que no debería hacer nadie/,
    }),
  ).toBeVisible();
  await page
    .getByRole("link", { name: "Pedir diagnóstico gratuito" })
    .first()
    .click();
  await expect(
    page.getByRole("heading", { name: "Cuéntanos qué os quita tiempo" }),
  ).toBeInViewport();
});

test("service buttons preselect the service in the form", async ({ page }) => {
  await page.goto("/");
  await page
    .getByRole("link", { name: "Quiero una herramienta a medida" })
    .click();
  await expect(
    page.getByRole("radio", { name: "Software a medida" }),
  ).toBeChecked();
});

test("contact form shows every validation error", async ({ page }) => {
  await page.goto("/#contacto");
  await page.waitForTimeout(2600);
  await page
    .getByRole("button", { name: "Enviar y pedir diagnóstico" })
    .click();
  await expect(
    page.getByText("Revisa los campos marcados, por favor."),
  ).toBeVisible();
  await expect(page.getByText("Dinos cómo te llamas.")).toBeVisible();
  await expect(
    page.getByText("Necesitamos tu permiso para responderte."),
  ).toBeVisible();
});

test("contact form stores a request", async ({ page }) => {
  await page.goto("/#contacto");
  await page.getByLabel("Nombre").fill("Ana García");
  await page.getByLabel("Email").fill(`e2e-${Date.now()}@example.com`);
  await page.getByLabel(/Empresa/).fill("Talleres Ana");
  await page.getByRole("radio", { name: "Automatizar tareas" }).check();
  await page
    .getByLabel("¿Qué tarea os quita más tiempo?")
    .fill("Pasamos a mano los pedidos del correo al programa de facturación.");
  await page.getByRole("checkbox").check();
  await page.waitForTimeout(2600);
  await page
    .getByRole("button", { name: "Enviar y pedir diagnóstico" })
    .click();
  await expect(
    page.getByRole("heading", { name: "Mensaje enviado" }),
  ).toBeVisible();
});

for (const [path, title] of [
  ["/aviso-legal", "Aviso legal"],
  ["/privacidad", "Política de privacidad"],
  ["/cookies", "Política de cookies"],
]) {
  test(`legal page ${path} is reachable from the footer`, async ({ page }) => {
    await page.goto("/");
    await page
      .getByRole("contentinfo")
      .getByRole("link", { name: title })
      .click();
    await expect(page).toHaveURL(new RegExp(`${path}$`));
    await expect(
      page.getByRole("heading", { level: 1, name: title }),
    ).toBeVisible();
  });
}

test("unknown pages show a helpful 404", async ({ page }) => {
  const response = await page.goto("/no-existe");
  expect(response?.status()).toBe(404);
  await expect(
    page.getByRole("link", { name: "Volver al inicio" }),
  ).toBeVisible();
});
