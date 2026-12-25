import { expect, test, type Page } from "@playwright/test";
import { clearCaches, go, insert, region, res, update, type Locale } from "../api/harness";
import { seedOnce } from "../api/seed";

// Browser cases 2918-2962 of catalog-browsing. Pages: /catalog/{locale}/{screen}; regions have
// data-testid title, banner, sidebar, body, mylist, advicebanner, footer; the favorites list has
// data-testid="favorites". Session profile via ops session.profile, My List size via config.set.
const ensure = seedOnce();
test.beforeEach(async ({ page }) => ensure(page.request));

const text = (page: Page) => page.getByTestId("screen").innerText();
const JPY = /[¥￥]/;
async function addProducts(page: Page, n: number, cat = "DOGS") {
  for (let i = 0; i < n; i++) {
    const id = `K9-X${String(i).padStart(2, "0")}-1`;
    await insert(page.request, "product", { productid: id, catid: cat });
    for (const l of ["en_US", "ja_JP", "zh_CN"])
      await insert(page.request, "product_details", { productid: id, locale: l, name: `Extra${String(i).padStart(2, "0")}${l}`, image: "x.gif", descn: `desc ${i}` });
  }
}
async function profile(page: Page, p: Record<string, unknown>) {
  await res(page.request, "session.profile", p);
}

test.describe("catalog-browsing: a2 Japanese pages", () => {
  // case: SWHJ9-C-2918@v1
  test("[SWHJ9-C-2918] 定価: and 今日の値段: show the list and unit cost as Japanese currency", async ({ page }) => {
    await update(page.request, "item_details", { itemid: "EST-1", locale: "ja_JP" }, { unitcost: 12 });
    await go(page, "ja_JP", "item", { item_id: "EST-1" });
    const t = await text(page);
    expect(t).toMatch(/定価:\s*[¥￥]\s?16/);
    expect(t).toMatch(/今日の値段:\s*[¥￥]\s?12/);
  });
  // case: SWHJ9-C-2919@v1
  test("[SWHJ9-C-2919] カートに追加 adds the item to the cart", async ({ page }) => {
    await go(page, "ja_JP", "item", { item_id: "EST-1" });
    await page.getByRole("link", { name: "カートに追加" }).click();
    const cart = await (await page.request.post("/api/cart/ops/session.cart")).json();
    expect(JSON.stringify(cart.result)).toContain("EST-1");
  });
  // case: SWHJ9-C-2920@v1
  test("[SWHJ9-C-2920] favorites list shows title, subtitle and links for the first 10 of 12 products", async ({ page }) => {
    await addProducts(page, 8);
    await profile(page, { mylist: true, favoriteCategory: "DOGS" });
    await go(page, "ja_JP", "main");
    const f = page.getByTestId("favorites");
    await expect(f).toContainText("お気に入りのペット");
    await expect(f).toContainText("ここであなたのお気に入りのペットを購入できます。");
    await expect(f.getByRole("link")).toHaveCount(10);
    await expect(f.getByRole("link", { name: /前一页|后一页|Previous|Next/ })).toHaveCount(0);
    await expect(page.getByRole("link", { name: /前一页|后一页/ })).toHaveCount(0);
  });
  // case: SWHJ9-C-2921@v1
  test("[SWHJ9-C-2921] no favorites list is shown when the preference is not true", async ({ page }) => {
    await profile(page, { mylist: false, favoriteCategory: "DOGS" });
    await go(page, "ja_JP", "main");
    await expect(page.getByTestId("favorites")).toHaveCount(0);
    await expect(page.getByText("お気に入りのペット")).toHaveCount(0);
  });
  // case: SWHJ9-C-2924@v1
  test("[SWHJ9-C-2924] the Japanese page lays out title, banner, sidebar/body/mylist side by side, advice banner, footer", async ({ page }) => {
    await go(page, "ja_JP", "main");
    const box = async (n: string) => (await page.getByTestId(n).boundingBox())!;
    const [t, b, s, bo, m, a, f] = await Promise.all(["title", "banner", "sidebar", "body", "mylist", "advicebanner", "footer"].map(box));
    expect(t.y).toBeLessThanOrEqual(b.y);
    expect(b.y).toBeLessThan(s.y);
    expect(Math.abs(s.y - bo.y)).toBeLessThan(5);
    expect(Math.abs(bo.y - m.y)).toBeLessThan(5);
    expect(s.x).toBeLessThan(bo.x);
    expect(bo.x).toBeLessThan(m.x);
    expect(s.y).toBeLessThan(a.y);
    expect(a.y).toBeLessThan(f.y);
  });
  // case: SWHJ9-C-2925@v1
  test("[SWHJ9-C-2925] sidebar is 20% and body 60% wide", async ({ page }) => {
    await go(page, "ja_JP", "main");
    const w = async (n: string) => (await page.getByTestId(n).boundingBox())!.width;
    const total = (await page.getByTestId("screen").boundingBox())!.width;
    expect(Math.abs((await w("sidebar")) / total - 0.2)).toBeLessThan(0.02);
    expect(Math.abs((await w("body")) / total - 0.6)).toBeLessThan(0.02);
  });
});

test.describe("catalog-browsing: a2 My List", () => {
  // case: SWHJ9-C-2927@v1
  test("[SWHJ9-C-2927] no My List panel when the preference is not true", async ({ page }) => {
    await profile(page, { mylist: false });
    await go(page, "en_US", "main");
    await expect(page.getByTestId("mylist")).toHaveText("");
  });
  // case: SWHJ9-C-2928@v1
  test("[SWHJ9-C-2928] My List shows product text in the customer locale ja_JP", async ({ page }) => {
    await profile(page, { mylist: true, favoriteCategory: "DOGS" });
    await res(page.request, "session.locale", { locale: "ja_JP" });
    await go(page, "ja_JP", "main");
    await expect(page.getByTestId("mylist")).toContainText("ブルドッグ");
  });
  // case: SWHJ9-C-2929@v1
  test("[SWHJ9-C-2929] page size 10 of 25 products shows 10 and a way to reach the other 15", async ({ page }) => {
    await addProducts(page, 21);
    await res(page.request, "config.set", { key: "mylist.pageSize", value: 10 });
    await profile(page, { mylist: true, favoriteCategory: "DOGS" });
    await go(page, "en_US", "main");
    const mylist = page.getByTestId("mylist");
    await expect(mylist.getByTestId("mylist-product")).toHaveCount(10);
    // beyond the 10 product links, the panel offers a control that leads to the rest
    const controls = await mylist.locator("a, button").count();
    const productControls = await mylist.getByTestId("mylist-product").locator("a, button").count();
    expect(controls - productControls, "a way to reach the other 15").toBeGreaterThanOrEqual(1);
  });
  // case: SWHJ9-C-2930@v1
  test("[SWHJ9-C-2930] page size 5 shows 5 products", async ({ page }) => {
    await res(page.request, "config.set", { key: "mylist.pageSize", value: 5 });
    await profile(page, { mylist: true, favoriteCategory: "DOGS" });
    await go(page, "en_US", "main");
    await expect(page.getByTestId("mylist").getByTestId("mylist-product")).toHaveCount(5);
    await res(page.request, "config.set", { key: "mylist.pageSize", value: 10 });
  });
});

test.describe("catalog-browsing: a2 English product page and search", () => {
  // case: SWHJ9-C-2931@v1
  test("[SWHJ9-C-2931] Previous leads to the previous start with count 2", async ({ page }) => {
    await go(page, "en_US", "product", { product_id: "K9-BD-01", start: 2, count: 2 });
    const href = await page.getByRole("link", { name: "Previous" }).getAttribute("href");
    const q = new URL(href!, "http://x").searchParams;
    expect(q.get("start")).toBe("0");
    expect(q.get("count")).toBe("2");
  });
  // case: SWHJ9-C-2932@v1
  test("[SWHJ9-C-2932] Next leads to the next start with the page size", async ({ page }) => {
    await go(page, "en_US", "product", { product_id: "K9-BD-01", start: 0, count: 2 });
    const href = await page.getByRole("link", { name: "Next" }).getAttribute("href");
    const q = new URL(href!, "http://x").searchParams;
    expect(q.get("start")).toBe("2");
    expect(q.get("count")).toBe("2");
  });
  const NONE = "No results were found for your search.";
  // case: SWHJ9-C-2934@v1
  test("[SWHJ9-C-2934] empty keywords show the message and no table or paging links", async ({ page }) => {
    await go(page, "en_US", "search", { keywords: "" });
    await expect(page.getByText(NONE)).toBeVisible();
    await expect(region(page, "body").getByRole("table")).toHaveCount(0);
    await expect(page.getByRole("link", { name: /^(Previous|Next)$/ })).toHaveCount(0);
  });
  // case: SWHJ9-C-2935@v1
  test("[SWHJ9-C-2935] keywords matching nothing show the message and no table or paging links", async ({ page }) => {
    await go(page, "en_US", "search", { keywords: "zzzqqq" });
    await expect(page.getByText(NONE)).toBeVisible();
    await expect(region(page, "body").getByRole("table")).toHaveCount(0);
    await expect(page.getByRole("link", { name: /^(Previous|Next)$/ })).toHaveCount(0);
  });
  // case: SWHJ9-C-2936@v1
  test("[SWHJ9-C-2936] search without count shows up to 2 items from start 0", async ({ page }) => {
    await go(page, "en_US", "search", { keywords: "dog" });
    const rows = page.getByRole("link", { name: /Attr EST-/ });
    await expect(rows).toHaveCount(2);
  });
  // case: SWHJ9-C-2937@v1
  test("[SWHJ9-C-2937] search results show headings, bold keywords, item link, description, unit cost, Add to Cart", async ({ page }) => {
    await go(page, "en_US", "search", { keywords: "angelfish" });
    await expect(page.getByText("Search Results:")).toBeVisible();
    await expect(page.getByText("Items matching any of:")).toBeVisible();
    await expect(page.locator("b, strong").filter({ hasText: "angelfish" })).toBeVisible();
    await expect(page.getByRole("link", { name: /Angelfish/ })).toBeVisible();
    await expect(page.getByText("Item EST-1 en_US")).toBeVisible();
    await expect(page.getByText("$10.00")).toBeVisible();
    await expect(page.getByRole("link", { name: "Add to Cart" })).toBeVisible();
  });
  // case: SWHJ9-C-2938@v1
  test("[SWHJ9-C-2938] the search shows the unit cost as currency and not the list cost", async ({ page }) => {
    await go(page, "en_US", "search", { keywords: "angelfish" });
    const t = await text(page);
    expect(t).toContain("$10.00");
    expect(t).not.toContain("16.50");
  });
  // case: SWHJ9-C-2939@v1
  test("[SWHJ9-C-2939] with 7 categories the English sidebar lists 5", async ({ page }) => {
    for (const c of ["HAMS", "LIZARDS"]) {
      await insert(page.request, "category", { catid: c });
      await insert(page.request, "category_details", { catid: c, locale: "en_US", name: c, image: "x.gif", descn: "d" });
    }
    await clearCaches(page.request);
    await go(page, "en_US", "main");
    await expect(page.getByTestId("sidebar").getByRole("link")).toHaveCount(5);
  });
});

test.describe("catalog-browsing: a2 Chinese pages", () => {
  const header = (page: Page) => page.getByTestId("banner");
  // case: SWHJ9-C-2942@v1
  test("[SWHJ9-C-2942] a signed-on user sees 登录出, which signs them off", async ({ page }) => {
    await res(page.request, "session.signOn", { user: "j2ee" });
    await go(page, "zh_CN", "main");
    await header(page).getByRole("link", { name: "登录出" }).click();
    await go(page, "zh_CN", "main");
    await expect(header(page).getByRole("link", { name: "登录出" })).toHaveCount(0);
  });
  // case: SWHJ9-C-2943@v1
  test("[SWHJ9-C-2943] a user not signed on sees 登录进入 leading to the sign-on welcome page", async ({ page }) => {
    await res(page.request, "session.signOff", {});
    await go(page, "zh_CN", "main");
    await expect(header(page).getByRole("link", { name: "登录进入" })).toBeVisible();
    await header(page).getByRole("link", { name: "登录进入" }).click();
    await expect(page).toHaveURL(/sign|welcome/i);
  });
  // case: SWHJ9-C-2944@v1
  test("[SWHJ9-C-2944] entering keywords and pressing 检索 opens the search page with them", async ({ page }) => {
    await go(page, "zh_CN", "main");
    await header(page).getByRole("textbox").fill("fish");
    await header(page).getByRole("button", { name: "检索" }).click();
    await expect(page).toHaveURL(/search/);
    await expect(page).toHaveURL(/keywords=fish/);
  });
  // case: SWHJ9-C-2945@v1
  test("[SWHJ9-C-2945] Chinese category with start 2 and count 4 shows products from 2 in zh_CN", async ({ page }) => {
    await go(page, "zh_CN", "category", { category_id: "DOGS", start: 2, count: 4 });
    const b = await text(page);
    expect(b).toContain("Poodle");
    expect(b).toContain("Retriever");
    expect(b).not.toContain("Bulldog");
  });
  // case: SWHJ9-C-2946@v1
  test("[SWHJ9-C-2946] Chinese category without count shows from 0 up to 2", async ({ page }) => {
    await go(page, "zh_CN", "category", { category_id: "DOGS" });
    const b = await text(page);
    expect(b).toContain("Bulldog");
    expect(b).toContain("Dalmation");
    expect(b).not.toContain("Poodle");
  });
  // case: SWHJ9-C-2947@v1
  test("[SWHJ9-C-2947] Chinese error page shows heading and both texts", async ({ page }) => {
    await go(page, "zh_CN", "error");
    await expect(page.getByText("服务器错误")).toBeVisible();
    await expect(page.getByText("你的请求无法完成！")).toBeVisible();
    await expect(page.getByText("请与管理员联系，谢谢！")).toBeVisible();
  });
  // case: SWHJ9-C-2948@v1
  test("[SWHJ9-C-2948] no stack trace on the Chinese error page and details in the error log", async ({ page }) => {
    await go(page, "zh_CN", "error", { fail: "stack" });
    expect(await text(page)).not.toMatch(/\bat [\w.$]+\(|Exception/);
    const log = await res(page.request, "log.errors", {});
    const logged = typeof log === "string" ? log : JSON.stringify(log);
    expect(logged).toMatch(/Exception|at [\w.$]+\(/);
  });
  // case: SWHJ9-C-2949@v1
  test("[SWHJ9-C-2949] a message containing <b> is escaped on the Chinese error page", async ({ page }) => {
    await go(page, "zh_CN", "error", { message: "<b>bold</b>" });
    await expect(page.getByText("<b>bold</b>")).toBeVisible();
    await expect(page.getByTestId("screen").locator("b")).toHaveCount(0);
  });
  // case: SWHJ9-C-2950@v1
  test("[SWHJ9-C-2950] Chinese favorites show title, subtitle and the first 10 of 12 product links, no paging", async ({ page }) => {
    await addProducts(page, 8);
    await profile(page, { mylist: true, favoriteCategory: "DOGS" });
    await go(page, "zh_CN", "main");
    const f = page.getByTestId("favorites");
    await expect(f).toContainText("我喜欢的商品列表");
    await expect(f).toContainText("在这里您可以购买您喜欢的商品");
    await expect(f.getByRole("link")).toHaveCount(10);
    await expect(f.getByRole("link", { name: /前一页|后一页|Previous|Next/ })).toHaveCount(0);
  });
  // case: SWHJ9-C-2951@v1
  test("[SWHJ9-C-2951] nothing is shown when the favorites preference is not true", async ({ page }) => {
    await profile(page, { mylist: false, favoriteCategory: "DOGS" });
    await go(page, "zh_CN", "main");
    await expect(page.getByTestId("favorites")).toHaveCount(0);
    await expect(page.getByText("我喜欢的商品列表")).toHaveCount(0);
  });
  // case: SWHJ9-C-2952@v1
  test("[SWHJ9-C-2952] Chinese product listing with start 2 count 3 begins at 2 and shows up to 3 items", async ({ page }) => {
    // six items, so that "up to 3" from position 2 can be told from "all the rest"
    await insert(page.request, "product", { productid: "FL-ZH-01", catid: "CATS" });
    for (const l of ["en_US", "ja_JP", "zh_CN"])
      await insert(page.request, "product_details", { productid: "FL-ZH-01", locale: l, name: "Zhcat", image: "x.gif", descn: "zh paging" });
    for (let i = 1; i <= 6; i++) {
      await insert(page.request, "item", { itemid: `EST-Z${i}`, productid: "FL-ZH-01" });
      for (const l of ["en_US", "ja_JP", "zh_CN"])
        await insert(page.request, "item_details", { itemid: `EST-Z${i}`, locale: l, listprice: 5, unitcost: 5, image: "x.gif", descn: `zitem ${i}`, attr1: `Attr EST-Z${i}` });
    }
    await go(page, "zh_CN", "product", { product_id: "FL-ZH-01", start: 2, count: 3 });
    const t = await text(page);
    for (const i of [3, 4, 5]) expect(t).toContain(`EST-Z${i}`);
    for (const i of [1, 2, 6]) expect(t).not.toContain(`EST-Z${i}`);
  });
  // case: SWHJ9-C-2953@v1
  test("[SWHJ9-C-2953] Chinese product listing without count starts at 0 with up to 2 items", async ({ page }) => {
    await go(page, "zh_CN", "product", { product_id: "K9-BD-01" });
    const t = await text(page);
    expect(t).toContain("EST-6");
    expect(t).toContain("EST-7");
    expect(t).not.toContain("EST-8");
  });
  // case: SWHJ9-C-2957@v1
  test("[SWHJ9-C-2957] each Chinese item row has link, description, zh_CN list cost and 加入购物筐", async ({ page }) => {
    await go(page, "zh_CN", "product", { product_id: "K9-BD-01", count: 2 });
    const rows = page.getByRole("row").filter({ has: page.getByRole("link", { name: "加入购物筐" }) });
    await expect(rows).toHaveCount(2);
    for (const [i, id, price] of [[0, "EST-6", "18"], [1, "EST-7", "38"]] as const) {
      await expect(rows.nth(i)).toContainText(`Item ${id} zh_CN`);
      await expect(rows.nth(i)).toContainText(new RegExp(`[¥￥]\\s?${price}`));
      await expect(rows.nth(i).getByRole("link", { name: "Bulldog" })).toBeVisible();
    }
  });
  // case: SWHJ9-C-2958@v1
  test("[SWHJ9-C-2958] 前一页 points to the previous page of the same product with count 2", async ({ page }) => {
    await go(page, "zh_CN", "product", { product_id: "K9-BD-01", start: 2, count: 2 });
    const q = new URL((await page.getByRole("link", { name: "前一页" }).getAttribute("href"))!, "http://x").searchParams;
    expect(q.get("product_id")).toBe("K9-BD-01");
    expect(q.get("start")).toBe("0");
    expect(q.get("count")).toBe("2");
  });
  // case: SWHJ9-C-2959@v1
  test("[SWHJ9-C-2959] 后一页 carries the next start and the page size", async ({ page }) => {
    await go(page, "zh_CN", "product", { product_id: "K9-BD-01", start: 0, count: 2 });
    const q = new URL((await page.getByRole("link", { name: "后一页" }).getAttribute("href"))!, "http://x").searchParams;
    expect(q.get("start")).toBe("2");
    expect(q.get("count")).toBe("2");
  });
  // case: SWHJ9-C-2960@v1
  test("[SWHJ9-C-2960] a single page shows neither paging link", async ({ page }) => {
    await go(page, "zh_CN", "product", { product_id: "K9-DL-01" });
    await expect(page.getByRole("link", { name: "前一页" })).toHaveCount(0);
    await expect(page.getByRole("link", { name: "后一页" })).toHaveCount(0);
  });
  // case: SWHJ9-C-2961@v1
  test("[SWHJ9-C-2961] Chinese search results show the title, bold keywords with 所有匹配的结果：, and a row per item", async ({ page }) => {
    // a second item of the fish product, so that the search finds two items
    await insert(page.request, "item", { itemid: "EST-F2", productid: "FI-SW-01" });
    for (const l of ["en_US", "ja_JP", "zh_CN"])
      await insert(page.request, "item_details", { itemid: "EST-F2", locale: l, listprice: 7, unitcost: 6, image: "x.gif", descn: `Item EST-F2 ${l}`, attr1: "Attr EST-F2" });
    await go(page, "zh_CN", "search", { keywords: "fish" });
    await expect(page.getByText("搜索的结果：")).toBeVisible();
    await expect(page.getByTestId("screen")).toContainText("所有匹配的结果：");
    await expect(page.locator("b, strong").filter({ hasText: "fish" })).toBeVisible();
    await expect(page.getByRole("link", { name: "加入购物筐" })).toHaveCount(2);
  });
  // case: SWHJ9-C-2962@v1
  test("[SWHJ9-C-2962] the Chinese search shows the unit cost as currency and not the list cost", async ({ page }) => {
    // an item whose list cost is 20.00 and unit cost is 18.00
    await insert(page.request, "product", { productid: "BD-GL-01", catid: "BIRDS" });
    for (const l of ["en_US", "ja_JP", "zh_CN"])
      await insert(page.request, "product_details", { productid: "BD-GL-01", locale: l, name: "Goldie", image: "x.gif", descn: "Golden" });
    await insert(page.request, "item", { itemid: "EST-G1", productid: "BD-GL-01" });
    for (const l of ["en_US", "ja_JP", "zh_CN"])
      await insert(page.request, "item_details", { itemid: "EST-G1", locale: l, listprice: 20, unitcost: 18, image: "x.gif", descn: `Item EST-G1 ${l}`, attr1: "Attr EST-G1" });
    await go(page, "zh_CN", "search", { keywords: "goldie" });
    const row = page.getByRole("row").filter({ has: page.getByRole("link", { name: "加入购物筐" }) });
    await expect(row).toHaveCount(1);
    await expect(row).toContainText(/[¥￥]\s?18\.00/);
    await expect(row).not.toContainText("20.00");
  });
});
