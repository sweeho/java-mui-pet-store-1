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
  // case: SWHJ9-C-1135@v1
  test("[SWHJ9-C-1135] the billing section has name, street, city, state and zip inputs with their limits, prefilled, and validated", async ({ page }) => {
    await open(page, "en_US");
    await expect(page.getByRole("heading", { name: "Billing Information" })).toBeVisible();
    await expect(page.locator("form").first()).toHaveAttribute("method", /post/i);
    const b = section(page, "Billing Information");
    for (const n of ["given_name", "family_name"]) {
      await expect(field(b, n)).toHaveAttribute("size", "30");
      await expect(field(b, n)).toHaveAttribute("maxlength", "30");
    }
    await expect(field(b, "family_name")).toHaveValue("Lee");
    await expect(field(b, "given_name")).toHaveValue("Ann");
    for (const n of ["address_1", "address_2", "city"]) {
      await expect(field(b, n)).toHaveAttribute("size", "55");
      await expect(field(b, n)).toHaveAttribute("maxlength", "70");
    }
    await expect(field(b, "address_1")).toHaveValue("1 Main St");
    await expect(field(b, "address_2")).toHaveValue("Apt 2");
    await expect(field(b, "city")).toHaveValue("Oslo");
    const st = field(b, "state_or_province");
    expect(await options(st)).toEqual(["CA", "NY", "TX"]);
    expect(await optionValues(st)).toEqual(["California", "New York", "Texas"]);
    await expect(st).toHaveValue("California");
    await expect(field(b, "postal_code")).toHaveAttribute("size", "12");
    await expect(field(b, "postal_code")).toHaveAttribute("maxlength", "12");
    await expect(field(b, "postal_code")).toHaveValue("94000");
    const html = await page.content();
    expect(html).toMatch(/address_1[^"\s]*\.value == ""/);
    expect(html).toMatch(/city[^"\s]*\.value == ""/);
    expect(html).toMatch(/postal_code[^"\s]*\.value == ""/);
    expect(html).not.toMatch(/address_2[^"\s]*\.value == ""/);
  });

  // case: SWHJ9-C-1136@v1
  test("[SWHJ9-C-1136] the shipping section has the same inputs, a country select without China, and is prefilled", async ({ page }) => {
    await open(page, "en_US");
    const s = section(page, "Shipping Information");
    await expect(s).toBeVisible();
    await expect(field(s, "given_name")).toHaveAttribute("maxlength", "30");
    await expect(field(s, "family_name")).toHaveAttribute("size", "30");
    await expect(field(s, "address_1")).toHaveAttribute("size", "55");
    await expect(field(s, "address_1")).toHaveValue("1 Main St");
    await expect(field(s, "city")).toHaveAttribute("maxlength", "70");
    expect(await optionValues(field(s, "state_or_province"))).toEqual(["California", "New York", "Texas"]);
    await expect(field(s, "postal_code")).toHaveAttribute("maxlength", "12");
    expect(await options(field(s, "country"))).toEqual(["United States", "Canada", "Japan"]);
  });

  // case: SWHJ9-C-1183@v1
  test("[SWHJ9-C-1183] the billing country select offers United States, Canada, Japan, China and preselects the customer's country; telephone and e-mail are 12 wide, 70 long", async ({ page }) => {
    await open(page, "en_US");
    const b = section(page, "Billing Information");
    const c = field(b, "country");
    expect(await options(c)).toEqual(["United States", "Canada", "Japan", "China"]);
    await expect(c).toHaveValue("Canada");
    for (const n of ["telephone_number", "email"]) {
      await expect(field(b, n)).toHaveAttribute("size", "12");
      await expect(field(b, n)).toHaveAttribute("maxlength", "70");
    }
    await expect(field(b, "telephone_number")).toHaveValue("555-0100");
    await expect(field(b, "email")).toHaveValue("ann@example.com");
  });

  // case: SWHJ9-C-1184@v1
  test("[SWHJ9-C-1184] shipping telephone and e-mail are validated 12 by 70 inputs prefilled like billing, with a Submit button", async ({ page }) => {
    await open(page, "en_US");
    const s = section(page, "Shipping Information");
    for (const n of ["telephone_number", "email"]) {
      await expect(field(s, n)).toHaveAttribute("size", "12");
      await expect(field(s, n)).toHaveAttribute("maxlength", "70");
    }
    await expect(field(s, "telephone_number")).toHaveValue("555-0100");
    await expect(field(s, "email")).toHaveValue("ann@example.com");
    await expect(page.getByRole("button", { name: "Submit" })).toBeVisible();
    const html = await page.content();
    expect(html).toMatch(/telephone_number[^"\s]*\.value == ""/);
    expect(html).toMatch(/email[^"\s]*\.value == ""/);
  });

  // case: SWHJ9-C-1134@v1
  test("[SWHJ9-C-1134] an empty-cart order shows the English order error", async ({ page }) => {
    await signIn(page, "en_US", { cart: [] });
    await page.goto("/checkout/order.do?locale=en_US");
    await expect(page.getByText("Order Error")).toBeVisible();
    await expect(page.getByText("The Shopping Cart is Empty and the order could not be placed.")).toBeVisible();
    await expect(
      page.getByText(
        "You may have arrived at this page as a result of re-submitting the same order. If this is the case your order has been placed and you should receive conformation of your order shortly.",
      ),
    ).toBeVisible();
  });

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
  // case: SWHJ9-C-1092@v1
  test("[SWHJ9-C-1092] an order with an empty cart shows the cart_empty_order_error screen", async ({ page }) => {
    await signIn(page, "en_US", { cart: [] });
    await page.goto("/checkout/order.do?locale=en_US");
    await expect(screenName(page)).toHaveAttribute("data-screen", "cart_empty_order_error");
  });

  // case: SWHJ9-C-1197@v1
  test("[SWHJ9-C-1197] order.do processes an order event and shows the order_complete screen", async ({ page }) => {
    await signIn(page, "en_US");
    await page.goto("/checkout/order.do?locale=en_US");
    await expect(screenName(page)).toHaveAttribute("data-screen", "order_complete");
  });
});

test.describe("checkout-and-payment: Japanese order pages", () => {
  // case: SWHJ9-C-1083@v1
  test("[SWHJ9-C-1083] the Japanese order page offers the country select, telephone and e-mail defaults, and the credit card section", async ({ page }) => {
    await open(page, "ja_JP", { contact: null }, "order-information");
    const country = page.getByLabel("国名").first();
    expect(await options(country)).toEqual(["アメリカ", "カナダ", "日本", "中国"]);
    const tel = page.getByLabel("電話番号").first();
    await expect(tel).toHaveValue("408-111-1111");
    await expect(tel).toHaveAttribute("size", "12");
    await expect(tel).toHaveAttribute("maxlength", "70");
    const mail = page.getByLabel("E-Mail アドレス").first();
    await expect(mail).toHaveValue("someone@somecompany.com");
    await expect(mail).toHaveAttribute("maxlength", "70");
    const card = section(page, "クレジットカード情報");
    await expect(card).toBeVisible();
    const type = card.getByLabel("クレジットカード種別", { exact: true });
    expect(await options(type)).toEqual(["Java(TM) Card", "Duke Express", "Meow Card"]);
    expect(await optionValues(type)).toEqual(["Java(TM) Card", "Duke Express", "Blue Jay Club"]);
    const num = card.getByLabel("カード番号", { exact: true });
    await expect(num).toHaveAttribute("size", "30");
    await expect(num).toHaveAttribute("maxlength", "30");
    await expect(num).toHaveValue("0100-0001-0001");
    await expect(card.getByText("有効期限", { exact: true })).toBeVisible();
    const months = card.locator('select[name*="month" i]');
    await expect(months).toHaveCount(1);
    expect(await options(months)).toEqual(Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, "0")));
    const years = card.locator('select[name*="year" i]');
    await expect(years).toHaveCount(1);
    expect(await options(years)).toEqual(["2001", "2002", "2003", "2004"]);
  });

  // case: SWHJ9-C-1084@v1
  test("[SWHJ9-C-1084] the Japanese order information form has billing 請求書送付先 and shipping 商品配送先 sections, prefilled and posted", async ({ page }) => {
    await open(page, "ja_JP");
    await expect(page.locator("form").first()).toHaveAttribute("method", /post/i);
    const b = section(page, "請求書送付先");
    const s = section(page, "商品配送先");
    await expect(b).toBeVisible();
    await expect(s).toBeVisible();
    await expect(page.getByRole("button", { name: "送信" })).toBeVisible();
    for (const sec of [b, s]) {
      await expect(sec.getByLabel("姓", { exact: true })).toHaveAttribute("maxlength", "30");
      await expect(sec.getByLabel("名", { exact: true })).toHaveAttribute("maxlength", "30");
      await expect(sec.getByLabel("郵便番号")).toHaveAttribute("maxlength", "12");
      await expect(sec.getByLabel("姓", { exact: true })).toHaveValue("Lee");
      await expect(sec.getByLabel("名", { exact: true })).toHaveValue("Ann");
      await expect(sec.getByLabel("郵便番号")).toHaveValue("94000");
      await expect(field(sec, "telephone_number")).toHaveValue("555-0100");
      await expect(field(sec, "email")).toHaveValue("ann@example.com");
    }
  });

  // case: SWHJ9-C-1085@v1
  test("[SWHJ9-C-1085] Japanese city, street and second line accept 70 characters; city and street 1 are validated, street 2 is not", async ({ page }) => {
    await open(page, "ja_JP");
    const b = section(page, "請求書送付先");
    await expect(b.getByLabel("市町村名")).toHaveAttribute("maxlength", "70");
    await expect(b.getByLabel("市町村名")).toHaveAttribute("size", "55");
    await expect(b.getByLabel("町名番地").first()).toHaveAttribute("size", "55");
    await expect(field(b, "address_2")).toHaveAttribute("maxlength", "70");
    await field(b, "city").fill("c".repeat(71));
    expect(await field(b, "city").inputValue()).toHaveLength(70);
    await field(b, "address_2").fill("s".repeat(71));
    expect(await field(b, "address_2").inputValue()).toHaveLength(70);
    for (const n of ["telephone_number", "email"]) {
      await expect(field(b, n)).toHaveAttribute("size", "12");
      await expect(field(b, n)).toHaveAttribute("maxlength", "70");
    }
    const html = await page.content();
    expect(html).toMatch(/city[^"\s]*\.value == ""/);
    expect(html).toMatch(/address_1[^"\s]*\.value == ""/);
    expect(html).not.toMatch(/address_2[^"\s]*\.value == ""/);
  });

  // case: SWHJ9-C-1185@v1
  test("[SWHJ9-C-1185] the Japanese card section has type, number and expiry selects", async ({ page }) => {
    await open(page, "ja_JP", {}, "enter-order-information");
    const card = section(page, "クレジットカード情報");
    await expect(card).toBeVisible();
    expect(await options(card.getByLabel("クレジットカード種別", { exact: true }))).toEqual(["Java(TM) Card", "Duke Express", "Meow Card"]);
    const num = card.getByLabel("カード番号", { exact: true });
    await expect(num).toHaveAttribute("size", "30");
    await expect(num).toHaveAttribute("maxlength", "30");
    await expect(card.getByText("有効期限", { exact: true })).toBeVisible();
    expect(await options(card.getByLabel("月:", { exact: true }))).toEqual(Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, "0")));
    expect(await options(card.getByLabel("年:", { exact: true }))).toEqual(["2002", "2003", "2004", "2005"]);
  });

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

  // case: SWHJ9-C-1187@v1
  test("[SWHJ9-C-1187] a completed order shows the Japanese completion page", async ({ page }) => {
    await signIn(page, "ja_JP");
    await page.goto("/checkout/order.do?locale=ja_JP");
    await expect(page.getByText("注文が完了しました")).toBeVisible();
    await expect(page.getByText(/あなたの注文 Id は\s*\S+\s*です。/)).toBeVisible();
    await expect(page.getByText(/ann@example\.com\s*宛に確認メールが届きます/)).toBeVisible();
    await expect(screenName(page)).toContainText("すぐに");
    await expect(page.getByText("Java ペット屋さんデモをご利用いただきましてありがとうございました。")).toBeVisible();
  });
});

test.describe("checkout-and-payment: Chinese order pages", () => {
  // case: SWHJ9-C-1086@v1
  test("[SWHJ9-C-1086] an empty-cart order shows the Chinese order error with its red heading", async ({ page }) => {
    await signIn(page, "zh_CN", { cart: [] });
    await page.goto("/checkout/order.do?locale=zh_CN");
    const h = page.getByText("订购错误！");
    await expect(h).toBeVisible();
    const colour = await h.evaluate((e) => getComputedStyle(e).color);
    const [r, g, b] = colour.match(/\d+/g)!.map(Number);
    expect(r).toBeGreaterThan(g + 80);
    expect(r).toBeGreaterThan(b + 80);
    await expect(page.getByText("您的货物筐是空的，无法完成订购。")).toBeVisible();
    await expect(page.getByText(/产生这个错误的原因有可能是你重复发送了同一个订购信息，如果是这个原因你会很快收到/)).toBeVisible();
  });

  // case: SWHJ9-C-1087@v1
  test("[SWHJ9-C-1087] the Chinese billing section has its POST form, submit button, 12 by 70 inputs and province and country options", async ({ page }) => {
    await open(page, "zh_CN");
    await expect(page.locator("form").first()).toHaveAttribute("method", /post/i);
    const b = section(page, "账单发送信息");
    await expect(b).toBeVisible();
    await expect(page.getByRole("button", { name: "发送信息" })).toBeVisible();
    for (const n of ["telephone_number", "email"]) {
      await expect(field(b, n)).toHaveAttribute("size", "12");
      await expect(field(b, n)).toHaveAttribute("maxlength", "70");
    }
    expect(await options(field(b, "state_or_province"))).toEqual(["北京市", "上海市", "江苏省"]);
    expect(await options(field(b, "country"))).toEqual(["美国", "加拿大", "日本", "中国"]);
    await expect(field(b, "country")).toHaveValue("Canada");
  });

  // case: SWHJ9-C-1188@v1
  test("[SWHJ9-C-1188] the Chinese shipping section 商品配送信息 has 所在城市, province and country options and prefilled, validated fields", async ({ page }) => {
    await open(page, "zh_CN");
    const s = section(page, "商品配送信息");
    await expect(s).toBeVisible();
    await expect(s.getByText("所在城市")).toBeVisible();
    for (const n of ["telephone_number", "email"]) await expect(field(s, n)).toHaveAttribute("size", "12");
    expect(await options(field(s, "state_or_province"))).toEqual(["北京市", "上海市", "江苏省"]);
    expect(await options(field(s, "country"))).toEqual(["美国", "加拿大", "日本", "中国"]);
    await expect(field(s, "family_name")).toHaveValue("Lee");
    await expect(field(s, "city")).toHaveValue("Oslo");
    const html = await page.content();
    expect(html).toMatch(/family_name_b\.value == ""/);
    expect(html).not.toMatch(/address_2_b\.value == ""/);
  });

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
