import { expect, test } from "@playwright/test";
import { CONTACT } from "../api/harness";
import { field, fits, open, options, section, selectedText, signIn, submitButton, typeInto, watch, withState } from "./helpers";

// Written from the approved cases of checkout-and-payment; each test cites its case above it.

const FIELDS = ["family_name", "given_name", "address_1", "address_2", "city", "state_or_province", "postal_code", "country", "telephone_number", "email"];
const JP_BILL = "請求書送付先";
const JP_SHIP = "商品配送先";
const ZH_BILL = "账单发送信息";
const ZH_SHIP = "商品配送信息";
const ZH_COUNTRIES = ["美国", "加拿大", "日本", "中国"];

test.describe("checkout-and-payment: Japanese order form inputs", () => {
  // case: SWHJ9-C-3472@v1
  test("[SWHJ9-C-3472] the Japanese country select offers アメリカ, カナダ, 日本 and 中国", async ({ page }) => {
    await open(page, "ja_JP");
    expect(await options(section(page, JP_BILL).getByLabel("国名"))).toEqual(["アメリカ", "カナダ", "日本", "中国"]);
  });

  // case: SWHJ9-C-3473@v1
  test("[SWHJ9-C-3473] the telephone and email inputs show their defaults", async ({ page }) => {
    await open(page, "ja_JP", { contact: null });
    const b = section(page, JP_BILL);
    await expect(b.getByLabel("電話番号")).toHaveValue("408-111-1111");
    await expect(b.getByLabel("E-Mail アドレス")).toHaveValue("someone@somecompany.com");
  });

  // case: SWHJ9-C-3474@v1
  test("[SWHJ9-C-3474] choosing Meow Card submits the card type value Meow Card", async ({ page }) => {
    await open(page, "ja_JP", {}, "order-information");
    await page.getByLabel("クレジットカード種別").selectOption({ label: "Meow Card" });
    const posted = page.waitForRequest((r) => r.method() === "POST" && !r.url().includes("/api/"));
    await page.getByRole("button", { name: "送信" }).or(submitButton(page)).first().click();
    const body = new URLSearchParams((await posted).postData() ?? "");
    expect([...body.values()]).toContain("Meow Card");
  });

  // case: SWHJ9-C-3475@v1
  test("[SWHJ9-C-3475] the card number input defaults to 0100-0001-0001 and accepts at most 30 characters", async ({ page }) => {
    await open(page, "ja_JP", {}, "order-information");
    const input = page.getByLabel("カード番号");
    await expect(input).toHaveValue("0100-0001-0001");
    await typeInto(input, "1".repeat(31));
    expect((await input.inputValue()).length).toBe(30);
  });

  // case: SWHJ9-C-3476@v1
  test("[SWHJ9-C-3476] the expiry selects offer months 01 to 12 and years 2001 to 2004", async ({ page }) => {
    await open(page, "ja_JP", {}, "order-information");
    const months = Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, "0"));
    expect(await options(page.getByLabel("月:"))).toEqual(months);
    expect(await options(page.getByLabel("年:"))).toEqual(expect.arrayContaining(["2001", "2002", "2003", "2004"]));
  });

  // case: SWHJ9-C-3573@v1
  test("[SWHJ9-C-3573] the year select starts at the current year and covers the next ten years", async ({ page }) => {
    await open(page, "ja_JP", {}, "order-information");
    const y = new Date().getFullYear();
    const years = await options(page.getByLabel("年:"));
    expect(years[0]).toBe(String(y));
    expect(years).toEqual(expect.arrayContaining(Array.from({ length: 11 }, (_, i) => String(y + i))));
  });

  // case: SWHJ9-C-3574@v1
  test("[SWHJ9-C-3574] a stored expiry year before the current year is selectable and preselected", async ({ page }) => {
    await open(page, "ja_JP", { creditCard: { cardNumber: "1234-2334", cardType: "Duke Express", expiryDate: "05/2019" } }, "order-information");
    const year = page.getByLabel("年:");
    expect(await options(year)).toContain("2019");
    expect(await selectedText(year)).toBe("2019");
  });

  // case: SWHJ9-C-3575@v1
  test("[SWHJ9-C-3575] the card type select offers Java(TM) Card, Duke Express and Meow Card and months run 01 to 12", async ({ page }) => {
    await open(page, "ja_JP", {}, "order-information");
    expect(await options(page.getByLabel("クレジットカード種別"))).toEqual(["Java(TM) Card", "Duke Express", "Meow Card"]);
    expect(await options(page.getByLabel("月:"))).toHaveLength(12);
  });
});

test.describe("checkout-and-payment: Japanese order information form", () => {
  // case: SWHJ9-C-3477@v1
  test("[SWHJ9-C-3477] the Japanese order form has the sections 請求書送付先 and 商品配送先 and a 送信 button", async ({ page }) => {
    await open(page, "ja_JP");
    await expect(section(page, JP_BILL)).toBeVisible();
    await expect(section(page, JP_SHIP)).toBeVisible();
    await expect(page.getByRole("button", { name: "送信" }).or(page.locator('input[value="送信"]')).first()).toBeVisible();
  });

  // case: SWHJ9-C-3478@v1
  test("[SWHJ9-C-3478] billing family name, given name and postal code show the customer's values", async ({ page }) => {
    await open(page, "ja_JP");
    const b = section(page, JP_BILL);
    await expect(field(b, "family_name")).toHaveValue(CONTACT.familyName);
    await expect(field(b, "given_name")).toHaveValue(CONTACT.givenName);
    await expect(field(b, "postal_code")).toHaveValue(CONTACT.address.zipCode);
  });

  // case: SWHJ9-C-3479@v1
  test("[SWHJ9-C-3479] every shipping field shows the same value as the matching billing field", async ({ page }) => {
    await open(page, "ja_JP");
    for (const n of FIELDS) {
      expect(await field(section(page, JP_SHIP), n).inputValue(), n).toBe(await field(section(page, JP_BILL), n).inputValue());
    }
  });

  // case: SWHJ9-C-3480@v1
  test("[SWHJ9-C-3480] a family name typed with 31 characters keeps only 30", async ({ page }) => {
    await open(page, "ja_JP");
    const input = field(section(page, JP_BILL), "family_name");
    await typeInto(input, "a".repeat(31));
    expect((await input.inputValue()).length).toBe(30);
  });

  // case: SWHJ9-C-3481@v1
  test("[SWHJ9-C-3481] with city and street 1 filled and street 2 empty the form is accepted", async ({ page }) => {
    await open(page, "ja_JP");
    const w = watch(page);
    await field(section(page, JP_BILL), "address_2").fill("");
    await field(section(page, JP_SHIP), "address_2").fill("");
    const posted = page.waitForRequest((r) => r.method() === "POST" && !r.url().includes("/api/"));
    await submitButton(page).click();
    await posted;
    expect(w.dialogs).toHaveLength(0);
  });

  // case: SWHJ9-C-3482@v1
  test("[SWHJ9-C-3482] an empty city is reported and the form is not accepted", async ({ page }) => {
    await open(page, "ja_JP");
    const w = watch(page);
    await field(section(page, JP_BILL), "city").fill("");
    await submitButton(page).click();
    expect(w.dialogs.some((d) => /city/i.test(d))).toBe(true);
    expect(w.posts).toHaveLength(0);
  });

  // case: SWHJ9-C-3483@v1
  test("[SWHJ9-C-3483] all 70 characters of an email are accepted in the email input", async ({ page }) => {
    await open(page, "ja_JP");
    const input = field(section(page, JP_BILL), "email");
    await typeInto(input, "e".repeat(70));
    expect((await input.inputValue()).length).toBe(70);
  });

  // case: SWHJ9-C-3484@v1
  test("[SWHJ9-C-3484] a typical full email address is visible in the input without scrolling", async ({ page }) => {
    await open(page, "ja_JP");
    const input = field(section(page, JP_BILL), "email");
    await typeInto(input, "firstname.lastname@example.com");
    expect(await fits(input)).toBe(true);
  });
});

test.describe("checkout-and-payment: Chinese order pages", () => {
  // case: SWHJ9-C-3485@v1
  test("[SWHJ9-C-3485] the Chinese order error page shows a red heading, the empty-cart text and the explanation", async ({ page }) => {
    await open(page, "zh_CN", {}, "order-error");
    const heading = page.getByText("订购错误！");
    await expect(heading).toBeVisible();
    const [r, g, b] = (await heading.evaluate((e) => getComputedStyle(e).color)).match(/\d+/g)!.map(Number);
    expect(r).toBeGreaterThan(150);
    expect(g).toBeLessThan(100);
    expect(b).toBeLessThan(100);
    await expect(page.getByText("您的货物筐是空的，无法完成订购。")).toBeVisible();
    await expect(page.getByText(/产生这个错误的原因有可能是你重复发送了同一个订购信息，如果是这个原因你会很快收到/)).toBeVisible();
  });

  // case: SWHJ9-C-3486@v1
  test("[SWHJ9-C-3486] a customer in 上海市 has it selected in the province dropdown", async ({ page }) => {
    await open(page, "zh_CN", withState("上海市"));
    const sel = field(section(page, ZH_BILL), "state_or_province");
    expect(await options(sel)).toEqual(expect.arrayContaining(["北京市", "上海市", "江苏省"]));
    expect(await selectedText(sel)).toBe("上海市");
  });

  // case: SWHJ9-C-3487@v1
  test("[SWHJ9-C-3487] a customer in 日本 has it selected in the country dropdown offering four countries", async ({ page }) => {
    await open(page, "zh_CN", withState("上海市", "日本"));
    const sel = field(section(page, ZH_BILL), "country");
    expect(await options(sel)).toEqual(ZH_COUNTRIES);
    expect(await selectedText(sel)).toBe("日本");
  });

  // case: SWHJ9-C-3488@v1
  test("[SWHJ9-C-3488] billing and shipping both use the city label 所在城市", async ({ page }) => {
    await open(page, "zh_CN");
    await expect(section(page, ZH_BILL).getByText("所在城市")).toBeVisible();
    await expect(section(page, ZH_SHIP).getByText("所在城市")).toBeVisible();
  });

  // case: SWHJ9-C-3489@v1
  test("[SWHJ9-C-3489] a 70-character telephone is accepted and a typical value fits the visible input", async ({ page }) => {
    await open(page, "zh_CN");
    const input = field(section(page, ZH_BILL), "telephone_number");
    await typeInto(input, "1".repeat(15));
    expect(await fits(input)).toBe(true);
    await typeInto(input, "1".repeat(71));
    expect((await input.inputValue()).length).toBe(70);
  });

  // case: SWHJ9-C-3576@v1
  test("[SWHJ9-C-3576] the Japanese completed-order page shows heading, order id, email notice and thank-you", async ({ page }) => {
    await signIn(page, "ja_JP");
    await page.goto("/checkout/order.do?locale=ja_JP");
    await expect(page.getByText("注文が完了しました")).toBeVisible();
    await expect(page.getByText(/あなたの注文 Id は\s*\S+\s*です。/)).toBeVisible();
    await expect(page.getByText(/すぐに\s*ann@example\.com\s*宛に確認メールが届きます/)).toBeVisible();
    await expect(page.getByText("Java ペット屋さんデモをご利用いただきましてありがとうございました。")).toBeVisible();
  });

  // case: SWHJ9-C-3577@v1
  test("[SWHJ9-C-3577] the shipping country dropdown shows 美国, 加拿大, 日本 and 中国 as text", async ({ page }) => {
    await open(page, "zh_CN");
    expect(await options(field(section(page, ZH_SHIP), "country"))).toEqual(ZH_COUNTRIES);
  });

  // case: SWHJ9-C-3578@v1
  test("[SWHJ9-C-3578] the billing and shipping city labels both read 所在城市", async ({ page }) => {
    await open(page, "zh_CN");
    for (const t of [ZH_BILL, ZH_SHIP]) await expect(section(page, t).getByText("所在城市")).toBeVisible();
  });

  // case: SWHJ9-C-3579@v1
  test("[SWHJ9-C-3579] shipping equals billing and validation applies to all shipping fields except street 2", async ({ page }) => {
    await open(page, "zh_CN");
    for (const n of FIELDS) {
      expect(await field(section(page, ZH_SHIP), n).inputValue(), n).toBe(await field(section(page, ZH_BILL), n).inputValue());
    }
    const w = watch(page);
    const s = section(page, ZH_SHIP);
    const validated = ["family_name", "given_name", "address_1", "city", "postal_code", "telephone_number", "email"];
    for (const n of [...validated, "address_2"]) await field(s, n).fill("");
    await submitButton(page).click();
    for (const n of validated) expect(w.dialogs.some((d) => d.includes(n)), n).toBe(true);
    expect(w.dialogs.some((d) => d.includes("address_2"))).toBe(false);
    expect(w.posts).toHaveLength(0);
  });
});
