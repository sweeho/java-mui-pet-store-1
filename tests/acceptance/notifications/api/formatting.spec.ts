import { expect, test } from "@playwright/test";
import { ITEMS, XSL, fails, res, reset } from "./harness";

const doc = { orderId: "42", status: "APPROVED", lineItems: ITEMS };
const fmt = (request: Parameters<typeof res>[0], sheet: string, locale: string | null, d = doc, extra = {}) =>
  res(request, "format", { stylesheet: `${XSL}${sheet}.xsl`, locale, document: d, ...extra }) as Promise<string>;

test.beforeEach(async ({ request }) => reset(request));

test.describe("notifications: mail content formatting", () => {









});

test.describe("notifications: notice screens", () => {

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


});
