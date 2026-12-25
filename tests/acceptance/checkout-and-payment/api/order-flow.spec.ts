import { expect, test } from "@playwright/test";
import { CART, CONTACT, actor, contactParams, failure, res, rows, run, signIn, uid } from "./harness";

// Written from the approved cases of checkout-and-payment; each test cites its case above it.

const CARD = { cardNumber: "1234-2334", cardType: "Duke Express", expiryDate: "10/2001" };
const SHIP = { ...CONTACT, familyName: "Ship" };
const noCrash = (b: { errorType?: string }) => expect(b.errorType ?? "").not.toMatch(/NullPointer/);

test.describe("checkout-and-payment: contact and card needed to create an order", () => {
  const orders = async (request: Parameters<typeof res>[0]) => (await rows(request, "purchase_order")).length;

  // case: SWHJ9-C-3467@v1
  test("[SWHJ9-C-3467] an order with bill-to, ship-to and a card is created holding all three", async ({ request }) => {
    await signIn(request);
    const o = await res(request, "order.create", { billTo: CONTACT, shipTo: SHIP, creditCard: CARD });
    expect(o.billTo).toMatchObject({ familyName: "Lee" });
    expect(o.shipTo).toMatchObject({ familyName: "Ship" });
    expect(o.creditCard).toMatchObject({ cardType: "Duke Express", expiryDate: "10/2001" });
  });

  // case: SWHJ9-C-3468@v1
  test("[SWHJ9-C-3468] an order without a credit card is not created and the customer is told the card is missing", async ({ request }) => {
    await signIn(request);
    const before = await orders(request);
    const b = await failure(request, "order.create", { billTo: CONTACT, shipTo: SHIP });
    expect(b.error).toMatch(/credit card/i);
    expect(await orders(request)).toBe(before);
  });

  // case: SWHJ9-C-3469@v1
  test("[SWHJ9-C-3469] an order without ship-to is not created and the customer is told ship-to is missing", async ({ request }) => {
    await signIn(request);
    const before = await orders(request);
    const b = await failure(request, "order.create", { billTo: CONTACT, creditCard: CARD });
    expect(b.error).toMatch(/ship.?to/i);
    expect(await orders(request)).toBe(before);
  });
});

test.describe("checkout-and-payment: missing contact data at sign-up", () => {
  const signUp = (request: Parameters<typeof run>[0], params: Record<string, string>) =>
    run(request, "signUp.submit", { params });
  const base = contactParams("");

  // case: SWHJ9-C-3493@v1
  test("[SWHJ9-C-3493] a sign-up without last name reports Missing Address Data with Last Name, creates no account and signs nobody on", async ({ request }) => {
    const b = await signUp(request, contactParams("", { family_name: "" }));
    expect(b.error).toContain("Missing Address Data");
    expect(b.error).toContain("Last Name");
    expect(b.result?.created).toBeFalsy();
    expect(b.result?.signedOn).toBeFalsy();
    expect((await request.get("/api/checkout/flow/placeorder")).status()).toBe(401);
  });

  // case: SWHJ9-C-3494@v1
  test("[SWHJ9-C-3494] a sign-up without the card values at all reports them missing and does not crash", async ({ request }) => {
    const b = await signUp(request, base);
    noCrash(b);
    expect(b.error ?? "").toMatch(/card/i);
  });

  // case: SWHJ9-C-3495@v1
  test("[SWHJ9-C-3495] a sign-up with all required fields builds contact info with its address", async ({ request }) => {
    const b = await signUp(request, base);
    expect(b.error ?? "").not.toContain("Missing Address Data");
    expect(b.result.contactInfo).toMatchObject({ familyName: "Lee", givenName: "Ann" });
    expect(b.result.contactInfo.address).toMatchObject({ city: "Oslo" });
  });
});

test.describe("checkout-and-payment: missing shipper and receiver data", () => {
  const submit = (request: Parameters<typeof run>[0], a: Record<string, string>, b: Record<string, string>) =>
    run(request, "order.submit", { params: { ...a, ...b } });

  // case: SWHJ9-C-3500@v1
  test("[SWHJ9-C-3500] a missing shipper city and receiver postal code place no order and are reported together", async ({ request }) => {
    const b = await submit(request, contactParams("_a", { city: undefined }), contactParams("_b", { postal_code: undefined }));
    expect(b.error).toContain("Missing Address Data");
    expect(b.error).toMatch(/city/i);
    expect(b.error).toMatch(/postal/i);
    expect(b.result?.orderId).toBeUndefined();
  });

  // case: SWHJ9-C-3501@v1
  test("[SWHJ9-C-3501] a submission without the receiver telephone reports it missing and does not crash", async ({ request }) => {
    const b = await submit(request, contactParams("_a"), contactParams("_b", { telephone_number: undefined }));
    noCrash(b);
    expect(b.error).toMatch(/telephone/i);
  });

  // case: SWHJ9-C-3502@v1
  test("[SWHJ9-C-3502] complete shipper and receiver fields build the contact info with its address and the order proceeds", async ({ request }) => {
    const b = await submit(request, contactParams("_a"), contactParams("_b"));
    expect(b.error).toBeUndefined();
    expect(b.result.shipper).toMatchObject({ familyName: "Lee" });
    expect(b.result.shipper.address).toMatchObject({ city: "Oslo" });
    expect(b.result.receiver.address).toMatchObject({ city: "Oslo" });
  });
});

test.describe("checkout-and-payment: building an order from the form", () => {
  const build = (request: Parameters<typeof run>[0], params: Record<string, string>) =>
    run(request, "order.build", { params });

  // case: SWHJ9-C-3589@v1
  test("[SWHJ9-C-3589] a complete form builds an order with shipper, receiver and the fixed card", async ({ request }) => {
    const b = await build(request, { ...contactParams("_a"), ...contactParams("_b", { family_name: "Ship" }) });
    expect(b.error).toBeUndefined();
    expect(b.result.shipper).toMatchObject({ familyName: "Lee" });
    expect(b.result.receiver).toMatchObject({ familyName: "Ship" });
    expect(b.result.creditCard).toMatchObject({ cardNumber: "1234-2334", cardType: "Duke Express", expiryDate: "10/2001" });
  });

  // case: SWHJ9-C-3590@v1
  test("[SWHJ9-C-3590] a missing billing city and shipping telephone place no order and are reported together", async ({ request }) => {
    const b = await build(request, { ...contactParams("_a", { city: undefined }), ...contactParams("_b", { telephone_number: undefined }) });
    expect(b.error).toMatch(/city/i);
    expect(b.error).toMatch(/telephone/i);
    expect(b.result?.orderId).toBeUndefined();
  });

  // case: SWHJ9-C-3591@v1
  test("[SWHJ9-C-3591] a form with no shipping values at all places no order, reports them missing and does not crash", async ({ request }) => {
    const b = await build(request, contactParams("_a"));
    noCrash(b);
    expect(b.error).toMatch(/city/i);
    expect(b.error).toMatch(/telephone/i);
    expect(b.error).toMatch(/postal/i);
    expect(b.result?.orderId).toBeUndefined();
  });
});

test.describe("checkout-and-payment: placing an order", () => {
  const place = (request: Parameters<typeof run>[0], over: Record<string, unknown> = {}) =>
    run(request, "order.place", { billTo: CONTACT, shipTo: SHIP, creditCard: CARD, ...over });
  const cartOf = async (request: Parameters<typeof res>[0]) => (await (await request.get("/api/checkout/session")).json()).cart;

  // case: SWHJ9-C-3592@v1
  test("[SWHJ9-C-3592] an order of two cart items has line items numbered 0 and 1 and a total of cost times quantity", async ({ request }) => {
    await signIn(request);
    const b = await place(request);
    expect(b.error).toBeUndefined();
    const numbers = b.result.lineItems.map((li: Record<string, unknown>) => Object.values(li).map(String));
    expect(numbers[0]).toContain("0");
    expect(numbers[1]).toContain("1");
    const expected = CART.reduce((t, i) => t + i.unitCost * i.quantity, 0);
    expect(Number(b.result.total)).toBeCloseTo(expected, 5);
  });

  // case: SWHJ9-C-3593@v1
  test("[SWHJ9-C-3593] an order with an empty cart is rejected with Shopping cart is empty", async ({ request }) => {
    await signIn(request, { cart: [] });
    const b = await failure(request, "order.place", { billTo: CONTACT, shipTo: SHIP, creditCard: CARD });
    expect(b.error).toContain("Shopping cart is empty");
  });

  // case: SWHJ9-C-3594@v1
  test("[SWHJ9-C-3594] an unreachable order id service gives a clear error, is logged and nothing is processed", async ({ request }) => {
    await signIn(request);
    const before = (await rows(request, "purchase_order")).length;
    const b = await failure(request, "order.place", { billTo: CONTACT, shipTo: SHIP, creditCard: CARD, inject: { fail: "lookup" } });
    expect(b.error).toBeTruthy();
    expect((b.stderr ?? []).length).toBeGreaterThan(0);
    expect((await rows(request, "purchase_order")).length).toBe(before);
  });

  // case: SWHJ9-C-3595@v1
  test("[SWHJ9-C-3595] an accepted order empties the cart and answers with the bill-to email and the order id", async ({ request }) => {
    await signIn(request);
    const b = await place(request);
    expect(b.error).toBeUndefined();
    expect(b.result.email).toBe(CONTACT.email);
    expect(b.result.orderId).toBeTruthy();
    expect(await cartOf(request)).toHaveLength(0);
  });

  // case: SWHJ9-C-3596@v1
  test("[SWHJ9-C-3596] an order whose purchase order cannot be created tells the customer, keeps the cart and logs the failure", async ({ request }) => {
    await signIn(request);
    const b = await failure(request, "order.place", { billTo: CONTACT, shipTo: SHIP, creditCard: CARD, inject: { fail: "create" } });
    expect(b.error).toBeTruthy();
    expect(await cartOf(request)).toHaveLength(CART.length);
    expect((b.stderr ?? []).length).toBeGreaterThan(0);
  });

  // case: SWHJ9-C-3597@v1
  test("[SWHJ9-C-3597] an order whose XML cannot be sent tells the customer, keeps the cart and logs the failure", async ({ request }) => {
    await signIn(request);
    const b = await failure(request, "order.place", { billTo: CONTACT, shipTo: SHIP, creditCard: CARD, inject: { fail: "xml" } });
    expect(b.error).toBeTruthy();
    expect(await cartOf(request)).toHaveLength(CART.length);
    expect((b.stderr ?? []).length).toBeGreaterThan(0);
  });
});

test.describe("checkout-and-payment: sign-in at checkout steps", () => {
  const anonymous = async (playwright: Parameters<typeof actor>[0], baseURL: string | undefined, path: string) =>
    await (await playwright.request.newContext({ baseURL })).get(`/api/checkout/flow/${path}`);

  // case: SWHJ9-C-3510@v1
  test("[SWHJ9-C-3510] a visitor not signed in cannot open /validateshippinginformation", async ({ playwright, baseURL }) => {
    expect((await anonymous(playwright, baseURL, "validateshippinginformation")).status()).toBe(401);
  });

  // case: SWHJ9-C-3512@v1
  test("[SWHJ9-C-3512] a visitor not signed in cannot open /validatebillinginformation", async ({ playwright, baseURL }) => {
    expect((await anonymous(playwright, baseURL, "validatebillinginformation")).status()).toBe(401);
  });

  // case: SWHJ9-C-3514@v1
  test("[SWHJ9-C-3514] a visitor not signed in cannot open /entershippingaddress", async ({ playwright, baseURL }) => {
    expect((await anonymous(playwright, baseURL, "entershippingaddress")).status()).toBe(401);
  });

  // case: SWHJ9-C-3517@v1
  test("[SWHJ9-C-3517] a visitor not signed in cannot open /placeorder", async ({ playwright, baseURL }) => {
    expect((await anonymous(playwright, baseURL, "placeorder")).status()).toBe(401);
  });

  // case: SWHJ9-C-3518@v1
  test("[SWHJ9-C-3518] a visitor not signed in cannot open /commitorder and no order is committed", async ({ playwright, baseURL, request }) => {
    const before = (await rows(request, "purchase_order")).length;
    expect((await anonymous(playwright, baseURL, "commitorder")).status()).toBe(401);
    expect((await rows(request, "purchase_order")).length).toBe(before);
  });

  // case: SWHJ9-C-3523@v1
  test("[SWHJ9-C-3523] no address of the application opens the Enter Account Information page on its own", async ({ playwright, baseURL }) => {
    for (const p of ["enteraccountinformation", "enter_account_information", "enteraccount", "enteraccountinfo", "enter-account-information"]) {
      const r = await anonymous(playwright, baseURL, p);
      const screen = r.status() === 200 ? (await r.json()).screen : null;
      expect(screen, p).not.toBe("ENTER_ACCOUNT_INFORMATION");
    }
    const user = await actor(playwright, baseURL, uid("u"));
    for (const p of ["enteraccountinformation", "enter_account_information", "enteraccount", "enteraccountinfo", "enter-account-information"]) {
      const r = await user.get(`/api/checkout/flow/${p}`);
      const screen = r.status() === 200 ? (await r.json()).screen : null;
      expect(screen, p).not.toBe("ENTER_ACCOUNT_INFORMATION");
    }
  });
});
