import { expect, test } from "../fixtures/saucedemo.fixture";
import {
  SauceFooter,
  type SauceSocialNetwork,
} from "../../pages/saucedemo/sauceFooter";

const socialNetworks: SauceSocialNetwork[] = ["x", "facebook", "linkedin"];

test.describe(
  "SauceDemo - Enlaces de redes sociales",
  { tag: ["@saucedemo", "@social"] },
  () => {
    test("verifica los destinos de X, Facebook y LinkedIn", async ({
      page,
      authenticatedInventoryPage,
    }) => {
      await authenticatedInventoryPage.waitUntilLoaded();

      const sauceDemoUrl = page.url();
      const sauceFooter = new SauceFooter(page);

      // Comprueba cada href; si se abre un popup lo valida y lo cierra,
      // y si navega en la misma pestaña vuelve a la página de SauceDemo.
      for (const network of socialNetworks) {
        const link = sauceFooter.getSocialLink(network);
        const expectedDestination =
          sauceFooter.getExpectedDestination(network);

        await test.step(`Verifica el enlace de ${network}`, async () => {
          await expect(link).toBeVisible();
          await expect(link).toHaveAttribute("href", expectedDestination);

          const opensNewTab = (await link.getAttribute("target")) === "_blank";

          if (opensNewTab) {
            const popupPromise = page.waitForEvent("popup");
            await link.click();
            const popup = await popupPromise;

            await expect(popup).toHaveURL(new RegExp("^https?://"));
            await popup.close();
            await expect(page).toHaveURL(sauceDemoUrl);
            return;
          }

          await link.click();
          await page.goto(sauceDemoUrl);
          await expect(page).toHaveURL(sauceDemoUrl);
        });
      }
    });
  },
);
