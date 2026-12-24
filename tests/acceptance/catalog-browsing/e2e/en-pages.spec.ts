import { expect, test } from "@playwright/test";
import { clearCaches, desc, go, region, screen, screenOf, update, profile } from "../api/harness";
import { seedOnce } from "../api/seed";

// Written from the approved cases of catalog-browsing (English storefront pages and shared chrome);
// each test cites its case above it. Pages: /catalog/en_US/{main|category|product|item|search|error}
// with the legacy query parameters; regions have data-testid banner, sidebar, body, mylist,
// advicebanner, footer; the root has data-testid="screen". Page-fragment caches are cleared before
// every test, because the product, category and sidebar fragments are cached for 5 minutes.

const ensure = seedOnce();
test.beforeEach(async ({ page }) => {
  await ensure(page.request);
  await clearCaches(page.request);
});

const hrefOf = async (l: ReturnType<typeof screenOf>) => (await l.getAttribute("href")) ?? "";

test.describe("catalog-browsing: English pages", () => {
  // case: SWHJ9-C-1418@v1
  test("[SWHJ9-C-1418] the banner has a keywords box of size 8, a Search button to the search screen, Account and Cart links, Sign in and the logo", async ({ page }) => {
    await go(page, "en_US", "main");
    const banner = region(page, "banner");
    const box = banner.locator('input[name="keywords"]');
    await expect(box).toHaveAttribute("size", "8");
    await expect(banner.getByRole("button", { name: "Search" })).toBeVisible();
    expect(await banner.locator("form").first().getAttribute("action")).toContain("search");
    await expect(banner.getByRole("link", { name: "Account" })).toBeVisible();
    await expect(banner.getByRole("link", { name: "Cart" })).toBeVisible();
    await expect(banner.getByRole("link", { name: "Sign in" })).toBeVisible();
    const logo = banner.locator('img[alt="Java Pet Store Demo logo"]');
    await expect(logo).toBeVisible();
    expect(await logo.locator("xpath=ancestor::a").getAttribute("href")).toContain("main");
  });

  // case: SWHJ9-C-1419@v1
  test("[SWHJ9-C-1419] the category page takes start and count from the request when count is present, otherwise starts at 0 with 2 per page, always in en_US", async ({ page }) => {
    await go(page, "en_US", "category", { category_id: "DOGS" });
    await expect(screenOf(page)).toContainText("Bulldog");
    await expect(screenOf(page)).toContainText("Dalmation");
    await expect(screenOf(page)).not.toContainText("Poodle");
    await clearCaches(page.request);
    await go(page, "en_US", "category", { category_id: "DOGS", start: 2, count: 2 });
    await expect(screenOf(page)).toContainText("Poodle");
    await expect(screenOf(page)).not.toContainText("Bulldog");
    await clearCaches(page.request);
    await go(page, "en_US", "category", { category_id: "DOGS", count: 2 });
    await expect(screenOf(page)).toContainText("Bulldog");
    await clearCaches(page.request);
    await go(page, "en_US", "category", { category_id: "DOGS", locale: "ja_JP" });
    await expect(screenOf(page)).toContainText("Bulldog");
  });

  // case: SWHJ9-C-1420@v1
  test("[SWHJ9-C-1420] the item page shows attribute and product name, image, List Price and Your Price as en_US currency and an Add to Cart link", async ({ page }) => {
    await go(page, "en_US", "item", { item_id: "EST-6" });
    const body = region(page, "body");
    await expect(body).toContainText("Attr EST-6");
    await expect(body).toContainText("Bulldog");
    await expect(body.locator('img[src*="EST-6.gif"]')).toBeVisible();
    await expect(body).toContainText("List Price:");
    await expect(body).toContainText("$18.50");
    await expect(body).toContainText("Your Price:");
    await expect(body).toContainText("$16.50");
    const add = body.getByRole("link", { name: "Add to Cart" });
    const href = await hrefOf(add);
    expect(href).toContain("action=purchase");
    expect(href).toContain("EST-6");
  });

  // case: SWHJ9-C-1421@v1
  test("[SWHJ9-C-1421] pages offer language flags with their alt texts, the Japanese logo links to main and the search form submits to search", async ({ page }) => {
    await go(page, "en_US", "main");
    await expect(page.locator('img[alt="Change the Language to English"]')).toBeVisible();
    await expect(page.locator('img[alt="日本語のJava ペット屋さんデモへ "]')).toBeVisible();
    await expect(page.locator('img[alt="中文版的Java 宠物商店样板 "]')).toBeVisible();
    await go(page, "ja_JP", "main");
    const logo = page.locator('img[alt="Java ペット屋さんデモ ロゴマーク"]');
    await expect(logo).toBeVisible();
    expect(await logo.locator("xpath=ancestor::a").getAttribute("href")).toContain("main.screen");
    expect(await region(page, "banner").locator("form").first().getAttribute("action")).toContain("search.screen");
  });

  // case: SWHJ9-C-1525@v1
  test("[SWHJ9-C-1525] language flags for en_US, ja_JP and zh_CN carry their Change the Language texts and locale parameters", async ({ page }) => {
    await go(page, "en_US", "main");
    for (const [alt, loc] of [["English", "en_US"], ["Japanese", "ja_JP"], ["Chinese", "zh_CN"]]) {
      const flag = page.getByAltText(`Change the Language to ${alt}`).first();
      await expect(flag).toBeVisible();
      const link = flag.locator("xpath=ancestor::a");
      expect(await link.getAttribute("href")).toContain(`locale=${loc}`);
    }
  });

  // case: SWHJ9-C-1524@v1
  test("[SWHJ9-C-1524] the advice banner shows the favorite category's banner image only when the banner preference is true", async ({ page }) => {
    await profile(page.request, { banner: true, favoriteCategory: "CATS" });
    await go(page, "en_US", "main");
    await expect(region(page, "advicebanner").locator('img[src*="images/banner_cats.gif"]')).toBeVisible();
    await profile(page.request, { banner: false, favoriteCategory: "CATS" });
    await go(page, "en_US", "main");
    await expect(region(page, "advicebanner").locator("img")).toHaveCount(0);
  });

  // case: SWHJ9-C-1526@v1
  test("[SWHJ9-C-1526] the category page is titled Products for this Category, links each product and pages with Previous and Next", async ({ page }) => {
    await go(page, "en_US", "category", { category_id: "DOGS" });
    const s = screenOf(page);
    await expect(s).toContainText("Products for this Category");
    const link = s.getByRole("link", { name: "Bulldog" });
    expect(await hrefOf(link)).toContain("product_id=K9-BD-01");
    await expect(s).toContainText("Friendly dog from England");
    await expect(s.getByRole("link", { name: "Previous" })).toHaveCount(0);
    const next = await hrefOf(s.getByRole("link", { name: "Next" }));
    expect(next).toContain("start=2");
    expect(next).toContain("count=2");
    await clearCaches(page.request);
    await go(page, "en_US", "category", { category_id: "DOGS", start: 2, count: 2 });
    const prev = await hrefOf(screenOf(page).getByRole("link", { name: "Previous" }));
    expect(prev).toContain("start=0");
    expect(prev).toContain("count=2");
  });

  // case: SWHJ9-C-1696@v1
  test("[SWHJ9-C-1696] the category page output is cached in context scope for 300000 ms and shared whatever the category or paging", async ({ page }) => {
    const c = (await desc(page.request, "caches")) as Record<string, { scope: string; duration: number }>;
    const entry = Object.entries(c).find(([n]) => n.startsWith("category"));
    expect(entry, "a category cache entry").toBeDefined();
    expect(entry![1]).toMatchObject({ scope: "context", duration: 300000 });
    await go(page, "en_US", "category", { category_id: "DOGS" });
    await expect(screenOf(page)).toContainText("Bulldog");
    await go(page, "en_US", "category", { category_id: "CATS" });
    await expect(screenOf(page)).toContainText("Bulldog");
    await expect(screenOf(page)).not.toContainText("Manx");
  });

  // case: SWHJ9-C-1527@v1
  test("[SWHJ9-C-1527] the footer carries the demo disclaimer, the three links and the 2003 copyright", async ({ page }) => {
    await go(page, "en_US", "main");
    const f = region(page, "footer");
    await expect(f).toContainText("The Java Pet Store Demo is");
    await expect(f.locator('a[href="http://java.sun.com/blueprints/enterprise/"]').first()).toBeVisible();
    for (const n of ["Java BluePrints for the Enterprise", "Java Software", "Sun Microsystems"]) await expect(f.getByRole("link", { name: n }).first()).toBeVisible();
    await expect(f).toContainText("© 2003 Sun Microsystems Inc. All rights reserved. Use is subject to license terms.");
  });

  // case: SWHJ9-C-1412@v1
  test("[SWHJ9-C-1412] the footer contact link has the href blueprints-interest@java.sun.com without mailto:", async ({ page }) => {
    await go(page, "en_US", "main");
    const l = page.locator('a[href="blueprints-interest@java.sun.com"]').first();
    await expect(l).toBeAttached();
    expect(await page.locator('a[href^="mailto:blueprints-interest"]').count()).toBe(0);
  });

  // case: SWHJ9-C-1528@v1
  test("[SWHJ9-C-1528] the general error page shows the exception, a substitute for null, the heading, texts and stack trace", async ({ page }) => {
    await go(page, "en_US", "error", { exception: "boom" });
    const s = screenOf(page);
    await expect(page).toHaveTitle(/Server Error: boom/);
    await expect(s.getByRole("heading", { name: "Server Error" })).toBeVisible();
    await expect(s).toContainText("Oops! Your request cannot be completed. The server got the following error.");
    await expect(s).toContainText("Please notify the administrator. Thank you.");
    await expect(s.getByTestId("stack-trace")).toBeVisible();
    await go(page, "en_US", "error");
    await expect(screenOf(page)).toContainText("Exception UNAVAILABLE: Tracing Stack...");
  });

  // case: SWHJ9-C-1529@v1
  test("[SWHJ9-C-1529] the welcome page is titled Java[tm] Pet Store Demo 1.3.2 with banner, heading, description and copyright", async ({ page }) => {
    await page.goto("/catalog/welcome");
    await expect(page).toHaveTitle("Java[tm] Pet Store Demo 1.3.2");
    const s = screenOf(page);
    await expect(s.getByRole("heading", { name: "Java Pet Store Demo 1.3.2" })).toBeVisible();
    await expect(s.getByRole("link", { name: "Java BluePrints for the Enterprise" }).first()).toBeVisible();
    await expect(s).toContainText("The Java Pet Store Demo is a sample application brought to ");
    await expect(s).toContainText("Java Software");
    await expect(s).toContainText("Sun Microsystems");
    await expect(s).toContainText("Copyright © 2003 Sun Microsystems, Inc. All Rights Reserved.");
  });

  // case: SWHJ9-C-1530@v1
  test("[SWHJ9-C-1530] the welcome page offers enter the store (forcefully=false), repopulate (forcefully=true) and the administrator client", async ({ page }) => {
    await page.goto("/catalog/welcome");
    const s = screenOf(page);
    await expect(s).toContainText("To start using the demo, ");
    expect(await hrefOf(s.getByRole("link", { name: "enter the store" }))).toContain("forcefully=false");
    await expect(s).toContainText("You may also forcefully ");
    expect(await hrefOf(s.getByRole("link", { name: "repopulate the demo's database" }))).toContain("forcefully=true");
    await expect(s).toContainText("(Be prepared to wait for a while as the database is populated.)");
    await expect(s).toContainText("You can also use the ");
    await expect(s.getByRole("link", { name: "administrator client" })).toBeVisible();
  });

  // case: SWHJ9-C-1408@v1
  test("[SWHJ9-C-1408] a request for the application root with no file name serves the welcome page index.jsp", async ({ page }) => {
    const r = await page.goto("/catalog/");
    expect(r?.status()).toBe(200);
    await expect(screenOf(page)).toHaveAttribute("data-screen", /index|welcome/);
    await expect(page).toHaveTitle("Java[tm] Pet Store Demo 1.3.2");
  });

  // case: SWHJ9-C-1417@v1
  test("[SWHJ9-C-1417] a request to the directory root serves index.jsp as the home page", async ({ page }) => {
    const r = await page.goto("/catalog");
    expect(r?.status()).toBe(200);
    await expect(screenOf(page)).toHaveAttribute("data-screen", /index|welcome/);
    const welcome = await page.request.get("/api/catalog/descriptors/web");
    expect((await welcome.json()).welcomeFiles).toContain("index.jsp");
  });

  // case: SWHJ9-C-1538@v1
  test("[SWHJ9-C-1538] the product page takes start and count when count is present, otherwise 0 and 2, always en_US, and caches under product_en_US", async ({ page }) => {
    const c = (await desc(page.request, "caches")) as Record<string, { scope: string; duration: number }>;
    expect(c.product_en_US.duration).toBe(300000);
    await go(page, "en_US", "product", { product_id: "K9-BD-01" });
    expect(await screenOf(page).getByRole("link", { name: /Attr EST-/ }).count()).toBe(2);
    await clearCaches(page.request);
    await go(page, "en_US", "product", { product_id: "K9-BD-01", start: 2, count: 2, locale: "ja_JP" });
    await expect(screenOf(page)).toContainText("Attr EST-");
    expect(await screenOf(page).getByRole("link", { name: /Attr EST-/ }).count()).toBe(1);
    await expect(screenOf(page)).toContainText("Bulldog");
  });

  // case: SWHJ9-C-1700@v1
  test("[SWHJ9-C-1700] the product page is titled Items for this Product, shows each item with list cost and an Add to Cart link, and no empty message", async ({ page }) => {
    await go(page, "en_US", "product", { product_id: "K9-BD-01" });
    const s = screenOf(page);
    await expect(s).toContainText("Items for this Product");
    const link = s.getByRole("link", { name: "Attr EST-6 Bulldog" });
    expect(await hrefOf(link)).toContain("EST-6");
    await expect(s).toContainText("Item EST-6 en_US");
    await expect(s).toContainText("$18.50");
    const add = await hrefOf(s.getByRole("link", { name: "Add to Cart" }).first());
    expect(add).toContain("action=purchase");
    await clearCaches(page.request);
    await go(page, "en_US", "product", { product_id: "NO-SUCH" });
    await expect(screenOf(page)).toContainText("Items for this Product");
    await expect(screenOf(page).getByRole("link", { name: "Add to Cart" })).toHaveCount(0);
    await expect(screenOf(page)).not.toContainText(/no (results|items)/i);
  });

  // case: SWHJ9-C-1430@v1
  test("[SWHJ9-C-1430] the product page shows Previous and Next links and reuses the cached output for 300000 ms whatever was requested", async ({ page }) => {
    await go(page, "en_US", "product", { product_id: "K9-BD-01", start: 2, count: 2 });
    const prev = await hrefOf(screenOf(page).getByRole("link", { name: "Previous" }));
    expect(prev).toContain("start=0");
    expect(prev).toContain("count=2");
    await clearCaches(page.request);
    await go(page, "en_US", "product", { product_id: "K9-BD-01" });
    const next = await hrefOf(screenOf(page).getByRole("link", { name: "Next" }));
    expect(next).toContain("start=2");
    expect(next).toContain("count=2");
    await go(page, "en_US", "product", { product_id: "K9-DL-01", start: 2, count: 2 });
    await expect(screenOf(page).getByRole("link", { name: "Next" })).toBeVisible();
    await expect(screenOf(page)).toContainText("Bulldog");
  });

  // case: SWHJ9-C-1697@v1
  test("[SWHJ9-C-1697] the cached product fragment ignores product id, start and count for 300000 ms and an empty result shows only the title and an empty table", async ({ page }) => {
    await go(page, "en_US", "product", { product_id: "K9-BD-01" });
    await go(page, "en_US", "product", { product_id: "FI-SW-01", start: 7, count: 99 });
    await expect(screenOf(page)).toContainText("Bulldog");
    await expect(screenOf(page)).not.toContainText("Angelfish");
    await clearCaches(page.request);
    await go(page, "en_US", "product", { product_id: "FI-SW-01", start: "x", count: "y" });
    await expect(screenOf(page)).toContainText("Items for this Product");
    await clearCaches(page.request);
    await go(page, "en_US", "product", { product_id: "K9-BD-01", start: 99, count: 2 });
    await expect(screenOf(page)).toContainText("Items for this Product");
    await expect(screenOf(page).getByRole("link", { name: /Attr EST-/ })).toHaveCount(0);
    await expect(screenOf(page)).not.toContainText("Bulldog");
    expect(await screenOf(page).locator("tr").filter({ has: page.locator("td") }).count()).toBeLessThanOrEqual(1);
  });

  // case: SWHJ9-C-1431@v1
  test("[SWHJ9-C-1431] the search page takes start and count when count is present, otherwise 0 and 2, always en_US, and reports no results", async ({ page }) => {
    await go(page, "en_US", "search", { keywords: "bulldog" });
    expect(await screenOf(page).getByRole("link", { name: /Attr EST-/ }).count()).toBe(2);
    await go(page, "en_US", "search", { keywords: "bulldog", start: 2, count: 2 });
    expect(await screenOf(page).getByRole("link", { name: /Attr EST-/ }).count()).toBe(1);
    await go(page, "en_US", "search", { keywords: "", count: 2, start: 0 });
    await expect(screenOf(page)).toContainText("No results were found for your search.");
    await expect(screenOf(page).getByRole("link", { name: "Previous" })).toHaveCount(0);
    await expect(screenOf(page).getByRole("link", { name: "Next" })).toHaveCount(0);
    await go(page, "en_US", "search", { keywords: "zzzznothing" });
    await expect(screenOf(page)).toContainText("No results were found for your search.");
  });

  // case: SWHJ9-C-1432@v1
  test("[SWHJ9-C-1432] search results show the heading, the keywords in bold, each item with unit cost and an Add to Cart link", async ({ page }) => {
    await go(page, "en_US", "search", { keywords: "bulldog dog" });
    const s = screenOf(page);
    await expect(s).toContainText("Search Results:");
    await expect(s).toContainText("Items matching any of:");
    await expect(s.locator("b", { hasText: "bulldog dog" })).toBeVisible();
    await expect(s.getByRole("link", { name: "Attr EST-6 Bulldog" })).toBeVisible();
    await expect(s).toContainText("$16.50");
    await expect(s).not.toContainText("$18.50");
    expect(await hrefOf(s.getByRole("link", { name: "Add to Cart" }).first())).toContain("action=purchase");
  });

  // case: SWHJ9-C-1539@v1
  test("[SWHJ9-C-1539] the search page shows Previous with the keywords, previous start and count 2, and Next with the next start and page size", async ({ page }) => {
    await go(page, "en_US", "search", { keywords: "bulldog", start: 2, count: 2 });
    const prev = await hrefOf(screenOf(page).getByRole("link", { name: "Previous" }));
    expect(prev).toContain("keywords=bulldog");
    expect(prev).toContain("start=0");
    expect(prev).toContain("count=2");
    await go(page, "en_US", "search", { keywords: "bulldog" });
    const next = await hrefOf(screenOf(page).getByRole("link", { name: "Next" }));
    expect(next).toContain("keywords=bulldog");
    expect(next).toContain("start=2");
    expect(next).toContain("count=2");
  });

  // case: SWHJ9-C-1433@v1
  test("[SWHJ9-C-1433] the English sidebar is cached for 300000 ms at application scope as sidebar_en_US, so a category change does not show", async ({ page }) => {
    const c = (await desc(page.request, "caches")) as Record<string, { scope: string; duration: number }>;
    expect(c.sidebar_en_US).toMatchObject({ scope: "application", duration: 300000 });
    await go(page, "en_US", "main");
    await expect(region(page, "sidebar")).toContainText("Dogs");
    await update(page.request, "category_details", { catid: "DOGS", locale: "en_US" }, { name: "Hounds" });
    try {
      await go(page, "en_US", "main");
      await expect(region(page, "sidebar")).toContainText("Dogs");
      await expect(region(page, "sidebar")).not.toContainText("Hounds");
      await clearCaches(page.request);
      await go(page, "en_US", "main");
      await expect(region(page, "sidebar")).toContainText("Hounds");
    } finally {
      await update(page.request, "category_details", { catid: "DOGS", locale: "en_US" }, { name: "Dogs" });
    }
  });

  // case: SWHJ9-C-1540@v1
  test("[SWHJ9-C-1540] the English sidebar has the header Pets and one link per category to its category page", async ({ page }) => {
    await go(page, "en_US", "main");
    const sb = region(page, "sidebar");
    await expect(sb).toContainText("Pets");
    for (const [id, name] of [["BIRDS", "Birds"], ["CATS", "Cats"], ["DOGS", "Dogs"], ["FISH", "Fish"], ["REPTILES", "Reptiles"]])
      expect(await hrefOf(sb.getByRole("link", { name }))).toContain(`category_id=${id}`);
  });

  // case: SWHJ9-C-1429@v1
  test("[SWHJ9-C-1429] My List shows only when the preference is true, with at most 10 products of the favorite category in en_US", async ({ page }) => {
    await profile(page.request, { mylist: false, favoriteCategory: "DOGS" });
    await go(page, "en_US", "main");
    await expect(region(page, "mylist")).toHaveText("");
    await profile(page.request, { mylist: true, favoriteCategory: "DOGS" });
    await go(page, "en_US", "main");
    await expect(region(page, "mylist")).toContainText("Bulldog");
    expect(await region(page, "mylist").getByRole("link").count()).toBeLessThanOrEqual(10);
  });

  // case: SWHJ9-C-1537@v1
  test("[SWHJ9-C-1537] the My List panel has the heading My List and one link per product opening its product page", async ({ page }) => {
    await profile(page.request, { mylist: true, favoriteCategory: "DOGS" });
    await go(page, "en_US", "main");
    const m = region(page, "mylist");
    await expect(m).toContainText("My List");
    expect(await hrefOf(m.getByRole("link", { name: "Poodle" }))).toContain("product_id=K9-PO-02");
    expect(await m.getByRole("link").count()).toBe(4);
  });

  // case: SWHJ9-C-1699@v1
  test("[SWHJ9-C-1699] the main page has the splash image images/splash.gif, 350 by 355, as a clickable map of the five categories", async ({ page }) => {
    await go(page, "en_US", "main");
    const img = page.locator('img[alt="Pet Selection Map"]');
    await expect(img).toHaveAttribute("src", /images\/splash\.gif/);
    await expect(img).toHaveAttribute("width", "350");
    await expect(img).toHaveAttribute("height", "355");
    const map = page.locator("map area");
    expect(await map.count()).toBe(6);
    for (const [alt, cat] of [["Birds", "BIRDS"], ["Fish", "FISH"], ["Dogs", "DOGS"], ["Reptiles", "REPTILES"], ["Cats", "CATS"]])
      expect(await page.locator(`map area[alt="${alt}"]`).first().getAttribute("href")).toContain(cat);
    expect(await page.locator('map area[alt="Birds"]').count()).toBe(2);
  });

  // case: SWHJ9-C-1701@v1
  test("[SWHJ9-C-1701] every page lays out title, banner, then sidebar 20%, body 60% and mylist, then advicebanner and footer, as UTF-8 on white", async ({ page, request }) => {
    const r = await page.goto("/catalog/en_US/main");
    expect(r?.headers()["content-type"]).toContain("text/html;charset=UTF-8");
    const title = (await screen(request, "main", "en_US")).title;
    expect(title).toBeTruthy();
    await expect(region(page, "title")).toContainText(title);
    const y = async (n: string) => (await region(page, n).boundingBox())!.y;
    expect(await y("banner")).toBeLessThan(await y("sidebar"));
    expect(await y("sidebar")).toBeLessThan(await y("advicebanner"));
    expect(await y("advicebanner")).toBeLessThanOrEqual(await y("footer"));
    const x = async (n: string) => (await region(page, n).boundingBox())!.x;
    expect(await x("sidebar")).toBeLessThan(await x("body"));
    expect(await x("body")).toBeLessThan(await x("mylist"));
    const w = async (n: string) => (await region(page, n).boundingBox())!.width;
    const total = (await page.locator("table").first().boundingBox())!.width;
    expect(Math.abs((await w("sidebar")) / total - 0.2)).toBeLessThan(0.03);
    expect(Math.abs((await w("body")) / total - 0.6)).toBeLessThan(0.03);
    expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe("rgb(255, 255, 255)");
  });
});
