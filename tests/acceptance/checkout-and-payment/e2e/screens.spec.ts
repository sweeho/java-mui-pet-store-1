import { expect, test, type APIRequestContext } from "@playwright/test";
import { actor, contactParams, screen, uid } from "../api/harness";

// Written from the approved cases of checkout-and-payment; each test cites its case above it.

const flowTitle = async (request: APIRequestContext, path: string, params?: Record<string, string>) => {
  const r = params
    ? await request.post(`/api/checkout/flow/${path}`, { form: params })
    : await request.get(`/api/checkout/flow/${path}`);
  expect(r.status(), path).toBe(200);
  return (await screen(request, (await r.json()).screen)).title;
};
const norm = (s: string) => s.toLowerCase().replace(/[^a-z]/g, "");
const holds = async (request: APIRequestContext, name: string, title: string, parts: string[], absent: string[] = []) => {
  const s = await screen(request, name);
  expect(s.title).toBe(title);
  const have = s.parts.map(norm);
  for (const p of parts) expect(have, p).toContain(norm(p));
  for (const p of absent) expect(have, p).not.toContain(norm(p));
};
const STD = ["banner", "top index", "body", "footer", "developer annotation panel"];

test.describe("checkout-and-payment: checkout screens", () => {
  // case: SWHJ9-C-3516@v1
  test("[SWHJ9-C-3516] a visitor who is not signed in opens /checkout and sees the Check Out page", async ({ playwright, baseURL }) => {
    const anon = await playwright.request.newContext({ baseURL });
    expect(await flowTitle(anon, "checkout")).toBe("Check Out");
  });

  // case: SWHJ9-C-3519@v1
  test("[SWHJ9-C-3519] a signed-in customer opens /placeorder and sees Enter Your Information", async ({ playwright, baseURL }) => {
    expect(await flowTitle(await actor(playwright, baseURL, uid("u")), "placeorder")).toBe("Enter Your Information");
  });

  // case: SWHJ9-C-3511@v1
  test("[SWHJ9-C-3511] shipping information with a required field empty shows Missing Form Data", async ({ playwright, baseURL }) => {
    const u = await actor(playwright, baseURL, uid("u"));
    const params = { ...contactParams("_a"), ...contactParams("_b", { city: "" }) };
    expect(await flowTitle(u, "validateshippinginformation", params)).toBe("Missing Form Data");
  });

  // case: SWHJ9-C-3513@v1
  test("[SWHJ9-C-3513] billing information with a required field empty shows Missing Form Data", async ({ playwright, baseURL }) => {
    const u = await actor(playwright, baseURL, uid("u"));
    const params = { ...contactParams("_a", { city: "" }), ...contactParams("_b") };
    expect(await flowTitle(u, "validatebillinginformation", params)).toBe("Missing Form Data");
  });

  // case: SWHJ9-C-3515@v1
  test("[SWHJ9-C-3515] a shipping address with a required field empty shows Missing Form Data", async ({ playwright, baseURL }) => {
    const u = await actor(playwright, baseURL, uid("u"));
    const params = { ...contactParams("_b", { address_1: "" }) };
    expect(await flowTitle(u, "entershippingaddress", params)).toBe("Missing Form Data");
  });

  // case: SWHJ9-C-3520@v1
  test("[SWHJ9-C-3520] the Check Out page holds banner, top index, body, footer and the developer annotation panel", async ({ request }) => {
    await holds(request, "CHECK_OUT", "Check Out", STD);
  });

  // case: SWHJ9-C-3521@v1
  test("[SWHJ9-C-3521] the Enter Your Information page holds banner, top index, body, footer and the annotation panel", async ({ request }) => {
    await holds(request, "PLACE_ORDER", "Enter Your Information", STD);
  });

  // case: SWHJ9-C-3522@v1
  test("[SWHJ9-C-3522] the Enter Account Information page has banner, top index, body and annotation panel but no footer", async ({ request }) => {
    await holds(request, "ENTER_ACCOUNT_INFORMATION", "Enter Account Information", ["banner", "top index", "body", "developer annotation panel"], ["footer"]);
  });

  // case: SWHJ9-C-3524@v1
  test("[SWHJ9-C-3524] the Enter Shipping Information page holds banner, top index, body, footer and the annotation panel", async ({ request }) => {
    await holds(request, "ENTER_SHIPPING_INFORMATION", "Enter Shipping Information", STD);
  });

  // case: SWHJ9-C-3525@v1
  test("[SWHJ9-C-3525] the Confirm Shipping Data page holds banner, top index, body, footer and the annotation panel", async ({ request }) => {
    await holds(request, "VALIDATE_BILLING_INFORMATION", "Confirm Shipping Data", STD);
  });

  // case: SWHJ9-C-3526@v1
  test("[SWHJ9-C-3526] the Order Shipped page holds banner, top index, body, footer and the annotation panel", async ({ request }) => {
    await holds(request, "COMMIT_ORDER", "Order Shipped", STD);
  });

  // case: SWHJ9-C-3527@v1
  test("[SWHJ9-C-3527] the Missing Form Data page holds banner, top index, body, footer and the annotation panel", async ({ request }) => {
    await holds(request, "MISSING_FORM_DATA", "Missing Form Data", STD);
  });
});
