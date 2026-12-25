import { expect, test } from "@playwright/test";
import { screen } from "./helpers";
import { open, show, titleIs, wafSignIn, type Kind, type Locale } from "./more-helpers";

// Written from the approved cases of customer-account-signon (screen and page titles); each test
// cites its case above it. Pet Store screens are at /account/{locale}/{page} (the create-sign-on
// screen at create-signon); the WAF screens are at /account/waf/{path}.

async function titled(page: import("@playwright/test").Page, locale: Locale, kind: Kind | "create-signon", title: string) {
  if (kind === "create-signon") await open(page, locale, "create-signon");
  else await show(page, locale, kind);
  await titleIs(page, title);
}
const titleExactly = (page: import("@playwright/test").Page, text: string) => expect(page).toHaveTitle(text);

test.describe("customer-account-signon: Pet Store screen titles", () => {
  // case: SWHJ9-C-2599@v1
  test("[SWHJ9-C-2599] the edit screen is titled Update Account in en_US", async ({ page }) => {
    await titled(page, "en_US", "edit", "Update Account");
  });

  // case: SWHJ9-C-2600@v1
  test("[SWHJ9-C-2600] the edit screen is titled 顧客情報を更新 in ja_JP", async ({ page }) => {
    await titled(page, "ja_JP", "edit", "顧客情報を更新");
  });

  // case: SWHJ9-C-2601@v1
  test("[SWHJ9-C-2601] the edit screen is titled 更新顾客信息 in zh_CN", async ({ page }) => {
    await titled(page, "zh_CN", "edit", "更新顾客信息");
  });

  // case: SWHJ9-C-2602@v1
  test("[SWHJ9-C-2602] the create screen is titled Create Customer in en_US", async ({ page }) => {
    await titled(page, "en_US", "create", "Create Customer");
  });

  // case: SWHJ9-C-2603@v1
  test("[SWHJ9-C-2603] the create screen is titled Create Customer in ja_JP", async ({ page }) => {
    await titled(page, "ja_JP", "create", "Create Customer");
  });

  // case: SWHJ9-C-2604@v1
  test("[SWHJ9-C-2604] the create screen is titled 创建用户 in zh_CN", async ({ page }) => {
    await titled(page, "zh_CN", "create", "创建用户");
  });

  // case: SWHJ9-C-2605@v1
  test("[SWHJ9-C-2605] the customer screen is titled Customer in en_US", async ({ page }) => {
    await show(page, "en_US", "customer");
    await titleExactly(page, "Customer");
  });

  // case: SWHJ9-C-2606@v1
  test("[SWHJ9-C-2606] the customer screen is titled 顧客情報 in ja_JP", async ({ page }) => {
    await titled(page, "ja_JP", "customer", "顧客情報");
  });

  // case: SWHJ9-C-2607@v1
  test("[SWHJ9-C-2607] the customer screen is titled 顾客信息 in zh_CN", async ({ page }) => {
    await titled(page, "zh_CN", "customer", "顾客信息");
  });

  // case: SWHJ9-C-2608@v1
  test("[SWHJ9-C-2608] the signoff screen is titled Sign Off in en_US", async ({ page }) => {
    await titled(page, "en_US", "signoff", "Sign Off");
  });

  // case: SWHJ9-C-2609@v1
  test("[SWHJ9-C-2609] the signoff screen is titled Sign Off in ja_JP", async ({ page }) => {
    await titled(page, "ja_JP", "signoff", "Sign Off");
  });

  // case: SWHJ9-C-2610@v1
  test("[SWHJ9-C-2610] the signoff screen is titled 登出 in zh_CN", async ({ page }) => {
    await titled(page, "zh_CN", "signoff", "登出");
  });

  // case: SWHJ9-C-2611@v1
  test("[SWHJ9-C-2611] the welcome screen is titled Welcome in en_US", async ({ page }) => {
    await titled(page, "en_US", "welcome", "Welcome");
  });

  // case: SWHJ9-C-2612@v1
  test("[SWHJ9-C-2612] the welcome screen is titled Welcome in ja_JP", async ({ page }) => {
    await titled(page, "ja_JP", "welcome", "Welcome");
  });

  // case: SWHJ9-C-2613@v1
  test("[SWHJ9-C-2613] the welcome screen is titled 欢迎 in zh_CN", async ({ page }) => {
    await titled(page, "zh_CN", "welcome", "欢迎");
  });

  // case: SWHJ9-C-2614@v1
  test("[SWHJ9-C-2614] the signon screen is titled Sign On in en_US", async ({ page }) => {
    await show(page, "en_US", "signon");
    await titleExactly(page, "Sign On");
  });

  // case: SWHJ9-C-2615@v1
  test("[SWHJ9-C-2615] the signon screen is titled Sign On in ja_JP", async ({ page }) => {
    await show(page, "ja_JP", "signon");
    await titleExactly(page, "Sign On");
  });

  // case: SWHJ9-C-2616@v1
  test("[SWHJ9-C-2616] the signon screen is titled 登入 in zh_CN", async ({ page }) => {
    await titled(page, "zh_CN", "signon", "登入");
  });

  // case: SWHJ9-C-2617@v1
  test("[SWHJ9-C-2617] the duplicate screen is titled Duplicate Account in en_US", async ({ page }) => {
    await titled(page, "en_US", "duplicate", "Duplicate Account");
  });

  // case: SWHJ9-C-2618@v1
  test("[SWHJ9-C-2618] the duplicate screen is titled Duplicate Account in ja_JP", async ({ page }) => {
    await titled(page, "ja_JP", "duplicate", "Duplicate Account");
  });

  // case: SWHJ9-C-2619@v1
  test("[SWHJ9-C-2619] the duplicate screen is titled 重复帐户 in zh_CN", async ({ page }) => {
    await titled(page, "zh_CN", "duplicate", "重复帐户");
  });

  // case: SWHJ9-C-2620@v1
  test("[SWHJ9-C-2620] the create-signon screen is titled Create Sign On in en_US", async ({ page }) => {
    await titled(page, "en_US", "create-signon", "Create Sign On");
  });

  // case: SWHJ9-C-2621@v1
  test("[SWHJ9-C-2621] the create-signon screen is titled Create Sign On in ja_JP", async ({ page }) => {
    await titled(page, "ja_JP", "create-signon", "Create Sign On");
  });

  // case: SWHJ9-C-2622@v1
  test("[SWHJ9-C-2622] the create-signon screen is titled 登入：创建帐户 in zh_CN", async ({ page }) => {
    await titled(page, "zh_CN", "create-signon", "登入：创建帐户");
  });

  // case: SWHJ9-C-2623@v1
  test("[SWHJ9-C-2623] the signon-error screen is titled Sign On Error in en_US", async ({ page }) => {
    await titled(page, "en_US", "signon-error", "Sign On Error");
  });

  // case: SWHJ9-C-2624@v1
  test("[SWHJ9-C-2624] the signon-error screen is titled Sign On Error in ja_JP", async ({ page }) => {
    await titled(page, "ja_JP", "signon-error", "Sign On Error");
  });

  // case: SWHJ9-C-2625@v1
  test("[SWHJ9-C-2625] the signon-error screen is titled 登入错误 in zh_CN", async ({ page }) => {
    await titled(page, "zh_CN", "signon-error", "登入错误");
  });
});

test.describe("customer-account-signon: WAF screen titles", () => {
  // case: SWHJ9-C-2638@v1
  test("[SWHJ9-C-2638] the WAF page title is Account Created", async ({ page }) => {
    await page.goto("/account/waf/accountcreated");
    await titleIs(page, "Account Created");
  });

  // case: SWHJ9-C-2639@v1
  test("[SWHJ9-C-2639] the WAF page title is Account Updated", async ({ page }) => {
    await page.goto("/account/waf/accountedited");
    await titleIs(page, "Account Updated");
  });

  // case: SWHJ9-C-2640@v1
  test("[SWHJ9-C-2640] the WAF page title is Create New Account", async ({ page }) => {
    await page.goto("/account/waf/createnewaccount");
    await titleIs(page, "Create New Account");
  });

  // case: SWHJ9-C-2641@v1
  test("[SWHJ9-C-2641] the WAF page title is Edit Account", async ({ page }) => {
    await wafSignIn(page, true);
    await page.goto("/account/waf/editaccount");
    await titleIs(page, "Edit Account");
  });

  // case: SWHJ9-C-2642@v1
  test("[SWHJ9-C-2642] the WAF page title is Duplicate Account Error", async ({ page }) => {
    await page.goto("/account/waf/duplicateaccount");
    await titleIs(page, "Duplicate Account Error");
  });

  // case: SWHJ9-C-2643@v1
  test("[SWHJ9-C-2643] the WAF page title is Sign In", async ({ page }) => {
    await page.goto("/account/waf/editaccount");
    await titleIs(page, "Sign In");
  });

  // case: SWHJ9-C-2644@v1
  test("[SWHJ9-C-2644] the WAF page title is Welcome", async ({ page }) => {
    await wafSignIn(page, true);
    await titleIs(page, "Welcome");
  });

  // case: SWHJ9-C-2645@v1
  test("[SWHJ9-C-2645] the WAF page title is Sign In", async ({ page }) => {
    await page.goto("/account/waf/signin");
    const formScreen = await screen(page).getAttribute("data-screen");
    await wafSignIn(page, false);
    await titleExactly(page, "Sign In");
    await expect(screen(page)).not.toHaveAttribute("data-screen", formScreen ?? "");
  });

  // case: SWHJ9-C-2646@v1
  test("[SWHJ9-C-2646] the WAF page title is Sign Off", async ({ page }) => {
    await wafSignIn(page, true);
    await page.goto("/account/waf/signout");
    await titleIs(page, "Sign Off");
  });
});
