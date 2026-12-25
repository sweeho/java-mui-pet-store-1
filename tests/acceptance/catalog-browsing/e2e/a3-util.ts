import { expect, type Page } from "@playwright/test";
import { go, region, type Locale } from "../api/harness";
import { seedOnce } from "../api/seed";

export const ensure = seedOnce();

export async function openAs(
  page: Page,
  locale: Locale,
  name: string,
  params: Record<string, string | number> = {},
) {
  await ensure(page.request);
  await go(page, locale, name, params);
  await expect(page.getByTestId("screen")).toBeVisible();
}

export async function setProfile(page: Page, p: Record<string, unknown>) {
  const r = await page.request.post("/api/catalog/ops/session.profile", { data: p });
  expect(r.status()).toBe(200);
}

export async function signOn(page: Page) {
  const r = await page.request.post("/api/catalog/ops/session.signOn", { data: { signedOn: true } });
  expect(r.status()).toBe(200);
}

export const areas = async (page: Page, names: string[]) => {
  for (const n of names) await expect(region(page, n), n).toBeVisible();
};

export const itemLinks = (page: Page) => page.getByRole("link", { name: /Attr EST-/ });
