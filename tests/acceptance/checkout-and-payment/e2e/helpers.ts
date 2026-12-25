import { expect, type Locator, type Page } from "@playwright/test";
import { CART, CONTACT } from "../api/harness";

export type Locale = "en_US" | "ja_JP" | "zh_CN";

export const signIn = async (page: Page, locale: Locale, extra: Record<string, unknown> = {}) => {
  const r = await page.request.post("/api/checkout/session", {
    data: { userId: "bob", locale, contact: CONTACT, cart: CART, ...extra },
  });
  expect(r.status()).toBe(200);
};
/** Signs in and opens a checkout page: enter-order-information (billing and shipping) or order-information (card). */
export const open = async (page: Page, locale: Locale, extra: Record<string, unknown> = {}, path = "enter-order-information") => {
  await signIn(page, locale, extra);
  await page.goto(`/checkout/${locale}/${path}`);
};
export const withState = (state: string, country?: string) => ({
  contact: { ...CONTACT, address: { ...CONTACT.address, state, ...(country ? { country } : {}) } },
});
export const section = (page: Page, title: string | RegExp): Locator =>
  page.getByRole("group", { name: title }).or(page.getByRole("region", { name: title }));
export const field = (sec: Locator, name: string) => sec.locator(`[name^="${name}"]`).first();
export const options = (sel: Locator) => sel.locator("option").allTextContents();
export const optionValues = (sel: Locator) =>
  sel.locator("option").evaluateAll((os) => os.map((o) => (o as HTMLOptionElement).value));
export const selectedText = (sel: Locator) =>
  sel.evaluate((s) => (s as HTMLSelectElement).options[(s as HTMLSelectElement).selectedIndex]?.text ?? "");
export const fits = (input: Locator) => input.evaluate((e) => e.scrollWidth <= e.clientWidth);
export const typeInto = async (input: Locator, text: string) => {
  await input.fill("");
  await input.pressSequentially(text);
};

/** Records alerts (dismissed) and POST requests from now on. */
export const watch = (page: Page) => {
  const dialogs: string[] = [];
  const posts: string[] = [];
  page.on("dialog", (d) => {
    dialogs.push(d.message());
    void d.dismiss();
  });
  page.on("request", (r) => {
    if (r.method() === "POST" && !r.url().includes("/api/")) posts.push(r.url());
  });
  return { dialogs, posts };
};
export const submitButton = (page: Page) => page.locator('input[type="submit"], button[type="submit"], input[type="image"]').first();
/** Submits the page's form natively, so client-side checks do not stop it. */
export const forceSubmit = async (page: Page) => {
  await page.evaluate(() => HTMLFormElement.prototype.submit.call(document.forms[0]));
  await page.waitForLoadState("load");
};
