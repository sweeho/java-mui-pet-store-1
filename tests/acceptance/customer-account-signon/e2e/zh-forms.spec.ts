import { expect, test } from "@playwright/test";
import { italicAfter, completeCreate, customerOf, field, isGreen, isRed, open, opts, remember, see, seedAndSignOn, startCreate, submitBtn, submitPosts, typeLimit, uid } from "./more-helpers";
import { screen } from "./helpers";

// Written from the approved cases of customer-account-signon (Chinese customer pages); each test
// cites its case above it. Pages: /account/zh_CN/{customer,edit,create,signon,signoff.do}. Customers are
// seeded as in en-forms.spec.ts (customer.createFull).

const year = new Date().getFullYear();
const button = (page: import("@playwright/test").Page, name: string) => page.getByRole("button", { name });
const months = Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, "0"));

test.describe("customer-account-signon: create form", () => {
  // case: SWHJ9-C-2530@v1
  test("[SWHJ9-C-2530] the Chinese form opens with the default city, address, country, phone and e-mail", async ({ page }) => {
    await startCreate(page, "zh_CN", uid("nw"));
    await expect(field(page, "city_a")).toHaveValue("南京市");
    await expect(field(page, "address_1_a")).toHaveValue("秦怀小区 1234");
    await expect(field(page, "address_2_a")).toHaveValue("");
    await expect(field(page, "country_a").locator("option:checked")).toHaveText("中国");
    await expect(field(page, "telephone_a")).toHaveValue("025－4316910");
    await expect(field(page, "email_a")).toHaveValue("someone@somecompany.com");
    await expect(field(page, "telephone_a")).toHaveAttribute("size", "12");
    await expect(field(page, "email_a")).toHaveAttribute("size", "12");
  });

  // case: SWHJ9-C-2531@v1
  test("[SWHJ9-C-2531] the country select offers 美国, 加拿大, 日本 and 中国", async ({ page }) => {
    await startCreate(page, "zh_CN", uid("nw"));
    await see(page, "国家");
    await expect(opts(page, "country_a")).toHaveText(["美国", "加拿大", "日本", "中国"]);
  });

  // case: SWHJ9-C-2532@v1
  test("[SWHJ9-C-2532] the city accepts only 70 characters", async ({ page }) => {
    await startCreate(page, "zh_CN", uid("nw"));
    await typeLimit(page, "city_a", 70);
  });

  // case: SWHJ9-C-2668@v1
  test("[SWHJ9-C-2668] the third card type is shown as Meow Card and the stored card type is Meow Card", async ({ page }) => {
    const userName = uid("mc");
    await startCreate(page, "zh_CN", userName);
    await see(page, "信用卡信息");
    await expect(opts(page, "credit_card_type").nth(2)).toHaveText("Meow Card");
    await field(page, "credit_card_type").selectOption({ index: 2 });
    await completeCreate(page);
    expect((await customerOf(page, userName)).creditCard.type).toBe("Meow Card");
  });

  // case: SWHJ9-C-2669@v1
  test("[SWHJ9-C-2669] the card number defaults to 0100-0001-0001 and accepts at most 30 characters", async ({ page }) => {
    await startCreate(page, "zh_CN", uid("nw"));
    await see(page, "卡号");
    await expect(field(page, "credit_card_number")).toHaveValue("0100-0001-0001");
    await typeLimit(page, "credit_card_number", 30);
  });

  // case: SWHJ9-C-2670@v1
  test("[SWHJ9-C-2670] the expiry selects offer the years 2001 to 2004 and the months 01 to 12", async ({ page }) => {
    await startCreate(page, "zh_CN", uid("nw"));
    await see(page, "有效期限");
    await expect(opts(page, "expiry_year")).toHaveText(["2001", "2002", "2003", "2004"]);
    await expect(opts(page, "expiry_month")).toHaveText(months);
  });

  // case: SWHJ9-C-2671@v1
  test("[SWHJ9-C-2671] both the MyList and the banner checkbox start checked with their texts", async ({ page }) => {
    await startCreate(page, "zh_CN", uid("nw"));
    await expect(field(page, "mylist_on")).toBeChecked();
    await expect(field(page, "banners_on")).toBeChecked();
    await see(page, "是的，我希望使用MyList功能。", "是的，我希望使用Pet Banner的提示功能。");
  });

  // case: SWHJ9-C-2672@v1
  test("[SWHJ9-C-2672] the submit button is labelled 提交", async ({ page }) => {
    await startCreate(page, "zh_CN", uid("nw"));
    await expect(button(page, "提交")).toBeVisible();
  });

  // case: SWHJ9-C-2759@v1
  test("[SWHJ9-C-2759] the Chinese create form opens with the default names, province and postal code", async ({ page }) => {
    await startCreate(page, "zh_CN", uid("nw"));
    await expect(page).toHaveTitle(/顾客信息/);
    await see(page, "联系信息");
    await expect(field(page, "family_name_a")).toHaveValue("万");
    await expect(field(page, "given_name_a")).toHaveValue("长城");
    await expect(field(page, "state_a").locator("option:checked")).toHaveText("江苏省");
    await expect(field(page, "zipcode_a")).toHaveValue("123456");
    await expect(field(page, "family_name_a")).toHaveAttribute("maxlength", "30");
    await expect(field(page, "zipcode_a")).toHaveAttribute("maxlength", "12");
  });

  // case: SWHJ9-C-2760@v1
  test("[SWHJ9-C-2760] submitting sends a create-customer request with the entered values", async ({ page }) => {
    await startCreate(page, "zh_CN", uid("nw"));
    await field(page, "given_name_a").fill("云");
    const [req] = await Promise.all([page.waitForRequest((r) => r.method() === "POST"), submitBtn(page).click()]);
    expect(req.postData() ?? "").toContain(encodeURIComponent("云"));
  });

  // case: SWHJ9-C-2761@v1
  test("[SWHJ9-C-2761] empty fields do not block the submission", async ({ page }) => {
    await startCreate(page, "zh_CN", uid("nw"));
    for (const n of ["family_name_a", "given_name_a", "zipcode_a"]) await field(page, n).fill("");
    expect(await submitPosts(page, submitBtn(page))).toBe(true);
  });
});

test.describe("customer-account-signon: customer page and edit page", () => {
  // case: SWHJ9-C-2533@v1
  test("[SWHJ9-C-2533] each label of the customer page is shown with the stored contact value", async ({ page }) => {
    await seedAndSignOn(page, "zh_CN", { contactInfo: { givenName: "明", familyName: "李", state: "江苏省", postalCode: "210000", city: "南京市", address1: "中山路 1 号", country: "China", telephone: "025-1234567", email: "li@example.com" } });
    await open(page, "zh_CN", "customer");
    await expect(page).toHaveTitle(/顾客信息/);
    await see(page, "联系信息");
    const pairs: [string, string][] = [["名", "明"], ["姓", "李"], ["所在省份", "江苏省"], ["邮政编码", "210000"], ["所在城市", "南京市"], ["详细街道地址", "中山路 1 号"], ["国家", "China"], ["电话号码", "025-1234567"], ["E-Mail 地址", "li@example.com"]];
    for (const [label, value] of pairs) {
      const row = page.locator("tr:not(:has(tr))").filter({ has: page.getByText(label, { exact: true }) }).filter({ hasText: value });
      await expect(row.first(), `${label} is shown with ${value}`).toBeVisible();
    }
  });

  // case: SWHJ9-C-2534@v1
  test("[SWHJ9-C-2534] a second street line Room 5 appears beneath the first line", async ({ page }) => {
    await seedAndSignOn(page, "zh_CN", { contactInfo: { address1: "中山路 1 号", address2: "Room 5" } });
    await open(page, "zh_CN", "customer");
    await expect(screen(page)).toContainText(/中山路 1 号[\s\S]*Room 5/);
  });

  // case: SWHJ9-C-2535@v1
  test("[SWHJ9-C-2535] a customer without a second street line shows no extra line", async ({ page }) => {
    await seedAndSignOn(page, "zh_CN", { contactInfo: { address1: "中山路 1 号", address2: "" } });
    await open(page, "zh_CN", "customer");
    await expect(screen(page)).not.toContainText(/null|undefined/);
    const row = page.locator("tr:not(:has(tr))").filter({ has: page.getByText("详细街道地址", { exact: true }) }).first();
    const text = ((await row.innerText()).replace("详细街道地址", "")).replace(/\s+/g, " ").trim();
    expect(text, "the street row holds only the first line").toBe("中山路 1 号");
    const next = row.locator("xpath=following-sibling::tr[1]");
    if ((await next.count()) > 0) expect((await next.innerText()).trim().length, "no blank extra row").toBeGreaterThan(0);
  });

  // case: SWHJ9-C-2536@v1
  test("[SWHJ9-C-2536] the language selector shows 日文 and the category selector shows 猫", async ({ page }) => {
    await seedAndSignOn(page, "zh_CN", { profileInfo: { preferredLanguage: "ja_JP", favoriteCategory: "CATS" } });
    await open(page, "zh_CN", "customer");
    await see(page, "概要信息", "我希望我的PetStore使用以下的语言：", "我喜欢的宠物种类是：");
    await expect(field(page, "language").locator("option:checked")).toHaveText("日文");
    await expect(field(page, "favorite_category").locator("option:checked")).toHaveText("猫");
  });

  // case: SWHJ9-C-2537@v1
  test("[SWHJ9-C-2537] the language and category selectors cannot be changed", async ({ page }) => {
    await seedAndSignOn(page, "zh_CN", { profileInfo: { preferredLanguage: "ja_JP", favoriteCategory: "CATS" } });
    await open(page, "zh_CN", "customer");
    await expect(field(page, "language")).toBeDisabled();
    await expect(field(page, "favorite_category")).toBeDisabled();
    await expect(field(page, "language").locator("option:checked")).toHaveText("日文");
  });

  // case: SWHJ9-C-2538@v1
  test("[SWHJ9-C-2538] the selectors offer the language and category options", async ({ page }) => {
    await seedAndSignOn(page, "zh_CN");
    await open(page, "zh_CN", "customer");
    await expect(opts(page, "language")).toHaveText(["英语", "日文", "中文"]);
    await expect(opts(page, "favorite_category")).toHaveText(["鸟", "猫", "狗", "鱼", "爬虫类"]);
  });

  // case: SWHJ9-C-2542@v1
  test("[SWHJ9-C-2542] language and category are preselected from the profile, MyList is checked and the banner is not", async ({ page }) => {
    await seedAndSignOn(page, "zh_CN", { profileInfo: { preferredLanguage: "zh_CN", favoriteCategory: "BIRDS", myListPreference: true, bannerPreference: false } });
    await open(page, "zh_CN", "edit");
    await expect(field(page, "language")).toHaveValue("zh_CN");
    await expect(field(page, "favorite_category")).toHaveValue("BIRDS");
    await expect(field(page, "mylist_on")).toBeChecked();
    await expect(field(page, "banners_on")).not.toBeChecked();
  });

  // case: SWHJ9-C-2543@v1
  test("[SWHJ9-C-2543] the MyList and Pet Banner texts and explanations read as specified", async ({ page }) => {
    await seedAndSignOn(page, "zh_CN");
    await open(page, "zh_CN", "edit");
    await see(page, "概要信息", "是的，我希望使用MyList功能。", "MyList将在你每次购物时更明显地提供给你喜欢的商品的信息", "是的，我希望使用Pet Banner的提示功能。", "它将在你每次购物时显示你喜欢的商品或种类的提示信息");
  });

  // case: SWHJ9-C-2544@v1
  test("[SWHJ9-C-2544] the text after the Pet Banner label is shown in the normal style", async ({ page }) => {
    await seedAndSignOn(page, "zh_CN");
    await open(page, "zh_CN", "edit");
    const r = await italicAfter(page.getByText("是的，我希望使用Pet Banner的提示功能。").first(), false);
    expect(r.checked, "text follows the Pet Banner label").toBeGreaterThan(0);
    expect(r.italic).toEqual([]);
  });

  // case: SWHJ9-C-2673@v1
  test("[SWHJ9-C-2673] a green 是 is shown beside the MyList text when the MyList preference is true", async ({ page }) => {
    await seedAndSignOn(page, "zh_CN", { profileInfo: { myListPreference: true, bannerPreference: true } });
    await open(page, "zh_CN", "customer");
    await see(page, "是的，我希望使用MyList功能。");
    expect(await isGreen(screen(page).getByText("是", { exact: true }).first())).toBe(true);
  });

  // case: SWHJ9-C-2674@v1
  test("[SWHJ9-C-2674] a red 不是 is shown beside the banner text when the banner preference is false", async ({ page }) => {
    await seedAndSignOn(page, "zh_CN", { profileInfo: { myListPreference: true, bannerPreference: false } });
    await open(page, "zh_CN", "customer");
    await see(page, "是的，我希望使用Pet Banner的提示功能。");
    expect(await isRed(screen(page).getByText("不是", { exact: true }).first())).toBe(true);
  });

  // case: SWHJ9-C-2675@v1
  test("[SWHJ9-C-2675] following 更改顾客信息 opens the page for editing the customer information", async ({ page }) => {
    await seedAndSignOn(page, "zh_CN");
    await open(page, "zh_CN", "customer");
    await page.getByRole("link", { name: "更改顾客信息" }).click();
    await expect(page).toHaveURL(/edit/);
  });

  // case: SWHJ9-C-2676@v1
  test("[SWHJ9-C-2676] the family and given names are prefilled and accept at most 30 characters", async ({ page }) => {
    await seedAndSignOn(page, "zh_CN", { contactInfo: { familyName: "李", givenName: "明" } });
    await open(page, "zh_CN", "edit");
    await see(page, "联系地址");
    await expect(page).toHaveTitle(/顾客信息/);
    await expect(field(page, "family_name_a")).toHaveValue("李");
    await expect(field(page, "given_name_a")).toHaveValue("明");
    await typeLimit(page, "family_name_a", 30);
    await typeLimit(page, "given_name_a", 30);
  });

  // case: SWHJ9-C-2677@v1
  test("[SWHJ9-C-2677] the province 江苏省 is selected among 北京市, 上海市 and 江苏省", async ({ page }) => {
    await seedAndSignOn(page, "zh_CN", { contactInfo: { state: "江苏省" } });
    await open(page, "zh_CN", "edit");
    await see(page, "所在省份");
    await expect(opts(page, "state_a")).toHaveText(["北京市", "上海市", "江苏省"]);
    await expect(field(page, "state_a").locator("option:checked")).toHaveText("江苏省");
  });

  // case: SWHJ9-C-2678@v1
  test("[SWHJ9-C-2678] pressing 更新 sends the values by POST as an update", async ({ page }) => {
    await seedAndSignOn(page, "zh_CN");
    await open(page, "zh_CN", "edit");
    const [req] = await Promise.all([page.waitForRequest((r) => r.method() === "POST"), button(page, "更新").click()]);
    expect(req.method()).toBe("POST");
  });

  // case: SWHJ9-C-2679@v1
  test("[SWHJ9-C-2679] the postal code accepts only 12 characters", async ({ page }) => {
    await seedAndSignOn(page, "zh_CN");
    await open(page, "zh_CN", "edit");
    await see(page, "邮政编码");
    await expect(field(page, "zipcode_a")).toHaveAttribute("size", "12");
    await typeLimit(page, "zipcode_a", 12);
  });

  // case: SWHJ9-C-2680@v1
  test("[SWHJ9-C-2680] the Chinese sign-off page shows the thanks and the invitation to return", async ({ page }) => {
    await seedAndSignOn(page, "zh_CN");
    await page.goto("/account/zh_CN/signoff.do");
    await see(page, "谢谢光临PetStore！", "欢迎再次登录进入PetStore!");
  });

  // case: SWHJ9-C-2762@v1
  test("[SWHJ9-C-2762] only the last four digits 3456 of the card number are visible in the card section", async ({ page }) => {
    await seedAndSignOn(page, "zh_CN", { creditCard: { number: "1234567890123456" } });
    await open(page, "zh_CN", "customer");
    await see(page, "信用卡信息");
    await expect(screen(page)).toContainText("3456");
    await expect(screen(page)).not.toContainText("1234567890123456");
    await expect(screen(page)).not.toContainText("12345678");
  });

  // case: SWHJ9-C-2763@v1
  test("[SWHJ9-C-2763] the card section shows the three labels and the expiry year 2030 and month 05", async ({ page }) => {
    await seedAndSignOn(page, "zh_CN", { creditCard: { expiryYear: "2030", expiryMonth: "05" } });
    await open(page, "zh_CN", "customer");
    await see(page, "信用卡种类", "卡号", "有效期限", "年", "月", "2030", "05");
  });

  // case: SWHJ9-C-2766@v1
  test("[SWHJ9-C-2766] a stored expiry year in the past is offered and preselected together with the years from the current year", async ({ page }) => {
    await seedAndSignOn(page, "zh_CN", { creditCard: { expiryYear: String(year - 3), expiryMonth: "05" } });
    await open(page, "zh_CN", "edit");
    await see(page, "信用卡信息", "信用卡种类", "信用卡卡号");
    const years = await opts(page, "expiry_year").allTextContents();
    expect(years.map((y) => y.trim())).toEqual(expect.arrayContaining([String(year - 3), String(year)]));
    await expect(field(page, "expiry_year").locator("option:checked")).toHaveText(String(year - 3));
    await expect(opts(page, "credit_card_type")).toHaveText(["Java(TM) Card", "Duke Express", "Meow Card"]);
  });
});

test.describe("customer-account-signon: sign-on page", () => {
  // case: SWHJ9-C-2731@v1
  test("[SWHJ9-C-2731] the Chinese new-customer form shows the heading, the three labelled fields and the button 新用户登录", async ({ page }) => {
    await open(page, "zh_CN", "signon");
    const form = page.locator('form[action*="createuser"]');
    await see(page, "首次光临请从这里登录进入");
    await expect(form.getByText("用户 ID：", { exact: true })).toBeVisible();
    await expect(form.getByText("密码：", { exact: true })).toBeVisible();
    await expect(form.getByText("密码：（确认〔", { exact: true })).toBeVisible();
    await expect(form.getByRole("button", { name: "新用户登录" })).toBeVisible();
    await expect(form.locator('input[type="password"]')).toHaveCount(2);
    for (const input of [form.locator('input[type="text"]').first(), form.locator('input[type="password"]').nth(0), form.locator('input[type="password"]').nth(1)]) {
      await expect(input).toHaveAttribute("size", "15");
    }
  });

  // case: SWHJ9-C-2732@v1
  test("[SWHJ9-C-2732] with no remembered user name the user name and password fields are empty", async ({ page }) => {
    await open(page, "zh_CN", "signon");
    await expect(field(page, "j_username")).toHaveValue("");
    await expect(field(page, "j_password")).toHaveValue("");
  });

  // case: SWHJ9-C-2733@v1
  test("[SWHJ9-C-2733] a remembered user name is prefilled and the password field is empty", async ({ page }) => {
    await remember(page, "lao");
    await open(page, "zh_CN", "signon");
    await expect(field(page, "j_username")).toHaveValue("lao");
    await expect(field(page, "j_password")).toHaveValue("");
  });

  // case: SWHJ9-C-2767@v1
  test("[SWHJ9-C-2767] a remembered name lao is prefilled, the password is empty and the checkbox is checked", async ({ page }) => {
    await remember(page, "lao");
    await open(page, "zh_CN", "signon");
    await see(page, "登录进入", "您曾经光临过本店吗？", "再次光临请从这里登录", "保存我的用户名");
    await expect(field(page, "j_username")).toHaveValue("lao");
    await expect(field(page, "j_password")).toHaveValue("");
    await expect(field(page, "j_username")).toHaveAttribute("size", "15");
    await expect(field(page, "j_remember_username")).toBeChecked();
  });

  // case: SWHJ9-C-2768@v1
  test("[SWHJ9-C-2768] with nothing remembered both fields are empty and the checkbox is unchecked", async ({ page }) => {
    await open(page, "zh_CN", "signon");
    await see(page, "保存我的用户名");
    await expect(field(page, "j_username")).toHaveValue("");
    await expect(field(page, "j_password")).toHaveValue("");
    await expect(field(page, "j_remember_username")).not.toBeChecked();
  });

  // case: SWHJ9-C-2769@v1
  test("[SWHJ9-C-2769] an empty remembered value leaves both fields empty and the checkbox unchecked", async ({ page }) => {
    await remember(page, "");
    await open(page, "zh_CN", "signon");
    await expect(field(page, "j_username")).toHaveValue("");
    await expect(field(page, "j_password")).toHaveValue("");
    await expect(field(page, "j_remember_username")).not.toBeChecked();
  });
});
