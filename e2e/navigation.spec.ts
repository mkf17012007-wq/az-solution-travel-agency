import { expect, test } from "@playwright/test";

test("la page d'accueil affiche le titre principal", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page).toHaveTitle(/AZ Solution/i);
});

test("le bouton Prendre contact mène à la page contact", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: /prendre contact/i }).first().click();
  await expect(page).toHaveURL(/\/contact$/);
  await expect(
    page.getByRole("heading", { level: 1, name: /parlons de votre projet/i })
  ).toBeVisible();
});

test("la fiche d'évaluation s'ouvre depuis la page contact", async ({ page }) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: /évaluer ma demande/i }).first().click();

  const dialog = page.getByRole("dialog", {
    name: /parlons de votre projet/i
  });
  await expect(dialog).toBeVisible();
  await expect(dialog.locator('input[name="name"]')).toBeVisible();
  await expect(
    dialog.getByRole("button", { name: /envoyer ma demande/i })
  ).toBeVisible();
});
