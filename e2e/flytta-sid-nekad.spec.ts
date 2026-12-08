import type { Page } from "@playwright/test";
import type { Handlaggare, OperativUppgiftItem } from "../src/types";
import {
  expect,
  gotoAdmin,
  mockAdminApis,
  mockUppgift,
  test,
} from "./fixtures";

const nuvarande: Handlaggare = {
  handlaggarId: { typId: "HANDLAGGARE", varde: "h-1" },
  fornamn: "Anna",
  efternamn: "Andersson",
};

const utanSid: Handlaggare = {
  handlaggarId: { typId: "HANDLAGGARE", varde: "h-2" },
  fornamn: "Bertil",
  efternamn: "Berg",
};

const tilldeladUppgift: OperativUppgiftItem = {
  ...mockUppgift,
  status: "Tilldelad",
  handlaggarId: nuvarande.handlaggarId,
};

async function mockFlytt(page: Page, status: number): Promise<string[]> {
  const anrop: string[] = [];
  await page.route("**/admin/handlaggare", async (route) => {
    await route.fulfill({ json: { handlaggare: [nuvarande, utanSid] } });
  });
  await page.route("**/admin/tasks/*", async (route) => {
    anrop.push(route.request().method());
    await route.fulfill({ status, json: {} });
  });
  return anrop;
}

async function flyttaTill(page: Page, handlaggare: Handlaggare): Promise<void> {
  await page.getByRole("button", { name: "Flytta till handläggare" }).click();
  await page
    .getByLabel("Handläggare")
    .selectOption({ label: `${handlaggare.fornamn} ${handlaggare.efternamn}` });
  await page.getByRole("button", { name: "Flytta", exact: true }).click();
}

test.describe("flytt som nekas på grund av SID", () => {
  test("visar en modal som förklarar varför och lämnar uppgiften orörd", async ({
    page,
  }) => {
    await mockAdminApis(page, [tilldeladUppgift]);
    const anrop = await mockFlytt(page, 403);
    await gotoAdmin(page);
    await expect(page.getByText("Anna Andersson")).toBeVisible();

    await flyttaTill(page, utanSid);

    const modal = page.getByRole("dialog");
    await expect(
      modal.getByRole("heading", { name: "Flytten kunde inte genomföras" }),
    ).toBeVisible();
    await expect(modal).toContainText("Uppgiften är SID-märkt");
    await expect(modal).toContainText(
      "den valda handläggaren saknar SID-behörighet",
    );
    expect(anrop).toEqual(["PATCH"]);

    await modal.getByRole("button", { name: "OK" }).click();

    await expect(page.getByRole("dialog")).toBeHidden();
    await expect(page.getByText("Anna Andersson")).toBeVisible();
    await expect(page.getByText("Bertil Berg")).toBeHidden();
    await expect(page.getByText("Kunde inte flytta uppgift")).toBeHidden();
    await expect(page.getByText("Uppgiften är SID-märkt")).toBeHidden();
  });

  test("visar andra flyttfel som text ovanför tabellen, utan modal", async ({
    page,
  }) => {
    await mockAdminApis(page, [tilldeladUppgift]);
    await mockFlytt(page, 500);
    await gotoAdmin(page);

    await flyttaTill(page, utanSid);

    await expect(page.getByText("Kunde inte flytta uppgift")).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Flytten kunde inte genomföras" }),
    ).toBeHidden();
    await expect(page.getByText("Anna Andersson")).toBeVisible();
  });
});
