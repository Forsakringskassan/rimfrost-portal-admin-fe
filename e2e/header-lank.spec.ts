import type { Page } from "@playwright/test";
import {
  expect,
  gotoAdmin,
  mockAdminApis,
  mockUppgift,
  test,
} from "./fixtures";

async function mockSorteringsordningar(page: Page): Promise<void> {
  await page.route("**/admin/sorteringsordning/aktiv", async (route) => {
    await route.fulfill({ status: 404 });
  });
  await page.route("**/admin/sorteringsordning?*", async (route) => {
    await route.fulfill({ json: { total: 0, items: [] } });
  });
}

test.describe('headerlänken "Rimfrost Admin"', () => {
  test("tar användaren från sorteringsordningar till listan med operativa uppgifter", async ({
    page,
  }) => {
    await mockAdminApis(page, [mockUppgift]);
    await mockSorteringsordningar(page);
    await gotoAdmin(page);

    await page.getByRole("menuitem", { name: "Sorteringsordningar" }).click();
    await expect(page).toHaveURL(/\/sorteringsordningar$/);
    await expect(page.getByText("RTF_MANUELL")).toBeHidden();

    await page.getByRole("link", { name: "Rimfrost Admin" }).click();

    await expect(page).toHaveURL(/\/operativa-uppgifter$/);
    await expect(
      page.getByRole("heading", { name: "Operativa uppgifter", level: 1 }),
    ).toBeVisible();
    await expect(page.getByText("RTF_MANUELL")).toBeVisible();
  });

  test("hämtar om listan när man redan står på den", async ({ page }) => {
    let anrop = 0;
    await page.route("**/admin/tasks", async (route) => {
      anrop += 1;
      const uppgift =
        anrop === 1 ? mockUppgift : { ...mockUppgift, regel: "NY_REGEL" };
      // eslint-disable-next-line camelcase -- API uses snake_case
      await route.fulfill({ json: { operativa_uppgifter: [uppgift] } });
    });
    await gotoAdmin(page);
    await expect(page.getByText("RTF_MANUELL")).toBeVisible();

    const omhamtning = page.waitForResponse("**/admin/tasks");
    await page.getByRole("link", { name: "Rimfrost Admin" }).click();
    await omhamtning;

    await expect(page).toHaveURL(/\/operativa-uppgifter$/);
    await expect(page.getByText("NY_REGEL")).toBeVisible();
    await expect(page.getByText("RTF_MANUELL")).toBeHidden();
  });

  test("har pekare och synlig fokusmarkering", async ({ page }) => {
    await mockAdminApis(page);
    await gotoAdmin(page);

    const lank = page.getByRole("link", { name: "Rimfrost Admin" });
    await expect(lank).toHaveCSS("cursor", "pointer");

    await lank.focus();
    await page.keyboard.press("Shift+Tab");
    await page.keyboard.press("Tab");
    await expect(lank).toBeFocused();
    await expect(lank).toHaveCSS("outline-style", "solid");
    await expect(lank).toHaveCSS("outline-width", "2px");
  });
});
