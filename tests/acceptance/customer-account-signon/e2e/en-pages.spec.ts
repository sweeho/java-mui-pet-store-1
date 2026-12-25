import { expect, test } from "@playwright/test";
import { field, open, screen, seedAndSignOn, seedCustomer, signOn, startCreate, uid } from "./helpers";

// Written from the approved cases of customer-account-signon (English pages); each test cites its
// case above it. Pages: /account/en_US/{customer,edit,create,signon,signon-error,signoff,duplicate}.

const opt = (page: import("@playwright/test").Page, name: string) => field(page, name).locator("option");

test.describe("customer-account-signon: English pages", () => {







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






});
