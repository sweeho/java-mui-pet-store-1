import { expect, test } from "@playwright/test";
import { field, italicAfter, isGreen, isRed, open, opts, remember, see, seedAndSignOn, startCreate, submitBtn, submitPosts, typeLimit, uid } from "./more-helpers";
import { screen } from "./helpers";

// Written from the approved cases of customer-account-signon (Japanese customer pages); each test
// cites its case above it. Pages: /account/ja_JP/{customer,edit,create,signon}. Customers are seeded
// as in en-forms.spec.ts (customer.createFull).

const year = new Date().getFullYear();
const button = (page: import("@playwright/test").Page, name: string) => page.getByRole("button", { name });
const form = (page: import("@playwright/test").Page) => page.locator('form[action*="createuser"]');

test.describe("customer-account-signon: create form and profile section", () => {
  // case: SWHJ9-C-2517@v1
  test("[SWHJ9-C-2517] the Japanese create form opens with the default names, postal code, city and address", async ({ page }) => {
    await startCreate(page, "ja_JP", uid("nw"));
    await expect(field(page, "family_name_a")).toHaveValue("三舞");
    await expect(field(page, "given_name_a")).toHaveValue("九郎");
    await expect(field(page, "zipcode_a")).toHaveValue("100-0101");
    await expect(field(page, "city_a")).toHaveValue("山村市");
    await expect(field(page, "address_1_a")).toHaveValue("月町 1234");
    await expect(field(page, "address_2_a")).toHaveValue("");
  });

  // case: SWHJ9-C-2518@v1
  test("[SWHJ9-C-2518] the prefecture select offers 東京都, 大阪府 and 長野県", async ({ page }) => {
    await startCreate(page, "ja_JP", uid("nw"));
    await see(page, "都道府県名");
    await expect(opts(page, "state_a")).toHaveText(["東京都", "大阪府", "長野県"]);
  });

  // case: SWHJ9-C-2519@v1
  test("[SWHJ9-C-2519] the postal code accepts only 12 characters", async ({ page }) => {
    await startCreate(page, "ja_JP", uid("nw"));
    await see(page, "郵便番号");
    await typeLimit(page, "zipcode_a", 12);
  });

  // case: SWHJ9-C-2520@v1
  test("[SWHJ9-C-2520] submitting the create form sends the values by POST as a create request", async ({ page }) => {
    await startCreate(page, "ja_JP", uid("nw"));
    const [req] = await Promise.all([page.waitForRequest((r) => r.method() === "POST"), button(page, "送信").click()]);
    expect(req.postData() ?? "").toContain(encodeURIComponent("三舞"));
    expect(`${req.url()} ${req.postData() ?? ""}`).toMatch(/create/i);
  });

  // case: SWHJ9-C-2521@v1
  test("[SWHJ9-C-2521] the language is 日本語, the category BIRDS and both checkboxes are checked", async ({ page }) => {
    await startCreate(page, "ja_JP", uid("nw"));
    await see(page, "プロフィール情報");
    await expect(field(page, "language").locator("option:checked")).toHaveText("日本語");
    await expect(opts(page, "language")).toHaveText(["英語", "日本語", "中国語"]);
    await expect(field(page, "favorite_category")).toHaveValue("BIRDS");
    await expect(field(page, "mylist_on")).toBeChecked();
    await expect(field(page, "banners_on")).toBeChecked();
    await see(page, "MyList 機能を有効にすることを希望します。", "ペットの情報バナー機能を有効にすることを希望します。");
  });

  // case: SWHJ9-C-2522@v1
  test("[SWHJ9-C-2522] pressing 送信 with the contact fields cleared submits the form and shows no validation message", async ({ page }) => {
    await startCreate(page, "ja_JP", uid("nw"));
    for (const n of ["family_name_a", "given_name_a", "zipcode_a", "city_a", "address_1_a"]) await field(page, n).fill("");
    expect(await submitPosts(page, button(page, "送信"))).toBe(true);
    await expect(page.locator('[role="alert"], .error, .validation-message')).toHaveCount(0);
  });

  // case: SWHJ9-C-2523@v1
  test("[SWHJ9-C-2523] the email input accepts only 70 characters and is 12 characters wide", async ({ page }) => {
    await startCreate(page, "ja_JP", uid("nw"));
    await expect(field(page, "email_a")).toHaveAttribute("size", "12");
    await typeLimit(page, "email_a", 70);
  });
});

test.describe("customer-account-signon: edit form", () => {
  // case: SWHJ9-C-2524@v1
  test("[SWHJ9-C-2524] an empty family name stops the submission", async ({ page }) => {
    await seedAndSignOn(page, "ja_JP");
    await open(page, "ja_JP", "edit");
    await field(page, "family_name_a").fill("");
    expect(await submitPosts(page, button(page, "更新"))).toBe(false);
  });

  // case: SWHJ9-C-2525@v1
  test("[SWHJ9-C-2525] an empty given name stops the submission", async ({ page }) => {
    await seedAndSignOn(page, "ja_JP");
    await open(page, "ja_JP", "edit");
    await field(page, "given_name_a").fill("");
    expect(await submitPosts(page, button(page, "更新"))).toBe(false);
  });

  // case: SWHJ9-C-2526@v1
  test("[SWHJ9-C-2526] an empty postal code stops the submission", async ({ page }) => {
    await seedAndSignOn(page, "ja_JP");
    await open(page, "ja_JP", "edit");
    await see(page, "郵便番号");
    await field(page, "zipcode_a").fill("");
    expect(await submitPosts(page, button(page, "更新"))).toBe(false);
  });

  // case: SWHJ9-C-2527@v1
  test("[SWHJ9-C-2527] the form carries the stored names and postal code", async ({ page }) => {
    await seedAndSignOn(page, "ja_JP", { contactInfo: { familyName: "山田", givenName: "花子", postalCode: "150-0001" } });
    await open(page, "ja_JP", "edit");
    await expect(field(page, "family_name_a")).toHaveValue("山田");
    await expect(field(page, "given_name_a")).toHaveValue("花子");
    await expect(field(page, "zipcode_a")).toHaveValue("150-0001");
    await expect(field(page, "family_name_a")).toHaveAttribute("maxlength", "30");
    await expect(field(page, "zipcode_a")).toHaveAttribute("maxlength", "12");
  });

  // case: SWHJ9-C-2528@v1
  test("[SWHJ9-C-2528] the language select offers 英語, 日本語, 中国語 and the category select 鳥, 猫, 犬, 魚, 爬虫類", async ({ page }) => {
    await seedAndSignOn(page, "ja_JP");
    await open(page, "ja_JP", "edit");
    await see(page, "わたしの PetStore は次の言語を希望します。", "私の好きなカテゴリは、");
    await expect(opts(page, "language")).toHaveText(["英語", "日本語", "中国語"]);
    await expect(opts(page, "favorite_category")).toHaveText(["鳥", "猫", "犬", "魚", "爬虫類"]);
  });

  // case: SWHJ9-C-2529@v1
  test("[SWHJ9-C-2529] each select shows the stored value as selected", async ({ page }) => {
    const y = String(year + 2);
    await seedAndSignOn(page, "ja_JP", { contactInfo: { state: "大阪府", country: "Japan" }, creditCard: { type: "Duke Express", expiryMonth: "05", expiryYear: y }, profileInfo: { preferredLanguage: "zh_CN", favoriteCategory: "FISH" } });
    await open(page, "ja_JP", "edit");
    await expect(field(page, "language")).toHaveValue("zh_CN");
    await expect(field(page, "favorite_category")).toHaveValue("FISH");
    await expect(field(page, "state_a").locator("option:checked")).toHaveText("大阪府");
    await expect(field(page, "country_a")).toHaveValue("Japan");
    await expect(field(page, "credit_card_type").locator("option:checked")).toHaveText("Duke Express");
    await expect(field(page, "expiry_month")).toHaveValue("05");
    await expect(field(page, "expiry_year")).toHaveValue(y);
  });

  // case: SWHJ9-C-2664@v1
  test("[SWHJ9-C-2664] the Japanese edit page shows the title and the three section headings", async ({ page }) => {
    await seedAndSignOn(page, "ja_JP");
    await open(page, "ja_JP", "edit");
    await expect(page).toHaveTitle(/顧客情報/);
    await see(page, "連絡先", "クレジットカード情報", "プロフィール情報");
  });

  // case: SWHJ9-C-2665@v1
  test("[SWHJ9-C-2665] pressing 更新 sends the changed values by POST as an update", async ({ page }) => {
    await seedAndSignOn(page, "ja_JP");
    await open(page, "ja_JP", "edit");
    await field(page, "city_a").fill("横浜市");
    const [req] = await Promise.all([page.waitForRequest((r) => r.method() === "POST"), button(page, "更新").click()]);
    expect(req.postData() ?? "").toContain(encodeURIComponent("横浜市"));
    expect(`${req.url()} ${req.postData() ?? ""}`).toMatch(/update/i);
  });

  // case: SWHJ9-C-2666@v1
  test("[SWHJ9-C-2666] the MyList checkbox is checked and the banner checkbox is not for MyList true and banner false", async ({ page }) => {
    await seedAndSignOn(page, "ja_JP", { profileInfo: { myListPreference: true, bannerPreference: false } });
    await open(page, "ja_JP", "edit");
    await see(page, "MyList 機能を有効にすることを希望します。", "ペットの情報バナー機能を有効にすることを希望します。");
    await expect(field(page, "mylist_on")).toBeChecked();
    await expect(field(page, "banners_on")).not.toBeChecked();
  });

  // case: SWHJ9-C-2667@v1
  test("[SWHJ9-C-2667] the content after the banner explanation is not italic", async ({ page }) => {
    await seedAndSignOn(page, "ja_JP");
    await open(page, "ja_JP", "edit");
    const r = await italicAfter(page.getByText("ペットの情報バナー機能を有効にすることを希望します。").first(), true);
    expect(r.checked, "content follows the banner explanation").toBeGreaterThan(0);
    expect(r.italic).toEqual([]);
  });
});

test.describe("customer-account-signon: customer page", () => {
  // case: SWHJ9-C-2750@v1
  test("[SWHJ9-C-2750] only the last four digits 3456 of the card number are visible", async ({ page }) => {
    await seedAndSignOn(page, "ja_JP", { creditCard: { number: "1234567890123456" } });
    await open(page, "ja_JP", "customer");
    await see(page, "クレジットカード情報", "カード番号");
    await expect(screen(page)).toContainText("3456");
    await expect(screen(page)).not.toContainText("1234567890123456");
    await expect(screen(page)).not.toContainText("12345678");
  });

  // case: SWHJ9-C-2751@v1
  test("[SWHJ9-C-2751] the zip code appears in the same cell as 郵便番号", async ({ page }) => {
    await seedAndSignOn(page, "ja_JP", { contactInfo: { postalCode: "150-0001" } });
    await open(page, "ja_JP", "customer");
    await expect(page.locator("td, th", { hasText: "郵便番号" }).filter({ hasText: "150-0001" }).first()).toBeVisible();
  });

  // case: SWHJ9-C-2752@v1
  test("[SWHJ9-C-2752] selecting 顧客情報を変更する opens the update-customer screen", async ({ page }) => {
    await seedAndSignOn(page, "ja_JP");
    await open(page, "ja_JP", "customer");
    await page.getByRole("link", { name: "顧客情報を変更する" }).click();
    await expect(page).toHaveURL(/edit/);
  });
});

test.describe("customer-account-signon: sign-on page", () => {
  // case: SWHJ9-C-2725@v1
  test("[SWHJ9-C-2725] the new-customer form shows the text, the three labels and the button 新規ユーザ登録", async ({ page }) => {
    await open(page, "ja_JP", "signon");
    await see(page, "新規にユーザ登録する場合はこちらに必要事項を入力してください。", "ユーザ ID:", "パスワード:", "パスワード (確認):");
    await expect(form(page).getByRole("button", { name: "新規ユーザ登録" })).toBeVisible();
    await expect(form(page).locator('input[type="text"]').first()).toHaveAttribute("size", "15");
  });

  // case: SWHJ9-C-2726@v1
  test("[SWHJ9-C-2726] a password that differs from its confirmation shows a message and nothing is submitted", async ({ page }) => {
    await open(page, "ja_JP", "signon");
    await form(page).locator('input[type="text"]').first().fill(uid("rp"));
    await form(page).locator('input[type="password"]').nth(0).fill("one-pw");
    await form(page).locator('input[type="password"]').nth(1).fill("two-pw");
    expect(await submitPosts(page, form(page).getByRole("button", { name: "新規ユーザ登録" }))).toBe(false);
    await expect(page.locator('[role="alert"], .error, .validation-message').first()).toBeVisible();
  });

  // case: SWHJ9-C-2727@v1
  test("[SWHJ9-C-2727] an empty user ID or password shows a message and nothing is submitted", async ({ page }) => {
    await open(page, "ja_JP", "signon");
    expect(await submitPosts(page, form(page).getByRole("button", { name: "新規ユーザ登録" }))).toBe(false);
    await expect(page.locator('[role="alert"], .error, .validation-message').first()).toBeVisible();
  });

  // case: SWHJ9-C-2753@v1
  test("[SWHJ9-C-2753] a remembered user ID taro is prefilled, the password is empty and the checkbox is checked", async ({ page }) => {
    await remember(page, "taro");
    await open(page, "ja_JP", "signon");
    await see(page, "ユーザ IDを保存する");
    await expect(field(page, "j_username")).toHaveValue("taro");
    await expect(field(page, "j_password")).toHaveValue("");
    await expect(field(page, "j_username")).toHaveAttribute("size", "15");
    await expect(field(page, "j_remember_username")).toBeChecked();
  });

  // case: SWHJ9-C-2754@v1
  test("[SWHJ9-C-2754] with nothing remembered both fields are empty and the checkbox is unchecked", async ({ page }) => {
    await open(page, "ja_JP", "signon");
    await see(page, "ユーザ IDを保存する");
    await expect(field(page, "j_username")).toHaveValue("");
    await expect(field(page, "j_password")).toHaveValue("");
    await expect(field(page, "j_remember_username")).not.toBeChecked();
  });

  // case: SWHJ9-C-2755@v1
  test("[SWHJ9-C-2755] an empty remembered value leaves both fields empty and the checkbox unchecked", async ({ page }) => {
    await remember(page, "");
    await open(page, "ja_JP", "signon");
    await expect(field(page, "j_username")).toHaveValue("");
    await expect(field(page, "j_password")).toHaveValue("");
    await expect(field(page, "j_remember_username")).not.toBeChecked();
  });
});
