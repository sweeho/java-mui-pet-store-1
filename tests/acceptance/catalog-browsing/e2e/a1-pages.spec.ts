import { expect, test, type Page } from "@playwright/test";
import { readFileSync } from "node:fs";
import { go, insert, region } from "../api/harness";
import { seed } from "../api/seed";

// Written from the approved cases SWHJ9-C-2868 to SWHJ9-C-2917 of catalog-browsing.

test.beforeEach(async ({ request }) => seed(request));

const addDogs = async (page: Page, n: number) => {
  for (let i = 1; i <= n; i++) {
    const id = `K9-X${i}`;
    await insert(page.request, "product", { productid: id, catid: "DOGS" });
    for (const [l, name] of [["en_US", `Extra${i}`], ["ja_JP", `エクストラ${i}`], ["zh_CN", `Extra${i}`]])
      await insert(page.request, "product_details", { productid: id, locale: l, name, image: `${id}.gif`, descn: `extra ${i}` });
  }
};
const links = (page: Page, hrefPart: string) => region(page, "body").locator(`a[href*="${hrefPart}"]`);
const signOn = async (page: Page) => {
  const r = await page.request.post("/api/catalog/ops/session.signOn", { data: {} });
  expect(r.status()).toBe(200);
};

test.describe("catalog-browsing: locale and paging", () => {
  // case: SWHJ9-C-2868@v1
  test("[SWHJ9-C-2868] with no locale chosen the catalog is shown in en_US", async ({ page }) => {
    await page.goto("/catalog/");
    await expect(region(page, "sidebar")).toContainText("Pets");
  });

  // case: SWHJ9-C-2870@v1
  test("[SWHJ9-C-2870] a product with 5 items shows 2 items and a next-page link", async ({ page }) => {
    for (const id of ["EST-20", "EST-21"]) {
      await insert(page.request, "item", { itemid: id, productid: "K9-BD-01" });
      await insert(page.request, "item_details", { itemid: id, locale: "en_US", listprice: 1, unitcost: 1, image: "x.gif", descn: "d", attr1: `Attr ${id}` });
    }
    await go(page, "en_US", "product", { product_id: "K9-BD-01" });
    await expect(links(page, "item_id")).toHaveCount(2);
    await expect(page.getByRole("link", { name: "Next" })).toBeVisible();
  });
});

test.describe("catalog-browsing: framework pages", () => {
  // case: SWHJ9-C-2871@v1
  test("[SWHJ9-C-2871] the locale page shows Actions, the label and the button", async ({ page }) => {
    await page.goto("/catalog/waf/actions");
    await expect(page.getByText("Actions").first()).toBeVisible();
    await expect(page.getByText("Set Locale to:")).toBeVisible();
    await expect(page.getByRole("button", { name: "Change Locale" })).toBeVisible();
  });

  // case: SWHJ9-C-2872@v1
  test("[SWHJ9-C-2872] the locale select lists four languages in order with none selected", async ({ page }) => {
    await page.goto("/catalog/waf/actions");
    const select = page.locator("select").first();
    expect(await select.locator("option").allTextContents()).toEqual(["US English", "German", "Japanese", "Simplified Chinese"]);
    expect(await select.evaluate((s: HTMLSelectElement) => Array.from(s.options).some((o) => o.defaultSelected))).toBe(false);
  });

  // case: SWHJ9-C-2873@v1
  test("[SWHJ9-C-2873] submitting the locale form sends a GET carrying ja_JP", async ({ page }) => {
    await page.goto("/catalog/waf/actions");
    await page.locator("select").first().selectOption({ label: "Japanese" });
    const [req] = await Promise.all([
      page.waitForRequest((r) => r.method() === "GET" && r.url().includes("ja_JP")),
      page.getByRole("button", { name: "Change Locale" }).click(),
    ]);
    expect(req.method()).toBe("GET");
  });

  // case: SWHJ9-C-2875@v1
  test("[SWHJ9-C-2875] the client state page explains the Base64 state, the warning and the trade-offs", async ({ page }) => {
    await page.goto("/catalog/waf/client-state");
    const body = page.locator("body");
    await expect(body).toContainText("Client State Tag");
    await expect(body).toContainText("encoded in Base64 format");
    await expect(body).toContainText("Currenlty it is not recommended to use this tag with confidential data");
    await expect(body).toContainText(/scal/i);
    await expect(body).toContainText(/HTML clients/i);
    await expect(body).toContainText(/bandwidth/i);
  });

  // case: SWHJ9-C-2876@v1
  test("[SWHJ9-C-2876] each state value is sent once and the button has its own name", async ({ page }) => {
    await page.goto("/catalog/waf/client-state");
    const submit = page.locator('input[type="submit"], button[type="submit"], button').first();
    const buttonName = await submit.getAttribute("name");
    const buttonValue = (await submit.getAttribute("value")) ?? "";
    expect(buttonName, "the button has a name").toBeTruthy();
    const [req] = await Promise.all([
      page.waitForRequest((r) => r.method() === "POST" && !r.url().includes("/api/catalog/")),
      submit.click(),
    ]);
    const params = new URLSearchParams(req.postData() ?? "");
    const values = [...params.values()];
    for (const v of ["apple", "orange", "pear"]) expect(values.filter((x) => x === v), v).toHaveLength(1);
    const keys = [...params.keys()];
    expect(new Set(keys).size).toBe(keys.length);
    expect(params.getAll(buttonName as string)).toEqual([buttonValue]);
    for (const v of ["apple", "orange", "pear"]) expect(params.get(buttonName as string)).not.toBe(v);
  });

  // case: SWHJ9-C-2877@v1
  test("[SWHJ9-C-2877] the client cache link page has its heading, links, button and Japanese flags", async ({ page }) => {
    await page.goto("/catalog/waf/client-cache-link");
    await expect(page.getByRole("heading", { name: "Client Cache Link Tag" })).toBeVisible();
    await expect(page.getByAltText("Change the Locale to Japanese")).toHaveCount(2);
    expect(await page.getByRole("link").count()).toBeGreaterThanOrEqual(3);
    expect(await page.getByRole("button").count()).toBeGreaterThanOrEqual(1);
  });

  // case: SWHJ9-C-2879@v1
  test("[SWHJ9-C-2879] a repeat visit shows the red message with the count", async ({ page }) => {
    await page.goto("/catalog/waf/client-cache-link");
    await page.goto("/catalog/waf/client-cache-link?count=3");
    const msg = page.getByText("We have seen the results already 3 times");
    await expect(msg).toBeVisible();
    await expect(msg).toHaveCSS("color", "rgb(255, 0, 0)");
    // the list (Entry 0) comes first, then a line break, then the red message
    const ordered = await page.evaluate(() => {
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      let entry: Node | null = null;
      let message: Node | null = null;
      for (let t = walker.nextNode(); t; t = walker.nextNode()) {
        const text = t.textContent ?? "";
        if (!entry && text.includes("Entry 0")) entry = t;
        if (!message && text.includes("We have seen the results already")) message = t;
      }
      if (!entry || !message) return false;
      const follows = Node.DOCUMENT_POSITION_FOLLOWING;
      return [...document.querySelectorAll("br")].some(
        (br) => (entry!.compareDocumentPosition(br) & follows) !== 0 && (br.compareDocumentPosition(message!) & follows) !== 0,
      );
    });
    expect(ordered, "Entry 0, then a line break, then the message").toBe(true);
  });

  // case: SWHJ9-C-2882@v1
  test("[SWHJ9-C-2882] the Input Tag intro says six and the table lists six parameters", async ({ page }) => {
    await page.goto("/catalog/waf/input-tag");
    await expect(page.locator("body")).toContainText(/\bsix\b/i);
    const table = page.locator("table").first();
    for (const p of ["cssClass", "name", "type", "size", "maxlength", "validation"]) await expect(table).toContainText(p);
    expect(await table.locator("tr").filter({ has: page.locator("td") }).count()).toBe(6);
  });

  // case: SWHJ9-C-2883@v1
  test("[SWHJ9-C-2883] cssClass is spelled consistently in the table and the example", async ({ page }) => {
    await page.goto("/catalog/waf/input-tag");
    await expect(page.locator("table").first()).toContainText("cssClass");
    await expect(page.locator("pre, code").filter({ hasText: "cssClass" }).first()).toBeVisible();
    expect(await page.locator("body").innerText()).not.toContain("ccsClass");
  });

  // case: SWHJ9-C-2884@v1
  test("[SWHJ9-C-2884] the Input Tag page explains validation and the value sub tag with an example", async ({ page }) => {
    await page.goto("/catalog/waf/input-tag");
    const body = page.locator("body");
    await expect(body).toContainText(/text must be entered/i);
    await expect(body).toContainText(/JavaScript/i);
    await expect(body).toContainText(/parent form tag/i);
    await expect(page.locator("pre, code").filter({ hasText: /value/ }).first()).toBeVisible();
    await expect(page.locator("p, li, td").filter({ hasText: /value/i }).filter({ hasText: /field/i }).first()).toBeVisible();
  });
});

test.describe("catalog-browsing: roots and footer", () => {
  // case: SWHJ9-C-2874@v1
  test("[SWHJ9-C-2874] the application root shows the welcome page", async ({ page }) => {
    await page.goto("/catalog");
    await expect(page.getByTestId("screen")).toBeVisible();
    await expect(page.getByTestId("screen")).toHaveAttribute("data-screen", /welcome|main/i);
  });

  // case: SWHJ9-C-2893@v1
  test("[SWHJ9-C-2893] the directory root shows the welcome page", async ({ page }) => {
    await page.goto("/catalog/");
    await expect(page.getByTestId("screen")).toHaveAttribute("data-screen", /welcome|main/i);
  });

  // case: SWHJ9-C-2881@v1
  test("[SWHJ9-C-2881] the Blueprints Team link opens an email to blueprints-interest@java.sun.com", async ({ page }) => {
    await go(page, "en_US", "main");
    const link = region(page, "footer").getByRole("link", { name: "Blueprints Team" });
    await expect(link).toHaveAttribute("href", /^mailto:blueprints-interest@java\.sun\.com/);
  });
});

test.describe("catalog-browsing: banner", () => {
  // case: SWHJ9-C-2891@v1
  test("[SWHJ9-C-2891] with no category the dogs banner image is shown", async ({ page }) => {
    await go(page, "en_US", "main");
    await expect(page.locator('img[src*="banner_dogs"]').first()).toBeVisible();
  });

  // case: SWHJ9-C-2892@v1
  test("[SWHJ9-C-2892] choosing fish shows the fish banner image", async ({ page }) => {
    await go(page, "en_US", "category", { category_id: "FISH" });
    await expect(page.locator('img[src*="banner_fish"]').first()).toBeVisible();
  });

  // case: SWHJ9-C-2894@v1
  test("[SWHJ9-C-2894] a signed-on user sees Sign out and not Sign in", async ({ page }) => {
    await signOn(page);
    await go(page, "en_US", "main");
    await expect(region(page, "banner").getByRole("link", { name: "Sign out" })).toBeVisible();
    await expect(region(page, "banner").getByRole("link", { name: "Sign in" })).toHaveCount(0);
  });

  // case: SWHJ9-C-2895@v1
  test("[SWHJ9-C-2895] an anonymous user sees Sign in and not Sign out", async ({ page }) => {
    await go(page, "en_US", "main");
    await expect(region(page, "banner").getByRole("link", { name: "Sign in" })).toBeVisible();
    await expect(region(page, "banner").getByRole("link", { name: "Sign out" })).toHaveCount(0);
  });

  // case: SWHJ9-C-2896@v1
  test("[SWHJ9-C-2896] the banner search opens the search page with the keywords and shows Account and Cart", async ({ page }) => {
    await go(page, "en_US", "main");
    const banner = region(page, "banner");
    await expect(banner.getByRole("link", { name: "Account" })).toBeVisible();
    await expect(banner.getByRole("link", { name: "Cart" })).toBeVisible();
    await banner.getByRole("textbox").fill("angelfish");
    await banner.getByRole("button", { name: "Search" }).click();
    await expect(page.getByTestId("screen")).toHaveAttribute("data-screen", /search/i);
    expect(page.url()).toContain("angelfish");
  });

  // case: SWHJ9-C-2897@v1
  test("[SWHJ9-C-2897] the logo opens the main page", async ({ page }) => {
    await go(page, "en_US", "category", { category_id: "FISH" });
    await page.getByAltText("Java Pet Store Demo logo").click();
    await expect(page.getByTestId("screen")).toHaveAttribute("data-screen", /main/i);
  });

  // case: SWHJ9-C-2904@v1
  test("[SWHJ9-C-2904] the language links carry the three alt texts", async ({ page }) => {
    await go(page, "en_US", "main");
    await expect(page.getByAltText("Change the Language to English")).toBeVisible();
    await expect(page.getByAltText("日本語のJava ペット屋さんデモへ")).toBeVisible();
    await expect(page.getByAltText("中文版的Java 宠物商店样板")).toBeVisible();
  });

  // case: SWHJ9-C-2905@v1
  test("[SWHJ9-C-2905] the ja_JP language link changes the locale to ja_JP", async ({ page }) => {
    await go(page, "en_US", "main");
    await page.getByAltText("日本語のJava ペット屋さんデモへ").click();
    await expect(region(page, "sidebar")).toContainText("ペット");
  });

  // case: SWHJ9-C-2906@v1
  test("[SWHJ9-C-2906] the logo opens the main page and a search opens the search page", async ({ page }) => {
    await go(page, "ja_JP", "category", { category_id: "FISH" });
    await page.getByAltText("Java ペット屋さんデモ ロゴマーク").click();
    await expect(page.getByTestId("screen")).toHaveAttribute("data-screen", /main/i);
    await region(page, "banner").getByRole("textbox").fill("fish");
    await region(page, "banner").getByRole("button", { name: "検索" }).click();
    await expect(page.getByTestId("screen")).toHaveAttribute("data-screen", /search/i);
  });
});

test.describe("catalog-browsing: English pages", () => {
  // case: SWHJ9-C-2898@v1
  test("[SWHJ9-C-2898] the category page with start 2 and count 4 shows products from position 2", async ({ page }) => {
    await go(page, "en_US", "category", { category_id: "DOGS", start: 2, count: 4 });
    await expect(region(page, "body")).toContainText("Poodle");
    await expect(region(page, "body")).toContainText("Retriever");
    await expect(region(page, "body")).not.toContainText("Bulldog");
    await expect(region(page, "body")).not.toContainText("Dalmation");
  });

  // case: SWHJ9-C-2899@v1
  test("[SWHJ9-C-2899] the category page without a count shows 2 products from position 0", async ({ page }) => {
    await go(page, "en_US", "category", { category_id: "DOGS" });
    await expect(region(page, "body")).toContainText("Bulldog");
    await expect(region(page, "body")).toContainText("Dalmation");
    await expect(region(page, "body")).not.toContainText("Poodle");
  });

  // case: SWHJ9-C-2901@v1
  test("[SWHJ9-C-2901] the item page shows attribute, product name, image and en_US prices", async ({ page }) => {
    await go(page, "en_US", "item", { item_id: "EST-1" });
    const body = region(page, "body");
    await expect(body).toContainText("Attr EST-1");
    await expect(body).toContainText("Angelfish");
    await expect(body.locator("img").first()).toBeVisible();
    await expect(body).toContainText(/List Price:\s*\$16\.50/);
    await expect(body).toContainText(/Your Price:\s*\$10\.00/);
  });

  // case: SWHJ9-C-2902@v1
  test("[SWHJ9-C-2902] a user who selected ja_JP sees the item details and prices in ja_JP", async ({ page }) => {
    await go(page, "ja_JP", "item", { item_id: "EST-1" });
    const body = region(page, "body");
    await expect(body).toContainText("エンゼルフィッシュ");
    await expect(body).toContainText("Attr EST-1");
    await expect(body).toContainText(/[¥￥]\s?1[67]\b/);
    await expect(body).toContainText(/[¥￥]\s?10\b/);
    await expect(body).not.toContainText("$");
  });

  // case: SWHJ9-C-2903@v1
  test("[SWHJ9-C-2903] Add to Cart adds the item", async ({ page }) => {
    await go(page, "en_US", "item", { item_id: "EST-1" });
    const link = page.getByRole("link", { name: "Add to Cart" });
    await expect(link).toHaveAttribute("href", /EST-1/);
    await link.click();
    await expect(page).toHaveURL(/cart/i);
    await expect(page.getByTestId("screen")).toContainText("Angelfish");
  });
});

test.describe("catalog-browsing: Japanese pages", () => {
  // case: SWHJ9-C-2907@v1
  test("[SWHJ9-C-2907] the Japanese category page without a count shows 2 products under the title", async ({ page }) => {
    await go(page, "ja_JP", "category", { category_id: "DOGS" });
    const body = region(page, "body");
    await expect(body).toContainText("このカテゴリの商品");
    await expect(body).toContainText("ブルドッグ");
    await expect(body).toContainText("ダルメシアン");
    await expect(body).not.toContainText("プードル");
  });

  // case: SWHJ9-C-2908@v1
  test("[SWHJ9-C-2908] the Japanese category page with start 4 and count 4 shows 4 products", async ({ page }) => {
    await addDogs(page, 6);
    await go(page, "ja_JP", "category", { category_id: "DOGS", start: 4, count: 4 });
    await expect(links(page, "product_id")).toHaveCount(4);
    await expect(region(page, "body")).not.toContainText("ブルドッグ");
  });

  // case: SWHJ9-C-2909@v1
  test("[SWHJ9-C-2909] the Previous link at start 4 count 4 has start 0 and count 4", async ({ page }) => {
    await addDogs(page, 6);
    await go(page, "ja_JP", "category", { category_id: "DOGS", start: 4, count: 4 });
    const href = (await page.getByRole("link", { name: "前へ" }).getAttribute("href")) ?? "";
    expect(href).toMatch(/start=0\b/);
    expect(href).toMatch(/count=4\b/);
  });

  // case: SWHJ9-C-2910@v1
  test("[SWHJ9-C-2910] each product is a link with its name and description", async ({ page }) => {
    await go(page, "ja_JP", "category", { category_id: "DOGS" });
    await expect(region(page, "body").getByRole("link", { name: /ブルドッグ/ })).toBeVisible();
    await expect(region(page, "body")).toContainText("Friendly dog from England (ja)");
  });

  // case: SWHJ9-C-2911@v1
  test("[SWHJ9-C-2911] 前へ keeps the count of the request", async ({ page }) => {
    await addDogs(page, 6);
    await go(page, "ja_JP", "category", { category_id: "DOGS", start: 4, count: 4 });
    const href = (await page.getByRole("link", { name: "前へ" }).getAttribute("href")) ?? "";
    expect(href).toMatch(/start=0\b/);
    expect(href).toMatch(/count=4\b/);
  });

  // case: SWHJ9-C-2912@v1
  test("[SWHJ9-C-2912] 次へ has the next start and the page size 2", async ({ page }) => {
    await go(page, "ja_JP", "category", { category_id: "DOGS" });
    const href = (await page.getByRole("link", { name: "次へ" }).getAttribute("href")) ?? "";
    expect(href).toMatch(/start=2\b/);
    expect(href).toMatch(/count=2\b/);
  });

  // case: SWHJ9-C-2913@v1
  test("[SWHJ9-C-2913] the first page has no 前へ link", async ({ page }) => {
    await go(page, "ja_JP", "category", { category_id: "DOGS", start: 0 });
    await expect(region(page, "body")).toContainText("ブルドッグ");
    await expect(page.getByRole("link", { name: "前へ" })).toHaveCount(0);
  });

  // case: SWHJ9-C-2914@v1
  test("[SWHJ9-C-2914] the Japanese error page shows its heading and texts", async ({ page }) => {
    await go(page, "ja_JP", "error");
    const body = page.locator("body");
    await expect(body).toContainText("サーバエラー");
    await expect(body).toContainText("あなたのリクエストは正常に終了しませんでした。");
    await expect(body).toContainText("システム管理者にお問い合わせ下さい。");
  });

  // case: SWHJ9-C-2915@v1
  test("[SWHJ9-C-2915] the error page shows no stack trace and the details are in the error log", async ({ page }) => {
    await go(page, "ja_JP", "error", { message: "kaboom-detail" });
    const text = await page.locator("body").innerText();
    expect(text).toContain("サーバエラー");
    expect(text).not.toMatch(/\bat [\w.$]+\([\w.]*:?\d*\)/);
    expect(text).not.toMatch(/Exception/);
    expect(readFileSync(process.env.ACCEPTANCE_BACKEND_LOG ?? "", "utf8")).toContain("kaboom-detail");
  });

  // case: SWHJ9-C-2916@v1
  test("[SWHJ9-C-2916] an error message with a script tag is escaped and no script runs", async ({ page }) => {
    await go(page, "ja_JP", "error", { message: "<script>window.__ran=1</script>" });
    await expect(page.getByTestId("screen")).toBeVisible();
    expect(await page.evaluate(() => (window as unknown as { __ran?: number }).__ran)).toBeUndefined();
    expect(await page.content()).not.toContain("<script>window.__ran=1</script>");
    expect(await page.locator("body").innerText()).toContain("<script>window.__ran=1</script>");
  });

  // case: SWHJ9-C-2917@v1
  test("[SWHJ9-C-2917] the Japanese item page shows attribute, product name, image and the title in that order", async ({ page }) => {
    await go(page, "ja_JP", "item", { item_id: "EST-1" });
    await expect(page).toHaveTitle(/Attr EST-1\s*エンゼルフィッシュ/);
    await expect(region(page, "body")).toContainText(/Attr EST-1\s*エンゼルフィッシュ/);
    await expect(region(page, "body").locator("img").first()).toBeVisible();
  });
});
