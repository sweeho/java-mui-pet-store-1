import { expect, test } from "@playwright/test";
import { field, open, screen, seedAndSignOn, seedCustomer, signOn, startCreate, uid } from "./helpers";

// Written from the approved cases of customer-account-signon (English pages); each test cites its
// case above it. Pages: /account/en_US/{customer,edit,create,signon,signon-error,signoff,duplicate}.

const opt = (page: import("@playwright/test").Page, name: string) => field(page, name).locator("option");

test.describe("customer-account-signon: English pages", () => {
  // case: SWHJ9-C-0021@v1
  test("[SWHJ9-C-0021] a duplicate account shows a red 'User Creation Error!' heading and the in-use message", async ({ page }) => {
    const { userId } = await seedCustomer(page);
    await startCreate(page, "en_US", userId);
    await page.locator('form [type="submit"]').first().click();
    const h = page.getByRole("heading", { name: "User Creation Error!" });
    await expect(h).toBeVisible();
    await expect(h).toHaveCSS("color", "rgb(255, 0, 0)");
    const msg = "The User name you have chosen is in use. Please choose another username.";
    await expect(screen(page)).toContainText(msg);
    // the message follows the heading
    const text = (await screen(page).innerText()).replace(/\s+/g, " ");
    expect(text.indexOf("User Creation Error!")).toBeGreaterThanOrEqual(0);
    expect(text.indexOf(msg)).toBeGreaterThan(text.indexOf("User Creation Error!"));
    // the page itself does not check the name: opened directly (no such user exists) it shows the same
    await open(page, "en_US", "duplicate");
    const h2 = page.getByRole("heading", { name: "User Creation Error!" });
    await expect(h2).toBeVisible();
    await expect(h2).toHaveCSS("color", "rgb(255, 0, 0)");
    await expect(screen(page)).toContainText(msg);
  });

  // case: SWHJ9-C-0022@v1
  test("[SWHJ9-C-0022] the customer form is titled Your Account Information, POSTs hidden action update with an Update button", async ({ page }) => {
    await seedAndSignOn(page, "en_US", { contactInfo: { givenName: "Jo", familyName: "Ng", address1: "1 A St", city: "Town", state: "Texas", zip: "77001" } });
    await page.goto("/account/en_US/customer.do");
    await expect(page.getByText("Your Account Information").first()).toBeVisible();
    const form = page.locator("form").first();
    await expect(form).toHaveAttribute("method", /post/i);
    await expect(form.locator('input[name="action"][value="update"]')).toHaveAttribute("type", "hidden");
    await expect(form.getByRole("button", { name: "Update" })).toBeVisible();
    await expect(field(page, "given_name_a")).toHaveValue("Jo");
    await expect(field(page, "given_name_a")).toHaveAttribute("size", "30");
    await expect(field(page, "given_name_a")).toHaveAttribute("maxlength", "30");
    await expect(field(page, "family_name_a")).toHaveValue("Ng");
    await expect(field(page, "family_name_a")).toHaveAttribute("size", "30");
    await expect(field(page, "family_name_a")).toHaveAttribute("maxlength", "30");
    await expect(field(page, "address_1_a")).toHaveValue("1 A St");
    await expect(field(page, "address_1_a")).toHaveAttribute("size", "55");
    await expect(field(page, "address_1_a")).toHaveAttribute("maxlength", "70");
    for (const n of ["address_2_a", "city_a"]) {
      await expect(field(page, n)).toHaveAttribute("size", "55");
      await expect(field(page, n)).toHaveAttribute("maxlength", "70");
    }
    await expect(field(page, "city_a")).toHaveValue("Town");
    await expect(field(page, "zipcode_a")).toHaveValue("77001");
    for (const n of ["given_name_a", "address_1_a", "city_a", "zipcode_a"]) await expect(field(page, n), n).toHaveAttribute("data-validate", /true|1/);
    for (const n of ["family_name_a", "address_2_a"]) expect(await field(page, n).getAttribute("data-validate"), n).toMatch(/false|0|^$/);
    await expect(field(page, "zipcode_a")).toHaveAttribute("size", "12");
    await expect(field(page, "zipcode_a")).toHaveAttribute("maxlength", "12");
    await expect(opt(page, "state_a")).toHaveText(["California", "New York", "Texas"]);
    await expect(field(page, "state_a")).toHaveValue("Texas");
  });

  // case: SWHJ9-C-0023@v1
  test("[SWHJ9-C-0023] the Country select offers United States, Canada, Japan, China; telephone and email are size 12, max 70", async ({ page }) => {
    await seedAndSignOn(page, "en_US", { contactInfo: { country: "Canada" } });
    await page.goto("/account/en_US/customer.do");
    await expect(opt(page, "country_a")).toHaveText(["United States", "Canada", "Japan", "China"]);
    await expect(opt(page, "country_a").first()).toHaveAttribute("value", "USA");
    await expect(field(page, "country_a")).toHaveValue("Canada");
    for (const n of ["telephone_a", "email_a"]) {
      await expect(field(page, n)).toHaveAttribute("size", "12");
      await expect(field(page, n)).toHaveAttribute("maxlength", "70");
      await expect(field(page, n)).toHaveAttribute("data-validate", /true|1/);
    }
  });

  // case: SWHJ9-C-0029@v1
  test("[SWHJ9-C-0029] the second street line sits beneath the first with no label", async ({ page }) => {
    await seedAndSignOn(page, "en_US");
    await page.goto("/account/en_US/customer.do");
    const a1 = await field(page, "address_1_a").boundingBox();
    const a2 = await field(page, "address_2_a").boundingBox();
    expect(a2!.y).toBeGreaterThan(a1!.y);
    expect(await field(page, "address_2_a").getAttribute("aria-label")).toBeNull();
    await expect(page.locator('label[for="address_2_a"]')).toHaveCount(0);
  });

  // case: SWHJ9-C-0027@v1
  test("[SWHJ9-C-0027] the stored state, country, card type, expiry, language and favorite category are preselected", async ({ page }) => {
    await seedAndSignOn(page, "en_US", { contactInfo: { state: "New York", country: "Japan" }, creditCard: { cardType: "Duke Express", expiryMonth: "05", expiryYear: "2003" }, profileInfo: { preferredLanguage: "ja_JP", favoriteCategory: "FISH" } });
    await page.goto("/account/en_US/customer.do");
    await expect(field(page, "state_a")).toHaveValue("New York");
    await expect(field(page, "country_a")).toHaveValue("Japan");
    await expect(field(page, "credit_card_type")).toHaveValue("Duke Express");
    await expect(field(page, "expiry_month")).toHaveValue("05");
    await expect(field(page, "expiry_year")).toHaveValue("2003");
    await expect(field(page, "language")).toHaveValue("ja_JP");
    await expect(field(page, "favorite_category")).toHaveValue("FISH");
  });

  // case: SWHJ9-C-0112@v1
  test("[SWHJ9-C-0112] the create form POSTs hidden action create with Contact Information and its defaults", async ({ page }) => {
    await startCreate(page, "en_US", uid("new"));
    await expect(page.getByText("Your Account Information").first()).toBeVisible();
    const form = page.locator("form").first();
    await expect(form.locator('input[name="action"][value="create"]')).toHaveAttribute("type", "hidden");
    await expect(page.getByText("Contact Information")).toBeVisible();
    await expect(field(page, "given_name_a")).toHaveValue("Duke");
    await expect(field(page, "given_name_a")).toHaveAttribute("maxlength", "30");
    await expect(field(page, "family_name_a")).toHaveValue("BluesPrints");
    await expect(field(page, "address_1_a")).toHaveValue("1234 Moon Way");
    await expect(field(page, "address_2_a")).toHaveValue("");
    await expect(field(page, "city_a")).toHaveValue("Sunville");
    await expect(opt(page, "state_a")).toHaveText(["California", "New York", "Texas"]);
    await expect(field(page, "zipcode_a")).toHaveValue("10001");
    await expect(field(page, "zipcode_a")).toHaveAttribute("maxlength", "12");
  });

  // case: SWHJ9-C-0113@v1
  test("[SWHJ9-C-0113] the create form's country, telephone, e-mail and credit card defaults", async ({ page }) => {
    await startCreate(page, "en_US", uid("new"));
    await expect(opt(page, "country_a")).toHaveText(["United States", "Canada", "Japan", "China"]);
    await expect(field(page, "telephone_a")).toHaveValue("408-555-5555");
    await expect(field(page, "email_a")).toHaveValue("aaa@bbb.ccc");
    await expect(field(page, "email_a")).toHaveAttribute("maxlength", "70");
    await expect(page.getByText("Credit Card Information")).toBeVisible();
    await expect(field(page, "credit_card_number")).toHaveValue("0100-001-0001");
    await expect(field(page, "credit_card_number")).toHaveAttribute("maxlength", "30");
    await expect(opt(page, "credit_card_type")).toHaveText(["Java(TM) Card", "Duke Express", "Meow Card"]);
    await expect(opt(page, "credit_card_type").nth(2)).toHaveAttribute("value", "Meow Club");
  });

  // case: SWHJ9-C-0114@v1
  test("[SWHJ9-C-0114] the create form's Profile Information has language, category, two unchecked boxes and Submit", async ({ page }) => {
    await startCreate(page, "en_US", uid("new"));
    await expect(page.getByText("Profile Information")).toBeVisible();
    await expect(page.getByText("I want MyPetStore to be in")).toBeVisible();
    await expect(opt(page, "language")).toHaveText(["English", "Japanese", "Chinese"]);
    await expect(field(page, "language")).toHaveValue("en_US");
    await expect(page.getByText("My favorite category is")).toBeVisible();
    await expect(opt(page, "favorite_category")).toHaveText(["Birds", "Cats", "Dogs", "Fish", "Reptiles"]);
    await expect(field(page, "favorite_category")).toHaveValue("BIRDS");
    await expect(field(page, "mylist_on")).not.toBeChecked();
    await expect(field(page, "banners_on")).not.toBeChecked();
    await expect(page.getByText("Yes, I want to enable the MyList feature.")).toBeVisible();
    await expect(page.getByText("MyList makes your favorite items and categories more prominent as you shop.")).toBeVisible();
    await expect(page.getByText("Yes, I want to enable the pet tips banners.")).toBeVisible();
    await expect(page.getByText("Java Pet Store will display pet tips as you shop, which are based on your favorite items and categories.")).toBeVisible();
    await expect(page.getByRole("button", { name: "Submit" })).toBeVisible();
  });

  // case: SWHJ9-C-0241@v1
  test("[SWHJ9-C-0241] Expiry Date has months 01 to 12 and only the years 2001 to 2004; the form has no client-side validation", async ({ page }) => {
    await startCreate(page, "en_US", uid("new"));
    await expect(page.getByText("Expiry Date")).toBeVisible();
    await expect(opt(page, "expiry_month")).toHaveText(Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, "0")));
    await expect(opt(page, "expiry_year")).toHaveText(["2001", "2002", "2003", "2004"]);
    await expect(page.locator("form [required]")).toHaveCount(0);
    await expect(field(page, "telephone_a")).toHaveAttribute("size", "12");
    await expect(field(page, "email_a")).toHaveAttribute("size", "12");
  });

  // case: SWHJ9-C-0115@v1
  test("[SWHJ9-C-0115] MyList shows a green Yes when on and a red No when off", async ({ page }) => {
    await seedAndSignOn(page, "en_US", { profileInfo: { myListPreference: true } });
    await page.goto("/account/en_US/customer");
    const yes = screen(page).getByText("Yes", { exact: true }).first();
    await expect(yes).toHaveCSS("color", "rgb(0, 128, 0)");
    await expect(page.getByText("I want to enable the MyList feature.")).toBeVisible();
    await expect(page.getByText("MyList makes your favorite items and categories more prominent as you shop.")).toBeVisible();
    await page.context().clearCookies();
    await seedAndSignOn(page, "en_US", { profileInfo: { myListPreference: false } });
    await page.goto("/account/en_US/customer");
    await expect(screen(page).getByText("No", { exact: true }).first()).toHaveCSS("color", "rgb(255, 0, 0)");
  });

  // case: SWHJ9-C-0116@v1
  test("[SWHJ9-C-0116] the edit page's profile section has language, category and preference checkboxes checked per profile", async ({ page }) => {
    await seedAndSignOn(page, "en_US", { profileInfo: { preferredLanguage: "zh_CN", favoriteCategory: "CATS", myListPreference: true, bannerPreference: false } });
    await page.goto("/account/en_US/edit");
    await expect(page.getByText("Profile Information")).toBeVisible();
    await expect(opt(page, "language")).toHaveText(["English", "Japanese", "Chinese"]);
    await expect(opt(page, "language").nth(2)).toHaveAttribute("value", "zh_CN");
    await expect(opt(page, "favorite_category")).toHaveText(["Birds", "Cats", "Dogs", "Fish", "Reptiles"]);
    await expect(field(page, "mylist_on")).toBeChecked();
    await expect(field(page, "banners_on")).not.toBeChecked();
    await expect(page.getByText("Yes, I want to enable the MyList feature.")).toBeVisible();
    await expect(page.getByText("Yes, I want to enable the pet tips banners.")).toBeVisible();
  });

  // case: SWHJ9-C-0125@v1
  test("[SWHJ9-C-0125] the signed-out page says You are signed out, thanks, and links 'sign in' to the welcome screen", async ({ page }) => {
    await seedAndSignOn(page, "en_US");
    await page.goto("/account/en_US/signoff.do");
    await expect(screen(page)).toContainText("You are signed out.");
    await expect(screen(page)).toContainText("Thank you for shopping.");
    await expect(screen(page)).toContainText("You may sign in again.");
    const link = screen(page).getByRole("link", { name: "sign in", exact: true });
    expect(await link.getAttribute("href")).toMatch(/signon_welcome/);
  });

  // case: SWHJ9-C-0126@v1
  test("[SWHJ9-C-0126] the sign-in page asks Are you a returning customer? with a POST form for existing customers", async ({ page }) => {
    await open(page, "en_US", "signon");
    await expect(page).toHaveTitle(/Sign In/);
    await expect(page.getByText("Are you a returning customer?")).toBeVisible();
    const form = page.locator('form[action*="j_signon_check"]');
    await expect(form).toHaveAttribute("method", /post/i);
    await expect(form.getByText("Yes.")).toBeVisible();
    await expect(form.getByText("User Name:")).toBeVisible();
    await expect(form.getByText("Password:")).toBeVisible();
    await expect(form.getByRole("button", { name: "Sign In" })).toBeVisible();
  });

  // case: SWHJ9-C-0127@v1
  test("[SWHJ9-C-0127] unknown credentials show Sign-in Error and the not-found message", async ({ page }) => {
    await signOn(page, "en_US", uid("ghost"), "nope");
    await expect(page).toHaveTitle(/Sign-in Error/);
    await expect(screen(page)).toContainText("There were errors signing you in. The user name and password you entered were not found in our records. Please try again.");
  });

  // case: SWHJ9-C-0224@v1
  test("[SWHJ9-C-0224] the sign-on form submits to j_signon_check", async ({ page }) => {
    await open(page, "en_US", "signon");
    expect(await page.locator("form").first().getAttribute("action")).toContain("j_signon_check");
  });

  // case: SWHJ9-C-0243@v1
  test("[SWHJ9-C-0243] the new-user form is sent to the server with no required-field or password-match check", async ({ page }) => {
    await open(page, "en_US", "signon");
    const form = page.locator('form[action*="createuser"]');
    await expect(form.locator("[required]")).toHaveCount(0);
    const pw = form.locator('input[type="password"]');
    await pw.nth(0).fill("first-password");
    await pw.nth(1).fill("different-password");
    const sent = page.waitForRequest((r) => /createuser/.test(r.url()));
    await form.locator('[type="submit"]').first().click();
    await sent;
  });

  // case: SWHJ9-C-0244@v1
  test("[SWHJ9-C-0244] with no bp_signon cookie the sign-on form prefills a default user name and password", async ({ page }) => {
    await open(page, "en_US", "signon");
    expect(await field(page, "j_username").inputValue()).not.toBe("");
    expect(await field(page, "j_password").inputValue()).not.toBe("");
  });

  // case: SWHJ9-C-0257@v1
  test("[SWHJ9-C-0257] with bp_signon set, the user name field (size 15) is prefilled and the password (size 15) is empty", async ({ page, context }) => {
    await context.addCookies([{ name: "bp_signon", value: "remembered", url: "http://localhost:5181" }]);
    await open(page, "en_US", "signon");
    await expect(field(page, "j_username")).toHaveValue("remembered");
    await expect(field(page, "j_username")).toHaveAttribute("size", "15");
    await expect(field(page, "j_password")).toHaveValue("");
    await expect(field(page, "j_password")).toHaveAttribute("size", "15");
  });

  // case: SWHJ9-C-0261@v1
  test("[SWHJ9-C-0261] the prefill follows the cookie value; the form is the same with the cookie absent", async ({ page, context }) => {
    await context.addCookies([{ name: "bp_signon", value: "cookieuser", url: "http://localhost:5181" }]);
    await open(page, "en_US", "signon");
    await expect(field(page, "j_username")).toHaveValue("cookieuser");
    await expect(field(page, "j_password")).toHaveValue("");
    await context.clearCookies();
    await open(page, "en_US", "signon");
    await expect(field(page, "j_username")).not.toHaveValue("cookieuser");
    // a cookie that is present with an empty value still counts as set: the object is tested, not its value
    await context.clearCookies();
    await context.addCookies([{ name: "bp_signon", value: "", url: "http://localhost:5181" }]);
    await open(page, "en_US", "signon");
    await expect(field(page, "j_username")).toHaveValue("");
    await expect(field(page, "j_password")).toHaveValue("");
  });

  // case: SWHJ9-C-0250@v1
  test("[SWHJ9-C-0250] the credit card number is shown in full, unmasked", async ({ page }) => {
    await seedAndSignOn(page, "en_US", { creditCard: { cardNumber: "4111-2222-3333-4444" } });
    await page.goto("/account/en_US/customer");
    await expect(screen(page)).toContainText("4111-2222-3333-4444");
  });

  // case: SWHJ9-C-0251@v1
  test("[SWHJ9-C-0251] a stored expiry year outside the options selects no year option", async ({ page }) => {
    await seedAndSignOn(page, "en_US", { creditCard: { expiryYear: "1999" } });
    await page.goto("/account/en_US/edit");
    const selected = await field(page, "expiry_year").evaluate((s: HTMLSelectElement) => Array.from(s.options).filter((o) => o.hasAttribute("selected")).length);
    expect(selected).toBe(0);
  });

  // case: SWHJ9-C-0252@v1
  test("[SWHJ9-C-0252] customer values are HTML-escaped when prefilling and no validation messages are shown", async ({ page }) => {
    await seedAndSignOn(page, "en_US", { contactInfo: { givenName: '<b>"</b>' } });
    await page.goto("/account/en_US/edit");
    await expect(field(page, "given_name_a")).toHaveValue('<b>"</b>');
    expect(await page.locator("b").count()).toBe(0);
    await expect(page.locator('[role="alert"], .error, .validation-message')).toHaveCount(0);
  });

  // case: SWHJ9-C-0255@v1
  test("[SWHJ9-C-0255] the email input is 12 characters wide yet accepts 70", async ({ page }) => {
    await seedAndSignOn(page, "en_US");
    await page.goto("/account/en_US/edit");
    const e = field(page, "email_a");
    await expect(e).toHaveAttribute("size", "12");
    const long = "a".repeat(58) + "@example.com";
    expect(long.length).toBe(70);
    await e.fill(long);
    await expect(e).toHaveValue(long);
  });

  // case: SWHJ9-C-0072@v1
  test("[SWHJ9-C-0072] signoff.do processes a sign-off and shows the signoff screen", async ({ page }) => {
    await seedAndSignOn(page, "en_US");
    await page.goto("/account/en_US/signoff.do");
    await expect(screen(page)).toHaveAttribute("data-screen", "signoff");
  });

  // case: SWHJ9-C-0073@v1
  test("[SWHJ9-C-0073] createuser.do with a name and password shows the create_customer screen", async ({ page }) => {
    await startCreate(page, "en_US", uid("cu"));
    await expect(screen(page)).toHaveAttribute("data-screen", "create_customer");
  });

  // case: SWHJ9-C-0074@v1
  test("[SWHJ9-C-0074] createcustomer.do with valid data ends on the main screen", async ({ page }) => {
    await startCreate(page, "en_US", uid("cc"));
    await page.getByRole("button", { name: "Submit" }).click();
    await expect(screen(page)).toHaveAttribute("data-screen", "main");
  });

  // case: SWHJ9-C-0075@v1
  test("[SWHJ9-C-0075] customer.do for a signed-on user shows the customer screen", async ({ page }) => {
    await seedAndSignOn(page, "en_US");
    await page.goto("/account/en_US/customer.do");
    await expect(screen(page)).toHaveAttribute("data-screen", "customer");
  });

  // case: SWHJ9-C-0294@v1
  test("[SWHJ9-C-0294] unauthenticated users see the signon form, failures show signon_error, and customer.do requires sign-on", async ({ page }) => {
    await page.goto("/account/en_US/customer.do");
    await expect(screen(page)).toHaveAttribute("data-screen", "signon");
    await signOn(page, "en_US", uid("x"), "bad");
    await expect(screen(page)).toHaveAttribute("data-screen", "signon_error");
    for (const p of ["customer.screen", "enter_order_information.screen", "signon_welcome.screen"]) {
      await page.goto(`/account/en_US/${p}`);
      await expect(screen(page), p).toHaveAttribute("data-screen", "signon");
    }
  });

  // case: SWHJ9-C-0295@v1
  test("[SWHJ9-C-0295] signon.screen is shown when sign-on is required and signon_error.screen titled Sign On Error when it fails", async ({ page }) => {
    await page.goto("/account/en_US/signon_welcome.screen");
    await expect(screen(page)).toHaveAttribute("data-screen", "signon");
    await signOn(page, "en_US", uid("y"), "bad");
    await expect(screen(page)).toHaveAttribute("data-screen", "signon_error");
    await expect(page).toHaveTitle(/Sign On Error/);
  });
});
