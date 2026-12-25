import { expect, test } from "@playwright/test";
import { XSL, reset } from "./harness";
import { call } from "./cases-helpers";

test.beforeEach(async ({ request }) => reset(request));

const items = [{ categoryId: "DOGS", productId: "K9-BD-01", quantity: 2, unitPrice: 1500 }];
const fmt = async (request: Parameters<typeof call>[0], sheet: string, locale: string, orderId: string, status = "APPROVED") => {
  const r = await call(request, "format", {
    stylesheet: `${XSL}${sheet}.xsl`,
    locale,
    document: { orderId, status, lineItems: items },
  });
  expect(r.error, `${sheet} ${locale} renders`).toBeUndefined();
  return String(r.result);
};

test.describe("notifications: order approval notice", () => {
  // case: SWHJ9-C-3945@v1
  test("[SWHJ9-C-3945] an approved order reads 'has been approved!' then 'We will now fulfill your order.'", async ({ request }) => {
    const h = await fmt(request, "OrderApproval", "en_US", "1001", "APPROVED");
    expect(h).toContain("Java Pet Store: Order 1001");
    expect(h).toContain("Your order 1001 has been");
    expect(h).toContain("approved!");
    expect(h).toContain("We will now fulfill your order.");
    expect(h.indexOf("approved!")).toBeLessThan(h.indexOf("We will now fulfill your order."));
  });

  // case: SWHJ9-C-3946@v1
  test("[SWHJ9-C-3946] a denied order reads 'has been denied unfortunately.' then 'Sorry we could not place your order.'", async ({ request }) => {
    const h = await fmt(request, "OrderApproval", "en_US", "1001", "DENIED");
    expect(h).toContain("Your order 1001 has been");
    expect(h).toContain("denied unfortunately.");
    expect(h).toContain("Sorry we could not place your order.");
    expect(h.indexOf("denied unfortunately.")).toBeLessThan(h.indexOf("Sorry we could not place your order."));
  });

  // case: SWHJ9-C-3947@v1
  test("[SWHJ9-C-3947] any other status shows the complete sentence and no approved or denied text", async ({ request }) => {
    const h = await fmt(request, "OrderApproval", "en_US", "1001", "PENDING");
    expect(h).toContain("The status of your order 1001 is PENDING.");
    expect(h).not.toContain("approved!");
    expect(h).not.toContain("denied unfortunately.");
    expect(h).not.toContain("We will now fulfill your order.");
    expect(h).not.toContain("Sorry we could not place your order.");
  });

  // case: SWHJ9-C-3948@v1
  test("[SWHJ9-C-3948] the en_US notice ends 'Thanks for shopping with us.'", async ({ request }) => {
    const h = await fmt(request, "OrderApproval", "en_US", "1001");
    expect(h).toContain("Thanks for shopping with us.");
    expect(h).not.toContain("Thank you for shopping with us.");
  });
});

test.describe("notifications: order-completed and partial-shipment notices in Japanese and Chinese", () => {
  // case: SWHJ9-C-4013@v1
  test("[SWHJ9-C-4013] the Japanese order-completed notice has Japanese title and headers and price ￥1,500", async ({ request }) => {
    const h = await fmt(request, "CompletedOrder", "ja_JP", "1001");
    expect(h).toContain("Java ペット屋さん: 注文完了 1001");
    for (const t of ["カテゴリ", "商品#", "品数", "単価", "￥1,500"]) expect(h).toContain(t);
  });

  // case: SWHJ9-C-4676@v1
  test("[SWHJ9-C-4676] the Chinese order-completed notice has Chinese title and headers and price 1,500.00", async ({ request }) => {
    const h = await fmt(request, "CompletedOrder", "zh_CN", "1001");
    expect(h).toContain("Java 宠物店：订单完成1001");
    for (const t of ["类别", "产品#", "数量", "单价"]) expect(h).toContain(t);
    expect(h).toMatch(/[^\d,.\s>]\s?1,500\.00/);
    expect(h).not.toContain("カテゴリ");
    expect(h).not.toContain("Unit Price");
  });

  // case: SWHJ9-C-4014@v1
  test("[SWHJ9-C-4014] the Japanese partial shipment notice has Japanese title and headers and price ￥1,500", async ({ request }) => {
    const h = await fmt(request, "PartialInvoice", "ja_JP", "1001");
    expect(h).toContain("Java ペット屋さん: 発送");
    for (const t of ["カテゴリ", "商品#", "匹数", "単価", "￥1,500"]) expect(h).toContain(t);
  });

  // case: SWHJ9-C-4678@v1
  test("[SWHJ9-C-4678] the Chinese partial shipment notice has Chinese title, sentence and headers and price 1,500.00", async ({ request }) => {
    const h = await fmt(request, "PartialInvoice", "zh_CN", "1001");
    expect(h).toContain("Java 宠物店：已发送定单1001");
    expect(h).toContain("定单1001的部分商品已经运出");
    for (const t of ["类别", "产品#", "数量", "单价"]) expect(h).toContain(t);
    expect(h).toMatch(/[^\d,.\s>]\s?1,500\.00/);
    expect(h).not.toContain("カテゴリ");
    expect(h).not.toContain("Unit Price");
  });
});
