import { expect, test, type Page } from "@playwright/test";

// The cart pages, written from the approved cases of shopping-cart. /cart/{locale} shows the cart
// of the caller's session; /cart/cart.do?action=&itemId=&locale= processes the action and then shows
// it. A page's root has data-testid="screen" and data-screen="<screen name>"; quantity inputs are
// named itemQuantity_<itemId>. The cart is set up through POST /api/cart/ops/session.setup with
// { items: {itemId: qty}, catalog: [{ itemId, productId, category, name, attribute, listCost }],
//   failCatalog?: [itemId] } on the page's own cookies. GET /api/cart/screens/cart?locale= answers
// { name, title, parts: string[] }.

const catalog = (listCost: number) => [
  { itemId: "EST-1", productId: "FI-SW-01", category: "FISH", name: "Large Angelfish", attribute: "Spotted", listCost },
];
const setup = async (page: Page, items: Record<string, number>, listCost = 16.5, extra: Record<string, unknown> = {}) => {
  const r = await page.request.post("/api/cart/ops/session.setup", { data: { items, catalog: catalog(listCost), ...extra } });
  expect(r.status()).toBe(200);
  expect((await r.json()).error).toBeUndefined();
};
const open = async (page: Page, locale: string) => {
  await page.goto(`/cart/${locale}`);
  await expect(page.getByTestId("screen")).toBeVisible();
};
const qty = (page: Page) => page.locator('input[name="itemQuantity_EST-1"]');
const row = (page: Page) => page.locator("tr", { has: qty(page) });
const onOrderInformation = (page: Page) => expect(page.getByTestId("screen")).toHaveAttribute("data-screen", /order/i);
const alerts = (page: Page) => page.getByRole("alert").or(page.locator("[aria-invalid=true]"));

test.describe("shopping-cart: Japanese cart", () => {
  // case: SWHJ9-C-3617@v1
  test("[SWHJ9-C-3617] a Japanese cart row has the item link, 削除, the quantity and ' @' with a ja_JP unit cost", async ({ page }) => {
    await setup(page, { "EST-1": 2 }, 1500);
    await open(page, "ja_JP");
    await expect(row(page).getByRole("link", { name: /Spotted\s*Large Angelfish/ })).toBeVisible();
    await expect(row(page).getByRole("link", { name: "削除" })).toBeVisible();
    await expect(qty(page)).toHaveValue("2");
    await expect(row(page)).toContainText(/ @\s*[¥￥]\s?1,500/);
  });

  // case: SWHJ9-C-3618@v1
  test("[SWHJ9-C-3618] the quantity input accepts at most 10 characters and shows no browser-side message", async ({ page }) => {
    await setup(page, { "EST-1": 2 }, 1500);
    await open(page, "ja_JP");
    await qty(page).fill("");
    await qty(page).pressSequentially("12345678901");
    expect((await qty(page).inputValue()).length).toBeLessThanOrEqual(10);
    expect(await qty(page).evaluate((el) => (el as HTMLInputElement).validationMessage)).toBe("");
    await expect(alerts(page)).toHaveCount(0);
  });

  // case: SWHJ9-C-3662@v1
  test("[SWHJ9-C-3662] an empty Japanese cart says ショッピングカートには何も入ってません。", async ({ page }) => {
    await setup(page, {});
    await open(page, "ja_JP");
    await expect(page.getByText("ショッピングカートには何も入ってません。")).toBeVisible();
  });

  // case: SWHJ9-C-3663@v1
  test("[SWHJ9-C-3663] a Japanese cart with items has the title ショッピングカート and ja_JP formatting", async ({ page }) => {
    await setup(page, { "EST-1": 2 }, 1500);
    await open(page, "ja_JP");
    await expect(page.getByText("ショッピングカート").first()).toBeVisible();
    await expect(row(page)).toContainText(/[¥￥]\s?1,500/);
  });

  // case: SWHJ9-C-3664@v1
  test("[SWHJ9-C-3664] submitting changed quantities on the Japanese page updates the cart", async ({ page }) => {
    await setup(page, { "EST-1": 2 }, 1500);
    await open(page, "ja_JP");
    await qty(page).fill("5");
    await page.getByRole("button", { name: "カートを更新" }).click();
    await expect(qty(page)).toHaveValue("5");
    const cart = await (await page.request.post("/api/cart/ops/session.cart")).json();
    expect(cart.result.items).toEqual({ "EST-1": 5 });
  });

  // case: SWHJ9-C-3665@v1
  test("[SWHJ9-C-3665] the Japanese footer shows カートを更新, 総合計: with the subtotal and チェクアウトへ", async ({ page }) => {
    await setup(page, { "EST-1": 2 }, 1500);
    await open(page, "ja_JP");
    await expect(page.getByRole("button", { name: "カートを更新" })).toBeVisible();
    await expect(page.getByText(/総合計:\s*[¥￥]\s?3,000/)).toBeVisible();
    await expect(page.getByRole("link", { name: "チェクアウトへ" })).toBeVisible();
  });

  // case: SWHJ9-C-3666@v1
  test("[SWHJ9-C-3666] チェクアウトへ leads to the order information screen", async ({ page }) => {
    await setup(page, { "EST-1": 2 }, 1500);
    await open(page, "ja_JP");
    await page.getByRole("link", { name: "チェクアウトへ" }).click();
    await onOrderInformation(page);
  });
});

test.describe("shopping-cart: Chinese cart", () => {
  // case: SWHJ9-C-3619@v1
  test("[SWHJ9-C-3619] an empty Chinese cart says 购物筐是空的。", async ({ page }) => {
    await setup(page, {});
    await open(page, "zh_CN");
    await expect(page.getByText("购物筐是空的。")).toBeVisible();
  });

  // case: SWHJ9-C-3620@v1
  test("[SWHJ9-C-3620] a Chinese cart shows the title 购物筐 and a row with link, 删除, quantity and '@' with zh_CN currency", async ({ page }) => {
    await setup(page, { "EST-1": 2 });
    await open(page, "zh_CN");
    await expect(page.getByText("购物筐").first()).toBeVisible();
    await expect(row(page).getByRole("link", { name: /Spotted\s*Large Angelfish/ })).toBeVisible();
    await expect(row(page).getByRole("link", { name: "删除" })).toBeVisible();
    await expect(qty(page)).toBeVisible();
    await expect(row(page)).toContainText(/@\s*[¥￥]\s?16\.50/);
  });

  // case: SWHJ9-C-3621@v1
  test("[SWHJ9-C-3621] following 删除 removes the item from the cart", async ({ page }) => {
    await setup(page, { "EST-1": 2 });
    await open(page, "zh_CN");
    await row(page).getByRole("link", { name: "删除" }).click();
    await expect(qty(page)).toHaveCount(0);
  });

  // case: SWHJ9-C-3688@v1
  test("[SWHJ9-C-3688] the Chinese footer shows 更新购物筐, 总计： with the subtotal and 付款 to the order information screen", async ({ page }) => {
    await setup(page, { "EST-1": 2 });
    await open(page, "zh_CN");
    await expect(page.getByRole("button", { name: "更新购物筐" })).toBeVisible();
    await expect(page.getByText(/总计：\s*[¥￥]\s?33\.00/)).toBeVisible();
    await page.getByRole("link", { name: "付款" }).click();
    await onOrderInformation(page);
  });

  // case: SWHJ9-C-3689@v1
  test("[SWHJ9-C-3689] entering abc or -1 shows a message at once and the form is not submitted", async ({ page }) => {
    await setup(page, { "EST-1": 2 });
    await open(page, "zh_CN");
    let posted = false;
    page.on("request", (r) => {
      if (r.method() === "POST" && r.url().includes("cart")) posted = true;
    });
    for (const bad of ["abc", "-1"]) {
      await qty(page).fill(bad);
      await qty(page).blur();
      await expect(alerts(page).first()).toBeVisible();
      await page.getByRole("button", { name: "更新购物筐" }).click();
    }
    expect(posted).toBe(false);
  });

  // case: SWHJ9-C-3690@v1
  test("[SWHJ9-C-3690] entering 0 or 4 shows no message and the form can be submitted", async ({ page }) => {
    await setup(page, { "EST-1": 2 });
    await open(page, "zh_CN");
    await qty(page).fill("0");
    await qty(page).blur();
    await expect(alerts(page)).toHaveCount(0);
    await qty(page).fill("4");
    await qty(page).blur();
    await expect(alerts(page)).toHaveCount(0);
    await page.getByRole("button", { name: "更新购物筐" }).click();
    await expect(qty(page)).toHaveValue("4");
    const cart = await (await page.request.post("/api/cart/ops/session.cart")).json();
    expect(cart.result.items).toEqual({ "EST-1": 4 });
  });
});

test.describe("shopping-cart: English cart", () => {
  // case: SWHJ9-C-3659@v1
  test("[SWHJ9-C-3659] an English cart row has the item link, Remove, a quantity input limited to 10 and '@' with the unit cost", async ({ page }) => {
    await setup(page, { "EST-1": 2 });
    await open(page, "en_US");
    await expect(row(page).getByRole("link", { name: /Spotted\s*Large Angelfish/ })).toBeVisible();
    await expect(row(page).getByRole("link", { name: "Remove" })).toBeVisible();
    await expect(qty(page)).toHaveAttribute("maxlength", "10");
    await expect(row(page)).toContainText(/@\s*\$16\.50/);
  });

  // case: SWHJ9-C-3660@v1
  test("[SWHJ9-C-3660] the English footer shows Update Cart, Total: with the subtotal and Check Out", async ({ page }) => {
    await setup(page, { "EST-1": 2 });
    await open(page, "en_US");
    await expect(page.getByRole("button", { name: "Update Cart" })).toBeVisible();
    await expect(page.getByText(/Total:\s*\$33\.00/)).toBeVisible();
    await expect(page.getByRole("link", { name: "Check Out" })).toBeVisible();
  });

  // case: SWHJ9-C-3661@v1
  test("[SWHJ9-C-3661] Check Out shows the order information entry", async ({ page }) => {
    await setup(page, { "EST-1": 2 });
    await open(page, "en_US");
    await page.getByRole("link", { name: "Check Out" }).click();
    await onOrderInformation(page);
  });

  // case: SWHJ9-C-3691@v1
  test("[SWHJ9-C-3691] an empty English cart says Your Shopping Cart is Empty.", async ({ page }) => {
    await setup(page, {});
    await open(page, "en_US");
    await expect(page.getByText("Your Shopping Cart is Empty.")).toBeVisible();
  });

  // case: SWHJ9-C-3692@v1
  test("[SWHJ9-C-3692] an English cart with items has the title Shopping Cart, the items and en_US currency", async ({ page }) => {
    await setup(page, { "EST-1": 2 });
    await open(page, "en_US");
    await expect(page.getByText("Shopping Cart", { exact: true }).first()).toBeVisible();
    await expect(row(page).getByRole("link", { name: /Large Angelfish/ })).toBeVisible();
    await expect(row(page)).toContainText("$16.50");
  });

  // case: SWHJ9-C-3693@v1
  test("[SWHJ9-C-3693] changing a quantity and pressing Update Cart gives the cart the new quantity", async ({ page }) => {
    await setup(page, { "EST-1": 2 });
    await open(page, "en_US");
    await qty(page).fill("3");
    await page.getByRole("button", { name: "Update Cart" }).click();
    await expect(qty(page)).toHaveValue("3");
    const cart = await (await page.request.post("/api/cart/ops/session.cart")).json();
    expect(cart.result.items).toEqual({ "EST-1": 3 });
  });

  // case: SWHJ9-C-3694@v1
  test("[SWHJ9-C-3694] following Remove takes the item out of the cart", async ({ page }) => {
    await setup(page, { "EST-1": 2 });
    await open(page, "en_US");
    await row(page).getByRole("link", { name: "Remove" }).click();
    await expect(qty(page)).toHaveCount(0);
    const cart = await (await page.request.post("/api/cart/ops/session.cart")).json();
    expect(cart.result.items).toEqual({});
  });

  // case: SWHJ9-C-3701@v1
  test("[SWHJ9-C-3701] when one item's lookup fails the problem is shown and the subtotal is not presented as complete", async ({ page }) => {
    await setup(page, { "EST-1": 2, "EST-2": 1 }, 10, { failCatalog: ["EST-2"] });
    await open(page, "en_US");
    await expect(page.getByText(/EST-2/).first()).toBeVisible();
    await expect(page.getByText(/Total:\s*\$20\.00/)).toHaveCount(0);
  });
});

test.describe("shopping-cart: cart screen", () => {
  // case: SWHJ9-C-3648@v1
  test("[SWHJ9-C-3648] the en_US cart screen is titled Cart", async ({ page }) => {
    await setup(page, { "EST-1": 1 });
    await open(page, "en_US");
    await expect(page).toHaveTitle("Cart");
  });

  // case: SWHJ9-C-3649@v1
  test("[SWHJ9-C-3649] the ja_JP cart screen is titled Cart", async ({ page }) => {
    await setup(page, { "EST-1": 1 });
    await open(page, "ja_JP");
    await expect(page).toHaveTitle("Cart");
  });

  // case: SWHJ9-C-3650@v1
  test("[SWHJ9-C-3650] the zh_CN cart screen is titled 购物筐", async ({ page }) => {
    await setup(page, { "EST-1": 1 });
    await open(page, "zh_CN");
    await expect(page).toHaveTitle("购物筐");
  });

  // case: SWHJ9-C-3651@v1
  test("[SWHJ9-C-3651] the cart screen is made of banner, sidebar, body, footer, mylist and advice banner", async ({ request }) => {
    const r = await request.get("/api/cart/screens/cart", { params: { locale: "en_US" } });
    expect(r.status()).toBe(200);
    const parts = ((await r.json()).parts as string[]).join(" ").toLowerCase();
    for (const p of ["banner", "sidebar", "body", "footer", "mylist", "advice"]) expect(parts).toContain(p);
  });

  // case: SWHJ9-C-3654@v1
  test("[SWHJ9-C-3654] the cart screen is titled Cart with banner, top index, body, pet footer, footer and annotation panel", async ({ page, request }) => {
    await setup(page, { "EST-1": 1 });
    await open(page, "en_US");
    await expect(page).toHaveTitle("Cart");
    const r = await request.get("/api/cart/screens/cart", { params: { locale: "en_US" } });
    expect(r.status()).toBe(200);
    const parts = ((await r.json()).parts as string[]).join(" ").toLowerCase();
    for (const p of ["banner", "index", "body", "pet", "footer", "annotation"]) expect(parts).toContain(p);
  });

  // case: SWHJ9-C-3652@v1
  test("[SWHJ9-C-3652] a cart request to purchase item I adds it and shows the cart screen", async ({ page }) => {
    await setup(page, {});
    await page.goto("/cart/cart.do?action=purchase&itemId=EST-1&locale=en_US");
    await expect(page.getByTestId("screen")).toBeVisible();
    await expect(page.getByRole("link", { name: /Large Angelfish/ })).toBeVisible();
  });

  // case: SWHJ9-C-3653@v1
  test("[SWHJ9-C-3653] a visitor who has not signed in sees the cart with no sign-in prompt", async ({ page }) => {
    await page.goto("/cart/en_US");
    await expect(page.getByTestId("screen")).toBeVisible();
    await expect(page).toHaveURL(/\/cart/);
    await expect(page.getByLabel(/^Password$/i)).toHaveCount(0);
  });
});
