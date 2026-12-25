import { expect, test } from "@playwright/test";
import { field, screen } from "./helpers";

// Written from the approved cases of customer-account-signon (admin and supplier container login
// pages); each test cites its case above it. Pages: /account/admin/{login,error,logout},
// /account/supplier/{login,error,logout}; the protected admin entry point is
// /account/admin/AdminRequestProcessor (anonymous requests get the login page); the login form posts
// j_security_check with j_username and j_password.

test.describe("customer-account-signon: admin and supplier login pages", () => {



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





});
