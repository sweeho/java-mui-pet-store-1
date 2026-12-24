import { expect, test } from "@playwright/test";
import { ITEMS, XSL, fails, res, reset } from "./harness";

const doc = { orderId: "42", status: "APPROVED", lineItems: ITEMS };
const fmt = (request: Parameters<typeof res>[0], sheet: string, locale: string | null, d = doc, extra = {}) =>
  res(request, "format", { stylesheet: `${XSL}${sheet}.xsl`, locale, document: d, ...extra }) as Promise<string>;

test.beforeEach(async ({ request }) => reset(request));

test.describe("notifications: mail content formatting", () => {
  // case: SWHJ9-C-0699@v1
  test("[SWHJ9-C-0699] an order document is formatted with its style sheet", async ({ request }) => {
    const html = await fmt(request, "CompletedOrder", "en_US");
    expect(html).toContain("Java Pet Store: Order Completed 42");
  });

  // case: SWHJ9-C-0700@v1
  test("[SWHJ9-C-0700] no style sheet for the locale fails with 'No style sheet found for locale: '", async ({ request }) => {
    const e = await fails(request, "format", { stylesheet: "/no/such/sheet.xsl", locale: "en_US", document: doc });
    expect(e.error).toContain("No style sheet found for locale: en_US");
    expect(e.errorType).toBe("FormatterException");
  });

  // case: SWHJ9-C-0733@v1
  test("[SWHJ9-C-0733] a non-null locale is inserted before the extension", async ({ request }) => {
    expect(await res(request, "stylesheet.path", { path: `${XSL}OrderApproval.xsl`, locale: "ja_JP" })).toBe(`${XSL}OrderApproval_ja_JP.xsl`);
    expect(await res(request, "stylesheet.path", { path: "/a/sheet", locale: "ja_JP" })).toBe("/a/sheet_ja_JP");
  });

  // case: SWHJ9-C-0734@v1
  test("[SWHJ9-C-0734] a null locale uses the default style sheet", async ({ request }) => {
    expect(await res(request, "stylesheet.path", { path: `${XSL}OrderApproval.xsl`, locale: null })).toBe(`${XSL}OrderApproval.xsl`);
    const html = await fmt(request, "OrderApproval", null);
    expect(html).toContain("Java Pet Store: Order 42");
  });

  // case: SWHJ9-C-0735@v1
  test("[SWHJ9-C-0735] the document is requested as a stream source and formatted once", async ({ request }) => {
    const r = await res(request, "format", { stylesheet: `${XSL}CompletedOrder.xsl`, locale: "en_US", document: doc, as: "stream", times: 2 });
    expect(r.content).toContain("Java Pet Store: Order Completed 42");
    expect(r.transformations).toBe(1);
  });

  // case: SWHJ9-C-0736@v1
  test("[SWHJ9-C-0736] the document is requested as a string and a failure is wrapped in an XML document exception", async ({ request }) => {
    const s = await res(request, "format", { stylesheet: `${XSL}CompletedOrder.xsl`, locale: "en_US", document: doc, as: "string", times: 2 });
    expect(s.content).toContain("Java Pet Store: Order Completed 42");
    expect(s.transformations).toBe(1);
    const e = await fails(request, "format", { stylesheet: `${XSL}CompletedOrder.xsl`, locale: "en_US", as: "string" });
    expect(e.errorType).toBe("XMLDocumentException");
  });

  // case: SWHJ9-C-0772@v1
  test("[SWHJ9-C-0772] formatting twice with one formatter clears the previous state", async ({ request }) => {
    const r = await res(request, "formatTwice", {
      stylesheet: `${XSL}CompletedOrder.xsl`,
      locale: "en_US",
      documents: [{ orderId: "1", lineItems: ITEMS }, { orderId: "2", lineItems: [] }],
    });
    expect(r[0]).toContain("Order Completed 1");
    expect(r[1]).toContain("Order Completed 2");
    expect(r[1]).not.toContain("Order Completed 1");
    expect(r[1]).not.toContain("K9-BD-01");
  });

  // case: SWHJ9-C-0753@v1
  test("[SWHJ9-C-0753] an invoice is formatted with PartialInvoice.xsl", async ({ request }) => {
    const html = await fmt(request, "PartialInvoice", "en_US");
    expect(html).toContain("Java Pet Store: Shipped Order 42");
    expect(html).toContain("K9-BD-01");
  });

  // case: SWHJ9-C-0757@v1
  test("[SWHJ9-C-0757] approval content comes from OrderApproval.xsl", async ({ request }) => {
    const html = await fmt(request, "OrderApproval", "en_US");
    expect(html).toContain("Java Pet Store: Order 42");
    expect(html).toContain("approved!");
  });

  // case: SWHJ9-C-0761@v1
  test("[SWHJ9-C-0761] completed order content comes from CompletedOrder.xsl", async ({ request }) => {
    const html = await fmt(request, "CompletedOrder", "en_US");
    expect(html).toContain("Your entire order was:");
  });
});

test.describe("notifications: notice screens", () => {
  // case: SWHJ9-C-0719@v1
  test("[SWHJ9-C-0719] order approval notice (en_US) for approved and denied orders", async ({ request }) => {
    const ok = await fmt(request, "OrderApproval", "en_US");
    expect(ok).toContain("Java Pet Store: Order 42");
    expect(ok).toContain("Thank you for placing an order with Java Pet Store 1.3.2");
    expect(ok).toContain("Your order 42 has been");
    expect(ok).toContain("approved!");
    expect(ok).toContain("We will now fulfill your order.");
    expect(ok).toContain("Thanks for shopping with us.");
    const no = await fmt(request, "OrderApproval", "en_US", { ...doc, status: "DENIED" });
    expect(no).toContain("denied unfortunately.");
    expect(no).toContain("Sorry we could not place your order.");
  });

  // case: SWHJ9-C-0720@v1
  test("[SWHJ9-C-0720] order approval notice for ja_JP", async ({ request }) => {
    const ok = await fmt(request, "OrderApproval", "ja_JP");
    expect(ok).toContain("Java ペット屋さん: 注文確認");
    expect(ok).toContain("承りました!");
    expect(ok).toContain("発送の手配をいたします。");
    const no = await fmt(request, "OrderApproval", "ja_JP", { ...doc, status: "DENIED" });
    expect(no).toContain("受け取れません。");
    expect(no).toContain("大変申し訳ございませんが、ご注文を受け付けることができませんでした。");
  });

  // case: SWHJ9-C-0721@v1
  test("[SWHJ9-C-0721] order completed notice (en_US)", async ({ request }) => {
    const h = await fmt(request, "CompletedOrder", "en_US");
    expect(h).toContain("Java Pet Store: Order Completed 42");
    expect(h).toContain("Your entire order 42 has been shipped and now your order is completed.");
    for (const t of ["Category", "Product #", "Quantity", "Unit Price", "DOGS", "K9-BD-01", "$18.50", "$1,234.56"]) expect(h).toContain(t);
  });

  // case: SWHJ9-C-0722@v1
  test("[SWHJ9-C-0722] partial shipment notice (en_US)", async ({ request }) => {
    const h = await fmt(request, "PartialInvoice", "en_US");
    expect(h).toContain("Java Pet Store: Shipped Order 42");
    expect(h).toContain("This part of your order 42 has been shipped");
    expect(h).toContain("The contents of this shipment are:");
    for (const t of ["Category", "Product #", "Quantity", "Unit Price", "FL-DSH-01", "$1,234.56"]) expect(h).toContain(t);
  });

  // case: SWHJ9-C-0775@v1
  test("[SWHJ9-C-0775] order completed notice for ja_JP", async ({ request }) => {
    const h = await fmt(request, "CompletedOrder", "ja_JP");
    expect(h).toContain("Java ペット屋さん: 注文完了 42");
    for (const t of ["カテゴリ", "商品#", "品数", "単価", "￥1,235"]) expect(h).toContain(t);
  });

  // case: SWHJ9-C-0776@v1
  test("[SWHJ9-C-0776] partial shipment notice for ja_JP", async ({ request }) => {
    const h = await fmt(request, "PartialInvoice", "ja_JP");
    expect(h).toContain("Java ペット屋さん: 発送");
    for (const t of ["カテゴリ", "商品#", "匹数", "単価", "￥1,235"]) expect(h).toContain(t);
  });
});
