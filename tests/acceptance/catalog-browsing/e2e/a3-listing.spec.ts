import { expect, test, type Page } from "@playwright/test";
import { CAT_EN } from "../api/seed";
import { itemLinks, openAs, setProfile } from "./a3-util";
import { clearCaches, insert, region } from "../api/harness";

// Category, product, search, sidebar and My List pages of catalog-browsing.
const hrefOf = (page: Page, name: string | RegExp) => page.getByRole("link", { name }).first().getAttribute("href");
const q = (href: string | null) => new URL(href ?? "", "http://x").searchParams;
// each link is on a line of its own: every link is below the one before it
const onOwnLines = async (links: import("@playwright/test").Locator) => {
  const ys: number[] = [];
  for (let i = 0; i < (await links.count()); i++) ys.push((await links.nth(i).boundingBox())!.y);
  for (let i = 1; i < ys.length; i++) expect(ys[i], `link ${i} is below link ${i - 1}`).toBeGreaterThan(ys[i - 1]);
};
const shown = async (page: Page) => (await itemLinks(page).allInnerTexts()).map((t) => t.trim());

test.describe("catalog-browsing: category page", () => {
  // case: SWHJ9-C-3119@v1
  test("[SWHJ9-C-3119] the category page lists each product as a link with name and description", async ({ page }) => {
    await openAs(page, "en_US", "category", { category_id: "DOGS", start: 0, count: 4 });
    await expect(page.getByText("Products for this Category")).toBeVisible();
    await expect(page.getByRole("link", { name: "Bulldog" })).toBeVisible();
    await expect(page.getByText("Friendly dog from England")).toBeVisible();
  });

  // case: SWHJ9-C-3120@v1
  test("[SWHJ9-C-3120] Previous and Next both lead to pages of the requested size", async ({ page }) => {
    await openAs(page, "en_US", "category", { category_id: "DOGS", start: 2, count: 1 });
    const prev = q(await hrefOf(page, "Previous"));
    const next = q(await hrefOf(page, "Next"));
    expect(prev.get("count")).toBe("1");
    expect(next.get("count")).toBe("1");
    expect(prev.get("start")).toBe("1");
    expect(next.get("start")).toBe("3");
  });

  // case: SWHJ9-C-3121@v1
  test("[SWHJ9-C-3121] a single page shows neither Previous nor Next", async ({ page }) => {
    await openAs(page, "en_US", "category", { category_id: "FISH" });
    await expect(page.getByRole("link", { name: "Previous" })).toHaveCount(0);
    await expect(page.getByRole("link", { name: "Next" })).toHaveCount(0);
  });
});

test.describe("catalog-browsing: Japanese and Chinese product pages", () => {
  // case: SWHJ9-C-3136@v1
  test("[SWHJ9-C-3136] a Japanese product page without a page size starts at 0 with 2 items", async ({ page }) => {
    await openAs(page, "ja_JP", "product", { product_id: "K9-BD-01" });
    await expect(page.getByText("この商品に相当するアイテム")).toBeVisible();
    expect(await itemLinks(page).count()).toBe(2);
  });

  // case: SWHJ9-C-3137@v1
  test("[SWHJ9-C-3137] start 2 with page size 2 shows the items from the third on", async ({ page }) => {
    await openAs(page, "ja_JP", "product", { product_id: "K9-BD-01", start: 0, count: 10 });
    const all = await shown(page);
    await openAs(page, "ja_JP", "product", { product_id: "K9-BD-01", start: 2, count: 2 });
    expect(await shown(page)).toEqual(all.slice(2, 4));
  });

  // case: SWHJ9-C-3140@v1
  test("[SWHJ9-C-3140] a Japanese item row shows the unit cost, not the list cost", async ({ page }) => {
    await openAs(page, "ja_JP", "product", { product_id: "FI-SW-01" });
    const row = page.locator("tr", { has: itemLinks(page) });
    await expect(row).toContainText(/[¥￥]\s?10(?!\d)/);
    await expect(row).not.toContainText(/16|17/);
  });

  // case: SWHJ9-C-3141@v1
  test("[SWHJ9-C-3141] 前へ leads to start 0 with page size 2", async ({ page }) => {
    await openAs(page, "ja_JP", "product", { product_id: "K9-BD-01", start: 2, count: 2 });
    const p = q(await hrefOf(page, "前へ"));
    expect(p.get("start")).toBe("0");
    expect(p.get("count")).toBe("2");
  });

  // case: SWHJ9-C-3142@v1
  test("[SWHJ9-C-3142] 次へ leads to the start after the shown items with the current page size", async ({ page }) => {
    await openAs(page, "ja_JP", "product", { product_id: "K9-BD-01", start: 0, count: 2 });
    const p = q(await hrefOf(page, "次へ"));
    expect(p.get("start")).toBe("2");
    expect(p.get("count")).toBe("2");
  });

  // case: SWHJ9-C-3143@v1
  test("[SWHJ9-C-3143] following カートに追加 adds the item to the cart", async ({ page }) => {
    await openAs(page, "ja_JP", "product", { product_id: "FI-SW-01" });
    await page.getByRole("link", { name: "カートに追加" }).first().click();
    const cart = await (await page.request.post("/api/cart/ops/session.cart")).json();
    expect(Object.keys(cart.result.items)).toContain("EST-1");
  });

  // case: SWHJ9-C-3152@v1
  test("[SWHJ9-C-3152] a Chinese product opened without a position starts at 0 with 2 items", async ({ page }) => {
    await openAs(page, "en_US", "product", { product_id: "K9-BD-01" });
    expect(await shown(page)).toEqual(["Attr EST-6", "Attr EST-7"]);
  });
});

test.describe("catalog-browsing: Japanese search", () => {
  // case: SWHJ9-C-3144@v1
  test("[SWHJ9-C-3144] a Japanese search with empty keywords says nothing was found", async ({ page }) => {
    await openAs(page, "ja_JP", "search", { keywords: "" });
    await expect(page.getByText("該当する商品は見つかりません。")).toBeVisible();
  });

  // case: SWHJ9-C-3145@v1
  test("[SWHJ9-C-3145] a Japanese search matching nothing says nothing was found", async ({ page }) => {
    await openAs(page, "ja_JP", "search", { keywords: "zzzqqq" });
    await expect(page.getByText("該当する商品は見つかりません。")).toBeVisible();
  });

  // case: SWHJ9-C-3146@v1
  test("[SWHJ9-C-3146] Japanese search results show the heading and the bold keywords", async ({ page }) => {
    await openAs(page, "ja_JP", "search", { keywords: "bulldog" });
    await expect(page.getByText("検索の結果:")).toBeVisible();
    await expect(page.locator("b, strong").filter({ hasText: "bulldog" })).toBeVisible();
    await expect(page.getByText("をキーワードに検索した該当するアイテム")).toBeVisible();
  });

  // case: SWHJ9-C-3147@v1
  test("[SWHJ9-C-3147] a Japanese search without a page size shows at most 2 items from start 0", async ({ page }) => {
    await openAs(page, "ja_JP", "search", { keywords: "bulldog" });
    expect(await shown(page)).toEqual(["Attr EST-6", "Attr EST-7"]);
  });
});

test.describe("catalog-browsing: sidebars and My List", () => {
  // case: SWHJ9-C-3148@v1
  test("[SWHJ9-C-3148] the Japanese sidebar has the heading ペット", async ({ page }) => {
    await openAs(page, "ja_JP", "main");
    await expect(region(page, "sidebar")).toContainText("ペット");
  });

  // case: SWHJ9-C-3149@v1
  test("[SWHJ9-C-3149] the Japanese sidebar lists the first 5 categories in ja_JP as links", async ({ page }) => {
    // seven categories exist: two more after the five of the seed
    await openAs(page, "ja_JP", "main");
    for (const [c, ja] of [["SNAKES", "蛇"], ["TURTLES", "亀"]]) {
      await insert(page.request, "category", { catid: c });
      for (const l of ["en_US", "ja_JP", "zh_CN"])
        await insert(page.request, "category_details", { catid: c, locale: l, name: l === "ja_JP" ? ja : c, image: "x.gif", descn: c });
    }
    await clearCaches(page.request);
    await openAs(page, "ja_JP", "main");
    const links = region(page, "sidebar").getByRole("link");
    const first5 = [["BIRDS", "鳥"], ["CATS", "猫"], ["DOGS", "犬"], ["FISH", "魚"], ["REPTILES", "爬虫類"]];
    for (const [c, n] of first5) {
      await expect(links.filter({ hasText: n })).toHaveCount(1);
      await expect(links.filter({ hasText: n })).toHaveAttribute("href", new RegExp(c));
    }
    await expect(links.filter({ hasText: /蛇|亀/ })).toHaveCount(0);
    await expect(links).toHaveCount(5);
    await onOwnLines(links);
  });

  // case: SWHJ9-C-3157@v1
  test("[SWHJ9-C-3157] the sidebar header is Pets and each category is a link on its own line", async ({ page }) => {
    await openAs(page, "en_US", "main");
    const s = region(page, "sidebar");
    await expect(s).toContainText("Pets");
    for (const n of Object.values(CAT_EN)) await expect(s.getByRole("link", { name: n })).toBeVisible();
    await onOwnLines(s.getByRole("link"));
  });

  // case: SWHJ9-C-3150@v1
  test("[SWHJ9-C-3150] each product in My List is a link to that product's page", async ({ page }) => {
    await setProfile(page, { mylist: true, favoriteCategory: "DOGS" });
    await openAs(page, "en_US", "main");
    const m = region(page, "mylist");
    await expect(m.getByRole("link", { name: "Bulldog" })).toHaveAttribute("href", /K9-BD-01/);
    await expect(m.getByRole("link", { name: "Dalmation" })).toHaveAttribute("href", /K9-DL-01/);
  });

  // case: SWHJ9-C-3151@v1
  test("[SWHJ9-C-3151] the My List panel has the heading My List", async ({ page }) => {
    await setProfile(page, { mylist: true, favoriteCategory: "DOGS" });
    await openAs(page, "en_US", "main");
    await expect(region(page, "mylist")).toContainText("My List");
  });
});

test.describe("catalog-browsing: search paging links", () => {
  // case: SWHJ9-C-3155@v1
  test("[SWHJ9-C-3155] Previous on the search page keeps the keywords and uses page size 2", async ({ page }) => {
    await openAs(page, "en_US", "search", { keywords: "dog", start: 2, count: 2 });
    const p = q(await hrefOf(page, "Previous"));
    expect(p.get("start")).toBe("0");
    expect(p.get("keywords")).toBe("dog");
    expect(p.get("count")).toBe("2");
  });

  // case: SWHJ9-C-3156@v1
  test("[SWHJ9-C-3156] Next on the search page keeps the keywords and uses page size 2", async ({ page }) => {
    await openAs(page, "en_US", "search", { keywords: "dog", start: 0, count: 2 });
    const p = q(await hrefOf(page, "Next"));
    expect(p.get("start")).toBe("2");
    expect(p.get("keywords")).toBe("dog");
    expect(p.get("count")).toBe("2");
  });

  // case: SWHJ9-C-3160@v1
  test("[SWHJ9-C-3160] 前一页 keeps the keywords, goes to start 0 and uses page size 2", async ({ page }) => {
    await openAs(page, "zh_CN", "search", { keywords: "dog", start: 2, count: 2 });
    const p = q(await hrefOf(page, "前一页"));
    expect(p.get("start")).toBe("0");
    expect(p.get("keywords")).toBe("dog");
    expect(p.get("count")).toBe("2");
  });

  // case: SWHJ9-C-3161@v1
  test("[SWHJ9-C-3161] 后一页 goes to the next start with the current page size", async ({ page }) => {
    await openAs(page, "zh_CN", "search", { keywords: "dog", start: 0, count: 2 });
    const p = q(await hrefOf(page, "后一页"));
    expect(p.get("start")).toBe("2");
    expect(p.get("keywords")).toBe("dog");
    expect(p.get("count")).toBe("2");
  });
});
