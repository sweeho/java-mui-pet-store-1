import { expect, test } from "@playwright/test";
import { field, open, screen, seedAndSignOn, seedCustomer, signOn, startCreate, uid } from "./helpers";

// Written from the approved cases of customer-account-signon (Japanese pages); each test cites its
// case above it. Pages: /account/ja_JP/{customer,edit,create,signon,signon-error,signoff,duplicate}.

const opt = (page: import("@playwright/test").Page, name: string) => field(page, name).locator("option");

const VALUES: Record<string, string> = { given_name_a: "太郎", family_name_a: "山田", zipcode_a: "100-0001", city_a: "山村市", address_1_a: "月町 1234", address_2_a: "二丁目" };

/** Fills every named field, leaves `blank` empty, and submits the page's first form. */
async function submitBlanking(page: import("@playwright/test").Page, names: string[], blank: string) {
  for (const n of names) await field(page, n).fill(n === blank ? "" : VALUES[n]);
  await page.locator('form [type="submit"]').first().click();
}

test.describe("customer-account-signon: Japanese pages", () => {
  // case: SWHJ9-C-0024@v1
  test("[SWHJ9-C-0024] the create page is titled 顧客情報 with 連絡先, POSTs action create and offers the default name fields", async ({ page }) => {
    await startCreate(page, "ja_JP", uid("jc"));
    await expect(page).toHaveTitle(/顧客情報/);
    await expect(page.getByText("連絡先")).toBeVisible();
    await expect(page.locator("form").first().locator('input[name="action"][value="create"]')).toHaveCount(1);
    await expect(field(page, "family_name_a")).toHaveValue("三舞");
    await expect(field(page, "given_name_a")).toHaveValue("九郎");
    for (const n of ["family_name_a", "given_name_a"]) {
      await expect(field(page, n)).toHaveAttribute("size", "30");
      await expect(field(page, n)).toHaveAttribute("maxlength", "30");
    }
    await expect(page.getByText("郵便番号")).toBeVisible();
    await expect(field(page, "zipcode_a")).toHaveValue("100-0101");
    await expect(opt(page, "state_a")).toHaveText(["東京都", "大阪府", "長野県"]);
    await expect(field(page, "city_a")).toHaveValue("山村市");
    await expect(field(page, "address_1_a")).toHaveValue("月町 1234");
    await expect(field(page, "address_2_a")).toHaveValue("");
    for (const n of ["city_a", "address_1_a", "address_2_a"]) {
      await expect(field(page, n)).toHaveAttribute("size", "55");
      await expect(field(page, n)).toHaveAttribute("maxlength", "70");
    }
  });

  // case: SWHJ9-C-0025@v1
  test("[SWHJ9-C-0025] the Japanese create page has no required fields, submits as-is, and email is size 12, max 70", async ({ page }) => {
    await startCreate(page, "ja_JP", uid("jn"));
    await expect(page.locator("form [required]")).toHaveCount(0);
    await expect(field(page, "email_a")).toHaveAttribute("size", "12");
    await expect(field(page, "email_a")).toHaveAttribute("maxlength", "70");
    await field(page, "given_name_a").fill("");
    const sent = page.waitForRequest((r) => /createcustomer/.test(r.url()) && r.method() === "POST");
    await page.locator('form [type="submit"]').first().click();
    await sent;
  });

  // case: SWHJ9-C-0026@v1
  test("[SWHJ9-C-0026] the given name is validated, the family name is not, and 郵便番号 shares its label's cell, prefilled and validated", async ({ page }) => {
    await seedAndSignOn(page, "ja_JP", { contactInfo: { zip: "123-4567" } });
    await page.goto("/account/ja_JP/customer.do");
    const cell = page.locator("td", { has: field(page, "zipcode_a") });
    await expect(cell).toContainText("郵便番号");
    await expect(field(page, "zipcode_a")).toHaveValue("123-4567");
    await expect(field(page, "zipcode_a")).toHaveAttribute("size", "12");
    await expect(field(page, "zipcode_a")).toHaveAttribute("maxlength", "12");
    // submitting: a blank given name or postal code is refused (no POST), a blank family name is sent
    const posts: string[] = [];
    page.on("request", (r) => r.method() === "POST" && posts.push(r.url()));
    const names = ["given_name_a", "family_name_a", "zipcode_a"];
    await submitBlanking(page, names, "given_name_a");
    await submitBlanking(page, names, "zipcode_a");
    const sent = page.waitForRequest((r) => r.method() === "POST");
    await submitBlanking(page, names, "family_name_a");
    await sent;
    expect(posts).toHaveLength(1);
  });

  // case: SWHJ9-C-0117@v1
  test("[SWHJ9-C-0117] under プロフィール情報 the preferred language and favorite category are non-editable selects with the profile value selected", async ({ page }) => {
    await seedAndSignOn(page, "ja_JP", { profileInfo: { preferredLanguage: "ja_JP", favoriteCategory: "DOGS" } });
    await page.goto("/account/ja_JP/customer.do");
    await expect(page.getByText("プロフィール情報")).toBeVisible();
    await expect(page.getByText("わたしの PetStore は次の言語を希望します。")).toBeVisible();
    await expect(field(page, "language")).toBeDisabled();
    await expect(field(page, "language")).toHaveValue("ja_JP");
    await expect(opt(page, "language")).toHaveText(["英語", "日本語", "中国語"]);
    await expect(page.getByText("私の好きなカテゴリは、")).toBeVisible();
    await expect(field(page, "favorite_category")).toBeDisabled();
    await expect(field(page, "favorite_category")).toHaveValue("DOGS");
    await expect(opt(page, "favorite_category")).toHaveText(["鳥", "猫", "犬", "魚", "爬虫類"]);
  });

  // case: SWHJ9-C-0118@v1
  test("[SWHJ9-C-0118] MyList shows はい in green when on and いいえ in red when off, with its text and explanation", async ({ page }) => {
    await seedAndSignOn(page, "ja_JP", { profileInfo: { myListPreference: true } });
    await page.goto("/account/ja_JP/customer.do");
    await expect(screen(page).getByText("はい", { exact: true }).first()).toHaveCSS("color", "rgb(0, 128, 0)");
    await expect(page.getByText("MyList 機能を有効にすることを希望します。")).toBeVisible();
    await expect(page.getByText("MyList は、お買い物の時に 目に付くように、お気に入りの商品やカテゴリを表示します。")).toBeVisible();
    await page.context().clearCookies();
    await seedAndSignOn(page, "ja_JP", { profileInfo: { myListPreference: false } });
    await page.goto("/account/ja_JP/customer.do");
    await expect(screen(page).getByText("いいえ", { exact: true }).first()).toHaveCSS("color", "rgb(255, 0, 0)");
  });

  // case: SWHJ9-C-0119@v1
  test("[SWHJ9-C-0119] the edit page is titled 顧客情報 with 連絡先, クレジットカード情報 and プロフィール情報, POSTs update with a 更新 button", async ({ page }) => {
    await seedAndSignOn(page, "ja_JP");
    await page.goto("/account/ja_JP/edit");
    await expect(page).toHaveTitle(/顧客情報/);
    for (const h of ["連絡先", "クレジットカード情報", "プロフィール情報"]) await expect(page.getByText(h).first()).toBeVisible();
    const form = page.locator("form").first();
    await expect(form).toHaveAttribute("method", /post/i);
    await expect(form.locator('input[name="action"][value="update"]')).toHaveCount(1);
    await expect(form.getByRole("button", { name: "更新" })).toBeVisible();
  });

  // case: SWHJ9-C-0120@v1
  test("[SWHJ9-C-0120] the prefecture, city, street and country fields of the edit page", async ({ page }) => {
    await seedAndSignOn(page, "ja_JP", { contactInfo: { state: "大阪府" } });
    await page.goto("/account/ja_JP/edit");
    await expect(page.getByText("都道府県名")).toBeVisible();
    await expect(opt(page, "state_a")).toHaveText(["東京都", "大阪府", "長野県"]);
    await expect(field(page, "state_a")).toHaveValue("大阪府");
    await expect(page.getByText("市町村名")).toBeVisible();
    await expect(page.getByText("町名番地")).toBeVisible();
    for (const n of ["city_a", "address_1_a", "address_2_a"]) {
      await expect(field(page, n)).toHaveAttribute("size", "55");
      await expect(field(page, n)).toHaveAttribute("maxlength", "70");
    }
    // submitting: a blank city or street is refused (no POST), a blank second street line is sent
    const posts: string[] = [];
    page.on("request", (r) => r.method() === "POST" && posts.push(r.url()));
    const names = ["city_a", "address_1_a", "address_2_a"];
    await submitBlanking(page, names, "city_a");
    await submitBlanking(page, names, "address_1_a");
    const sent = page.waitForRequest((r) => r.method() === "POST");
    await submitBlanking(page, names, "address_2_a");
    await sent;
    expect(posts).toHaveLength(1);
    await expect(page.getByText("国名")).toBeVisible();
    await expect(opt(page, "country_a")).toHaveText(["アメリカ", "カナダ", "日本", "中国"]);
  });

  // case: SWHJ9-C-0121@v1
  test("[SWHJ9-C-0121] the MyList and banner checkboxes are checked per the profile preferences", async ({ page }) => {
    await seedAndSignOn(page, "ja_JP", { profileInfo: { myListPreference: true, bannerPreference: false } });
    await page.goto("/account/ja_JP/edit");
    await expect(page.getByText("MyList 機能を有効にすることを希望します。")).toBeVisible();
    await expect(page.getByText("ペットの情報バナー機能を有効にすることを希望します。")).toBeVisible();
    await expect(field(page, "mylist_on")).toBeChecked();
    await expect(field(page, "banners_on")).not.toBeChecked();
  });

  // case: SWHJ9-C-0122@v1
  test("[SWHJ9-C-0122] the Japanese sign-off page shows the thanks in green and the farewell", async ({ page }) => {
    await seedAndSignOn(page, "ja_JP");
    await page.goto("/account/ja_JP/signoff.do");
    const msg = page.getByText("Java ペット屋さん デモ でのお買い物ありがとうございました。");
    await expect(msg).toBeVisible();
    await expect(msg).toHaveCSS("color", "rgb(0, 128, 0)");
    await expect(page.getByText("またのお越しをお待ちしております。")).toBeVisible();
  });

  // case: SWHJ9-C-0123@v1
  test("[SWHJ9-C-0123] the Japanese sign-on page has the ログイン title, prompt and existing-customer form", async ({ page }) => {
    await open(page, "ja_JP", "signon");
    await expect(page).toHaveTitle(/ログイン/);
    await expect(page.getByText("お店に入りますか ?")).toBeVisible();
    const form = page.locator('form[action*="j_signon_check"]');
    await expect(form).toHaveAttribute("method", /post/i);
    await expect(form.getByText("お店に入る場合はこちらからログインしてください。")).toBeVisible();
    await expect(form.getByText("ユーザ ID:")).toBeVisible();
    await expect(form.getByText("パスワード:")).toBeVisible();
    await expect(form.getByRole("button", { name: "ログイン" })).toBeVisible();
  });

  // case: SWHJ9-C-0124@v1
  test("[SWHJ9-C-0124] a failed Japanese sign-on shows ログインエラー, the messages and a link back", async ({ page }) => {
    await signOn(page, "ja_JP", uid("ghost"), "nope");
    await expect(page.getByRole("heading", { name: "ログインエラー" })).toBeVisible();
    await expect(page.getByText("入力された情報で認証できませんでした。")).toBeVisible();
    await expect(page.getByText("ユーザ名とパスワードのご確認をお願いします。")).toBeVisible();
    await expect(page.getByRole("link", { name: "ログインページに戻る" })).toHaveAttribute("href", /signon/);
  });

  // case: SWHJ9-C-0242@v1
  test("[SWHJ9-C-0242] the new-customer form has its text, labels, size-15 fields and 新規ユーザ登録 button and checks no password match", async ({ page }) => {
    await open(page, "ja_JP", "signon");
    const form = page.locator('form[action*="createuser"]');
    await expect(form).toHaveAttribute("method", /post/i);
    await expect(form.getByText("新規にユーザ登録する場合はこちらに必要事項を入力してください。")).toBeVisible();
    for (const l of ["ユーザ ID:", "パスワード:", "パスワード (確認):"]) await expect(form.getByText(l)).toBeVisible();
    for (const i of await form.locator("input[type=text], input[type=password]").all()) await expect(i).toHaveAttribute("size", "15");
    await expect(form.getByRole("button", { name: "新規ユーザ登録" })).toBeVisible();
    await expect(form.locator("[required]")).toHaveCount(0);
    // the two password fields differ, yet the form is accepted: no password match is checked
    const name = uid("jm");
    await form.locator("input[type=text]").first().fill(name);
    await form.locator("input[type=password]").nth(0).fill("pw");
    await form.locator("input[type=password]").nth(1).fill("different");
    await form.getByRole("button", { name: "新規ユーザ登録" }).click();
    await expect(page).toHaveTitle(/顧客情報/);
    await expect(page.locator('input[name="action"][value="create"]')).toHaveCount(1);
  });

  // case: SWHJ9-C-0253@v1
  test("[SWHJ9-C-0253] the customer screen shows 郵便番号 in one cell, the unmasked card number and a link 顧客情報を変更する", async ({ page }) => {
    await seedAndSignOn(page, "ja_JP", { creditCard: { cardNumber: "4111-2222-3333-4444" } });
    await page.goto("/account/ja_JP/customer");
    await expect(page.getByText("クレジットカード情報")).toBeVisible();
    for (const l of ["クレジットカード種別", "カード番号", "有効期限", "月:", "年:"]) await expect(screen(page)).toContainText(l);
    await expect(screen(page)).toContainText("4111-2222-3333-4444");
    const cells = page.locator("td", { hasText: "郵便番号" });
    await expect(cells.first()).toContainText(/\d/);
    await expect(page.getByRole("link", { name: "顧客情報を変更する" })).toHaveAttribute("href", /update|edit/);
  });

  // case: SWHJ9-C-0254@v1
  test("[SWHJ9-C-0254] the Japanese duplicate-account page shows a red English 'Error:', a rule and the Japanese message", async ({ page }) => {
    const { userId } = await seedCustomer(page);
    await startCreate(page, "ja_JP", userId);
    await page.locator('form [type="submit"]').first().click();
    await expect(page.getByText("Error:")).toHaveCSS("color", "rgb(255, 0, 0)");
    await expect(page.locator("hr")).toHaveCount(1);
    await expect(screen(page)).toContainText("選択されたユーザ ID は、すでに使われております。ブラウザ上で 'Back' ボタンを 使用して、前の画面に戻って異なるユーザ ID を選択して下さい。");
  });

  // case: SWHJ9-C-0256@v1
  test("[SWHJ9-C-0256] with bp_signon the Japanese sign-on page prefills the user ID, leaves the password empty and checks ユーザ IDを保存する", async ({ page, context }) => {
    await context.addCookies([{ name: "bp_signon", value: "remembered", url: "http://localhost:5181" }]);
    await open(page, "ja_JP", "signon");
    await expect(field(page, "j_username")).toHaveValue("remembered");
    await expect(field(page, "j_username")).toHaveAttribute("size", "15");
    await expect(field(page, "j_password")).toHaveValue("");
    await expect(field(page, "j_password")).toHaveAttribute("size", "15");
    await expect(page.getByLabel("ユーザ IDを保存する")).toBeChecked();
  });
});
