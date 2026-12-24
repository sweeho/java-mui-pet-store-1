import { expect, test } from "@playwright/test";

test("the landing page shows the shell and links to the catalog", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1, name: "Pet Store" })).toBeVisible();
  await expect(page.getByRole("banner")).toBeVisible();
  await expect(page.getByRole("contentinfo")).toBeVisible();
  await page
    .getByRole("main")
    .getByRole("link", { name: /^catalog/i })
    .click();
  await expect(page).toHaveURL(/\/catalog$/);
  await expect(
    page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Home" }),
  ).toBeVisible();
});

test("the API still answers through the frontend's /api", async ({ request }) => {
  const res = await request.get("/api/users/1");
  expect(res.ok()).toBe(true);
  expect(await res.json()).toEqual({ id: 1, name: "Ada Lovelace", email: "ada@example.com" });
});
