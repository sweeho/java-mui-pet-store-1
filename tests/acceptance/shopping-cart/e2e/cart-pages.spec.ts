import { expect, test, type Page } from "@playwright/test";

// Written from the approved cases of shopping-cart; each test cites its case above it.
// Pages: /cart/{locale} shows the session's cart; /cart/cart.do?action=&itemId=&locale= processes
// the action then shows the page. A page's root has data-testid="screen" and data-screen=<name>.
// The session cart is readable at POST /api/cart/ops/session.cart ({ result: { items, subtotal } },
// each item { itemId, name, attribute, quantity, unitCost }).

type Locale = "en_US" | "ja_JP" | "zh_CN";
const ITEM = "EST-1";

const add = async (page: Page, locale: Locale, itemId = ITEM) => {
  await page.goto(`/cart/cart.do?action=purchase&itemId=${itemId}&locale=${locale}`);
};
const sessionCart = async (page: Page) => {
  const r = await page.request.post("/api/cart/ops/session.cart", { data: {} });
  expect(r.status()).toBe(200);
  const b = await r.json();
  expect(b.error).toBeUndefined();
  return b.result as { items: Array<{ itemId: string; name: string; attribute: string; quantity: number; unitCost: number }>; subtotal: number };
};
const num = (n: number) => new RegExp(n.toFixed(2).replace(".", "\\.").replace(/\B(?=(\d{3})+(?!\d))/g, ",?"));
const screen = (page: Page) => page.getByTestId("screen");

async function expectRow(page: Page, label: { remove: string; at: string }) {
  const cart = await sessionCart(page);
  const item = cart.items.find((i) => i.itemId === ITEM)!;
  expect(item).toBeDefined();
  const link = page.getByRole("link", { name: `${item.attribute} ${item.name}`.trim() }).first();
  await expect(link).toBeVisible();
  expect(await link.getAttribute("href")).toContain(ITEM);
  await expect(page.getByRole("link", { name: label.remove })).toBeVisible();
  const q = page.locator(`input[name="itemQuantity_${ITEM}"]`);
  await expect(q).toHaveAttribute("maxlength", "10");
  await expect(q).toHaveValue(String(item.quantity));
  await expect(screen(page)).toContainText(label.at);
  await expect(screen(page)).toContainText(num(item.unitCost));
  return { item, cart, q };
}

test.describe("shopping-cart: English cart page", () => {
  // case: SWHJ9-C-0689@v1
  test("[SWHJ9-C-0689] the en_US cart shows the empty message, or the Shopping Cart form with hidden action update", async ({ page }) => {
    await page.goto("/cart/en_US");
    await expect(page.getByText("Your Shopping Cart is Empty.")).toBeVisible();
    await add(page, "en_US");
    await expect(page.getByRole("heading", { name: "Shopping Cart" })).toBeVisible();
    await expect(page.getByText("Your Shopping Cart is Empty.")).toHaveCount(0);
    const form = page.locator("form").first();
    await expect(form).toHaveAttribute("method", /post/i);
    await expect(form.locator('input[name="action"][value="update"]')).toBeHidden();
    await expect(form.locator('input[name="action"][value="update"]')).toHaveCount(1);
    await expect(page.locator("html")).toHaveAttribute("lang", /en/);
    const remove = page.getByRole("link", { name: "Remove" });
    expect(await remove.getAttribute("href")).toMatch(/action=remove/);
    expect(await remove.getAttribute("href")).toContain(`itemId=${ITEM}`);
  });

  // case: SWHJ9-C-0662@v1
  test("[SWHJ9-C-0662] each en_US cart row has the item link, Remove, a quantity input, @ unit cost, and the footer", async ({ page }) => {
    await add(page, "en_US");
    const { cart } = await expectRow(page, { remove: "Remove", at: "@" });
    await expect(page.getByRole("button", { name: "Update Cart" })).toBeVisible();
    await expect(screen(page)).toContainText("Total:");
    await expect(screen(page)).toContainText(num(cart.subtotal));
    const checkout = page.getByRole("link", { name: "Check Out" });
    await expect(checkout).toBeVisible();
    expect(await checkout.getAttribute("href")).toMatch(/order/i);
  });
});

test.describe("shopping-cart: Japanese cart page", () => {
  // case: SWHJ9-C-0663@v1
  test("[SWHJ9-C-0663] the ja_JP cart shows the empty message, or the titled form submitting action update", async ({ page }) => {
    await page.goto("/cart/ja_JP");
    await expect(page.getByText("ショッピングカートには何も入ってません。")).toBeVisible();
    await add(page, "ja_JP");
    await expect(page.getByRole("heading", { name: "ショッピングカート" })).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("lang", /ja/);
    const form = page.locator("form").first();
    await expect(form.locator('input[name="action"][value="update"]')).toHaveCount(1);
    expect(await form.getAttribute("action")).toMatch(/cart/);
  });

  // case: SWHJ9-C-0639@v1
  test("[SWHJ9-C-0639] each ja_JP cart row has the item link, 削除, a quantity input (maxlength 10, size 3) and @ unit cost", async ({ page }) => {
    await add(page, "ja_JP");
    const { q } = await expectRow(page, { remove: "削除", at: " @" });
    await expect(q).toHaveAttribute("size", "3");
  });

  // case: SWHJ9-C-0664@v1
  test("[SWHJ9-C-0664] the ja_JP footer has カートを更新, 総合計: with the subtotal, and チェクアウトへ", async ({ page }) => {
    await add(page, "ja_JP");
    const cart = await sessionCart(page);
    await expect(page.getByRole("button", { name: "カートを更新" })).toBeVisible();
    await expect(screen(page)).toContainText("総合計:");
    await expect(screen(page)).toContainText(num(cart.subtotal));
    const checkout = page.getByRole("link", { name: "チェクアウトへ" });
    await expect(checkout).toBeVisible();
    expect(await checkout.getAttribute("href")).toMatch(/order/i);
  });
});

test.describe("shopping-cart: Chinese cart page", () => {
  // case: SWHJ9-C-0640@v1
  test("[SWHJ9-C-0640] the zh_CN cart shows the empty message, or the titled form with its rows", async ({ page }) => {
    await page.goto("/cart/zh_CN");
    await expect(page.getByText("购物筐是空的。")).toBeVisible();
    await add(page, "zh_CN");
    await expect(page.getByRole("heading", { name: "购物筐" })).toBeVisible();
    const form = page.locator("form").first();
    await expect(form).toHaveAttribute("method", /post/i);
    await expect(form.locator('input[name="action"][value="update"]')).toHaveCount(1);
    const { q } = await expectRow(page, { remove: "删除", at: "@" });
    await expect(q).toHaveAttribute("size", "3");
    const remove = page.getByRole("link", { name: "删除" });
    expect(await remove.getAttribute("href")).toMatch(/action=remove/);
    expect(await remove.getAttribute("href")).toContain(`itemId=${ITEM}`);
  });

  // case: SWHJ9-C-0688@v1
  test("[SWHJ9-C-0688] the zh_CN footer has 更新购物筐, 总计： with the subtotal, 付款, and no client-side validation of quantities", async ({ page }) => {
    await add(page, "zh_CN");
    const cart = await sessionCart(page);
    await expect(page.getByRole("button", { name: "更新购物筐" })).toBeVisible();
    await expect(screen(page)).toContainText("总计：");
    await expect(screen(page)).toContainText(num(cart.subtotal));
    const pay = page.getByRole("link", { name: "付款" });
    await expect(pay).toBeVisible();
    expect(await pay.getAttribute("href")).toMatch(/order/i);
    const q = page.locator(`input[name="itemQuantity_${ITEM}"]`);
    await q.fill("abc");
    await expect(q).toHaveValue("abc");
    expect(await q.evaluate((e: HTMLInputElement) => e.validity.valid)).toBe(true);
    expect(await q.getAttribute("pattern")).toBeNull();
    expect(await q.getAttribute("type")).not.toBe("number");
    await expect(q).toHaveAttribute("maxlength", "10");
  });
});

test.describe("shopping-cart: cart screen and cart.do", () => {
  // case: SWHJ9-C-0650@v1
  test("[SWHJ9-C-0650] the cart page uses the default template, title Cart and its regions; ja_JP and zh_CN have their own", async ({ page, request }) => {
    const en = await request.get("/api/cart/screens/CART", { params: { locale: "en_US" } });
    expect(en.status()).toBe(200);
    const b = await en.json();
    expect(b.title).toBe("Cart");
    expect(b.template ?? "default").toBe("default");
    expect(b.regions).toEqual(["banner", "sidebar", "body", "mylist", "advicebanner", "footer"]);
    const ja = await (await request.get("/api/cart/screens/CART", { params: { locale: "ja_JP" } })).json();
    expect(ja.title).toBe("Cart");
    const zh = await (await request.get("/api/cart/screens/CART", { params: { locale: "zh_CN" } })).json();
    expect(zh.title).toBe("购物筐");
    for (const l of ["en_US", "ja_JP", "zh_CN"]) {
      await page.goto(`/cart/${l}`);
      await expect(screen(page)).toHaveAttribute("data-screen", "CART");
    }
    await page.goto("/cart/en_US");
    await expect(page).toHaveTitle(/Cart/);
  });

  // case: SWHJ9-C-0651@v1
  test("[SWHJ9-C-0651] requesting cart.do processes the cart action and then shows the cart page", async ({ page }) => {
    await page.goto("/cart/en_US");
    await expect(page.getByText("Your Shopping Cart is Empty.")).toBeVisible();
    await page.goto(`/cart/cart.do?action=purchase&itemId=${ITEM}&locale=en_US`);
    await expect(screen(page)).toHaveAttribute("data-screen", "CART");
    expect((await sessionCart(page)).items.map((i) => i.itemId)).toContain(ITEM);
    await expect(page.locator(`input[name="itemQuantity_${ITEM}"]`)).toHaveValue("1");
  });
});
