import { expect, test } from "@playwright/test";
import { completeCreate, field, open, remember, see, seedCustomer, sessionAs, show, signOn, startCreate, submitBtn, titleIs, uid, wafSignIn } from "./more-helpers";
import { screen } from "./helpers";

// Written from the approved cases of customer-account-signon (sign-in, sign-up, sign-off and the
// administrator and supplier login pages); each test cites its case above it. Pages:
// /account/{locale}/{customer,edit,create,signon,signoff.do,duplicate}, /account/admin/{login,error,logout,
// AdminRequestProcessor}, /account/supplier/{login,error,logout,home}, /account/waf/{path}. The browser's
// session is made that of a user with POST /api/account/ops/session.signInAs { user }.

const wrong = async (page: import("@playwright/test").Page, area: string) => {
  await page.goto(`/account/${area}/login`);
  await field(page, "j_username").fill(uid("ghost"));
  await field(page, "j_password").fill("wrong-password");
  await submitBtn(page).click();
};
const protectedUnsigned = async (page: import("@playwright/test").Page) => {
  await page.goto("/account/en_US/customer");
  await expect(field(page, "j_username")).toBeVisible();
};
const signInOnPage = async (page: import("@playwright/test").Page, userId: string, password = "pw") => {
  await field(page, "j_username").fill(userId);
  await field(page, "j_password").fill(password);
  await page.locator('form[action*="j_signon_check"]').locator('[type="submit"]').first().click();
};
const userForm = (page: import("@playwright/test").Page) => page.locator('form[action*="createuser"]');
const createViaForm = async (page: import("@playwright/test").Page, name: string) => {
  await userForm(page).locator('input[type="text"]').first().fill(name);
  await userForm(page).locator('input[type="password"]').nth(0).fill("Pw-123456");
  await userForm(page).locator('input[type="password"]').nth(1).fill("Pw-123456");
  await userForm(page).locator('[type="submit"]').first().click();
  await page.waitForLoadState("networkidle");
};

test.describe("customer-account-signon: login and access", () => {
  // case: SWHJ9-C-2488@v1
  test("[SWHJ9-C-2488] an unauthenticated request for a protected page leads to the sign-in form", async ({ page }) => {
    await protectedUnsigned(page);
  });

  // case: SWHJ9-C-2493@v1
  test("[SWHJ9-C-2493] a user who is not signed in and requests a protected page is shown the login page with the form", async ({ page }) => {
    await protectedUnsigned(page);
    await expect(field(page, "j_password")).toBeVisible();
  });

  // case: SWHJ9-C-2489@v1
  test("[SWHJ9-C-2489] wrong credentials in the login form show the login failure page", async ({ page }) => {
    await wrong(page, "admin");
    await expect(page.getByRole("heading", { name: "Login Error" })).toBeVisible();
    await expect(page.getByText("Please check your Username and Password.")).toBeVisible();
  });

  // case: SWHJ9-C-2494@v1
  test("[SWHJ9-C-2494] credentials that are not accepted show the login failure page", async ({ page }) => {
    await wrong(page, "supplier");
    await expect(page.getByRole("heading", { name: "Login Error" })).toBeVisible();
  });

  // case: SWHJ9-C-2491@v1
  test("[SWHJ9-C-2491] an administrator opens a page reserved for administrators", async ({ page }) => {
    await sessionAs(page, "jps_admin");
    const r = await page.goto("/account/admin/AdminRequestProcessor");
    expect(r?.status()).toBe(200);
    await expect(screen(page)).toBeVisible();
  });

  // case: SWHJ9-C-2492@v1
  test("[SWHJ9-C-2492] a signed-in user who is not an administrator is refused a reserved page", async ({ page }) => {
    const c = await seedCustomer(page);
    await sessionAs(page, c.userId);
    const r = await page.goto("/account/admin/AdminRequestProcessor");
    expect(r?.status()).toBe(403);
  });

  // case: SWHJ9-C-2545@v1
  test("[SWHJ9-C-2545] the supplier logout page shows its title, heading and the link to enter Supplier", async ({ page }) => {
    await sessionAs(page, "supplier");
    await page.goto("/account/supplier/logout");
    await expect(page).toHaveTitle(/Java Pet Store - Supplier Home Page/);
    await expect(page.getByRole("heading", { name: "Java Pet Store - Supplier Home Page" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Click here to enter Supplier" })).toBeVisible();
  });

  // case: SWHJ9-C-2546@v1
  test("[SWHJ9-C-2546] after the logout page the next request for a protected supplier page needs a new sign-in", async ({ page }) => {
    await sessionAs(page, "supplier");
    await page.goto("/account/supplier/logout");
    await page.goto("/account/supplier/home");
    await expect(field(page, "j_username")).toBeVisible();
  });

  // case: SWHJ9-C-2547@v1
  test("[SWHJ9-C-2547] following Click here to enter Supplier requests the supplier start page", async ({ page }) => {
    await sessionAs(page, "supplier");
    await page.goto("/account/supplier/logout");
    const [req] = await Promise.all([
      page.waitForRequest((r) => r.isNavigationRequest() && !/logout/i.test(r.url())),
      page.getByRole("link", { name: "Click here to enter Supplier" }).click(),
    ]);
    expect(new URL(req.url()).pathname).toMatch(/supplier/i);
    await expect(page).not.toHaveURL(/logout/i);
  });

  // case: SWHJ9-C-2548@v1
  test("[SWHJ9-C-2548] a failed login shows the Login Error heading and both messages", async ({ page }) => {
    await wrong(page, "admin");
    await expect(page.getByRole("heading", { name: "Login Error" })).toBeVisible();
    await see(page, "You could not be authenticated with the information provided.", "Please check your Username and Password.");
  });

  // case: SWHJ9-C-2549@v1
  test("[SWHJ9-C-2549] following Return to Sign in Page requests the administrator sign-in entry page", async ({ page }) => {
    await wrong(page, "admin");
    await page.getByRole("link", { name: "Return to Sign in Page" }).click();
    await expect(page).toHaveURL(/admin/);
    await expect(field(page, "j_username")).toBeVisible();
  });

  // case: SWHJ9-C-2550@v1
  test("[SWHJ9-C-2550] the admin login page opens with the User ID and Password fields empty", async ({ page }) => {
    await page.goto("/account/admin/login");
    await expect(field(page, "j_username")).toHaveValue("");
    await expect(field(page, "j_password")).toHaveValue("");
    await expect(field(page, "j_username")).toHaveAttribute("size", "15");
    await expect(field(page, "j_password")).toHaveAttribute("size", "15");
  });

  // case: SWHJ9-C-2551@v1
  test("[SWHJ9-C-2551] the admin login page shows its title, heading and both labels", async ({ page }) => {
    await page.goto("/account/admin/login");
    await expect(page).toHaveTitle(/Admin Login Page/);
    await see(page, "Please sign into Java Pet Store Admin Module", "User ID:", "Password:");
  });

  // case: SWHJ9-C-2552@v1
  test("[SWHJ9-C-2552] pressing the image button submits the entered credentials for sign-in", async ({ page }) => {
    await page.goto("/account/admin/login");
    await field(page, "j_username").fill("someone");
    await field(page, "j_password").fill("something");
    const [req] = await Promise.all([page.waitForRequest((r) => r.method() === "POST"), page.locator('form input[type="image"]').click()]);
    expect(req.postData() ?? "").toContain("someone");
  });

  // case: SWHJ9-C-2734@v1
  test("[SWHJ9-C-2734] the login page posts the credentials with POST to the login check and not in the address", async ({ page }) => {
    await page.goto("/account/supplier/login");
    await expect(page.locator("form")).toHaveAttribute("method", /post/i);
    await field(page, "j_username").fill("someone");
    await field(page, "j_password").fill("secret-value");
    const [req] = await Promise.all([page.waitForRequest((r) => r.method() === "POST"), submitBtn(page).click()]);
    expect(req.url()).toContain("j_security_check");
    expect(req.url()).not.toContain("secret-value");
    expect(req.postData() ?? "").toContain("secret-value");
  });

  // case: SWHJ9-C-2737@v1
  test("[SWHJ9-C-2737] a user created by setup must change the password at the first sign-in", async ({ page }) => {
    const setup = (await (await page.request.post("/api/account/ops/setup.run", { data: {} })).json()).result;
    await page.goto("/account/admin/login");
    await field(page, "j_username").fill("jps_admin");
    await field(page, "j_password").fill(setup.passwords.jps_admin);
    await submitBtn(page).click();
    await expect(page.getByText(/change.*password/i).first()).toBeVisible();
  });

  // case: SWHJ9-C-2776@v1
  test("[SWHJ9-C-2776] the supplier login form shows its title, both labels and an image submit button", async ({ page }) => {
    await page.goto("/account/supplier/login");
    await see(page, "Please sign into Java Pet Store Supplier Module", "User ID:", "Password:");
    await expect(page.locator('form input[type="image"]')).toBeVisible();
  });

  // case: SWHJ9-C-2777@v1
  test("[SWHJ9-C-2777] submitting the supplier login form sends the entered user ID and password to be checked", async ({ page }) => {
    await page.goto("/account/supplier/login");
    await field(page, "j_username").fill("supplier-id");
    await field(page, "j_password").fill("supplier-pw");
    const [req] = await Promise.all([page.waitForRequest((r) => r.method() === "POST"), page.locator('form input[type="image"]').click()]);
    expect(req.postData() ?? "").toContain("supplier-id");
  });

  // case: SWHJ9-C-2778@v1
  test("[SWHJ9-C-2778] the supplier login form opens with both fields empty", async ({ page }) => {
    await page.goto("/account/supplier/login");
    await expect(field(page, "j_username")).toHaveValue("");
    await expect(field(page, "j_password")).toHaveValue("");
    await expect(field(page, "j_username")).toHaveAttribute("size", "15");
    await expect(field(page, "j_password")).toHaveAttribute("size", "15");
  });

  // case: SWHJ9-C-2779@v1
  test("[SWHJ9-C-2779] submitting the supplier login form empty does not sign the visitor in", async ({ page }) => {
    await page.goto("/account/supplier/login");
    await submitBtn(page).click();
    await page.waitForLoadState("networkidle");
    await page.goto("/account/supplier/home");
    await expect(field(page, "j_username")).toBeVisible();
  });
});

test.describe("customer-account-signon: sign-on, sign-up and flow", () => {
  // case: SWHJ9-C-2507@v1
  test("[SWHJ9-C-2507] the duplicate page shows a red heading User Creation Error! and the message", async ({ page }) => {
    await open(page, "en_US", "duplicate");
    const h = page.getByText("User Creation Error!").first();
    await expect(h).toBeVisible();
    const [r, g, b] = await h.evaluate((el) => (getComputedStyle(el).color.match(/\d+/g) ?? ["0", "0", "0"]).slice(0, 3).map(Number));
    expect(r).toBeGreaterThan(g + 40);
    expect(r).toBeGreaterThan(b + 40);
    await see(page, "The User name you have chosen is in use. Please choose another username.");
  });

  // case: SWHJ9-C-2508@v1
  test("[SWHJ9-C-2508] the duplicate page opened directly with an unused user name shows the same heading and message", async ({ page }) => {
    await page.goto(`/account/en_US/duplicate?userName=${uid("free")}`);
    await see(page, "User Creation Error!", "The User name you have chosen is in use. Please choose another username.");
  });

  // case: SWHJ9-C-2539@v1
  test("[SWHJ9-C-2539] a taken user name shows the sign-up page again with a clear message", async ({ page }) => {
    const taken = await seedCustomer(page);
    await open(page, "en_US", "signon");
    await createViaForm(page, taken.userId);
    await expect(userForm(page)).toBeVisible();
    await expect(page.getByText(/in use|taken|already/i).first()).toBeVisible();
  });

  // case: SWHJ9-C-2540@v1
  test("[SWHJ9-C-2540] the entered data stays in the sign-up form after a taken user name", async ({ page }) => {
    const taken = await seedCustomer(page);
    await open(page, "en_US", "signon");
    await createViaForm(page, taken.userId);
    await expect(userForm(page).locator('input[type="text"]').first()).toHaveValue(taken.userId);
    await expect(userForm(page).locator('input[type="password"]').nth(0)).toHaveValue("Pw-123456");
    await expect(userForm(page).locator('input[type="password"]').nth(1)).toHaveValue("Pw-123456");
  });

  // case: SWHJ9-C-2541@v1
  test("[SWHJ9-C-2541] another user name can be submitted from the same page and the account is created without the back button", async ({ page }) => {
    const taken = await seedCustomer(page);
    const free = uid("free");
    await open(page, "en_US", "signon");
    await createViaForm(page, taken.userId);
    await createViaForm(page, free);
    const r = await page.request.post("/api/account/db/rows", { data: { table: "sign_on", where: { user_name: free } } });
    expect((await r.json()).rows).toHaveLength(1);
  });

  // case: SWHJ9-C-2576@v1
  test("[SWHJ9-C-2576] a protected page requested without signing on shows the sign-on page", async ({ page }) => {
    const c = await seedCustomer(page);
    await protectedUnsigned(page);
    await expect(page.locator('form[action*="j_signon_check"]')).toBeVisible();
    await signInOnPage(page, c.userId);
    await expect(page, "the requested address was remembered").toHaveURL(/customer/);
  });

  // case: SWHJ9-C-2577@v1
  test("[SWHJ9-C-2577] a protected page requested after signing on is shown", async ({ page }) => {
    const c = await seedCustomer(page);
    await signOn(page, "en_US", c.userId);
    await page.goto("/account/en_US/customer");
    await expect(screen(page)).toHaveAttribute("data-screen", /customer/i);
  });

  // case: SWHJ9-C-2578@v1
  test("[SWHJ9-C-2578] an address that matches no protected resource is shown without signing on", async ({ page }) => {
    await page.goto("/account/en_US/duplicate");
    await expect(screen(page)).toHaveAttribute("data-screen", /duplicate/i);
  });

  // case: SWHJ9-C-2583@v1
  test("[SWHJ9-C-2583] after signing on from a protected page the user is returned to that page", async ({ page }) => {
    const c = await seedCustomer(page);
    await protectedUnsigned(page);
    await signInOnPage(page, c.userId);
    await expect(page).toHaveURL(/customer/);
  });

  // case: SWHJ9-C-2584@v1
  test("[SWHJ9-C-2584] after signing on from the sign-on page itself the user goes to the home page", async ({ page }) => {
    const c = await seedCustomer(page);
    await signOn(page, "en_US", c.userId);
    await expect(page).not.toHaveURL(/signon|error/);
    await expect(screen(page)).toHaveAttribute("data-screen", /main|home|welcome/i);
  });

  // case: SWHJ9-C-2585@v1
  test("[SWHJ9-C-2585] a failed sign-on redirects to the sign-on error page", async ({ page }) => {
    await signOn(page, "en_US", uid("ghost"), "nope");
    await expect(screen(page)).toHaveAttribute("data-screen", /error/i);
  });

  // case: SWHJ9-C-2598@v1
  test("[SWHJ9-C-2598] creating an account for a sign-on that already has one shows the Duplicate Account screen", async ({ page }) => {
    await show(page, "en_US", "duplicate");
    await titleIs(page, "Duplicate Account");
  });

  // case: SWHJ9-C-2626@v1
  test("[SWHJ9-C-2626] signing off shows the sign-off screen", async ({ page }) => {
    await show(page, "en_US", "signoff");
    await titleIs(page, "Sign Off");
    await page.goto("/account/en_US/customer");
    await expect(field(page, "j_username"), "the user is signed off").toBeVisible();
  });

  // case: SWHJ9-C-2627@v1
  test("[SWHJ9-C-2627] asking to create a user shows the create customer screen", async ({ page }) => {
    await show(page, "en_US", "create");
    await titleIs(page, "Create Customer");
  });

  // case: SWHJ9-C-2628@v1
  test("[SWHJ9-C-2628] a completed customer creation shows the main screen", async ({ page }) => {
    await startCreate(page, "en_US", uid("nw"));
    await completeCreate(page);
    await expect(screen(page)).toHaveAttribute("data-screen", /main/i);
  });

  // case: SWHJ9-C-2629@v1
  test("[SWHJ9-C-2629] asking for customer information shows the customer screen", async ({ page }) => {
    await show(page, "en_US", "customer");
    await titleIs(page, "Customer");
  });

  // case: SWHJ9-C-2630@v1
  test("[SWHJ9-C-2630] submitting an account update shows the Account Updated screen", async ({ page }) => {
    await show(page, "en_US", "edit");
    await submitBtn(page).click();
    await titleIs(page, "Account Updated");
  });

  // case: SWHJ9-C-2631@v1
  test("[SWHJ9-C-2631] a submission with missing form data shows the missing-form-data screen", async ({ page }) => {
    const r = await page.request.post("/account/en_US/customer.do", { form: {} });
    expect(await r.text()).toMatch(/missing/i);
  });

  // case: SWHJ9-C-2632@v1
  test("[SWHJ9-C-2632] a failed sign-in shows the sign-in error screen", async ({ page }) => {
    await show(page, "en_US", "signon-error");
    await expect(screen(page)).toHaveAttribute("data-screen", /error/i);
  });

  // case: SWHJ9-C-2633@v1
  test("[SWHJ9-C-2633] an account created again shows the duplicate account screen", async ({ page }) => {
    await show(page, "en_US", "duplicate");
    await expect(screen(page)).toHaveAttribute("data-screen", /duplicate/i);
  });

  // case: SWHJ9-C-2634@v1
  test("[SWHJ9-C-2634] a general failure during a request shows the error screen", async ({ page }) => {
    await page.goto("/account/en_US/broken.do");
    await expect(screen(page)).toHaveAttribute("data-screen", /error/i);
  });

  // case: SWHJ9-C-2635@v1
  test("[SWHJ9-C-2635] opening the store with no specific screen shows the main screen", async ({ page }) => {
    await page.goto("/account/en_US/");
    await expect(screen(page)).toHaveAttribute("data-screen", /main/i);
  });

  // case: SWHJ9-C-2636@v1
  test("[SWHJ9-C-2636] asking for sign-in shows the sign-in screen", async ({ page }) => {
    await open(page, "en_US", "signon");
    await titleIs(page, "Sign In");
  });

  // case: SWHJ9-C-2637@v1
  test("[SWHJ9-C-2637] wrong credentials show the sign-in error screen", async ({ page }) => {
    await signOn(page, "en_US", uid("ghost"), "nope");
    await expect(screen(page)).toHaveAttribute("data-screen", /error/i);
  });

  // case: SWHJ9-C-2647@v1
  test("[SWHJ9-C-2647] signing out shows the sign-out screen", async ({ page }) => {
    await wafSignIn(page, true);
    await page.goto("/account/waf/signout");
    await titleIs(page, "Sign Off");
    await page.goto("/account/waf/editaccount");
    await expect(field(page, "j_username")).toBeVisible();
  });

  // case: SWHJ9-C-2648@v1
  test("[SWHJ9-C-2648] valid credentials show the sign-in-success screen", async ({ page }) => {
    await wafSignIn(page, true);
    await titleIs(page, "Welcome");
  });

  // case: SWHJ9-C-2649@v1
  test("[SWHJ9-C-2649] wrong credentials show the sign-in-error screen", async ({ page }) => {
    await wafSignIn(page, false);
    await titleIs(page, "Sign In");
    await expect(screen(page)).toHaveAttribute("data-screen", /error/i);
  });

  // case: SWHJ9-C-2756@v1
  test("[SWHJ9-C-2756] a remembered name duke is prefilled, the password is empty and the checkbox is checked", async ({ page }) => {
    await remember(page, "duke");
    await open(page, "en_US", "signon");
    await see(page, "Remember My User Name");
    await expect(field(page, "j_username")).toHaveValue("duke");
    await expect(field(page, "j_password")).toHaveValue("");
    await expect(field(page, "j_username")).toHaveAttribute("size", "15");
    await expect(field(page, "j_remember_username")).toBeChecked();
  });

  // case: SWHJ9-C-2757@v1
  test("[SWHJ9-C-2757] with nothing remembered both fields are empty and the checkbox is unchecked", async ({ page }) => {
    await open(page, "en_US", "signon");
    await see(page, "Remember My User Name");
    await expect(field(page, "j_username")).toHaveValue("");
    await expect(field(page, "j_password")).toHaveValue("");
    await expect(field(page, "j_remember_username")).not.toBeChecked();
  });

  // case: SWHJ9-C-2758@v1
  test("[SWHJ9-C-2758] an empty remembered value leaves both fields empty and the checkbox unchecked", async ({ page }) => {
    await remember(page, "");
    await open(page, "en_US", "signon");
    await expect(field(page, "j_username")).toHaveValue("");
    await expect(field(page, "j_password")).toHaveValue("");
    await expect(field(page, "j_remember_username")).not.toBeChecked();
  });

  // case: SWHJ9-C-2650@v1
  test("[SWHJ9-C-2650] after account creation with the customer page as the stored address the main screen is shown", async ({ page }) => {
    await protectedUnsigned(page);
    await expect(userForm(page)).toBeVisible();
    await userForm(page).locator('input[type="text"]').first().fill(uid("nw"));
    await userForm(page).locator('input[type="password"]').nth(0).fill("Pw-123456");
    await userForm(page).locator('input[type="password"]').nth(1).fill("Pw-123456");
    await userForm(page).locator('[type="submit"]').first().click();
    await completeCreate(page);
    await expect(screen(page)).toHaveAttribute("data-screen", /main/i);
  });

  // case: SWHJ9-C-2651@v1
  test("[SWHJ9-C-2651] after account creation with another stored address the user goes to that address", async ({ page }) => {
    await page.goto("/account/en_US/orderinfo");
    await expect(field(page, "j_username")).toBeVisible();
    await createViaForm(page, uid("nw"));
    await expect(page).toHaveURL(/orderinfo/);
  });

  // case: SWHJ9-C-2652@v1
  test("[SWHJ9-C-2652] after account creation with no stored address the main screen is shown", async ({ page }) => {
    await startCreate(page, "en_US", uid("nw"));
    await completeCreate(page);
    await expect(screen(page)).toHaveAttribute("data-screen", /main/i);
  });

  // case: SWHJ9-C-2704@v1
  test("[SWHJ9-C-2704] submitting the sign-on form sends the credentials to the sign-on check", async ({ page }) => {
    const c = await seedCustomer(page);
    await open(page, "en_US", "signon");
    await field(page, "j_username").fill(c.userId);
    await field(page, "j_password").fill(c.password);
    const [req] = await Promise.all([page.waitForRequest((r) => r.method() === "POST"), page.locator('form[action*="j_signon_check"]').locator('[type="submit"]').first().click()]);
    expect(req.url()).toContain("j_signon_check");
    expect(req.postData() ?? "").toContain(c.userId);
  });

  // case: SWHJ9-C-2707@v1
  test("[SWHJ9-C-2707] submitting the customer form with the create action signs the new customer on", async ({ page }) => {
    await startCreate(page, "en_US", uid("nw"));
    await completeCreate(page);
    await page.goto("/account/en_US/customer");
    await expect(screen(page)).toHaveAttribute("data-screen", /customer/i);
    await expect(field(page, "j_username")).toHaveCount(0);
  });

  // case: SWHJ9-C-2826@v1
  test("[SWHJ9-C-2826] user creation with a stored original address signs the user on and redirects to that address", async ({ page }) => {
    await protectedUnsigned(page);
    await createViaForm(page, uid("nw"));
    await expect(page).toHaveURL(/customer/);
    await expect(screen(page)).toHaveAttribute("data-screen", /customer/i);
    await expect(field(page, "j_username"), "the user is signed on").toHaveCount(0);
  });

  // case: SWHJ9-C-2827@v1
  test("[SWHJ9-C-2827] user creation without a stored address signs the user on and redirects to the home page", async ({ page }) => {
    await open(page, "en_US", "signon");
    await createViaForm(page, uid("nw"));
    await expect(page).not.toHaveURL(/signon|duplicate|error/);
    await expect(screen(page)).toHaveAttribute("data-screen", /main|home|welcome/i);
    await page.goto("/account/en_US/customer");
    await expect(field(page, "j_username"), "the user is signed on").toHaveCount(0);
  });

  // case: SWHJ9-C-2828@v1
  test("[SWHJ9-C-2828] a user name already in use redirects to the user creation error page", async ({ page }) => {
    const taken = await seedCustomer(page);
    await startCreate(page, "en_US", taken.userId);
    await see(page, "User Creation Error!");
  });

  // case: SWHJ9-C-2838@v1
  test("[SWHJ9-C-2838] an unsigned user requesting the order information entry screen is shown the sign-on form", async ({ page }) => {
    await page.goto("/account/en_US/orderinfo");
    await expect(field(page, "j_username")).toBeVisible();
  });

  // case: SWHJ9-C-2839@v1
  test("[SWHJ9-C-2839] a signed-on user without a special role is shown the customer information screen", async ({ page }) => {
    const c = await seedCustomer(page);
    await signOn(page, "en_US", c.userId);
    await page.goto("/account/en_US/customer");
    await expect(screen(page)).toHaveAttribute("data-screen", /customer/i);
  });

  // case: SWHJ9-C-2840@v1
  test("[SWHJ9-C-2840] wrong credentials show the sign-on error page", async ({ page }) => {
    await signOn(page, "en_US", uid("ghost"), "nope");
    await expect(screen(page)).toHaveAttribute("data-screen", /error/i);
  });

  // case: SWHJ9-C-2841@v1
  test("[SWHJ9-C-2841] a user not signed on who requests a protected page is shown the sign-on form screen", async ({ page }) => {
    await page.goto("/account/en_US/customer");
    await expect(screen(page)).toHaveAttribute("data-screen", /signon/i);
  });

  // case: SWHJ9-C-2842@v1
  test("[SWHJ9-C-2842] an en_US user with wrong credentials sees the screen titled Sign On Error", async ({ page }) => {
    await signOn(page, "en_US", uid("ghost"), "nope");
    await titleIs(page, "Sign On Error");
  });

  // case: SWHJ9-C-2843@v1
  test("[SWHJ9-C-2843] complete valid form data posted to /validatenewaccount shows the account-created screen", async ({ page }) => {
    const r = await page.request.post("/account/waf/validatenewaccount", { form: { user_name: uid("wf"), password: "Pw-123456", password_repeat: "Pw-123456" } });
    expect(await r.text()).toContain("Account Created");
  });

  // case: SWHJ9-C-2844@v1
  test("[SWHJ9-C-2844] incomplete form data posted to /validatenewaccount shows the missing-form-data screen", async ({ page }) => {
    const r = await page.request.post("/account/waf/validatenewaccount", { form: { user_name: "" } });
    const body = await r.text();
    expect(body).not.toContain("Account Created");
    expect(body).toMatch(/missing/i);
  });
});
