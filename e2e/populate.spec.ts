import { expect, test } from "@playwright/test";

test("[SWHJ9-C-1785] the populating page loads the store data and leads to the landing page", async ({
  page,
}) => {
  await page.route("**/api/populate?*", (route) =>
    route.fulfill({ json: { loaded: true, categories: 5, products: 16, items: 28 } }),
  );
  await page.goto("/populating");
  await expect(page.getByRole("heading", { level: 1, name: "Store data loaded" })).toBeVisible();
  await expect(page.getByText("Java™ Pet Store Demo 1.3.2")).toBeVisible();
  await page.getByRole("link", { name: /go to the landing page/i }).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByRole("heading", { level: 1, name: "Pet Store" })).toBeVisible();
});
