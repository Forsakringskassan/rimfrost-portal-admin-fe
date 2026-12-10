import type { Page } from "@playwright/test";
import { expect, mockAdminApis, mockUppgift, test } from "./fixtures";

/** Kort tidsgräns via runtime-config.js, så testet inte behöver vänta 15 s. */
async function sattTidsgrans(page: Page, ms: number): Promise<void> {
  await page.route("**/runtime-config.js", async (route) => {
    await route.fulfill({
      contentType: "application/javascript",
      body: `window.__PORTAL_ADMIN_FE_ENV__ = { RUNTIME_REQUEST_TIMEOUT_MS: ${ms} };`,
    });
  });
}

test.describe("uppgiftslistan när BFF:en inte svarar", () => {
  test("ger upp efter tidsgränsen, visar fel och kan försöka igen", async ({
    page,
  }) => {
    await sattTidsgrans(page, 1000);
    await page.route("**/admin/tasks", () => {
      // svarar aldrig, som när klustret hänger
    });
    await page.route("**/admin/handlaggare", async (route) => {
      await route.fulfill({ status: 502, json: {} });
    });

    await page.goto("/");

    await expect(
      page.getByText("Det tog för lång tid att få svar från OUL."),
    ).toBeVisible({ timeout: 10_000 });
    const forsokIgen = page.getByRole("button", { name: "Försök igen" });
    await expect(forsokIgen).toBeVisible();

    await page.unroute("**/admin/tasks");
    await page.unroute("**/admin/handlaggare");
    await mockAdminApis(page, [
      { ...mockUppgift, handlaggarId: { typId: "HANDLAGGARE", varde: "h-1" } },
    ]);
    await page.route("**/admin/handlaggare", async (route) => {
      await route.fulfill({
        json: {
          handlaggare: [
            {
              handlaggarId: { typId: "HANDLAGGARE", varde: "h-1" },
              fornamn: "Anna",
              efternamn: "Andersson",
            },
          ],
        },
      });
    });
    await forsokIgen.click();

    await expect(page.getByText("RTF_MANUELL")).toBeVisible();
    await expect(page.getByText("Anna Andersson")).toBeVisible();
    await expect(
      page.getByText("Det tog för lång tid att få svar från OUL."),
    ).toBeHidden();
    await expect(forsokIgen).toBeHidden();
  });

  test("visar fel och Försök igen när BFF:en svarar med fel", async ({
    page,
  }) => {
    await page.route("**/admin/tasks", async (route) => {
      await route.fulfill({
        status: 502,
        json: { error: "OUL går inte att nå" },
      });
    });

    await page.goto("/");

    await expect(
      page.getByText("Kunde inte hämta uppgifter från OUL."),
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Försök igen" }),
    ).toBeVisible();
  });
});
