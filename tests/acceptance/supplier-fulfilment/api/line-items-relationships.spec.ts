import { expect, test } from "@playwright/test";
import { fails, insert, poXml, res, rows, run } from "./harness";

// Generated from the approved cases of supplier-fulfilment; each test cites its case below.

const ids = (p: string) => `${p}-${Date.now().toString(36)}${Math.floor(Math.random() * 1e4)}`;

test.describe("supplier-fulfilment: line item XML and relationship table", () => {

  // case: SWHJ9-C-0963@v1
  test("[SWHJ9-C-0963] the line item XML namespace", async ({ request }) => {    expect((await res(request, "line-item-xml/constants")).namespace).toBe("http://blueprints.j2ee.sun.com/TPALineItem");
  });

  // case: SWHJ9-C-0964@v1
  test("[SWHJ9-C-0964] the line item prefix is tpali", async ({ request }) => {    expect((await res(request, "line-item-xml/constants")).prefix).toBe("tpali");
  });

  // case: SWHJ9-C-0965@v1
  test("[SWHJ9-C-0965] the line item element name is the prefix, a colon and LineItem", async ({ request }) => {
    const r = await res(request, "line-item-xml/build", { categoryId: "C", productId: "P", itemId: "I", lineNo: 1, quantity: 2, unitPrice: 10 });
    expect(r.elementName).toBe("tpali:LineItem");
  });

  // case: SWHJ9-C-0966@v1
  test("[SWHJ9-C-0966] line item attributes are categoryId, productId, itemId, lineNo, quantity and unitPrice", async ({ request }) => {
    const r = await res(request, "line-item-xml/build", { categoryId: "C", productId: "P", itemId: "I", lineNo: 1, quantity: 2, unitPrice: 10 });
    expect(r.attributes).toEqual(["categoryId", "productId", "itemId", "lineNo", "quantity", "unitPrice"]);
  });

  // case: SWHJ9-C-1048@v1
  test("[SWHJ9-C-1048] adding a line item creates a tpali:LineItem element with six attributes", async ({ request }) => {
    const r = await res(request, "line-item-xml/build", { categoryId: "C", productId: "P", itemId: "I", lineNo: 1, quantity: 2, unitPrice: 10 });
    expect(r.xml).toMatch(/<tpali:LineItem[^>]*xmlns:tpali="http:\/\/blueprints\.j2ee\.sun\.com\/TPALineItem"/);
    expect(r.xml).toContain('quantity="2"');
    expect(r.xml).toContain('unitPrice="10.0"');
    expect(r.xml).toContain('categoryId="C"');
    expect(r.xml).toContain('productId="P"');
    expect(r.xml).toContain('itemId="I"');
    expect(r.xml).toContain('lineNo="1"');
  });

});
