import { expect, test } from "@playwright/test";

// case: SWHJ9-C-3354@v1
test("[SWHJ9-C-3354] a locale change reaches later pages and the cart", async ({ page }) => {
  await page.request.post("/api/catalog/ops/session.locale", { data: { locale: "en_US" } });
  await page.goto("/catalog/en_US/changelocale.do?locale=ja_JP");
  await page.goto("/catalog/");
  const s = await (await page.request.post("/api/catalog/ops/session.locale", { data: {} })).json();
  expect(s.result?.locale ?? s.result).toBe("ja_JP");
  const cart = await (await page.request.post("/api/cart/ops/session.cart")).json();
  expect(cart.result.locale).toBe("ja_JP");
  // a later page of the store is shown in ja_JP
  await page.goto("/catalog/welcome");
  await page.getByRole("link", { name: "enter the store" }).click();
  await expect(page.getByTestId("banner").getByRole("button", { name: "検索" })).toBeVisible();
});
