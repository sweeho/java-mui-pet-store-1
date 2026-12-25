import { expect, test, type Locator, type Page } from "@playwright/test";
import { CART, CONTACT } from "../api/harness";

// Written from the approved cases of checkout-and-payment; each test cites its case above it.
// Pages: /checkout/{locale}/order-information (order page with credit card section),
// /checkout/{locale}/enter-order-information (billing and shipping forms),
// /checkout/order.do?locale= (processes the signed-in customer's order). A page's root has
// data-testid="screen" and data-screen="<screen name>". Billing fields end in _a, shipping in _b.

type Locale = "en_US" | "ja_JP" | "zh_CN";

const signIn = async (page: Page, locale: Locale, extra: Record<string, unknown> = {}) => {
  const r = await page.request.post("/api/checkout/session", {
    data: { userId: "bob", locale, contact: CONTACT, cart: CART, ...extra },
  });
  expect(r.status()).toBe(200);
};
const open = async (page: Page, locale: Locale, extra: Record<string, unknown> = {}, path = "enter-order-information") => {
  await signIn(page, locale, extra);
  await page.goto(`/checkout/${locale}/${path}`);
};
const section = (page: Page, title: string | RegExp): Locator =>
  page.getByRole("group", { name: title }).or(page.getByRole("region", { name: title }));
const field = (sec: Locator, name: string) => sec.locator(`[name^="${name}"]`).first();
const options = (sel: Locator) => sel.locator("option").allTextContents();
const optionValues = (sel: Locator) => sel.locator("option").evaluateAll((os) => os.map((o) => (o as HTMLOptionElement).value));
const screenName = (page: Page) => page.getByTestId("screen");

test.describe("checkout-and-payment: English order pages", () => {





  // case: SWHJ9-C-1138@v1
  test("[SWHJ9-C-1138] a completed order shows the English completion page with order id and e-mail", async ({ page }) => {
    await signIn(page, "en_US");
    await page.goto("/checkout/order.do?locale=en_US");
    await expect(page.getByRole("heading", { name: "Your Order is Complete" })).toBeVisible();
    await expect(page.getByText(/Your order Id is\s*\S+/)).toBeVisible();
    await expect(page.getByText(/You should receive a confirmation e-mail soon at\s*ann@example\.com/)).toBeVisible();
    await expect(page.getByText("Thank you for shopping with the Java Pet Store Demo.")).toBeVisible();
  });
});

test.describe("checkout-and-payment: order flow screens", () => {

});

test.describe("checkout-and-payment: Japanese order pages", () => {




  // case: SWHJ9-C-1186@v1
  test("[SWHJ9-C-1186] the Japanese prefecture selector has only three prefectures and the country selector has no blank option", async ({ page }) => {
    await open(page, "ja_JP");
    const b = section(page, "請求書送付先");
    const s = section(page, "商品配送先");
    for (const sec of [b, s]) {
      const pref = sec.getByLabel("都道府県名");
      expect(await options(pref)).toEqual(["東京都", "大阪府", "長野県"]);
    }
    expect(await options(b.getByLabel("国名"))).toEqual(["アメリカ", "カナダ", "日本", "中国"]);
    expect(await options(s.getByLabel("国名"))).toEqual(["アメリカ", "カナダ", "日本"]);
    for (const sec of [b, s]) expect(await optionValues(sec.getByLabel("国名"))).not.toContain("");
  });

  // case: SWHJ9-C-1137@v1
  test("[SWHJ9-C-1137] an empty-cart order shows the Japanese order error", async ({ page }) => {
    await signIn(page, "ja_JP", { cart: [] });
    await page.goto("/checkout/order.do?locale=ja_JP");
    await expect(page.getByText("発注エラー")).toBeVisible();
    await expect(page.getByText("ショッピングカートに何も入っていないため、発注できませんでした。")).toBeVisible();
    await expect(
      page.getByText("同じ注文をすると、再度このページが表示されるかもしれません。 発注できた場合はすぐに注文内容の確認メールが届きます。"),
    ).toBeVisible();
  });

});

test.describe("checkout-and-payment: Chinese order pages", () => {



  // case: SWHJ9-C-1139@v1
  test("[SWHJ9-C-1139] a completed order shows the Chinese completion page", async ({ page }) => {
    await signIn(page, "zh_CN");
    await page.goto("/checkout/order.do?locale=zh_CN");
    await expect(page.getByText("订购完成！")).toBeVisible();
    await expect(page.getByText(/您订购的ID是\s*\S+/)).toBeVisible();
    await expect(page.getByText("您将很快收到确认E-Mail")).toBeVisible();
    await expect(page.getByText("谢谢您光临 Java Pet Store Demo!")).toBeVisible();
  });
});
