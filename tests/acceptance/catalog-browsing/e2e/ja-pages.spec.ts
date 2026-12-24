import { expect, test } from "@playwright/test";
import { clearCaches, desc, go, profile, region, screenOf, update } from "../api/harness";
import { seedOnce } from "../api/seed";

// Written from the approved cases of catalog-browsing (Japanese storefront pages); each test cites
// its case above it. Pages: /catalog/ja_JP/{main|category|product|item|search|error}. Page-fragment
// caches are cleared before every test.

const ensure = seedOnce();
test.beforeEach(async ({ page }) => {
  await ensure(page.request);
  await clearCaches(page.request);
});

const hrefOf = async (l: ReturnType<typeof screenOf>) => (await l.getAttribute("href")) ?? "";
const YEN = /[¥￥]\s?\d/;

test.describe("catalog-browsing: Japanese pages", () => {
  // case: SWHJ9-C-1422@v1
  test("[SWHJ9-C-1422] the Japanese category page takes start and count from the request without checks, otherwise 0 and 2, in ja_JP", async ({ page }) => {
    await go(page, "ja_JP", "category", { category_id: "DOGS" });
    const s = screenOf(page);
    await expect(s).toContainText("このカテゴリの商品");
    expect(await hrefOf(s.getByRole("link", { name: "ブルドッグ" }))).toContain("product_id=K9-BD-01");
    await expect(s).toContainText("Friendly dog from England (ja)");
    await expect(s).not.toContainText("プードル");
    await clearCaches(page.request);
    await go(page, "ja_JP", "category", { category_id: "DOGS", start: 2, count: 2 });
    await expect(screenOf(page)).toContainText("プードル");
    await expect(screenOf(page)).not.toContainText("ブルドッグ");
    await clearCaches(page.request);
    const r = await page.goto("/catalog/ja_JP/category?category_id=DOGS&count=2&start=abc");
    expect(r?.status()).toBeLessThan(500);
  });

  // case: SWHJ9-C-1423@v1
  test("[SWHJ9-C-1423] the Japanese category page links 前へ with the previous start and count 2 and 次へ with the next start and the page size", async ({ page }) => {
    await go(page, "ja_JP", "category", { category_id: "DOGS", start: 2, count: 3 });
    const prev = await hrefOf(screenOf(page).getByRole("link", { name: "前へ" }));
    expect(prev).toContain("start=0");
    expect(prev).toContain("count=2");
    await clearCaches(page.request);
    await go(page, "ja_JP", "category", { category_id: "DOGS", start: 0, count: 2 });
    const next = await hrefOf(screenOf(page).getByRole("link", { name: "次へ" }));
    expect(next).toContain("start=2");
    expect(next).toContain("count=2");
  });

  // case: SWHJ9-C-1424@v1
  test("[SWHJ9-C-1424] the Japanese error page shows the heading, the exception in red bold unescaped, the texts and the stack trace, with a substitute for null", async ({ page }) => {
    await go(page, "ja_JP", "error", { exception: "<i>kaboom</i>" });
    const s = screenOf(page);
    await expect(s.getByRole("heading", { name: "サーバエラー" })).toBeVisible();
    await expect(s).toContainText("あなたのリクエストは正常に終了しませんでした。サーバで以下のエラーが 発生しました。");
    await expect(s).toContainText("システム管理者にお問い合わせ下さい。");
    await expect(s.locator("i", { hasText: "kaboom" })).toBeVisible();
    const red = await s.locator("i", { hasText: "kaboom" }).evaluate((e) => ({ c: getComputedStyle(e).color, w: getComputedStyle(e).fontWeight, p: getComputedStyle(e.parentElement!).fontWeight }));
    const [r0, g0, b0] = red.c.match(/\d+/g)!.map(Number);
    expect(r0).toBeGreaterThan(200);
    expect(g0).toBeLessThan(60);
    expect(b0).toBeLessThan(60);
    expect(Math.max(Number(red.w), Number(red.p))).toBeGreaterThanOrEqual(700);
    await expect(s.getByTestId("stack-trace")).toBeVisible();
    await go(page, "ja_JP", "error");
    await expect(screenOf(page)).toContainText("Exception UNAVAILABLE: Tracing Stack...");
  });

  // case: SWHJ9-C-1425@v1
  test("[SWHJ9-C-1425] the Japanese item page looks the item up in ja_JP and shows the title, image, 定価 and 今日の値段 in yen and a カートに追加 link", async ({ page }) => {
    await go(page, "ja_JP", "item", { item_id: "EST-6" });
    await expect(page).toHaveTitle(/Attr EST-6\s*ブルドッグ/);
    const b = region(page, "body");
    await expect(b).toContainText("Attr EST-6");
    await expect(b).toContainText("ブルドッグ");
    await expect(b.locator('img[src*="images/"][src*="EST-6.gif"]')).toBeVisible();
    await expect(b).toContainText("定価:");
    await expect(b).toContainText("今日の値段:");
    expect(((await b.textContent()) ?? "").match(/[¥￥]\s?\d/g)?.length).toBeGreaterThanOrEqual(2);
    const add = await hrefOf(b.getByRole("link", { name: "カートに追加" }));
    expect(add).toContain("action=purchase");
    expect(add).toContain("EST-6");
  });

  // case: SWHJ9-C-1426@v1
  test("[SWHJ9-C-1426] the Japanese favorites list shows only when the preference is true, with title, subtitle and a link per product", async ({ page }) => {
    await profile(page.request, { mylist: false, favoriteCategory: "DOGS" });
    await go(page, "ja_JP", "main");
    await expect(region(page, "mylist")).not.toContainText("お気に入りのペット");
    await profile(page.request, { mylist: true, favoriteCategory: "DOGS" });
    await go(page, "ja_JP", "main");
    const m = region(page, "mylist");
    await expect(m).toContainText("お気に入りのペット");
    await expect(m).toContainText("ここであなたのお気に入りのペットを購入できます。");
    expect(await hrefOf(m.getByRole("link", { name: "プードル" }))).toContain("product.screen?product_id=K9-PO-02");
    expect(await m.getByRole("link").count()).toBeLessThanOrEqual(10);
  });

  // case: SWHJ9-C-1427@v1
  test("[SWHJ9-C-1427] the Japanese sidebar is cached for 300000 ms application-wide, so a second user sees the first user's copy", async ({ page, browser }) => {
    const c = (await desc(page.request, "caches")) as Record<string, { scope: string; duration: number }>;
    const entry = Object.entries(c).find(([n]) => /sidebar.*ja/i.test(n));
    expect(entry, "a Japanese sidebar cache entry").toBeDefined();
    expect(entry![1]).toMatchObject({ scope: "application", duration: 300000 });
    await go(page, "ja_JP", "main");
    await expect(region(page, "sidebar")).toContainText("犬");
    await update(page.request, "category_details", { catid: "DOGS", locale: "ja_JP" }, { name: "仔犬" });
    const other = await browser.newContext({ baseURL: test.info().project.use.baseURL });
    try {
      const p2 = await other.newPage();
      await go(p2, "ja_JP", "main");
      await expect(region(p2, "sidebar")).toContainText("犬");
      await expect(region(p2, "sidebar")).not.toContainText("仔犬");
    } finally {
      await other.close();
      await update(page.request, "category_details", { catid: "DOGS", locale: "ja_JP" }, { name: "犬" });
    }
  });

  // case: SWHJ9-C-1428@v1
  test("[SWHJ9-C-1428] the Japanese layout has the title, a banner row, a 20% sidebar, a 60% body and mylist, then advicebanner and footer, as UTF-8", async ({ page }) => {
    const r = await page.goto("/catalog/ja_JP/main");
    expect(r?.headers()["content-type"]).toContain("text/html;charset=UTF-8");
    const box = async (n: string) => (await region(page, n).boundingBox())!;
    await expect(region(page, "title")).toBeVisible();
    expect((await box("title")).y).toBeLessThanOrEqual((await box("banner")).y);
    expect((await box("banner")).y).toBeLessThan((await box("sidebar")).y);
    expect((await box("sidebar")).x).toBeLessThan((await box("body")).x);
    expect((await box("body")).x).toBeLessThan((await box("mylist")).x);
    const total = (await page.locator("table").first().boundingBox())!.width;
    expect(Math.abs((await box("sidebar")).width / total - 0.2)).toBeLessThan(0.03);
    expect(Math.abs((await box("body")).width / total - 0.6)).toBeLessThan(0.03);
    expect((await box("advicebanner")).y).toBeGreaterThan((await box("sidebar")).y);
    expect((await box("footer")).y).toBeGreaterThanOrEqual((await box("advicebanner")).y);
  });

  // case: SWHJ9-C-1531@v1
  test("[SWHJ9-C-1531] the Japanese banner has a keywords box of size 8, a 検索 button, 顧客情報 and カート links and ログイン when not signed on", async ({ page }) => {
    await go(page, "ja_JP", "main");
    const b = region(page, "banner");
    await expect(b.locator('input[name="keywords"]')).toHaveAttribute("size", "8");
    await expect(b.getByRole("button", { name: "検索" })).toBeVisible();
    await expect(b.getByRole("link", { name: "顧客情報" })).toBeVisible();
    await expect(b.getByRole("link", { name: "カート" })).toBeVisible();
    await expect(b.getByRole("link", { name: "ログイン" })).toBeVisible();
    await expect(b.getByRole("link", { name: "ログアウト" })).toHaveCount(0);
  });

  // case: SWHJ9-C-1532@v1
  test("[SWHJ9-C-1532] the Japanese footer carries the description with the BluePrints link, the link row and the 2002 copyright", async ({ page }) => {
    await go(page, "ja_JP", "main");
    const f = region(page, "footer");
    await expect(f).toContainText("Java ペット屋さんでもは");
    await expect(f).toContainText("をご覧ください。");
    await expect(f.locator('a[href="http://java.sun.com/j2ee/blueprints/"]').first()).toBeVisible();
    for (const n of ["Java BluePrints for the Enterprise", "Java Software", "Sun Microsystems"]) await expect(f.getByRole("link", { name: n }).first()).toBeVisible();
    await expect(f).toContainText("© 2002 Sun Microsystems Inc. All rights reserved. Use is subject to license terms.");
  });

  // case: SWHJ9-C-1533@v1
  test("[SWHJ9-C-1533] the Japanese product page takes start and count when count is present, otherwise 0 and 2, in ja_JP, cached for 300000 ms", async ({ page }) => {
    const c = (await desc(page.request, "caches")) as Record<string, { scope: string; duration: number }>;
    const entry = Object.entries(c).find(([n]) => /product.*ja/i.test(n));
    expect(entry![1].duration).toBe(300000);
    await go(page, "ja_JP", "product", { product_id: "K9-BD-01" });
    await expect(screenOf(page)).toContainText("この商品に相当するアイテム");
    expect(await screenOf(page).getByRole("link", { name: /Attr EST-/ }).count()).toBe(2);
    await clearCaches(page.request);
    await go(page, "ja_JP", "product", { product_id: "K9-BD-01", start: 2, count: 2 });
    expect(await screenOf(page).getByRole("link", { name: /Attr EST-/ }).count()).toBe(1);
  });

  // case: SWHJ9-C-1534@v1
  test("[SWHJ9-C-1534] each Japanese item row has the item link, description, list cost in yen and カートに追加, with 前へ and 次へ links", async ({ page }) => {
    await go(page, "ja_JP", "product", { product_id: "K9-BD-01" });
    const s = screenOf(page);
    expect(await hrefOf(s.getByRole("link", { name: "Attr EST-6 ブルドッグ" }))).toContain("EST-6");
    await expect(s).toContainText("Item EST-6 ja_JP");
    expect(((await s.textContent()) ?? "")).toMatch(YEN);
    expect(await hrefOf(s.getByRole("link", { name: "カートに追加" }).first())).toContain("action=purchase");
    const next = await hrefOf(s.getByRole("link", { name: "次へ" }));
    expect(next).toContain("start=2");
    expect(next).toContain("count=2");
    await clearCaches(page.request);
    await go(page, "ja_JP", "product", { product_id: "K9-BD-01", start: 2, count: 2 });
    const prev = await hrefOf(screenOf(page).getByRole("link", { name: "前へ" }));
    expect(prev).toContain("start=0");
    expect(prev).toContain("count=2");
  });

  // case: SWHJ9-C-1535@v1
  test("[SWHJ9-C-1535] the Japanese search page takes start and count when count is present, shows 該当する商品は見つかりません。 for none and 検索の結果: with the keywords otherwise", async ({ page }) => {
    await go(page, "ja_JP", "search", { keywords: "ブルドッグ" });
    const s = screenOf(page);
    await expect(s).toContainText("検索の結果:");
    await expect(s.locator("b", { hasText: "ブルドッグ" })).toBeVisible();
    await expect(s).toContainText("をキーワードに検索した該当するアイテム");
    expect(await s.getByRole("link", { name: /Attr EST-/ }).count()).toBe(2);
    await go(page, "ja_JP", "search", { keywords: "ブルドッグ", start: 2, count: 2 });
    expect(await screenOf(page).getByRole("link", { name: /Attr EST-/ }).count()).toBe(1);
    await go(page, "ja_JP", "search", { keywords: "", count: 2, start: 0 });
    await expect(screenOf(page)).toContainText("該当する商品は見つかりません。");
  });

  // case: SWHJ9-C-1698@v1
  test("[SWHJ9-C-1698] Japanese search rows show the item link, description, unit cost in yen and カートに追加, with 前へ and 次へ carrying the keywords", async ({ page }) => {
    await go(page, "ja_JP", "search", { keywords: "ブルドッグ" });
    const s = screenOf(page);
    expect(await hrefOf(s.getByRole("link", { name: "Attr EST-6 ブルドッグ" }))).toContain("EST-6");
    await expect(s).toContainText("Item EST-6 ja_JP");
    expect(((await s.textContent()) ?? "")).toMatch(YEN);
    expect(await hrefOf(s.getByRole("link", { name: "カートに追加" }).first())).toContain("action=purchase");
    const next = await hrefOf(s.getByRole("link", { name: "次へ" }));
    expect(next).toContain("start=2");
    expect(next).toContain("count=2");
    expect(decodeURIComponent(next)).toContain("keywords=ブルドッグ");
    await go(page, "ja_JP", "search", { keywords: "ブルドッグ", start: 2, count: 2 });
    const prev = await hrefOf(screenOf(page).getByRole("link", { name: "前へ" }));
    expect(decodeURIComponent(prev)).toContain("keywords=ブルドッグ");
    expect(prev).toContain("start=0");
    expect(prev).toContain("count=2");
  });

  // case: SWHJ9-C-1536@v1
  test("[SWHJ9-C-1536] the Japanese sidebar has the heading ペット and one link per category in ja_JP", async ({ page }) => {
    await go(page, "ja_JP", "main");
    const sb = region(page, "sidebar");
    await expect(sb).toContainText("ペット");
    for (const [id, name] of [["BIRDS", "鳥"], ["CATS", "猫"], ["DOGS", "犬"], ["FISH", "魚"], ["REPTILES", "爬虫類"]])
      expect(await hrefOf(sb.getByRole("link", { name }))).toContain(`category_id=${id}`);
  });
});
