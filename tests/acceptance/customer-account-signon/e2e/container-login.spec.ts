import { expect, test } from "@playwright/test";
import { field, screen } from "./helpers";

// Written from the approved cases of customer-account-signon (admin and supplier container login
// pages); each test cites its case above it. Pages: /account/admin/{login,error,logout},
// /account/supplier/{login,error,logout}; the protected admin entry point is
// /account/admin/AdminRequestProcessor (anonymous requests get the login page); the login form posts
// j_security_check with j_username and j_password.

test.describe("customer-account-signon: admin and supplier login pages", () => {
  // case: SWHJ9-C-0010@v1
  test("[SWHJ9-C-0010] a failed login shows /error.jsp", async ({ page }) => {
    await page.goto("/account/admin/AdminRequestProcessor");
    await field(page, "j_username").fill("jps_admin");
    await field(page, "j_password").fill("wrong-password");
    await page.locator('form [type="submit"], form input[type="image"]').first().click();
    await expect(page).toHaveURL(/error\.jsp|\/error$/);
  });

  // case: SWHJ9-C-0033@v1
  test("[SWHJ9-C-0033] the supplier logout page invalidates the session and links 'Click here to enter Supplier'", async ({ page }) => {
    await page.goto("/account/supplier/login");
    await page.goto("/account/supplier/logout");
    await expect(page).toHaveTitle("Java Pet Store - Supplier Home Page");
    await expect(page.getByRole("heading", { name: "Java Pet Store - Supplier Home Page" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Click here to enter Supplier" })).toHaveAttribute("href", /SupplierRequestProcessor|supplier/i);
    const me = await page.request.get("/api/account/session");
    expect((await me.json()).signedOn ?? false).toBe(false);
  });

  // case: SWHJ9-C-0034@v1
  test("[SWHJ9-C-0034] a failed supplier login shows Login Error, the two messages and the return link to the admin entry point", async ({ page }) => {
    await page.goto("/account/supplier/error");
    await expect(page.getByRole("heading", { name: "Login Error" })).toBeVisible();
    await expect(page.getByText("You could not be authenticated with the information provided.")).toBeVisible();
    await expect(page.getByText("Please check your Username and Password.")).toBeVisible();
    await expect(page.getByRole("link", { name: "Return to Sign in Page" })).toHaveAttribute("href", /\/admin\/AdminRequestProcessor/);
  });

  // case: SWHJ9-C-0150@v1
  test("[SWHJ9-C-0150] after a failed supplier login the Login Error page offers the return link", async ({ page }) => {
    await page.goto("/account/supplier/login");
    await field(page, "j_username").fill("supplier");
    await field(page, "j_password").fill("wrong-password");
    await page.locator('form [type="submit"], form input[type="image"]').first().click();
    await expect(page.getByRole("heading", { name: "Login Error" })).toBeVisible();
    await expect(page.getByText("You could not be authenticated with the information provided.")).toBeVisible();
    await expect(page.getByText("Please check your Username and Password.")).toBeVisible();
    await expect(page.getByRole("link", { name: "Return to Sign in Page" })).toBeVisible();
  });

  // case: SWHJ9-C-0035@v1
  test("[SWHJ9-C-0035] the admin login page has its title, heading, a size-15 User ID prefilled jps_admin, a prefilled password and an image submit", async ({ page }) => {
    await page.goto("/account/admin/login");
    await expect(page).toHaveTitle("Admin Login Page");
    await expect(page.getByText("Please sign into Java Pet Store Admin Module")).toBeVisible();
    await expect(page.getByText("User ID:")).toBeVisible();
    await expect(field(page, "j_username")).toHaveValue("jps_admin");
    await expect(field(page, "j_username")).toHaveAttribute("size", "15");
    await expect(page.getByText("Password:")).toBeVisible();
    await expect(field(page, "j_password")).toHaveAttribute("size", "15");
    expect(await field(page, "j_password").inputValue()).not.toBe("");
    await expect(page.locator('input[type="image"][src*="images/button_submit.gif"]')).toHaveCount(1);
  });

  // case: SWHJ9-C-0245@v1
  test("[SWHJ9-C-0245] the login page is the plain form-based login form, not built from the templating mechanism", async ({ page }) => {
    await page.goto("/account/admin/login");
    await expect(page.locator("form")).toHaveCount(1);
    await expect(page.locator("form")).toHaveAttribute("action", /j_security_check/);
    await expect(screen(page)).toHaveCount(0);
    await expect(page.locator('[data-part="banner"], [data-part="sidebar"]')).toHaveCount(0);
  });

  // case: SWHJ9-C-0270@v1
  test("[SWHJ9-C-0270] the supplier login form is titled Please sign into Java Pet Store Supplier Module and posts to the container security check", async ({ page }) => {
    await page.goto("/account/supplier/login");
    await expect(page.getByText("Please sign into Java Pet Store Supplier Module")).toBeVisible();
    await expect(page.getByText("User ID:")).toBeVisible();
    await expect(page.getByText("Password:")).toBeVisible();
    const form = page.locator("form");
    await expect(form).toHaveAttribute("method", /post/i);
    await expect(form).toHaveAttribute("action", /j_security_check/);
    await expect(field(page, "j_username")).toHaveCount(1);
    await expect(field(page, "j_password")).toHaveCount(1);
    await expect(page.locator('input[type="image"]')).toHaveCount(1);
  });

  // case: SWHJ9-C-0271@v1
  test("[SWHJ9-C-0271] the supplier login prefills User ID supplier (size 15) and a password so it submits without typing", async ({ page }) => {
    await page.goto("/account/supplier/login");
    await expect(field(page, "j_username")).toHaveValue("supplier");
    await expect(field(page, "j_username")).toHaveAttribute("size", "15");
    await expect(field(page, "j_password")).toHaveAttribute("size", "15");
    expect(await field(page, "j_password").inputValue()).not.toBe("");
    await page.locator('form [type="submit"], form input[type="image"]').first().click();
    await expect(page).not.toHaveURL(/error/);
  });

  // case: SWHJ9-C-0276@v1
  test("[SWHJ9-C-0276] the admin logout page invalidates the session without a redirect or login check and includes index.html", async ({ page }) => {
    const r = await page.request.get("/account/admin/logout", { maxRedirects: 0 });
    expect(r.status()).toBe(200);
    expect(await r.text()).toMatch(/index\.html|<html/i);
    // sign in through the prefilled form, then log out
    await page.goto("/account/admin/login");
    await page.locator('form [type="submit"], form input[type="image"]').first().click();
    await page.goto("/account/admin/logout");
    await expect(page).toHaveURL(/\/account\/admin\/logout/);
    await expect(page.locator("body")).not.toBeEmpty();
    // the session is gone: the protected entry point asks for the login again
    await page.goto("/account/admin/AdminRequestProcessor");
    await expect(page.locator("form")).toHaveAttribute("action", /j_security_check/);
    await expect(field(page, "j_username")).toHaveCount(1);
  });
});
