import { expect, test } from "@playwright/test";

test("ingresa a Google y verifica la URL", async ({ page }) => {
  await page.goto("https://www.google.com/");

  await expect(page).toHaveURL("https://www.google.com/");
});