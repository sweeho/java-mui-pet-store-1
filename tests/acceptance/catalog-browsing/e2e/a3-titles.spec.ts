import { expect, test, type Page } from "@playwright/test";
import { areas, openAs } from "./a3-util";
import { region, type Locale } from "../api/harness";

// Screen titles of
// catalog-browsing. Pages: /catalog/{locale}/{screen}; regions by data-testid.
const SIX = ["banner", "sidebar", "body", "footer", "mylist", "advicebanner"];
const FIVE = ["banner", "sidebar", "body", "footer", "mylist"];
const FOUR = ["banner", "sidebar", "body", "footer"];

async function titled(page: Page, locale: Locale, screen: string, title: string, parts: string[]) {
  await openAs(page, locale, screen, screen === "item" ? { item_id: "EST-1" } : {});
  await expect(region(page, "title")).toContainText(title);
  await areas(page, parts);
}

test.describe("catalog-browsing: screen titles", () => {
  // case: SWHJ9-C-3066@v1
  test("[SWHJ9-C-3066] the main page in en_US is titled Welcome to the BluePrints Petstore", async ({ page }) => {
    await titled(page, "en_US", "main", "Welcome to the BluePrints Petstore", SIX);
  });

  // case: SWHJ9-C-3067@v1
  test("[SWHJ9-C-3067] the main page in ja_JP is titled ようこそ", async ({ page }) => {
    await titled(page, "ja_JP", "main", "ようこそ", []);
  });

  // case: SWHJ9-C-3068@v1
  test("[SWHJ9-C-3068] the main page in zh_CN is titled 欢迎您", async ({ page }) => {
    await titled(page, "zh_CN", "main", "欢迎您", SIX);
  });

  // case: SWHJ9-C-3069@v1
  test("[SWHJ9-C-3069] the category page in en_US is titled Items", async ({ page }) => {
    await titled(page, "en_US", "category", "Items", []);
  });

  // case: SWHJ9-C-3070@v1
  test("[SWHJ9-C-3070] the category page in ja_JP is titled カテゴリ", async ({ page }) => {
    await titled(page, "ja_JP", "category", "カテゴリ", []);
  });

  // case: SWHJ9-C-3071@v1
  test("[SWHJ9-C-3071] the category page in zh_CN is titled 宠物种类", async ({ page }) => {
    await titled(page, "zh_CN", "category", "宠物种类", FIVE);
  });

  // case: SWHJ9-C-3072@v1
  test("[SWHJ9-C-3072] the product page in en_US is titled Product", async ({ page }) => {
    await titled(page, "en_US", "product", "Product", []);
  });

  // case: SWHJ9-C-3073@v1
  test("[SWHJ9-C-3073] the product page in ja_JP is titled 商品に相当するアイテム", async ({ page }) => {
    await titled(page, "ja_JP", "product", "商品に相当するアイテム", []);
  });

  // case: SWHJ9-C-3074@v1
  test("[SWHJ9-C-3074] the product page in zh_CN is titled 产品系列", async ({ page }) => {
    await titled(page, "zh_CN", "product", "产品系列", FIVE);
  });

  // case: SWHJ9-C-3075@v1
  test("[SWHJ9-C-3075] the item page in en_US is titled Item", async ({ page }) => {
    await titled(page, "en_US", "item", "Item", []);
  });

  // case: SWHJ9-C-3076@v1
  test("[SWHJ9-C-3076] the item page in ja_JP is titled アイテム", async ({ page }) => {
    await titled(page, "ja_JP", "item", "アイテム", []);
  });

  // case: SWHJ9-C-3077@v1
  test("[SWHJ9-C-3077] the item page in zh_CN is titled 详细产品", async ({ page }) => {
    await titled(page, "zh_CN", "item", "详细产品", FIVE);
  });

  // case: SWHJ9-C-3078@v1
  test("[SWHJ9-C-3078] the search page in en_US is titled Search", async ({ page }) => {
    await titled(page, "en_US", "search", "Search", []);
  });

  // case: SWHJ9-C-3079@v1
  test("[SWHJ9-C-3079] the search page in ja_JP is titled 検索", async ({ page }) => {
    await titled(page, "ja_JP", "search", "検索", []);
  });

  // case: SWHJ9-C-3080@v1
  test("[SWHJ9-C-3080] the search page in zh_CN is titled 检索", async ({ page }) => {
    await titled(page, "zh_CN", "search", "检索", FIVE);
  });

  // case: SWHJ9-C-3081@v1
  test("[SWHJ9-C-3081] the error page in en_US is titled General Error", async ({ page }) => {
    await titled(page, "en_US", "error", "General Error", []);
  });

  // case: SWHJ9-C-3082@v1
  test("[SWHJ9-C-3082] the error page in ja_JP is titled General Error", async ({ page }) => {
    await titled(page, "ja_JP", "error", "General Error", []);
  });

  // case: SWHJ9-C-3083@v1
  test("[SWHJ9-C-3083] the error page in zh_CN is titled 一般错误", async ({ page }) => {
    await titled(page, "zh_CN", "error", "一般错误", FOUR);
  });

});
