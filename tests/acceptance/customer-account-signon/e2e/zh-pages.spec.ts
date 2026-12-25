import { expect, test } from "@playwright/test";
import { field, screen, seedAndSignOn, seedCustomer, signOn, startCreate, uid } from "./helpers";

// Written from the approved cases of customer-account-signon (Chinese pages); each test cites its
// case above it. Pages: /account/zh_CN/{customer,edit,create,signon,signon-error,signoff,duplicate}.

const opt = (page: import("@playwright/test").Page, name: string) => field(page, name).locator("option");

test.describe("customer-account-signon: Chinese pages", () => {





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


  // case: SWHJ9-C-0135@v1
  test("[SWHJ9-C-0135] a failed Chinese sign-on shows 登录错误！, the two texts and a link back to sign-on", async ({ page }) => {
    await signOn(page, "zh_CN", uid("ghost"), "nope");
    await expect(page.getByText("登录错误！")).toBeVisible();
    await expect(page.getByText("登录进入时发生错误！")).toBeVisible();
    await expect(page.getByText("您输入的用户名和密码不正确！请再次输入！")).toBeVisible();
    await expect(page.getByRole("link", { name: "返回登录页" })).toHaveAttribute("href", /signon/);
  });



});
