import { expect, test } from "@playwright/test";
import { clearCaches, desc, go, profile, region, screenOf, update } from "../api/harness";
import { seedOnce } from "../api/seed";

// Written from the approved cases of catalog-browsing (Simplified Chinese storefront pages); each
// test cites its case above it. Pages: /catalog/zh_CN/{main|category|product|item|search|error}.
// The shared seed holds zh_CN rows (product names as in English).

const ensure = seedOnce();
test.beforeEach(async ({ page }) => {
  await ensure(page.request);
  await clearCaches(page.request);
});

const hrefOf = async (l: ReturnType<typeof screenOf>) => (await l.getAttribute("href")) ?? "";

test.describe("catalog-browsing: Chinese pages", () => {
  // case: SWHJ9-C-1434@v1
  test("[SWHJ9-C-1434] the Chinese banner has a keywords field of size 8, a 检索 button, 顾客情报 and 购物筐 links and 登录进入 when not signed on", async ({ page }) => {
    await go(page, "zh_CN", "main");
    const b = region(page, "banner");
    await expect(b.locator('input[name="keywords"]')).toHaveAttribute("size", "8");
    expect(await b.locator("form").first().getAttribute("action")).toContain("search");
    await expect(b.getByRole("button", { name: "检索" })).toBeVisible();
    await expect(b.getByRole("link", { name: "顾客情报" })).toBeVisible();
    await expect(b.getByRole("link", { name: "购物筐" })).toBeVisible();
    await expect(b.getByRole("link", { name: "登录进入" })).toBeVisible();
    await expect(b.getByRole("link", { name: "登录出" })).toHaveCount(0);
  });

  // case: SWHJ9-C-1435@v1
  test("[SWHJ9-C-1435] the Chinese category page copies start and count from the request when count is present, otherwise 0 and 2, in zh_CN", async ({ page }) => {
    await go(page, "zh_CN", "category", { category_id: "DOGS" });
    const s = screenOf(page);
    expect(await s.locator('a[href*="product_id="]').count()).toBe(2);
    await expect(s).toContainText("Bulldog");
    await expect(s).not.toContainText("Poodle");
    await clearCaches(page.request);
    await go(page, "zh_CN", "category", { category_id: "DOGS", start: 2, count: 2 });
    await expect(screenOf(page)).toContainText("Poodle");
    await expect(screenOf(page)).not.toContainText("Bulldog");
    await clearCaches(page.request);
    await go(page, "zh_CN", "category", { category_id: "DOGS", start: 3, count: 1 });
    expect(await screenOf(page).locator('a[href*="product_id="]').count()).toBe(1);
    await expect(screenOf(page)).toContainText("Retriever");
    await clearCaches(page.request);
    const r = await page.goto("/catalog/zh_CN/category?category_id=DOGS&count=2&start=abc");
    expect(r?.status()).toBeLessThan(500);
  });

  // case: SWHJ9-C-1436@v1
  test("[SWHJ9-C-1436] the Chinese error page shows the heading, the exception in red, the texts and the stack trace, with a substitute for null", async ({ page }) => {
    await go(page, "zh_CN", "error", { exception: "<b>zz</b>" });
    const s = screenOf(page);
    await expect(s.getByRole("heading", { name: "服务器错误" })).toBeVisible();
    await expect(s).toContainText("你的请求无法完成！服务器端发生以下错误！");
    await expect(s).toContainText("请与管理员联系，谢谢！");
    await expect(s.locator("b", { hasText: "zz" })).toBeVisible();
    const col = await s.locator("b", { hasText: "zz" }).evaluate((e) => getComputedStyle(e).color);
    const [r0, g0, b0] = col.match(/\d+/g)!.map(Number);
    expect(r0).toBeGreaterThan(200);
    expect(g0).toBeLessThan(60);
    expect(b0).toBeLessThan(60);
    await expect(s.getByTestId("stack-trace")).toBeVisible();
    await go(page, "zh_CN", "error");
    await expect(screenOf(page)).toContainText("Exception UNAVAILABLE: Tracing Stack...");
  });

  // case: SWHJ9-C-1437@v1
  test("[SWHJ9-C-1437] the Chinese favorites list shows only when the preference is true, with title, subtitle and product links, first 10 only", async ({ page }) => {
    await profile(page.request, { mylist: false, favoriteCategory: "DOGS" });
    await go(page, "zh_CN", "main");
    await expect(region(page, "mylist")).not.toContainText("我喜欢的商品列表");
    await profile(page.request, { mylist: true, favoriteCategory: "DOGS" });
    await go(page, "zh_CN", "main");
    const m = region(page, "mylist");
    await expect(m).toContainText("我喜欢的商品列表");
    await expect(m).toContainText("在这里您可以购买您喜欢的商品");
    expect(await m.getByRole("link").count()).toBeLessThanOrEqual(10);
    expect(await hrefOf(m.getByRole("link").first())).toContain("product");
  });

  // case: SWHJ9-C-1438@v1
  test("[SWHJ9-C-1438] the Chinese product page applies start and count from the request without validation, otherwise 0 and 2", async ({ page }) => {
    await go(page, "zh_CN", "product", { product_id: "K9-BD-01" });
    const a = await screenOf(page).getByRole("link", { name: /Attr EST-/ }).count();
    expect(a).toBe(2);
    await clearCaches(page.request);
    await go(page, "zh_CN", "product", { product_id: "K9-BD-01", start: 2, count: 2 });
    expect(await screenOf(page).getByRole("link", { name: /Attr EST-/ }).count()).toBe(1);
    await clearCaches(page.request);
    const r = await page.goto("/catalog/zh_CN/product?product_id=K9-BD-01&count=2&start=x");
    expect(r?.status()).toBeLessThan(500);
  });

  // case: SWHJ9-C-1439@v1
  test("[SWHJ9-C-1439] the Chinese product page lists the items of the product in zh_CN, is titled 该商品对应的栏目 and caches under product_zh for 300000 ms", async ({ page }) => {
    const c = (await desc(page.request, "caches")) as Record<string, { scope: string; duration: number }>;
    expect(c.product_zh.duration).toBe(300000);
    await go(page, "zh_CN", "product", { product_id: "K9-BD-01" });
    await expect(screenOf(page)).toContainText("该商品对应的栏目");
    expect(await screenOf(page).getByRole("link", { name: /Attr EST-/ }).count()).toBe(2);
    await go(page, "zh_CN", "product", { product_id: "K9-DL-01", start: 5, count: 9 });
    expect(await screenOf(page).getByRole("link", { name: /Attr EST-/ }).count()).toBe(2);
  });

  // case: SWHJ9-C-1440@v1
  test("[SWHJ9-C-1440] each Chinese item row has the item link, description, list cost in zh_CN currency and 加入购物筐, with 前一页 and 后一页 links", async ({ page }) => {
    await go(page, "zh_CN", "product", { product_id: "K9-BD-01" });
    const s = screenOf(page);
    expect(await hrefOf(s.getByRole("link", { name: /Attr EST-6/ }))).toContain("EST-6");
    await expect(s).toContainText("Item EST-6 zh_CN");
    expect(((await s.textContent()) ?? "")).toMatch(/[¥￥]\s?\d/);
    expect(await hrefOf(s.getByRole("link", { name: "加入购物筐" }).first())).toContain("action=purchase");
    const next = await hrefOf(s.getByRole("link", { name: "后一页" }));
    expect(next).toContain("start=2");
    expect(next).toContain("count=2");
    expect(next).toContain("product_id=K9-BD-01");
    await clearCaches(page.request);
    await go(page, "zh_CN", "product", { product_id: "K9-BD-01", start: 2, count: 2 });
    const prev = await hrefOf(screenOf(page).getByRole("link", { name: "前一页" }));
    expect(prev).toContain("start=0");
    expect(prev).toContain("count=2");
  });

  // case: SWHJ9-C-1441@v1
  test("[SWHJ9-C-1441] Chinese search results show the title, the keywords in bold with 所有匹配的结果：, and rows with unit cost and 加入购物筐", async ({ page }) => {
    await go(page, "zh_CN", "search", { keywords: "bulldog" });
    const s = screenOf(page);
    await expect(s).toContainText("搜索的结果：");
    await expect(s.locator("b", { hasText: "bulldog" })).toBeVisible();
    await expect(s).toContainText("所有匹配的结果：");
    expect(await hrefOf(s.getByRole("link", { name: /Attr EST-6/ }))).toContain("EST-6");
    expect((await s.textContent()) ?? "").toMatch(/[¥￥]\s?16\.50/);
    expect(await hrefOf(s.getByRole("link", { name: "加入购物筐" }).first())).toContain("action=purchase");
  });

  // case: SWHJ9-C-1541@v1
  test("[SWHJ9-C-1541] the Chinese footer shows the notice and BluePrints link, the three links and the 2002 copyright", async ({ page }) => {
    await go(page, "zh_CN", "main");
    const f = region(page, "footer");
    await expect(f).toContainText("Java Pet Store Demo是 Java BluePrints for the Enterprise 中的一个虚构样板程序。详细情况请访问 ");
    await expect(f.getByRole("link", { name: "http://java.sun.com/j2ee/blueprints/" })).toBeVisible();
    for (const n of ["Java BluePrints for the Enterprise", "Java Software", "Sun Microsystems"]) await expect(f.getByRole("link", { name: n }).first()).toBeVisible();
    await expect(f).toContainText("© 2002 Sun Microsystems Inc. All rights reserved. Use is subject to license terms.");
  });

  // case: SWHJ9-C-1542@v1
  test("[SWHJ9-C-1542] the Chinese search page links 前一页 with the keywords, previous start and count 2, and 后一页 with the next start and page size", async ({ page }) => {
    await go(page, "zh_CN", "search", { keywords: "bulldog", start: 2, count: 2 });
    const prev = await hrefOf(screenOf(page).getByRole("link", { name: "前一页" }));
    expect(prev).toContain("keywords=bulldog");
    expect(prev).toContain("start=0");
    expect(prev).toContain("count=2");
    await go(page, "zh_CN", "search", { keywords: "bulldog" });
    const next = await hrefOf(screenOf(page).getByRole("link", { name: "后一页" }));
    expect(next).toContain("start=2");
    expect(next).toContain("count=2");
  });

  // case: SWHJ9-C-1702@v1
  test("[SWHJ9-C-1702] the Chinese banner has the logo linking to main with its alt text and three language flags that change the locale", async ({ page }) => {
    await go(page, "zh_CN", "main");
    const logo = page.locator('img[alt="Java 样板宠物商店标志"]');
    await expect(logo).toBeVisible();
    expect(await logo.locator("xpath=ancestor::a").getAttribute("href")).toContain("main");
    for (const [alt, loc] of [["Change the Language to English", "en_US"], ["日本語のJava ペット屋さんデモへ ", "ja_JP"], ["中文版的Java 宠物商店样板 ", "zh_CN"]]) {
      const flag = page.locator(`img[alt="${alt}"]`);
      await expect(flag).toBeVisible();
      expect(await flag.locator("xpath=ancestor::a").getAttribute("href")).toContain(`locale=${loc}`);
    }
  });

  // case: SWHJ9-C-1703@v1
  test("[SWHJ9-C-1703] the Chinese category page is titled 这个种类的商品, links each product with name and description and escapes them", async ({ page }) => {
    await go(page, "zh_CN", "category", { category_id: "DOGS" });
    const s = screenOf(page);
    await expect(s).toContainText("这个种类的商品");
    const links = s.locator('a[href*="product_id="]');
    expect(await links.count()).toBe(2);
    expect(await hrefOf(links.first())).toContain("product_id=K9-BD-01");
    await expect(links.first()).toHaveText("Bulldog");
    await expect(links.nth(1)).toHaveText("Dalmation");
    await expect(s).toContainText("Friendly dog from England (zh)");
    await expect(s).toContainText("Great dog for a Fire Station (zh)");
    const key = { productid: "K9-BD-01", locale: "zh_CN" };
    try {
      await update(page.request, "product_details", key, { name: "<b>Bull</b>", descn: "<i>wild</i> & loud" });
      await clearCaches(page.request);
      await go(page, "zh_CN", "category", { category_id: "DOGS" });
      const t = screenOf(page);
      await expect(t.locator('a[href*="product_id=K9-BD-01"]')).toHaveText("<b>Bull</b>");
      await expect(t).toContainText("<i>wild</i> & loud");
      expect(await t.locator("b, i").count()).toBe(0);
    } finally {
      await update(page.request, "product_details", key, { name: "Bulldog", descn: "Friendly dog from England (zh)" });
      await clearCaches(page.request);
    }
  });

  // case: SWHJ9-C-1704@v1
  test("[SWHJ9-C-1704] the Chinese category page links 前一个 with the category id, previous start and count 2 and 下一个 with the next start and page size", async ({ page }) => {
    await go(page, "zh_CN", "category", { category_id: "DOGS", start: 2, count: 2 });
    const prev = await hrefOf(screenOf(page).getByRole("link", { name: "前一个" }));
    expect(prev).toContain("category_id=DOGS");
    expect(prev).toContain("start=0");
    expect(prev).toContain("count=2");
    await clearCaches(page.request);
    await go(page, "zh_CN", "category", { category_id: "DOGS" });
    const next = await hrefOf(screenOf(page).getByRole("link", { name: "下一个" }));
    expect(next).toContain("category_id=DOGS");
    expect(next).toContain("start=2");
    expect(next).toContain("count=2");
  });

  // case: SWHJ9-C-1705@v1
  test("[SWHJ9-C-1705] the Chinese item page sets zh_CN, titles with attribute and product name, shows 价格表价格： and 给您的价格： in zh_CN currency and 加入购物筐", async ({ page }) => {
    await go(page, "zh_CN", "item", { item_id: "EST-6" });
    const s = screenOf(page);
    await expect(page).toHaveTitle(/Attr EST-6\s*Bulldog/);
    await expect(s.locator('img[src*="EST-6.gif"]')).toBeVisible();
    await expect(s).toContainText("价格表价格：");
    await expect(s).toContainText("给您的价格：");
    expect(((await s.textContent()) ?? "")).toMatch(/[¥￥]\s?\d/);
    const add = await hrefOf(s.getByRole("link", { name: "加入购物筐" }));
    expect(add).toContain("action=purchase");
    expect(add).toContain("EST-6");
    const r = await page.goto("/catalog/zh_CN/item?item_id=NO-SUCH");
    expect(r?.status()).toBeLessThan(500);
  });

  // case: SWHJ9-C-1706@v1
  test("[SWHJ9-C-1706] the Chinese search page takes start and count when count is present, otherwise 0 and 2, and shows 没有发现您所搜索的商品！ for none", async ({ page }) => {
    await go(page, "zh_CN", "search", { keywords: "bulldog" });
    expect(await screenOf(page).getByRole("link", { name: /Attr EST-/ }).count()).toBe(2);
    await go(page, "zh_CN", "search", { keywords: "bulldog", start: 2, count: 2 });
    expect(await screenOf(page).getByRole("link", { name: /Attr EST-/ }).count()).toBe(1);
    await go(page, "zh_CN", "search", { keywords: "zzzznothing" });
    await expect(screenOf(page)).toContainText("没有发现您所搜索的商品！");
    await go(page, "zh_CN", "search", { keywords: "", count: 2, start: 0 });
    await expect(screenOf(page)).toContainText("没有发现您所搜索的商品！");
  });

  // case: SWHJ9-C-1707@v1
  test("[SWHJ9-C-1707] the Chinese sidebar has the title 宠物 and a link per zh_CN category to the category screen, cached for 300000 ms", async ({ page }) => {
    const c = (await desc(page.request, "caches")) as Record<string, { scope: string; duration: number }>;
    const entry = Object.entries(c).find(([n]) => /sidebar.*(zh|cn)/i.test(n));
    expect(entry![1].duration).toBe(300000);
    await go(page, "zh_CN", "main");
    const sb = region(page, "sidebar");
    await expect(sb).toContainText("宠物");
    const links = sb.locator('a[href*="category_id="]');
    expect(await links.count()).toBe(5);
    expect(await hrefOf(links.first())).toContain("category_id=");
  });

  // case: SWHJ9-C-1708@v1
  test("[SWHJ9-C-1708] the zh template is UTF-8 HTML with the 20% sidebar, 60% body, mylist column, white background, petstore styles and a 100% layout table", async ({ page }) => {
    const r = await page.goto("/catalog/zh_CN/main");
    expect(r?.headers()["content-type"]).toContain("text/html;charset=UTF-8");
    expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe("rgb(255, 255, 255)");
    const css = await page.evaluate(() => Array.from(document.styleSheets).flatMap((s) => Array.from(s.cssRules).map((x) => x.cssText)).join("\n"));
    for (const cls of ["petstore", "petstore_title", "petstore_footer", "petstore_listing", "petstore_form"]) expect(css, cls).toContain(`.${cls}`);
    expect(css).toMatch(/Helvetica, Arial, sans-serif/);
    expect(css).toMatch(/small/);
    expect(css).toMatch(/x-small/);
    const table = page.locator("table").first();
    expect(await table.getAttribute("width")).toBe("100%");
    expect(await table.getAttribute("height")).toBe("100%");
    await expect(region(page, "banner").locator("xpath=ancestor-or-self::td[1]")).toHaveAttribute("colspan", "3");
    await expect(region(page, "advicebanner").locator("xpath=ancestor-or-self::td[1]")).toHaveAttribute("colspan", "3");
    await expect(region(page, "footer").locator("xpath=ancestor-or-self::td[1]")).toHaveAttribute("colspan", "3");
    await expect(region(page, "banner").locator('xpath=ancestor-or-self::*[self::td or self::tr][@height="100"]').first()).toBeAttached();
    const x = async (n: string) => (await region(page, n).boundingBox())!.x;
    expect(await x("body")).toBeLessThan(await x("mylist"));
    const w = async (n: string) => (await region(page, n).boundingBox())!.width;
    const total = (await table.boundingBox())!.width;
    expect(Math.abs((await w("sidebar")) / total - 0.2)).toBeLessThan(0.03);
    expect(Math.abs((await w("body")) / total - 0.6)).toBeLessThan(0.03);
  });
});
