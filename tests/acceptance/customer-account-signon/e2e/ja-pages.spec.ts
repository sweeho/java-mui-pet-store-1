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



  // case: SWHJ9-C-0254@v1
  test("[SWHJ9-C-0254] the Japanese duplicate-account page shows a red English 'Error:', a rule and the Japanese message", async ({ page }) => {
    const { userId } = await seedCustomer(page);
    await startCreate(page, "ja_JP", userId);
    await page.locator('form [type="submit"]').first().click();
    await expect(page.getByText("Error:")).toHaveCSS("color", "rgb(255, 0, 0)");
    await expect(page.locator("hr")).toHaveCount(1);
    await expect(screen(page)).toContainText("選択されたユーザ ID は、すでに使われております。ブラウザ上で 'Back' ボタンを 使用して、前の画面に戻って異なるユーザ ID を選択して下さい。");
  });

});
