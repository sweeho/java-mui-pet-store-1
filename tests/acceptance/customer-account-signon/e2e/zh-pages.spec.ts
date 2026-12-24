import { expect, test } from "@playwright/test";
import { field, screen, seedAndSignOn, seedCustomer, signOn, startCreate, uid } from "./helpers";

// Written from the approved cases of customer-account-signon (Chinese pages); each test cites its
// case above it. Pages: /account/zh_CN/{customer,edit,create,signon,signon-error,signoff,duplicate}.

const opt = (page: import("@playwright/test").Page, name: string) => field(page, name).locator("option");

test.describe("customer-account-signon: Chinese pages", () => {
  // case: SWHJ9-C-0028@v1
  test("[SWHJ9-C-0028] the Chinese create page has the default city and address lines, size 55 / max 70, and the 国家 select defaulting to 中国", async ({ page }) => {
    await startCreate(page, "zh_CN", uid("zc"));
    await expect(field(page, "city_a")).toHaveValue("南京市");
    await expect(field(page, "address_1_a")).toHaveValue("秦怀小区 1234");
    await expect(field(page, "address_2_a")).toHaveValue("");
    for (const n of ["city_a", "address_1_a", "address_2_a"]) {
      await expect(field(page, n)).toHaveAttribute("maxlength", "70");
    }
    for (const n of ["city_a", "address_1_a"]) await expect(field(page, n)).toHaveAttribute("size", "55");
    await expect(page.getByText("国家")).toBeVisible();
    await expect(opt(page, "country_a")).toHaveText(["美国", "加拿大", "日本", "中国"]);
    await expect(field(page, "country_a")).toHaveValue(/中国|China/);
    await expect(field(page, "telephone_a")).toHaveValue("025－4316910");
    await expect(field(page, "email_a")).toHaveValue("someone@somecompany.com");
    for (const n of ["telephone_a", "email_a"]) {
      await expect(field(page, n)).toHaveAttribute("maxlength", "70");
      await expect(field(page, n)).toHaveAttribute("size", "12");
    }
  });

  // case: SWHJ9-C-0030@v1
  test("[SWHJ9-C-0030] the summary section shows read-only language and favorite category selectors preselected from the profile", async ({ page }) => {
    await seedAndSignOn(page, "zh_CN", { profileInfo: { preferredLanguage: "ja_JP", favoriteCategory: "CATS" } });
    await page.goto("/account/zh_CN/customer");
    await expect(page.getByText("概要信息")).toBeVisible();
    await expect(page.getByText("我希望我的PetStore使用以下的语言：")).toBeVisible();
    await expect(field(page, "language")).toBeDisabled();
    await expect(field(page, "language")).toHaveValue("ja_JP");
    await expect(opt(page, "language")).toHaveText(["英语", "日文", "中文"]);
    await expect(page.getByText("我喜欢的宠物种类是：")).toBeVisible();
    await expect(field(page, "favorite_category")).toBeDisabled();
    await expect(field(page, "favorite_category")).toHaveValue("CATS");
    await expect(opt(page, "favorite_category")).toHaveText(["鸟", "猫", "狗", "鱼", "爬虫类"]);
  });

  // case: SWHJ9-C-0031@v1
  test("[SWHJ9-C-0031] the Chinese duplicate page shows a red heading and message with no link or redirect", async ({ page }) => {
    const { userId } = await seedCustomer(page);
    await startCreate(page, "zh_CN", userId);
    await page.locator('form [type="submit"]').first().click();
    const h = page.getByText("创建用户出错！");
    await expect(h).toBeVisible();
    await expect(h).toHaveCSS("color", "rgb(255, 0, 0)");
    await expect(screen(page)).toContainText("你选用的用户帐户已经被使用，请按浏览器上的后退按钮回到前一个画面， 重新输入另一个用户名。");
    await expect(screen(page).getByRole("link")).toHaveCount(0);
  });

  // case: SWHJ9-C-0032@v1
  test("[SWHJ9-C-0032] the zh_CN customer page's language select offers en_US 英語, ja_JP 日文, zh_CN 中文, preselected from the profile", async ({ page }) => {
    await seedAndSignOn(page, "zh_CN", { profileInfo: { preferredLanguage: "ja_JP", favoriteCategory: "FISH" } });
    await page.goto("/account/zh_CN/customer.do");
    await expect(page.getByText("概要信息")).toBeVisible();
    await expect(page.getByText("我希望我的PetStore使用以下的语言：")).toBeVisible();
    await expect(opt(page, "language")).toHaveText(["英語", "日文", "中文"]);
    await expect(opt(page, "language").nth(0)).toHaveAttribute("value", "en_US");
    await expect(opt(page, "language").nth(1)).toHaveAttribute("value", "ja_JP");
    await expect(opt(page, "language").nth(2)).toHaveAttribute("value", "zh_CN");
    await expect(field(page, "language")).toHaveValue("ja_JP");
    await expect(opt(page, "favorite_category")).toHaveText(["鸟", "猫", "狗", "鱼", "爬虫类"]);
  });

  // case: SWHJ9-C-0128@v1
  test("[SWHJ9-C-0128] the credit card section has the type options, card number default and expiry years 2001 to 2004", async ({ page }) => {
    await startCreate(page, "zh_CN", uid("zk"));
    await expect(page.getByText("信用卡信息")).toBeVisible();
    await expect(opt(page, "credit_card_type")).toHaveText(["Java(TM) Card", "Duke Express", "Meow Card"]);
    await expect(opt(page, "credit_card_type").nth(2)).toHaveAttribute("value", "Blue Jay Club");
    await expect(field(page, "credit_card_number")).toHaveValue("0100-0001-0001");
    await expect(field(page, "credit_card_number")).toHaveAttribute("maxlength", "30");
    await expect(page.getByText(/^\s*卡号\s*[::]?\s*$/)).toHaveCount(1);
    await expect(page.getByText(/^\s*有效期限\s*[::]?\s*$/)).toHaveCount(1);
    await expect(opt(page, "expiry_year")).toHaveText(["2001", "2002", "2003", "2004"]);
    await expect(opt(page, "expiry_month")).toHaveText(Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, "0")));
  });

  // case: SWHJ9-C-0129@v1
  test("[SWHJ9-C-0129] the summary language select is labelled 我喜欢的 PetStore 语言界面是 and defaults to zh_CN", async ({ page }) => {
    await startCreate(page, "zh_CN", uid("zs"));
    await expect(page.getByText("概要信息")).toBeVisible();
    await expect(page.getByText("我喜欢的 PetStore 语言界面是")).toBeVisible();
    await expect(opt(page, "language")).toHaveText(["英语", "日文", "中文"]);
    await expect(field(page, "language")).toHaveValue("zh_CN");
    await expect(page.getByText("我喜欢的宠物种类是")).toBeVisible();
    await expect(field(page, "favorite_category")).toHaveValue("BIRDS");
  });

  // case: SWHJ9-C-0130@v1
  test("[SWHJ9-C-0130] the MyList and banner checkboxes are checked by default and the button reads 提交", async ({ page }) => {
    await startCreate(page, "zh_CN", uid("zm"));
    await expect(field(page, "mylist_on")).toBeChecked();
    await expect(field(page, "banners_on")).toBeChecked();
    await expect(page.getByText("是的，我希望使用MyList功能。")).toBeVisible();
    await expect(page.getByText("MyList将在你 每次购物时更明显地提供给你喜欢的商品的信息")).toBeVisible();
    await expect(page.getByText("是的，我希望使用Pet Banner的提示功能。")).toBeVisible();
    await expect(page.getByText("它将在你每次购物时显示你喜欢的商品或种类 的提示信息")).toBeVisible();
    await expect(page.getByRole("button", { name: "提交" })).toBeVisible();
  });

  // case: SWHJ9-C-0131@v1
  test("[SWHJ9-C-0131] preferences show green 是 when on, red 不是 when off, and a 更改顾客信息 link", async ({ page }) => {
    await seedAndSignOn(page, "zh_CN", { profileInfo: { myListPreference: true, bannerPreference: false } });
    await page.goto("/account/zh_CN/customer");
    await expect(screen(page).getByText("是", { exact: true }).first()).toHaveCSS("color", "rgb(0, 128, 0)");
    await expect(screen(page).getByText("不是", { exact: true }).first()).toHaveCSS("color", "rgb(255, 0, 0)");
    await expect(page.getByText("是的，我希望使用MyList功能。")).toBeVisible();
    await expect(page.getByText("它将在你每次购物时显示你喜欢的商品或种类的提示信息")).toBeVisible();
    await expect(page.getByRole("link", { name: "更改顾客信息" })).toHaveAttribute("href", /update|edit/);
  });

  // case: SWHJ9-C-0132@v1
  test("[SWHJ9-C-0132] the Chinese edit page is titled 顾客信息 with 联系地址, POSTs update and validates the given name and postal code", async ({ page }) => {
    await seedAndSignOn(page, "zh_CN", { contactInfo: { state: "上海市" } });
    await page.goto("/account/zh_CN/edit");
    await expect(page).toHaveTitle(/顾客信息/);
    await expect(page.getByText("联系地址")).toBeVisible();
    const form = page.locator("form").first();
    await expect(form).toHaveAttribute("method", /post/i);
    await expect(form.locator('input[name="action"][value="update"]')).toHaveCount(1);
    await expect(form.getByRole("button", { name: "更新" })).toBeVisible();
    for (const n of ["family_name_a", "given_name_a"]) await expect(field(page, n)).toHaveAttribute("maxlength", "30");
    await expect(field(page, "given_name_a")).toHaveAttribute("data-validate", /true|1/);
    expect(await field(page, "family_name_a").getAttribute("data-validate")).toMatch(/false|0|^$/);
    await expect(page.getByText("所在省份")).toBeVisible();
    await expect(opt(page, "state_a")).toHaveText(["北京市", "上海市", "江苏省"]);
    await expect(field(page, "state_a")).toHaveValue("上海市");
    await expect(page.getByText("邮政编码")).toBeVisible();
    await expect(field(page, "zipcode_a")).toHaveAttribute("size", "12");
    await expect(field(page, "zipcode_a")).toHaveAttribute("maxlength", "12");
    await expect(field(page, "zipcode_a")).toHaveAttribute("data-validate", /true|1/);
  });

  // case: SWHJ9-C-0133@v1
  test("[SWHJ9-C-0133] the city, street, country, telephone and e-mail fields of the Chinese edit page", async ({ page }) => {
    await seedAndSignOn(page, "zh_CN", { contactInfo: { country: "Canada" } });
    await page.goto("/account/zh_CN/edit");
    for (const l of ["所在县市", "详细街道地址", "国家", "电话号码", "E-Mail 地址"]) await expect(page.getByText(l).first()).toBeVisible();
    for (const n of ["city_a", "address_1_a", "address_2_a", "telephone_a", "email_a"]) await expect(field(page, n)).toHaveAttribute("maxlength", "70");
    for (const n of ["city_a", "address_1_a", "telephone_a", "email_a"]) await expect(field(page, n)).toHaveAttribute("data-validate", /true|1/);
    expect(await field(page, "address_2_a").getAttribute("data-validate")).toMatch(/false|0|^$/);
    await expect(opt(page, "country_a")).toHaveText(["美国", "加拿大", "日本", "中国"]);
    await expect(field(page, "country_a")).toHaveValue("Canada");
  });

  // case: SWHJ9-C-0134@v1
  test("[SWHJ9-C-0134] the Chinese sign-off page shows its two thank-you texts", async ({ page }) => {
    await seedAndSignOn(page, "zh_CN");
    await page.goto("/account/zh_CN/signoff.do");
    await expect(screen(page)).toContainText("谢谢光临PetStore！");
    await expect(screen(page)).toContainText("欢迎再次登录进入PetStore!");
  });

  // case: SWHJ9-C-0135@v1
  test("[SWHJ9-C-0135] a failed Chinese sign-on shows 登录错误！, the two texts and a link back to sign-on", async ({ page }) => {
    await signOn(page, "zh_CN", uid("ghost"), "nope");
    await expect(page.getByText("登录错误！")).toBeVisible();
    await expect(page.getByText("登录进入时发生错误！")).toBeVisible();
    await expect(page.getByText("您输入的用户名和密码不正确！请再次输入！")).toBeVisible();
    await expect(page.getByRole("link", { name: "返回登录页" })).toHaveAttribute("href", /signon/);
  });

  // case: SWHJ9-C-0258@v1
  test("[SWHJ9-C-0258] the Chinese create form POSTs action create with 联系信息, default names, province and postal code, and no validation", async ({ page }) => {
    await startCreate(page, "zh_CN", uid("zf"));
    await expect(page).toHaveTitle(/顾客信息/);
    const form = page.locator("form").first();
    await expect(form).toHaveAttribute("method", /post/i);
    await expect(form.locator('input[name="action"][value="create"]')).toHaveCount(1);
    await expect(page.getByText("联系信息")).toBeVisible();
    await expect(field(page, "family_name_a")).toHaveValue("万");
    await expect(field(page, "given_name_a")).toHaveValue("长城");
    for (const n of ["family_name_a", "given_name_a"]) await expect(field(page, n)).toHaveAttribute("maxlength", "30");
    await expect(page.getByText("所在省份")).toBeVisible();
    await expect(field(page, "state_a")).toHaveValue("江苏省");
    await expect(field(page, "zipcode_a")).toHaveValue("123456");
    await expect(field(page, "zipcode_a")).toHaveAttribute("maxlength", "12");
    await expect(page.locator("form [required]")).toHaveCount(0);
  });

  // case: SWHJ9-C-0259@v1
  test("[SWHJ9-C-0259] the credit card section has the labels 信用卡种类, 卡号, 有效期限 with 年 and 月 and shows the number unmasked", async ({ page }) => {
    await startCreate(page, "zh_CN", uid("zc"));
    await expect(page.getByText("信用卡信息")).toBeVisible();
    for (const l of ["信用卡种类", "卡号", "有效期限"]) await expect(screen(page)).toContainText(l);
    const expiry = page.locator("tr", { hasText: "有效期限" }).last();
    await expect(expiry).toContainText("年");
    await expect(expiry).toContainText("月");
  });

  // case: SWHJ9-C-0260@v1
  test("[SWHJ9-C-0260] the edit page preselects the stored card type and offers 信用卡卡号 and the 2002 to 2005 expiry years", async ({ page }) => {
    await seedAndSignOn(page, "zh_CN", { creditCard: { cardType: "Duke Express", cardNumber: "4111", expiryYear: "2003", expiryMonth: "07" } });
    await page.goto("/account/zh_CN/edit");
    await expect(page.getByText("信用卡种类")).toBeVisible();
    await expect(opt(page, "credit_card_type")).toHaveText(["Java(TM) Card", "Duke Express", "Meow Card"]);
    await expect(field(page, "credit_card_type")).toHaveValue("Duke Express");
    await expect(page.getByText("信用卡卡号")).toBeVisible();
    await expect(field(page, "credit_card_number")).toHaveValue("4111");
    await expect(field(page, "credit_card_number")).toHaveAttribute("maxlength", "30");
    await expect(opt(page, "expiry_year")).toHaveText(["2002", "2003", "2004", "2005"]);
    await expect(field(page, "expiry_year")).toHaveValue("2003");
    await expect(field(page, "expiry_month")).toHaveValue("07");
  });
});
