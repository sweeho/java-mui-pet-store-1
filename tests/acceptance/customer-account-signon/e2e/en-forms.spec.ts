import { expect, test } from "@playwright/test";
import { completeCreate, customerOf, field, isGreen, isRed, open, opts, see, seedAndSignOn, show, startCreate, submitBtn, submitPosts, typeLimit, uid } from "./more-helpers";
import { screen } from "./helpers";

// Written from the approved cases of customer-account-signon (English customer pages); each test
// cites its case above it. Pages: /account/en_US/{customer,edit,create,signon}. A customer is seeded
// with customer.createFull { userId, contactInfo: { givenName, familyName, address1, address2, city,
// state, postalCode, country, telephone, email }, creditCard: { number, type, expiryMonth, expiryYear },
// profileInfo: { preferredLanguage, favoriteCategory, myListPreference, bannerPreference } }.

const year = new Date().getFullYear();
const update = (page: import("@playwright/test").Page) => page.getByRole("button", { name: "Update" });
const stored = { givenName: "Ann", familyName: "Lee", address1: "1 Main St", address2: "Apt 2", city: "Townsville", state: "Texas", postalCode: "77001" };

test.describe("customer-account-signon: update form", () => {
  // case: SWHJ9-C-2509@v1
  test("[SWHJ9-C-2509] the update form is prefilled with the stored contact values and the current state is selected", async ({ page }) => {
    await seedAndSignOn(page, "en_US", { contactInfo: stored });
    await open(page, "en_US", "edit");
    await expect(field(page, "given_name_a")).toHaveValue("Ann");
    await expect(field(page, "family_name_a")).toHaveValue("Lee");
    await expect(field(page, "address_1_a")).toHaveValue("1 Main St");
    await expect(field(page, "address_2_a")).toHaveValue("Apt 2");
    await expect(field(page, "city_a")).toHaveValue("Townsville");
    await expect(field(page, "state_a").locator("option:checked")).toHaveText("Texas");
  });

  // case: SWHJ9-C-2510@v1
  test("[SWHJ9-C-2510] the State/Province dropdown offers California, New York and Texas", async ({ page }) => {
    await seedAndSignOn(page, "en_US");
    await open(page, "en_US", "edit");
    await expect(opts(page, "state_a")).toHaveText(["California", "New York", "Texas"]);
  });

  // case: SWHJ9-C-2511@v1
  test("[SWHJ9-C-2511] an empty given name or postal code stops the submission while an empty family name or address 2 does not", async ({ page }) => {
    await seedAndSignOn(page, "en_US", { contactInfo: stored });
    await open(page, "en_US", "edit");
    await field(page, "given_name_a").fill("");
    await field(page, "zipcode_a").fill("");
    expect(await submitPosts(page, update(page))).toBe(false);
    await open(page, "en_US", "edit");
    await field(page, "family_name_a").fill("");
    await field(page, "address_2_a").fill("");
    expect(await submitPosts(page, update(page))).toBe(true);
  });

  // case: SWHJ9-C-2512@v1
  test("[SWHJ9-C-2512] the given name accepts only 30 characters", async ({ page }) => {
    await seedAndSignOn(page, "en_US");
    await open(page, "en_US", "edit");
    await typeLimit(page, "given_name_a", 30);
  });

  // case: SWHJ9-C-2513@v1
  test("[SWHJ9-C-2513] pressing Update sends the values by POST as an update of the customer information", async ({ page }) => {
    await seedAndSignOn(page, "en_US", { contactInfo: stored });
    await open(page, "en_US", "edit");
    await field(page, "given_name_a").fill("Zedediah");
    const [req] = await Promise.all([page.waitForRequest((r) => r.method() === "POST"), update(page).click()]);
    expect(req.postData() ?? "").toContain("Zedediah");
    expect(`${req.url()} ${req.postData() ?? ""}`).toMatch(/update/i);
  });

  // case: SWHJ9-C-2514@v1
  test("[SWHJ9-C-2514] the country dropdown offers United States (USA), Canada, Japan and China with Canada selected", async ({ page }) => {
    await seedAndSignOn(page, "en_US", { contactInfo: { country: "Canada" } });
    await open(page, "en_US", "edit");
    await expect(opts(page, "country_a")).toHaveText(["United States", "Canada", "Japan", "China"]);
    await expect(opts(page, "country_a").first()).toHaveAttribute("value", "USA");
    await expect(field(page, "country_a").locator("option:checked")).toHaveText("Canada");
  });

  // case: SWHJ9-C-2515@v1
  test("[SWHJ9-C-2515] the email input accepts only 70 characters and is 12 characters wide", async ({ page }) => {
    await seedAndSignOn(page, "en_US");
    await open(page, "en_US", "edit");
    await expect(field(page, "email_a")).toHaveAttribute("size", "12");
    await typeLimit(page, "email_a", 70);
  });

  // case: SWHJ9-C-2516@v1
  test("[SWHJ9-C-2516] an empty telephone input stops the submission", async ({ page }) => {
    await seedAndSignOn(page, "en_US");
    await open(page, "en_US", "edit");
    await field(page, "telephone_a").fill("");
    expect(await submitPosts(page, update(page))).toBe(false);
  });
});

test.describe("customer-account-signon: new account form", () => {
  // case: SWHJ9-C-2653@v1
  test("[SWHJ9-C-2653] the account information form opens with the default contact values", async ({ page }) => {
    await startCreate(page, "en_US", uid("nw"));
    await expect(field(page, "given_name_a")).toHaveValue("Duke");
    await expect(field(page, "family_name_a")).toHaveValue("BluesPrints");
    await expect(field(page, "address_1_a")).toHaveValue("1234 Moon Way");
    await expect(field(page, "address_2_a")).toHaveValue("");
    await expect(field(page, "city_a")).toHaveValue("Sunville");
    await expect(field(page, "zipcode_a")).toHaveValue("10001");
  });

  // case: SWHJ9-C-2654@v1
  test("[SWHJ9-C-2654] the State/Province select offers exactly California, New York and Texas", async ({ page }) => {
    await startCreate(page, "en_US", uid("nw"));
    await expect(opts(page, "state_a")).toHaveText(["California", "New York", "Texas"]);
  });

  // case: SWHJ9-C-2655@v1
  test("[SWHJ9-C-2655] the First Name accepts only 30 characters", async ({ page }) => {
    await startCreate(page, "en_US", uid("nw"));
    await typeLimit(page, "given_name_a", 30);
  });

  // case: SWHJ9-C-2656@v1
  test("[SWHJ9-C-2656] the Country select offers United States, Canada, Japan and China", async ({ page }) => {
    await startCreate(page, "en_US", uid("nw"));
    await expect(opts(page, "country_a")).toHaveText(["United States", "Canada", "Japan", "China"]);
  });

  // case: SWHJ9-C-2657@v1
  test("[SWHJ9-C-2657] the telephone and e-mail fields show their defaults", async ({ page }) => {
    await startCreate(page, "en_US", uid("nw"));
    await expect(field(page, "telephone_a")).toHaveValue("408-555-5555");
    await expect(field(page, "email_a")).toHaveValue("aaa@bbb.ccc");
  });

  // case: SWHJ9-C-2658@v1
  test("[SWHJ9-C-2658] selecting Meow Card and submitting stores the card type Meow Card", async ({ page }) => {
    const userName = uid("mc");
    await startCreate(page, "en_US", userName);
    await expect(opts(page, "credit_card_type").last()).toHaveText("Meow Card");
    await field(page, "credit_card_type").selectOption({ label: "Meow Card" });
    await completeCreate(page);
    expect((await customerOf(page, userName)).creditCard.type).toBe("Meow Card");
  });

  // case: SWHJ9-C-2659@v1
  test("[SWHJ9-C-2659] the credit card number shows its default", async ({ page }) => {
    await startCreate(page, "en_US", uid("nw"));
    await expect(field(page, "credit_card_number")).toHaveValue("0100-001-0001");
  });

  // case: SWHJ9-C-2722@v1
  test("[SWHJ9-C-2722] the expiry year list starts at the current year and covers at least ten years", async ({ page }) => {
    await startCreate(page, "en_US", uid("nw"));
    const years = await opts(page, "expiry_year").allTextContents();
    expect(years[0].trim()).toBe(String(year));
    expect(years.length).toBeGreaterThanOrEqual(10);
  });

  // case: SWHJ9-C-2723@v1
  test("[SWHJ9-C-2723] the month list offers 01 to 12", async ({ page }) => {
    await startCreate(page, "en_US", uid("nw"));
    await expect(opts(page, "expiry_month")).toHaveText(Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, "0")));
  });

  // case: SWHJ9-C-2724@v1
  test("[SWHJ9-C-2724] the form does not block an empty submission and marks no field required", async ({ page }) => {
    await startCreate(page, "en_US", uid("nw"));
    for (const n of ["given_name_a", "family_name_a", "address_1_a", "city_a", "zipcode_a", "telephone_a", "email_a"]) await field(page, n).fill("");
    await expect(page.locator("form [required]")).toHaveCount(0);
    expect(await submitPosts(page, submitBtn(page))).toBe(true);
  });
});

test.describe("customer-account-signon: read-only profile information", () => {
  // case: SWHJ9-C-2660@v1
  test("[SWHJ9-C-2660] a green Yes is shown beside both preference lines when both preferences are true", async ({ page }) => {
    await seedAndSignOn(page, "en_US", { profileInfo: { myListPreference: true, bannerPreference: true } });
    await open(page, "en_US", "customer");
    const yes = screen(page).getByText("Yes", { exact: true });
    await expect(yes).toHaveCount(2);
    expect(await isGreen(yes.nth(0))).toBe(true);
    expect(await isGreen(yes.nth(1))).toBe(true);
  });

  // case: SWHJ9-C-2661@v1
  test("[SWHJ9-C-2661] a red No is shown beside both preference lines when both preferences are false", async ({ page }) => {
    await seedAndSignOn(page, "en_US", { profileInfo: { myListPreference: false, bannerPreference: false } });
    await open(page, "en_US", "customer");
    const no = screen(page).getByText("No", { exact: true });
    await expect(no).toHaveCount(2);
    expect(await isRed(no.nth(0))).toBe(true);
    expect(await isRed(no.nth(1))).toBe(true);
  });

  // case: SWHJ9-C-2662@v1
  test("[SWHJ9-C-2662] the language selector cannot be changed and Japanese stays selected", async ({ page }) => {
    await seedAndSignOn(page, "en_US", { profileInfo: { preferredLanguage: "ja_JP" } });
    await open(page, "en_US", "customer");
    await expect(field(page, "language")).toBeDisabled();
    await expect(field(page, "language").locator("option:checked")).toHaveText("Japanese");
  });

  // case: SWHJ9-C-2663@v1
  test("[SWHJ9-C-2663] following Edit Your Account Information opens the page for editing the customer information", async ({ page }) => {
    await seedAndSignOn(page, "en_US");
    await open(page, "en_US", "customer");
    await page.getByRole("link", { name: "Edit Your Account Information" }).click();
    await expect(page).toHaveURL(/edit/);
  });
});

test.describe("customer-account-signon: account page and card details", () => {
  // case: SWHJ9-C-2742@v1
  test("[SWHJ9-C-2742] the account page shows each labelled contact value read-only", async ({ page }) => {
    await seedAndSignOn(page, "en_US", { contactInfo: stored });
    await open(page, "en_US", "customer");
    await see(page, "Contact Information", "First Name", "Last Name", "Street Address", "City", "State/Province", "Postal Code", "Country", "Telephone Number", "E-Mail", "Ann", "Lee", "1 Main St", "Townsville", "77001");
    await expect(screen(page).locator("input:not([disabled]):not([readonly]):not([type=hidden])")).toHaveCount(0);
  });

  // case: SWHJ9-C-2743@v1
  test("[SWHJ9-C-2743] only the last four digits 3456 of the card number are visible", async ({ page }) => {
    await seedAndSignOn(page, "en_US", { creditCard: { number: "1234567890123456" } });
    await open(page, "en_US", "customer");
    await see(page, "Credit Card Information", "Card Number");
    await expect(screen(page)).toContainText("3456");
    await expect(screen(page)).not.toContainText("1234567890123456");
    await expect(screen(page)).not.toContainText("12345678");
  });

  // case: SWHJ9-C-2744@v1
  test("[SWHJ9-C-2744] the expiry 05 and 2030 is shown as month / year", async ({ page }) => {
    await seedAndSignOn(page, "en_US", { creditCard: { expiryMonth: "05", expiryYear: "2030" } });
    await open(page, "en_US", "customer");
    await expect(screen(page)).toContainText(/05\s*\/\s*2030/);
  });

  // case: SWHJ9-C-2745@v1
  test("[SWHJ9-C-2745] a stored expiry year within the next ten years is preselected", async ({ page }) => {
    const y = String(year + 3);
    await seedAndSignOn(page, "en_US", { creditCard: { expiryYear: y } });
    await open(page, "en_US", "edit");
    await expect(field(page, "expiry_year").locator("option:checked")).toHaveText(y);
  });

  // case: SWHJ9-C-2746@v1
  test("[SWHJ9-C-2746] the first expiry year option is the current year", async ({ page }) => {
    await seedAndSignOn(page, "en_US");
    await open(page, "en_US", "edit");
    await expect(opts(page, "expiry_year").first()).toHaveText(String(year));
  });

  // case: SWHJ9-C-2747@v1
  test("[SWHJ9-C-2747] the card type dropdown offers Java(TM) Card, Duke Express and Meow Card", async ({ page }) => {
    await seedAndSignOn(page, "en_US");
    await open(page, "en_US", "edit");
    await expect(opts(page, "credit_card_type")).toHaveText(["Java(TM) Card", "Duke Express", "Meow Card"]);
  });

  // case: SWHJ9-C-2748@v1
  test("[SWHJ9-C-2748] a customer name containing markup is shown as text and not interpreted", async ({ page }) => {
    await seedAndSignOn(page, "en_US", { contactInfo: { givenName: "<b>x</b>" } });
    await open(page, "en_US", "edit");
    await expect(field(page, "given_name_a")).toHaveValue("<b>x</b>");
    await open(page, "en_US", "customer");
    await expect(screen(page)).toContainText("<b>x</b>");
    await expect(screen(page).locator("b")).toHaveCount(0);
  });

  // case: SWHJ9-C-2749@v1
  test("[SWHJ9-C-2749] an empty field submitted in the form shows no validation message", async ({ page }) => {
    await seedAndSignOn(page, "en_US");
    await open(page, "en_US", "edit");
    await field(page, "city_a").fill("");
    await update(page).click();
    await page.waitForLoadState("networkidle");
    await expect(page.locator('[role="alert"], .error, .validation-message')).toHaveCount(0);
  });
});

test.describe("customer-account-signon: sign-on page", () => {
  // case: SWHJ9-C-2728@v1
  test("[SWHJ9-C-2728] the sign-on page shows the new-account text, the three fields and the Create New Account button", async ({ page }) => {
    await open(page, "en_US", "signon");
    const form = page.locator('form[action*="createuser"]');
    await see(page, "No. I would like to sign up for an account.", "User Name:", "Password:", "Password (Repeat):");
    await expect(form.getByRole("button", { name: "Create New Account" })).toBeVisible();
    for (const i of [0, 1, 2]) await expect(form.locator("input:not([type=hidden]):not([type=submit])").nth(i)).toHaveAttribute("size", "15");
  });

  // case: SWHJ9-C-2729@v1
  test("[SWHJ9-C-2729] a repeated password that differs shows a message and nothing is submitted", async ({ page }) => {
    await open(page, "en_US", "signon");
    const form = page.locator('form[action*="createuser"]');
    await form.locator('input[type="text"]').first().fill(uid("rp"));
    await form.locator('input[type="password"]').nth(0).fill("one-pw");
    await form.locator('input[type="password"]').nth(1).fill("two-pw");
    expect(await submitPosts(page, form.getByRole("button", { name: "Create New Account" }))).toBe(false);
    await expect(page.locator('[role="alert"], .error, .validation-message').first()).toBeVisible();
  });

  // case: SWHJ9-C-2730@v1
  test("[SWHJ9-C-2730] an empty user name or password shows a message and nothing is submitted", async ({ page }) => {
    await open(page, "en_US", "signon");
    const form = page.locator('form[action*="createuser"]');
    expect(await submitPosts(page, form.getByRole("button", { name: "Create New Account" }))).toBe(false);
    await expect(page.locator('[role="alert"], .error, .validation-message').first()).toBeVisible();
  });
});
