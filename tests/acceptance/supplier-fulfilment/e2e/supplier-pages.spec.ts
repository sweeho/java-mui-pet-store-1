import { expect, test, type Page } from "@playwright/test";

// Generated from the approved cases of supplier-fulfilment; each test cites its case below.

const asAdmin = (page: Page) => page.request.post("/api/supplier/session", { data: { role: "administrator" } });
const id = (p: string) => `${p}${Date.now().toString(36)}`.slice(0, 10);

test.describe("supplier-fulfilment: supplier pages", () => {




  // case: SWHJ9-C-0849@v1
  test("[SWHJ9-C-0849] the supplier home page has its title and heading", async ({ page, request }) => {
    await asAdmin(page);
    await page.goto("/supplier/home");
    await expect(page).toHaveTitle(/Java Pet Store - Supplier Home Page/);
    await expect(page.getByRole("heading", { name: "Java Pet Store - Supplier Home Page" })).toBeVisible();
    await expect(page.getByText(/Back Ordered/)).toBeVisible();
  });



});
