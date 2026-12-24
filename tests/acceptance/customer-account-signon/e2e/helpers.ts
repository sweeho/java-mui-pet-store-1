import { expect, type Page } from "@playwright/test";

// Helpers shared by the customer-account-signon browser specs. Pages are at
// /account/{locale}/{page}; form fields keep the legacy names: given_name_a, family_name_a,
// address_1_a, address_2_a, city_a, state_a, zipcode_a, country_a, telephone_a, email_a,
// credit_card_number, credit_card_type, expiry_month, expiry_year, language, favorite_category,
// mylist_on, banners_on, action; sign-on form j_username, j_password, j_remember_username; the
// new-customer form on the sign-on page user_name, password (posted to createuser.do).
// `customer.createFull { userId, password?, contactInfo?, creditCard?, profileInfo? }` seeds a
// customer, account and profile through POST /api/account/ops/customer.createFull.

export type Locale = "en_US" | "ja_JP" | "zh_CN";

export const uid = (p: string) => `${p}${Date.now().toString(36)}${Math.floor(Math.random() * 1e4)}`;
export const screen = (page: Page) => page.getByTestId("screen");
export const open = (page: Page, locale: Locale, p: string) => page.goto(`/account/${locale}/${p}`);
export const field = (page: Page, name: string) => page.locator(`[name="${name}"]`);

export async function seedCustomer(page: Page, over: Record<string, unknown> = {}) {
  const userId = uid("cust");
  const password = "pw";
  const r = await page.request.post("/api/account/ops/customer.createFull", { data: { userId, password, ...over } });
  expect(r.status()).toBe(200);
  const b = await r.json();
  expect(b.error).toBeUndefined();
  return { userId, password };
}

export async function signOn(page: Page, locale: Locale, userId: string, password = "pw", remember = false) {
  await open(page, locale, "signon");
  await field(page, "j_username").fill(userId);
  await field(page, "j_password").fill(password);
  if (remember) await field(page, "j_remember_username").check();
  await page.locator('form[action*="j_signon_check"]').locator('[type="submit"]').first().click();
}

/** Starts the new-customer flow from the sign-on page and lands on the create form. */
export async function startCreate(page: Page, locale: Locale, userName: string) {
  await open(page, locale, "signon");
  const form = page.locator('form[action*="createuser"]');
  await form.locator('[name="user_name"]').fill(userName);
  await form.locator('[name="password"]').fill("pw");
  await form.locator('[type="submit"]').first().click();
}

export async function seedAndSignOn(page: Page, locale: Locale, over: Record<string, unknown> = {}) {
  const c = await seedCustomer(page, over);
  await signOn(page, locale, c.userId, c.password);
  return c;
}
