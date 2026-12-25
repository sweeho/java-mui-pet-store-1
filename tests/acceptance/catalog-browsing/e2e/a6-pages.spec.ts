import { expect, test, type Page } from "@playwright/test";
import { go, region, screenOf, insert, update } from "../api/harness";
import { seedOnce } from "../api/seed";

// E2E cases 3360, 3367-3398, 3400-3402, 3425 and 3426 of catalog-browsing. Pages: /catalog/{locale}/{screen}
// with the legacy query parameters; regions carry data-testid title, banner, sidebar, body, mylist,
// advicebanner, footer; the session locale is read at POST /api/catalog/ops/session.locale and the
// cart at POST /api/cart/ops/session.cart. ?fail=general raises a general failure during the request.

const ensure = seedOnce();
test.beforeEach(async ({ page }) => {
  await ensure(page.request);
  await page.request.post("/api/catalog/cache/clear");
});

const sessionLocale = async (page: Page) => JSON.stringify((await (await page.request.post("/api/catalog/ops/session.locale", { data: {} })).json()).result);
const cartKeys = async (page: Page) => Object.keys((await (await page.request.post("/api/cart/ops/session.cart")).json()).result.items ?? {});
const box = async (page: Page, id: string) => {
  const b = await region(page, id).boundingBox();
  expect(b, `${id} is laid out`).not.toBeNull();
  return b!;
};
const addEmptyProduct = async (page: Page) => {
  await insert(page.request, "product", { productid: "RP-NONE", catid: "REPTILES" });
  for (const l of ["en_US", "ja_JP", "zh_CN"]) await insert(page.request, "product_details", { productid: "RP-NONE", locale: l, name: "Empty", image: "x.gif", descn: "none" });
};

test.describe("catalog-browsing: failures and empty product", () => {
  // case: SWHJ9-C-3360@v1
  test("[SWHJ9-C-3360] a general failure shows the general error page", async ({ page }) => {
    await go(page, "en_US", "main", { fail: "general" });
    await expect(screenOf(page)).toHaveAttribute("data-screen", "error");
    await expect(region(page, "title")).toContainText("General Error");
  });

  // case: SWHJ9-C-3367@v1
  test("[SWHJ9-C-3367] a product with no items shows only the title and an empty table", async ({ page }) => {
    await addEmptyProduct(page);
    await go(page, "en_US", "product", { product_id: "RP-NONE" });
    await expect(region(page, "body")).toContainText("Items for this Product");
    await expect(region(page, "body").locator("table")).toHaveCount(1);
    await expect(region(page, "body").locator("tbody tr")).toHaveCount(0);
    expect(((await region(page, "body").innerText()).replace("Items for this Product", "")).trim()).toBe("");
  });

  // case: SWHJ9-C-3377@v1
  test("[SWHJ9-C-3377] a product without items shows the title and an empty table, no message", async ({ page }) => {
    await addEmptyProduct(page);
    await go(page, "en_US", "product", { product_id: "RP-NONE" });
    const body = region(page, "body");
    await expect(body).toContainText("Items for this Product");
    await expect(body.locator("table")).toHaveCount(1);
    await expect(body.locator("tbody tr")).toHaveCount(0);
    expect(((await body.innerText()).replace("Items for this Product", "")).trim()).toBe("");
  });
});

test.describe("catalog-browsing: Japanese search results", () => {
  // case: SWHJ9-C-3368@v1
  test("[SWHJ9-C-3368] the Japanese result row shows the unit cost, not the list cost", async ({ page }) => {
    await go(page, "ja_JP", "search", { keywords: "エンゼル" });
    const body = region(page, "body");
    await expect(body).toContainText(/[¥￥]\s?10(?!\d)/);
    await expect(body).not.toContainText(/[¥￥]\s?1[67]/);
  });

  // case: SWHJ9-C-3369@v1
  test("[SWHJ9-C-3369] 前へ carries the keywords, the previous start and count 2", async ({ page }) => {
    await go(page, "ja_JP", "search", { keywords: "Item", start: 4, count: 2 });
    const href = (await region(page, "body").getByRole("link", { name: "前へ" }).getAttribute("href")) ?? "";
    expect(href).toContain("keywords=Item");
    expect(href).toMatch(/start=2(&|$)/);
    expect(href).toMatch(/count=2(&|$)/);
  });

  // case: SWHJ9-C-3370@v1
  test("[SWHJ9-C-3370] 次へ carries the keywords, the next start and count 2", async ({ page }) => {
    await go(page, "ja_JP", "search", { keywords: "Item", start: 0, count: 2 });
    const href = (await region(page, "body").getByRole("link", { name: "次へ" }).getAttribute("href")) ?? "";
    expect(href).toContain("keywords=Item");
    expect(href).toMatch(/start=2(&|$)/);
    expect(href).toMatch(/count=2(&|$)/);
  });

  // case: SWHJ9-C-3371@v1
  test("[SWHJ9-C-3371] the product page and the search page show the same unit cost", async ({ page }) => {
    await go(page, "ja_JP", "product", { product_id: "FI-SW-01" });
    await expect(region(page, "body")).toContainText(/[¥￥]\s?10(?!\d)/);
    await go(page, "ja_JP", "search", { keywords: "エンゼル" });
    await expect(region(page, "body")).toContainText(/[¥￥]\s?10(?!\d)/);
  });
});

test.describe("catalog-browsing: pet selection map", () => {
  // case: SWHJ9-C-3372@v1
  test("[SWHJ9-C-3372] the splash image is 350 by 355 with alt Pet Selection Map", async ({ page }) => {
    await go(page, "en_US", "main");
    const img = page.locator('img[alt="Pet Selection Map"]');
    await expect(img).toBeVisible();
    await expect(img).toHaveAttribute("width", "350");
    await expect(img).toHaveAttribute("height", "355");
  });

  // case: SWHJ9-C-3373@v1
  test("[SWHJ9-C-3373] clicking the Fish region shows the FISH category page", async ({ page }) => {
    await go(page, "en_US", "main");
    await page.locator('area[alt="Fish"]').evaluate((a) => (a as HTMLElement).click());
    await expect(screenOf(page)).toHaveAttribute("data-screen", "category");
    await expect(page).toHaveURL(/FISH/);
  });

  // case: SWHJ9-C-3374@v1
  test("[SWHJ9-C-3374] either Birds region shows the BIRDS category page", async ({ page }) => {
    for (const i of [0, 1]) {
      await go(page, "en_US", "main");
      const areas = page.locator('area[alt="Birds"]');
      await expect(areas).toHaveCount(2);
      await areas.nth(i).evaluate((a) => (a as HTMLElement).click());
      await expect(screenOf(page)).toHaveAttribute("data-screen", "category");
      await expect(page).toHaveURL(/BIRDS/);
    }
  });
});

test.describe("catalog-browsing: items of a product", () => {
  // case: SWHJ9-C-3375@v1
  test("[SWHJ9-C-3375] each item has a link, description, list cost as currency and Add to Cart", async ({ page }) => {
    await go(page, "en_US", "product", { product_id: "K9-BD-01", count: 10 });
    const rows = region(page, "body").locator("tbody tr");
    await expect(rows).toHaveCount(3);
    for (const r of await rows.all()) {
      await expect(r.getByRole("link").first()).toBeVisible();
      await expect(r).toContainText("Item EST-");
      await expect(r).toContainText(/\$\d+\.\d\d/);
      await expect(r.getByRole("link", { name: "Add to Cart" })).toBeVisible();
    }
  });

  // case: SWHJ9-C-3376@v1
  test("[SWHJ9-C-3376] following Add to Cart adds that item to the cart", async ({ page }) => {
    await go(page, "en_US", "product", { product_id: "K9-DL-01" });
    await region(page, "body").getByRole("link", { name: "Add to Cart" }).first().click();
    expect(await cartKeys(page)).toContain("EST-9");
  });
});

test.describe("catalog-browsing: storefront layout", () => {
  // case: SWHJ9-C-3378@v1
  test("[SWHJ9-C-3378] title, banner, sidebar/body/mylist row, then advicebanner and footer in order", async ({ page }) => {
    await go(page, "en_US", "main");
    const [t, b, s, bo, m, a, f] = [await box(page, "title"), await box(page, "banner"), await box(page, "sidebar"), await box(page, "body"), await box(page, "mylist"), await box(page, "advicebanner"), await box(page, "footer")];
    expect(t.y).toBeLessThanOrEqual(b.y);
    expect(b.y + b.height).toBeLessThanOrEqual(s.y + 1);
    expect(s.x).toBeLessThan(bo.x);
    expect(bo.x).toBeLessThan(m.x);
    expect(Math.abs(s.y - bo.y)).toBeLessThan(5);
    expect(Math.abs(bo.y - m.y)).toBeLessThan(5);
    expect(a.y).toBeGreaterThanOrEqual(s.y + s.height - 1);
    expect(f.y).toBeGreaterThanOrEqual(a.y);
  });

  // case: SWHJ9-C-3379@v1
  test("[SWHJ9-C-3379] the sidebar is 20% and the body 60% wide", async ({ page }) => {
    await go(page, "en_US", "main");
    const banner = await box(page, "banner");
    const s = await box(page, "sidebar");
    const bo = await box(page, "body");
    expect(s.width / banner.width).toBeCloseTo(0.2, 1);
    expect(bo.width / banner.width).toBeCloseTo(0.6, 1);
  });

  // case: SWHJ9-C-3380@v1
  test("[SWHJ9-C-3380] the page is text/html;charset=UTF-8 on #FFFFFF", async ({ page }) => {
    const r = await page.goto("/catalog/en_US/main");
    expect(r!.headers()["content-type"].replace(/\s/g, "").toLowerCase()).toBe("text/html;charset=utf-8");
    const bg = await screenOf(page).evaluate((e) => {
      let el: Element | null = e;
      while (el) {
        const c = getComputedStyle(el).backgroundColor;
        if (c !== "rgba(0, 0, 0, 0)" && c !== "transparent") return c;
        el = el.parentElement;
      }
      return "none";
    });
    expect(bg).toBe("rgb(255, 255, 255)");
  });
});

test.describe("catalog-browsing: banner logo and flags", () => {
  // case: SWHJ9-C-3381@v1
  test("[SWHJ9-C-3381] clicking the logo shows the main page", async ({ page }) => {
    await go(page, "zh_CN", "category", { category_id: "DOGS" });
    await region(page, "banner").getByAltText("Java 样板宠物商店标志").click();
    await expect(screenOf(page)).toHaveAttribute("data-screen", "main");
  });

  // case: SWHJ9-C-3382@v1
  test("[SWHJ9-C-3382] clicking the Japanese flag makes the locale ja_JP", async ({ page }) => {
    await go(page, "en_US", "main");
    await region(page, "banner").getByAltText("日本語のJava ペット屋さんデモへ").click();
    expect(await sessionLocale(page)).toContain("ja_JP");
  });

  // case: SWHJ9-C-3383@v1
  test("[SWHJ9-C-3383] the three flags carry the three alt texts", async ({ page }) => {
    await go(page, "en_US", "main");
    const banner = region(page, "banner");
    await expect(banner.getByAltText("Change the Language to English")).toBeVisible();
    await expect(banner.getByAltText("日本語のJava ペット屋さんデモへ")).toBeVisible();
    await expect(banner.getByAltText("中文版的Java 宠物商店样板")).toBeVisible();
  });
});

test.describe("catalog-browsing: Chinese category listing", () => {
  // case: SWHJ9-C-3384@v1
  test("[SWHJ9-C-3384] the product name links to its product page followed by its description", async ({ page }) => {
    await go(page, "zh_CN", "category", { category_id: "CATS" });
    const body = region(page, "body");
    await expect(body).toContainText("这个种类的商品");
    const link = body.getByRole("link", { name: "Manx" });
    await expect(link).toHaveAttribute("href", /FL-DSH-01/);
    await expect(body).toContainText(/Manx[\s\S]*Great for reducing mouse populations/);
  });

  // case: SWHJ9-C-3385@v1
  test("[SWHJ9-C-3385] a product name containing <b> is shown literally", async ({ page }) => {
    await insert(page.request, "product", { productid: "RP-BOLD", catid: "REPTILES" });
    await insert(page.request, "product_details", { productid: "RP-BOLD", locale: "zh_CN", name: "<b>bold</b>", image: "x.gif", descn: "d" });
    await go(page, "zh_CN", "category", { category_id: "REPTILES" });
    await expect(region(page, "body")).toContainText("<b>bold</b>");
    await expect(region(page, "body").locator("b")).toHaveCount(0);
  });
});

test.describe("catalog-browsing: Chinese paging", () => {
  const href = async (page: Page, name: string) => (await region(page, "body").getByRole("link", { name }).getAttribute("href")) ?? "";

  // case: SWHJ9-C-3386@v1
  test("[SWHJ9-C-3386] 前一个 carries the previous start and count 3", async ({ page }) => {
    await go(page, "zh_CN", "category", { category_id: "DOGS", start: 3, count: 3 });
    const h = await href(page, "前一个");
    expect(h).toMatch(/start=0(&|$)/);
    expect(h).toMatch(/count=3(&|$)/);
  });

  // case: SWHJ9-C-3387@v1
  test("[SWHJ9-C-3387] 下一个 carries the next start and count 3", async ({ page }) => {
    await go(page, "zh_CN", "category", { category_id: "DOGS", start: 0, count: 3 });
    const h = await href(page, "下一个");
    expect(h).toMatch(/start=3(&|$)/);
    expect(h).toMatch(/count=3(&|$)/);
  });

  // case: SWHJ9-C-3388@v1
  test("[SWHJ9-C-3388] following Next then Previous keeps the page size", async ({ page }) => {
    await go(page, "zh_CN", "category", { category_id: "DOGS", start: 0, count: 3 });
    await region(page, "body").getByRole("link", { name: "下一个" }).click();
    expect(await href(page, "前一个")).toMatch(/count=3(&|$)/);
    await region(page, "body").getByRole("link", { name: "前一个" }).click();
    expect(await href(page, "下一个")).toMatch(/count=3(&|$)/);
  });
});

test.describe("catalog-browsing: Chinese item page", () => {
  // case: SWHJ9-C-3389@v1
  test("[SWHJ9-C-3389] the item shows title, image, both labelled prices and 加入购物筐", async ({ page }) => {
    await go(page, "zh_CN", "item", { item_id: "EST-1" });
    await expect(region(page, "title")).toContainText(/Attr EST-1\s*Angelfish/);
    await expect(region(page, "body").locator("img").first()).toBeVisible();
    await expect(region(page, "body")).toContainText(/价格表价格：\s*[¥￥]\s?16\.50/);
    await expect(region(page, "body")).toContainText(/给您的价格：\s*[¥￥]\s?10\.00/);
    await expect(region(page, "body").getByRole("link", { name: "加入购物筐" })).toBeVisible();
  });

  // case: SWHJ9-C-3390@v1
  test("[SWHJ9-C-3390] following 加入购物筐 adds the item", async ({ page }) => {
    await go(page, "zh_CN", "item", { item_id: "EST-1" });
    await region(page, "body").getByRole("link", { name: "加入购物筐" }).click();
    expect(await cartKeys(page)).toContain("EST-1");
  });

  const NOTFOUND = /不存在|未找到|找不到|没有|not found/i;

  // case: SWHJ9-C-3391@v1
  test("[SWHJ9-C-3391] a request without an item id shows a not-found message", async ({ page }) => {
    await go(page, "zh_CN", "item");
    await expect(region(page, "body")).toContainText(NOTFOUND);
    await expect(region(page, "body")).not.toContainText("给您的价格：");
  });

  // case: SWHJ9-C-3392@v1
  test("[SWHJ9-C-3392] an unknown item id shows a not-found message", async ({ page }) => {
    await go(page, "zh_CN", "item", { item_id: "NO-SUCH-ITEM" });
    await expect(region(page, "body")).toContainText(NOTFOUND);
    await expect(region(page, "body")).not.toContainText("给您的价格：");
  });
});

test.describe("catalog-browsing: Chinese search", () => {
  const MSG = "没有发现您所搜索的商品！";

  // case: SWHJ9-C-3393@v1
  test("[SWHJ9-C-3393] a search without keywords shows the message", async ({ page }) => {
    await go(page, "zh_CN", "search");
    await expect(region(page, "body")).toContainText(MSG);
    await expect(region(page, "body").getByRole("link", { name: "加入购物筐" })).toHaveCount(0);
  });

  // case: SWHJ9-C-3394@v1
  test("[SWHJ9-C-3394] empty keywords show the message", async ({ page }) => {
    await go(page, "zh_CN", "search", { keywords: "" });
    await expect(region(page, "body")).toContainText(MSG);
    await expect(region(page, "body").getByRole("link", { name: "加入购物筐" })).toHaveCount(0);
  });

  // case: SWHJ9-C-3395@v1
  test("[SWHJ9-C-3395] keywords matching nothing show the message", async ({ page }) => {
    await go(page, "zh_CN", "search", { keywords: "zzqqxxnomatch" });
    await expect(region(page, "body")).toContainText(MSG);
  });

  // case: SWHJ9-C-3396@v1
  test("[SWHJ9-C-3396] with keywords and no count the results start at 0 with 2 items", async ({ page }) => {
    await go(page, "zh_CN", "search", { keywords: "Item" });
    await expect(region(page, "body").getByRole("link", { name: "加入购物筐" })).toHaveCount(2);
    await expect(region(page, "body")).toContainText("Item EST-6");
    await expect(region(page, "body")).not.toContainText(MSG);
  });
});

test.describe("catalog-browsing: Chinese sidebar", () => {
  // case: SWHJ9-C-3397@v1
  test("[SWHJ9-C-3397] the sidebar shows 宠物 and 5 category links with zh_CN names", async ({ page }) => {
    for (const c of ["ZZ-A", "ZZ-B"]) {
      await insert(page.request, "category", { catid: c });
      await insert(page.request, "category_details", { catid: c, locale: "zh_CN", name: `额外${c}`, image: "x.gif", descn: "d" });
    }
    await page.request.post("/api/catalog/cache/clear");
    await go(page, "zh_CN", "main");
    const side = region(page, "sidebar");
    await expect(side).toContainText("宠物");
    await expect(side.getByRole("link")).toHaveCount(5);
  });

  // case: SWHJ9-C-3398@v1
  test("[SWHJ9-C-3398] clicking a sidebar category shows that category's page", async ({ page }) => {
    await go(page, "zh_CN", "main");
    await region(page, "sidebar").getByRole("link").first().click();
    await expect(screenOf(page)).toHaveAttribute("data-screen", "category");
  });
});

test.describe("catalog-browsing: Chinese page template", () => {
  // case: SWHJ9-C-3400@v1
  test("[SWHJ9-C-3400] the banner spans 3 columns at height 100, sidebar 20%, body 60%, advicebanner and footer span 3 columns", async ({ page }) => {
    await go(page, "zh_CN", "main");
    const b = await box(page, "banner");
    const s = await box(page, "sidebar");
    const bo = await box(page, "body");
    const a = await box(page, "advicebanner");
    const f = await box(page, "footer");
    expect(Math.round(b.height)).toBe(100);
    expect(s.width / b.width).toBeCloseTo(0.2, 1);
    expect(bo.width / b.width).toBeCloseTo(0.6, 1);
    expect(a.width).toBeGreaterThanOrEqual(b.width - 2);
    expect(f.width).toBeGreaterThanOrEqual(b.width - 2);
  });

  // case: SWHJ9-C-3401@v1
  test("[SWHJ9-C-3401] the Chinese page is text/html;charset=UTF-8 on #FFFFFF", async ({ page }) => {
    const r = await page.goto("/catalog/zh_CN/main");
    expect(r!.headers()["content-type"].replace(/\s/g, "").toLowerCase()).toBe("text/html;charset=utf-8");
    const bg = await screenOf(page).evaluate((e) => {
      let el: Element | null = e;
      while (el) {
        const c = getComputedStyle(el).backgroundColor;
        if (c !== "rgba(0, 0, 0, 0)" && c !== "transparent") return c;
        el = el.parentElement;
      }
      return "none";
    });
    expect(bg).toBe("rgb(255, 255, 255)");
  });

  // case: SWHJ9-C-3402@v1
  test("[SWHJ9-C-3402] page text uses Helvetica, Arial or sans-serif in small or x-small", async ({ page }) => {
    await go(page, "zh_CN", "main");
    const s = await region(page, "body").evaluate((e) => {
      const c = getComputedStyle(e);
      return { family: c.fontFamily, size: c.fontSize };
    });
    expect(s.family).toMatch(/Helvetica|Arial|sans-serif/);
    expect(["13px", "10px"]).toContain(s.size);
  });
});

test.describe("catalog-browsing: change locale requests", () => {
  // case: SWHJ9-C-3425@v1
  test("[SWHJ9-C-3425] changelocale.do changes the locale and shows the confirmation page", async ({ page }) => {
    await page.goto("/catalog/changelocale.do?locale=ja_JP");
    await expect(screenOf(page)).toHaveAttribute("data-screen", /locale.?change.?success/i);
    expect(await sessionLocale(page)).toContain("ja_JP");
  });

  // case: SWHJ9-C-3426@v1
  test("[SWHJ9-C-3426] changeclientchachelinklocale.do changes the locale and chooses the next page", async ({ page }) => {
    await page.goto("/catalog/waf/client-cache-link");
    await page.getByRole("link", { name: "Change the Locale to Japanese" }).or(page.getByAltText("Change the Locale to Japanese").first()).first().click();
    // the next page comes from the state the page carried: the page the user came from
    await expect(page.getByRole("heading", { name: "Client Cache Link Tag" })).toBeVisible();
    expect(await sessionLocale(page)).toContain("ja_JP");
  });
});
