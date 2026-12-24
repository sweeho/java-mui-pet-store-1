import { expect, test } from "@playwright/test";
import { CART, CONTACT, failure, res, run, screen, signIn } from "./harness";

// Written from the approved cases of checkout-and-payment; each test cites its case above it.

const card = { cardNumber: "1234-2334", cardType: "Duke Express", expiryDate: "10/2001" };
const place = (over: Record<string, unknown> = {}) => ({
  userId: "bob",
  locale: "en_US",
  billTo: CONTACT,
  shipTo: { ...CONTACT, familyName: "Ship" },
  creditCard: card,
  cart: CART,
  ...over,
});

test.describe("checkout-and-payment: screens", () => {
  const STD = ["banner", "topIndex", "body", "footer", "annotationPanel"];
  const check = async (request: Parameters<typeof screen>[0], name: string, title: string) => {
    const s = await screen(request, name);
    expect(s.title).toBe(title);
    expect(s.parts).toEqual(expect.arrayContaining(STD));
  };

  // case: SWHJ9-C-1100@v1
  test("[SWHJ9-C-1100] CHECK_OUT has the title Check Out and the standard parts", async ({ request }) => {
    await check(request, "CHECK_OUT", "Check Out");
  });

  // case: SWHJ9-C-1101@v1
  test("[SWHJ9-C-1101] PLACE_ORDER has the title Enter Your Information and the standard parts", async ({ request }) => {
    await check(request, "PLACE_ORDER", "Enter Your Information");
  });

  // case: SWHJ9-C-1103@v1
  test("[SWHJ9-C-1103] ENTER_SHIPPING_INFORMATION has the title Enter Shipping Information and the standard parts", async ({ request }) => {
    await check(request, "ENTER_SHIPPING_INFORMATION", "Enter Shipping Information");
  });

  // case: SWHJ9-C-1104@v1
  test("[SWHJ9-C-1104] VALIDATE_BILLING_INFORMATION has the title Confirm Shipping Data and the standard parts", async ({ request }) => {
    await check(request, "VALIDATE_BILLING_INFORMATION", "Confirm Shipping Data");
  });

  // case: SWHJ9-C-1105@v1
  test("[SWHJ9-C-1105] COMMIT_ORDER has the title Order Shipped and the standard parts", async ({ request }) => {
    await check(request, "COMMIT_ORDER", "Order Shipped");
  });

  // case: SWHJ9-C-1106@v1
  test("[SWHJ9-C-1106] MISSING_FORM_DATA has the title Missing Form Data and the standard parts", async ({ request }) => {
    await check(request, "MISSING_FORM_DATA", "Missing Form Data");
  });

  // case: SWHJ9-C-1102@v1
  test("[SWHJ9-C-1102] ENTER_ACCOUNT_INFORMATION is titled Enter Account Information with no footer and no route to it", async ({ request }) => {
    const s = await screen(request, "ENTER_ACCOUNT_INFORMATION");
    expect(s.title).toBe("Enter Account Information");
    expect(s.parts).toEqual(expect.arrayContaining(["banner", "topIndex", "body", "annotationPanel"]));
    expect(s.parts).not.toContain("footer");
    await signIn(request);
    for (const path of ["validateshippinginformation", "validatebillinginformation", "entershippingaddress", "placeorder", "commitorder", "checkout"]) {
      for (const result of [1, 2, 3]) {
        const r = await request.get(`/api/checkout/flow/${path}`, { params: { result: String(result) } });
        if (r.status() === 200) expect((await r.json()).screen, `${path}?result=${result}`).not.toBe("ENTER_ACCOUNT_INFORMATION");
      }
    }
  });

  // case: SWHJ9-C-1093@v1
  test("[SWHJ9-C-1093] order_complete is titled per locale and composed of banner, sidebar, body, footer and mylist", async ({ request }) => {
    for (const [locale, title] of [["en_US", "Order Placed"], ["ja_JP", "Order Placed"], ["zh_CN", "订购完成"]]) {
      const s = await screen(request, "order_complete", locale);
      expect(s.title, locale).toBe(title);
      expect(s.parts, locale).toEqual(expect.arrayContaining(["banner", "sidebar", "body", "footer", "mylist"]));
    }
  });

  // case: SWHJ9-C-1094@v1
  test("[SWHJ9-C-1094] enter_order_information is titled per locale and composed of banner, sidebar, body and footer", async ({ request }) => {
    for (const [locale, title] of [["en_US", "Enter Order Information"], ["ja_JP", "Enter Order Information"], ["zh_CN", "输入订购信息"]]) {
      const s = await screen(request, "enter_order_information", locale);
      expect(s.title, locale).toBe(title);
      expect(s.parts, locale).toEqual(expect.arrayContaining(["banner", "sidebar", "body", "footer"]));
    }
  });

  // case: SWHJ9-C-1095@v1
  test("[SWHJ9-C-1095] cart_empty_order_error is titled per locale and composed of banner, sidebar, body and footer", async ({ request }) => {
    for (const [locale, title] of [["en_US", "Cart Empty Error"], ["ja_JP", "Cart Empty Error"], ["zh_CN", "错误：购物筐为空"]]) {
      const s = await screen(request, "cart_empty_order_error", locale);
      expect(s.title, locale).toBe(title);
      expect(s.parts, locale).toEqual(expect.arrayContaining(["banner", "sidebar", "body", "footer"]));
    }
  });
});

test.describe("checkout-and-payment: request flow", () => {
  const unauth = async (request: Parameters<typeof signIn>[0], path: string) =>
    (await request.get(`/api/checkout/flow/${path}`)).status();
  const flow = async (request: Parameters<typeof signIn>[0], path: string, result: number) => {
    const r = await request.get(`/api/checkout/flow/${path}`, { params: { result: String(result) } });
    expect(r.status()).toBe(200);
    return (await r.json()).screen as string;
  };

  // case: SWHJ9-C-1096@v1
  test("[SWHJ9-C-1096] /validateshippinginformation needs sign-in; result 1 shows VALIDATE_BILLING_INFORMATION, 2 MISSING_FORM_DATA", async ({ playwright, baseURL }) => {
    const anon = await playwright.request.newContext({ baseURL });
    expect(await unauth(anon, "validateshippinginformation")).toBe(401);
    const signed = await playwright.request.newContext({ baseURL });
    await signIn(signed);
    expect(await flow(signed, "validateshippinginformation", 1)).toBe("VALIDATE_BILLING_INFORMATION");
    expect(await flow(signed, "validateshippinginformation", 2)).toBe("MISSING_FORM_DATA");
  });

  // case: SWHJ9-C-1097@v1
  test("[SWHJ9-C-1097] /validatebillinginformation needs sign-in; results 1, 2, 3 lead to ENTER_SHIPPING_INFORMATION, VALIDATE_BILLING_INFORMATION, MISSING_FORM_DATA", async ({ playwright, baseURL }) => {
    const anon = await playwright.request.newContext({ baseURL });
    expect(await unauth(anon, "validatebillinginformation")).toBe(401);
    const signed = await playwright.request.newContext({ baseURL });
    await signIn(signed);
    expect(await flow(signed, "validatebillinginformation", 1)).toBe("ENTER_SHIPPING_INFORMATION");
    expect(await flow(signed, "validatebillinginformation", 2)).toBe("VALIDATE_BILLING_INFORMATION");
    expect(await flow(signed, "validatebillinginformation", 3)).toBe("MISSING_FORM_DATA");
  });

  // case: SWHJ9-C-1098@v1
  test("[SWHJ9-C-1098] /entershippingaddress needs sign-in; result 1 leads to ENTER_SHIPPING_INFORMATION, 2 to MISSING_FORM_DATA", async ({ playwright, baseURL }) => {
    const anon = await playwright.request.newContext({ baseURL });
    expect(await unauth(anon, "entershippingaddress")).toBe(401);
    const signed = await playwright.request.newContext({ baseURL });
    await signIn(signed);
    expect(await flow(signed, "entershippingaddress", 1)).toBe("ENTER_SHIPPING_INFORMATION");
    expect(await flow(signed, "entershippingaddress", 2)).toBe("MISSING_FORM_DATA");
  });

  // case: SWHJ9-C-1099@v1
  test("[SWHJ9-C-1099] /placeorder and /commitorder need sign-in; /checkout shows CHECK_OUT without it", async ({ playwright, baseURL }) => {
    const anon = await playwright.request.newContext({ baseURL });
    expect(await unauth(anon, "placeorder")).toBe(401);
    expect(await unauth(anon, "commitorder")).toBe(401);
    const open = await anon.get("/api/checkout/flow/checkout");
    expect(open.status()).toBe(200);
    expect((await open.json()).screen).toBe("CHECK_OUT");
    const signed = await playwright.request.newContext({ baseURL });
    await signIn(signed);
    expect(await flow(signed, "placeorder", 1)).toBe("PLACE_ORDER");
    expect(await flow(signed, "commitorder", 1)).toBe("COMMIT_ORDER");
  });
});

test.describe("checkout-and-payment: placing an order", () => {
  // case: SWHJ9-C-1176@v1
  test("[SWHJ9-C-1176] after the event is handled the event response is placed in the request for the order page", async ({ request }) => {
    const r = await res(request, "order.handleEvent", place());
    const resp = r.requestAttributes.orderresponse;
    expect(resp.email).toBe("ann@example.com");
    expect(resp.orderId).toBeTruthy();
  });

  // case: SWHJ9-C-1195@v1
  test("[SWHJ9-C-1195] placing an order takes the order id from the unique id generator (1001), refuses an empty cart and numbers line items from 0", async ({ request }) => {
    const r = await res(request, "order.place", place());
    expect(r.idGeneratorArg).toBe(1001);
    expect(String(r.response.orderId)).toBe(String(r.purchaseOrder.orderId));
    expect(r.purchaseOrder.lineItems.map((l: { lineNumber: string }) => l.lineNumber)).toEqual(["0", "1"]);
    expect(r.purchaseOrder.lineItems[0]).toMatchObject({ itemId: "EST-1", quantity: 2, unitCost: 10.5 });
    expect(r.purchaseOrder.totalPrice).toBeCloseTo(24.25, 2);

    const empty = await failure(request, "order.place", place({ cart: [] }));
    expect(empty.error).toBe("Shopping cart is empty");

    const lost = await run(request, "order.place", place({ inject: { fail: "lookup" } }));
    expect(lost.errorType).toBe("NullPointerException");
    expect((lost.stderr ?? []).length).toBeGreaterThan(0);
  });

  // case: SWHJ9-C-1196@v1
  test("[SWHJ9-C-1196] the purchase order carries user, bill-to email, today's date and the order parts; XML is sent, the cart emptied and the response returned even on failure", async ({ request }) => {
    const r = await res(request, "order.place", place());
    const po = r.purchaseOrder;
    expect(po.userId).toBe("bob");
    expect(po.emailId).toBe("ann@example.com");
    expect(po.orderDate).toContain(new Date().toISOString().slice(0, 10));
    expect(po.locale).toBe("en_US");
    expect(po.shippingInfo.familyName).toBe("Ship");
    expect(po.billingInfo.familyName).toBe("Lee");
    expect(po.creditCard).toMatchObject(card);
    expect(r.sentXml).toHaveLength(1);
    expect(r.sentXml[0]).toContain(String(po.orderId));
    expect(r.cartEmptied).toBe(true);
    expect(r.response).toMatchObject({ email: "ann@example.com" });

    for (const fail of ["lookup", "xml"]) {
      const f = await run(request, "order.place", place({ inject: { fail } }));
      expect((f.stderr ?? []).length, fail).toBeGreaterThan(0);
      expect(f.result?.cartEmptied, fail).toBe(true);
      expect(f.result?.response?.email, fail).toBe("ann@example.com");
    }
    const c = await run(request, "order.place", place({ inject: { fail: "create" } }));
    expect(c.stderr ?? []).toEqual([]);
    expect(c.result?.cartEmptied).toBe(true);
    expect(c.result?.response?.email).toBe("ann@example.com");
  });
});
