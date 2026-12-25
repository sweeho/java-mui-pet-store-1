import { expect, test, type Page } from "@playwright/test";
import { field, open, seedAndSignOn, seedCustomer, signOn, startCreate, uid, type Locale } from "./helpers";

// Helpers of the browser specs written from the corrected cases. Pages are at
// /account/{locale}/{page}; the WAF screens are at /account/waf/{path}.

export const opts = (page: Page, name: string) => field(page, name).locator("option");

export async function see(page: Page, ...texts: string[]) {
  for (const t of texts) await expect(page.getByText(t).first(), t).toBeVisible();
}

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
export const titleIs = (page: Page, text: string) => expect(page).toHaveTitle(new RegExp(esc(text)));

/** Types one character too many into the input and checks that only `n` are kept. */
export async function typeLimit(page: Page, name: string, n: number) {
  const f = field(page, name);
  await expect(f).toHaveAttribute("maxlength", String(n));
  await f.fill("");
  await f.pressSequentially("x".repeat(n + 1));
  expect((await f.inputValue()).length).toBe(n);
}

/** Presses the button and reports whether a POST left the page. */
export async function submitPosts(page: Page, button: ReturnType<Page["locator"]>): Promise<boolean> {
  let posted = false;
  page.on("request", (r) => {
    if (r.method() === "POST") posted = true;
  });
  await button.click();
  await page.waitForLoadState("networkidle");
  return posted;
}

export type Kind = "customer" | "edit" | "create" | "signon" | "signon-error" | "signoff" | "duplicate" | "welcome";

/** Brings the browser to the page of that kind, signing on or creating a user where it needs one. */
export async function show(page: Page, locale: Locale, kind: Kind, over: Record<string, unknown> = {}) {
  switch (kind) {
    case "customer":
    case "edit":
    case "welcome":
      await seedAndSignOn(page, locale, over);
      await open(page, locale, kind);
      break;
    case "create":
      await startCreate(page, locale, uid("nw"));
      break;
    case "signon":
      await open(page, locale, "signon");
      break;
    case "signon-error":
      await signOn(page, locale, uid("ghost"), "nope");
      break;
    case "signoff":
      await seedAndSignOn(page, locale, over);
      await page.goto(`/account/${locale}/signoff.do`);
      break;
    case "duplicate": {
      const c = await seedCustomer(page);
      await startCreate(page, locale, c.userId);
      break;
    }
  }
}

export { field, open, seedAndSignOn, seedCustomer, signOn, startCreate, uid };
export type { Locale };

/** Signs in through the WAF sign-in screen; the credentials are a seeded customer's, or wrong ones. */
export async function wafSignIn(page: Page, good: boolean) {
  const c = await seedCustomer(page);
  await page.goto("/account/waf/signin");
  await field(page, "j_username").fill(good ? c.userId : uid("ghost"));
  await field(page, "j_password").fill(good ? c.password : "nope");
  await page.locator('form [type="submit"], form input[type="image"]').first().click();
}

export const submitBtn = (page: Page) => page.locator('form [type="submit"], form input[type="image"]').last();

/** Makes the browser's session that of a user (admin, supplier or any seeded customer). */
export async function sessionAs(page: Page, user: string) {
  const r = await page.request.post("/api/account/ops/session.signInAs", { data: { user } });
  expect(r.status()).toBe(200);
}

/** Sets the remember-me cookie before the sign-on page is opened. */
export async function remember(page: Page, value: string) {
  const url = test.info().project.use.baseURL as string;
  await page.context().addCookies([{ name: "bp_signon", value, url }]);
}

export async function rgb(locator: ReturnType<Page["locator"]>): Promise<[number, number, number]> {
  const c = await locator.first().evaluate((el) => getComputedStyle(el).color);
  const m = c.match(/\d+(\.\d+)?/g) ?? ["0", "0", "0"];
  return [Number(m[0]), Number(m[1]), Number(m[2])];
}
export const isRed = async (l: ReturnType<Page["locator"]>) => {
  const [r, g, b] = await rgb(l);
  return r > g + 40 && r > b + 40;
};
export const isGreen = async (l: ReturnType<Page["locator"]>) => {
  const [r, g, b] = await rgb(l);
  return g > r + 20 && g > b + 20;
};

/** Fills the create-customer form's submit: presses its last submit button. */
export async function completeCreate(page: Page) {
  await submitBtn(page).click();
  await page.waitForLoadState("networkidle");
}

export async function customerOf(page: Page, userId: string) {
  const r = await page.request.post("/api/account/ops/customer.get", { data: { userId } });
  return (await r.json()).result;
}

/**
 * The italic state of the content that follows an anchor element. `skipItalicExplanation` treats the
 * first italic element after the anchor as the explanation that may be italic, and looks only at the
 * content after it. Returns the texts of following elements that are italic, and how many were checked.
 */
export async function italicAfter(anchor: ReturnType<Page["locator"]>, skipItalicExplanation: boolean) {
  return anchor.first().evaluate((a, skip) => {
    const root = a.closest('[data-testid="screen"]') ?? document.body;
    const italic = (el: Element) => getComputedStyle(el).fontStyle !== "normal";
    const hasOwnText = (el: Element) => Array.from(el.childNodes).some((n) => n.nodeType === 3 && (n.textContent ?? "").trim() !== "");
    const following = Array.from(root.querySelectorAll("*")).filter(
      (el) => !a.contains(el) && !el.contains(a) && (a.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0 && (hasOwnText(el) || el.tagName === "INPUT" || el.tagName === "BUTTON"),
    );
    let checked = following;
    if (skip) {
      const expl = following.find(italic);
      if (expl) checked = following.filter((el) => !expl.contains(el) && (expl.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0);
    }
    return { checked: checked.length, italic: checked.filter(italic).map((el) => (el.textContent ?? "").trim().slice(0, 40)) };
  }, skipItalicExplanation);
}
