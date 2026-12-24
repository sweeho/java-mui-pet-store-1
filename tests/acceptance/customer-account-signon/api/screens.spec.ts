import { expect, test } from "@playwright/test";
import { screen } from "./harness";

// Written from the approved cases of customer-account-signon; each test cites its case above it.
// GET /api/account/screens/{name}?locale=en_US|ja_JP|zh_CN resolves a Pet Store screen and
// GET /api/account/screens/{NAME}?family=waf a WAF screen, as { name, title, parts: string[] }.

test.describe("customer-account-signon: Pet Store screens", () => {
  // case: SWHJ9-C-0063@v1
  test("[SWHJ9-C-0063] screen update_customer is titled Update Account / 顧客情報を更新 / 更新顾客信息 in en_US, ja_JP, zh_CN", async ({ request }) => {
    const en_US = await screen(request, "update_customer", "en_US");
    expect(en_US.title).toBe("Update Account");
    expect(en_US.parts).toEqual(expect.arrayContaining(["banner", "sidebar", "body", "footer"]));
    expect(en_US.parts).toContain("mylist");
    const ja_JP = await screen(request, "update_customer", "ja_JP");
    expect(ja_JP.title).toBe("顧客情報を更新");
    expect(ja_JP.parts).toEqual(expect.arrayContaining(["banner", "sidebar", "body", "footer"]));
    expect(ja_JP.parts).toContain("mylist");
    const zh_CN = await screen(request, "update_customer", "zh_CN");
    expect(zh_CN.title).toBe("更新顾客信息");
    expect(zh_CN.parts).toEqual(expect.arrayContaining(["banner", "sidebar", "body", "footer"]));
    expect(zh_CN.parts).toContain("mylist");
  });

  // case: SWHJ9-C-0064@v1
  test("[SWHJ9-C-0064] screen create_customer is titled Create Customer / Create Customer / 创建用户 in en_US, ja_JP, zh_CN", async ({ request }) => {
    const en_US = await screen(request, "create_customer", "en_US");
    expect(en_US.title).toBe("Create Customer");
    expect(en_US.parts).toEqual(expect.arrayContaining(["banner", "sidebar", "body", "footer"]));
    expect(en_US.parts).toContain("mylist");
    const ja_JP = await screen(request, "create_customer", "ja_JP");
    expect(ja_JP.title).toBe("Create Customer");
    expect(ja_JP.parts).toEqual(expect.arrayContaining(["banner", "sidebar", "body", "footer"]));
    expect(ja_JP.parts).toContain("mylist");
    const zh_CN = await screen(request, "create_customer", "zh_CN");
    expect(zh_CN.title).toBe("创建用户");
    expect(zh_CN.parts).toEqual(expect.arrayContaining(["banner", "sidebar", "body", "footer"]));
    expect(zh_CN.parts).toContain("mylist");
  });

  // case: SWHJ9-C-0065@v1
  test("[SWHJ9-C-0065] screen customer is titled Customer / 顧客情報 / 顾客信息 in en_US, ja_JP, zh_CN", async ({ request }) => {
    const en_US = await screen(request, "customer", "en_US");
    expect(en_US.title).toBe("Customer");
    expect(en_US.parts).toEqual(expect.arrayContaining(["banner", "sidebar", "body", "footer"]));
    expect(en_US.parts).toContain("mylist");
    const ja_JP = await screen(request, "customer", "ja_JP");
    expect(ja_JP.title).toBe("顧客情報");
    expect(ja_JP.parts).toEqual(expect.arrayContaining(["banner", "sidebar", "body", "footer"]));
    expect(ja_JP.parts).toContain("mylist");
    const zh_CN = await screen(request, "customer", "zh_CN");
    expect(zh_CN.title).toBe("顾客信息");
    expect(zh_CN.parts).toEqual(expect.arrayContaining(["banner", "sidebar", "body", "footer"]));
    expect(zh_CN.parts).toContain("mylist");
  });

  // case: SWHJ9-C-0066@v1
  test("[SWHJ9-C-0066] screen signoff is titled Sign Off / Sign Off / 登出 in en_US, ja_JP, zh_CN", async ({ request }) => {
    const en_US = await screen(request, "signoff", "en_US");
    expect(en_US.title).toBe("Sign Off");
    expect(en_US.parts).toEqual(expect.arrayContaining(["banner", "sidebar", "body", "footer"]));
    expect(en_US.parts).not.toContain("mylist");
    const ja_JP = await screen(request, "signoff", "ja_JP");
    expect(ja_JP.title).toBe("Sign Off");
    expect(ja_JP.parts).toEqual(expect.arrayContaining(["banner", "sidebar", "body", "footer"]));
    expect(ja_JP.parts).not.toContain("mylist");
    const zh_CN = await screen(request, "signoff", "zh_CN");
    expect(zh_CN.title).toBe("登出");
    expect(zh_CN.parts).toEqual(expect.arrayContaining(["banner", "sidebar", "body", "footer"]));
    expect(zh_CN.parts).not.toContain("mylist");
  });

  // case: SWHJ9-C-0067@v1
  test("[SWHJ9-C-0067] screen signon_welcome is titled Welcome / Welcome / 欢迎 in en_US, ja_JP, zh_CN", async ({ request }) => {
    const en_US = await screen(request, "signon_welcome", "en_US");
    expect(en_US.title).toBe("Welcome");
    expect(en_US.parts).toEqual(expect.arrayContaining(["banner", "sidebar", "body", "footer"]));
    expect(en_US.parts).toContain("mylist");
    const ja_JP = await screen(request, "signon_welcome", "ja_JP");
    expect(ja_JP.title).toBe("Welcome");
    expect(ja_JP.parts).toEqual(expect.arrayContaining(["banner", "sidebar", "body", "footer"]));
    expect(ja_JP.parts).toContain("mylist");
    const zh_CN = await screen(request, "signon_welcome", "zh_CN");
    expect(zh_CN.title).toBe("欢迎");
    expect(zh_CN.parts).toEqual(expect.arrayContaining(["banner", "sidebar", "body", "footer"]));
    expect(zh_CN.parts).toContain("mylist");
  });

  // case: SWHJ9-C-0068@v1
  test("[SWHJ9-C-0068] screen signon is titled Sign On / Sign On / 登入 in en_US, ja_JP, zh_CN", async ({ request }) => {
    const en_US = await screen(request, "signon", "en_US");
    expect(en_US.title).toBe("Sign On");
    expect(en_US.parts).toEqual(expect.arrayContaining(["banner", "sidebar", "body", "footer"]));
    expect(en_US.parts).not.toContain("mylist");
    const ja_JP = await screen(request, "signon", "ja_JP");
    expect(ja_JP.title).toBe("Sign On");
    expect(ja_JP.parts).toEqual(expect.arrayContaining(["banner", "sidebar", "body", "footer"]));
    expect(ja_JP.parts).not.toContain("mylist");
    const zh_CN = await screen(request, "signon", "zh_CN");
    expect(zh_CN.title).toBe("登入");
    expect(zh_CN.parts).toEqual(expect.arrayContaining(["banner", "sidebar", "body", "footer"]));
    expect(zh_CN.parts).not.toContain("mylist");
  });

  // case: SWHJ9-C-0069@v1
  test("[SWHJ9-C-0069] screen duplicate_account is titled Duplicate Account / Duplicate Account / 重复帐户 in en_US, ja_JP, zh_CN", async ({ request }) => {
    const en_US = await screen(request, "duplicate_account", "en_US");
    expect(en_US.title).toBe("Duplicate Account");
    expect(en_US.parts).toEqual(expect.arrayContaining(["banner", "sidebar", "body", "footer"]));
    expect(en_US.parts).not.toContain("mylist");
    const ja_JP = await screen(request, "duplicate_account", "ja_JP");
    expect(ja_JP.title).toBe("Duplicate Account");
    expect(ja_JP.parts).toEqual(expect.arrayContaining(["banner", "sidebar", "body", "footer"]));
    expect(ja_JP.parts).not.toContain("mylist");
    const zh_CN = await screen(request, "duplicate_account", "zh_CN");
    expect(zh_CN.title).toBe("重复帐户");
    expect(zh_CN.parts).toEqual(expect.arrayContaining(["banner", "sidebar", "body", "footer"]));
    expect(zh_CN.parts).not.toContain("mylist");
  });

  // case: SWHJ9-C-0070@v1
  test("[SWHJ9-C-0070] screen signon_create is titled Create Sign On / Create Sign On / 登入：创建帐户 in en_US, ja_JP, zh_CN", async ({ request }) => {
    const en_US = await screen(request, "signon_create", "en_US");
    expect(en_US.title).toBe("Create Sign On");
    expect(en_US.parts).toEqual(expect.arrayContaining(["banner", "sidebar", "body", "footer"]));
    expect(en_US.parts).not.toContain("mylist");
    const ja_JP = await screen(request, "signon_create", "ja_JP");
    expect(ja_JP.title).toBe("Create Sign On");
    expect(ja_JP.parts).toEqual(expect.arrayContaining(["banner", "sidebar", "body", "footer"]));
    expect(ja_JP.parts).not.toContain("mylist");
    const zh_CN = await screen(request, "signon_create", "zh_CN");
    expect(zh_CN.title).toBe("登入：创建帐户");
    expect(zh_CN.parts).toEqual(expect.arrayContaining(["banner", "sidebar", "body", "footer"]));
    expect(zh_CN.parts).not.toContain("mylist");
  });

  // case: SWHJ9-C-0071@v1
  test("[SWHJ9-C-0071] screen signon_error is titled Sign On Error / Sign On Error / 登入错误 in en_US, ja_JP, zh_CN", async ({ request }) => {
    const en_US = await screen(request, "signon_error", "en_US");
    expect(en_US.title).toBe("Sign On Error");
    expect(en_US.parts).toEqual(expect.arrayContaining(["banner", "sidebar", "body", "footer"]));
    expect(en_US.parts).not.toContain("mylist");
    const ja_JP = await screen(request, "signon_error", "ja_JP");
    expect(ja_JP.title).toBe("Sign On Error");
    expect(ja_JP.parts).toEqual(expect.arrayContaining(["banner", "sidebar", "body", "footer"]));
    expect(ja_JP.parts).not.toContain("mylist");
    const zh_CN = await screen(request, "signon_error", "zh_CN");
    expect(zh_CN.title).toBe("登入错误");
    expect(zh_CN.parts).toEqual(expect.arrayContaining(["banner", "sidebar", "body", "footer"]));
    expect(zh_CN.parts).not.toContain("mylist");
  });

});

test.describe("customer-account-signon: WAF screens", () => {
  // case: SWHJ9-C-0081@v1
  test("[SWHJ9-C-0081] WAF screen ACCOUNT_CREATED is titled Account Created", async ({ request }) => {
    const sc = await screen(request, "ACCOUNT_CREATED", "en_US", "waf");
    expect(sc.title).toBe("Account Created");
    expect(sc.parts).toEqual(expect.arrayContaining(["banner", "top index", "body", "footer", "annotation panel"]));
  });

  // case: SWHJ9-C-0082@v1
  test("[SWHJ9-C-0082] WAF screen ACCOUNT_UPDATED is titled Account Updated", async ({ request }) => {
    const sc = await screen(request, "ACCOUNT_UPDATED", "en_US", "waf");
    expect(sc.title).toBe("Account Updated");
    expect(sc.parts).toEqual(expect.arrayContaining(["banner", "top index", "body", "footer", "annotation panel"]));
  });

  // case: SWHJ9-C-0083@v1
  test("[SWHJ9-C-0083] WAF screen CREATE_ACCOUNT is titled Create New Account", async ({ request }) => {
    const sc = await screen(request, "CREATE_ACCOUNT", "en_US", "waf");
    expect(sc.title).toBe("Create New Account");
    expect(sc.parts).toEqual(expect.arrayContaining(["banner", "top index", "body", "footer", "annotation panel"]));
  });

  // case: SWHJ9-C-0084@v1
  test("[SWHJ9-C-0084] WAF screen EDIT_ACCOUNT is titled Edit Account", async ({ request }) => {
    const sc = await screen(request, "EDIT_ACCOUNT", "en_US", "waf");
    expect(sc.title).toBe("Edit Account");
    expect(sc.parts).toEqual(expect.arrayContaining(["banner", "top index", "body", "footer", "annotation panel"]));
  });

  // case: SWHJ9-C-0085@v1
  test("[SWHJ9-C-0085] WAF screen DUPLICATE_ACCOUNT is titled Duplicate Account Error", async ({ request }) => {
    const sc = await screen(request, "DUPLICATE_ACCOUNT", "en_US", "waf");
    expect(sc.title).toBe("Duplicate Account Error");
    expect(sc.parts).toEqual(expect.arrayContaining(["banner", "top index", "body", "footer", "annotation panel"]));
  });

  // case: SWHJ9-C-0086@v1
  test("[SWHJ9-C-0086] WAF screen SIGN_IN is titled Sign In", async ({ request }) => {
    const sc = await screen(request, "SIGN_IN", "en_US", "waf");
    expect(sc.title).toBe("Sign In");
    expect(sc.parts).toEqual(expect.arrayContaining(["banner", "top index", "body", "footer", "annotation panel"]));
  });

  // case: SWHJ9-C-0087@v1
  test("[SWHJ9-C-0087] WAF screen SIGN_IN_SUCCESS is titled Welcome", async ({ request }) => {
    const sc = await screen(request, "SIGN_IN_SUCCESS", "en_US", "waf");
    expect(sc.title).toBe("Welcome");
    expect(sc.parts).toEqual(expect.arrayContaining(["banner", "top index", "body", "footer", "annotation panel"]));
  });

  // case: SWHJ9-C-0088@v1
  test("[SWHJ9-C-0088] WAF screen SIGN_IN_ERROR is titled Sign In", async ({ request }) => {
    const sc = await screen(request, "SIGN_IN_ERROR", "en_US", "waf");
    expect(sc.title).toBe("Sign In");
    expect(sc.parts).toEqual(expect.arrayContaining(["banner", "top index", "body", "footer", "annotation panel"]));
  });

  // case: SWHJ9-C-0089@v1
  test("[SWHJ9-C-0089] WAF screen SIGN_OUT is titled Sign Off", async ({ request }) => {
    const sc = await screen(request, "SIGN_OUT", "en_US", "waf");
    expect(sc.title).toBe("Sign Off");
    expect(sc.parts).toEqual(expect.arrayContaining(["banner", "top index", "body", "footer", "annotation panel"]));
  });

});
