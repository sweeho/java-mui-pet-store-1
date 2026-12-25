import { expect, test } from "@playwright/test";
import { INVOICE_NS, LI_NS, PO_PUBLIC_ID, approvalXml, failure, invoiceXml, poXml, res } from "./harness";

// Written from the approved cases of order-processing; each test cites its case above it.

const APPROVAL_PUBLIC_ID = "-//Sun Microsystems, Inc. - J2EE Blueprints Group//DTD Order Approval 1.0//EN";
const li = (extra = "") =>
  `<tpali:LineItem xmlns:tpali="${LI_NS}" categoryId="C" productId="P" itemId="I1" lineNo="1" quantity="2" unitPrice="1.5"${extra}/>`;
const valid = (request: Parameters<typeof res>[0], kind: string, xml: string) => res(request, "xml.validate", { kind, xml });
const LINE_ITEM = ["CategoryId", "ProductId", "ItemId", "LineNum", "Quantity", "UnitPrice"];
const lineItemDoc = (names: string[]) => `<LineItem>${names.map((n) => `<${n}>x</${n}>`).join("")}</LineItem>`;

test.describe("order-processing: document schemas", () => {
  // case: SWHJ9-C-1205@v1
  test("[SWHJ9-C-1205] a third-party line item needs categoryId, productId, itemId, lineNo, quantity and unitPrice", async ({ request }) => {
    expect((await valid(request, "tpaLineItem", li())).valid).toBe(true);
    for (const attr of ["categoryId", "productId", "itemId", "lineNo", "quantity", "unitPrice"]) {
      const xml = li().replace(new RegExp(` ${attr}="[^"]*"`), "");
      expect((await valid(request, "tpaLineItem", xml)).valid, `without ${attr}`).toBe(false);
    }
    expect((await valid(request, "tpaLineItem", li().replace('quantity="2"', 'quantity="0"'))).valid, "quantity must be positive").toBe(false);
    expect((await valid(request, "tpaLineItem", li().replace('lineNo="1"', 'lineNo="-1"'))).valid, "lineNo non-negative").toBe(false);
    expect((await valid(request, "tpaLineItem", li().replace('unitPrice="1.5"', 'unitPrice="-0.1"'))).valid, "unitPrice minimum 0.0").toBe(false);
  });

  // case: SWHJ9-C-1242@v1
  test("[SWHJ9-C-1242] an order line item document has exactly CategoryId, ProductId, ItemId, LineNum, Quantity, UnitPrice in order", async ({ request }) => {
    expect((await valid(request, "orderLineItem", lineItemDoc(LINE_ITEM))).valid).toBe(true);
    expect((await valid(request, "orderLineItem", lineItemDoc([...LINE_ITEM].reverse()))).valid).toBe(false);
    expect((await valid(request, "orderLineItem", lineItemDoc([...LINE_ITEM, "Extra"]))).valid).toBe(false);
    expect((await valid(request, "orderLineItem", lineItemDoc(LINE_ITEM.slice(1)))).valid).toBe(false);
  });

  // case: SWHJ9-C-1245@v1
  test("[SWHJ9-C-1245] the 1.0 line item has the six elements in order, all text", async ({ request }) => {
    expect((await valid(request, "lineItem10", lineItemDoc(LINE_ITEM))).valid).toBe(true);
    expect((await valid(request, "lineItem10", lineItemDoc(["ItemId", ...LINE_ITEM.filter((n) => n !== "ItemId")]))).valid).toBe(false);
  });

  // case: SWHJ9-C-1246@v1
  test("[SWHJ9-C-1246] an order approval is OrderApproval with one or more Order of OrderId and OrderStatus", async ({ request }) => {
    expect((await valid(request, "orderApproval", approvalXml([{ id: "1", status: "APPROVED" }, { id: "2", status: "DENIED" }]))).valid).toBe(true);
    expect((await valid(request, "orderApproval", approvalXml([]))).valid, "one or more").toBe(false);
    expect((await valid(request, "orderApproval", `<OrderApproval><Order><OrderStatus>X</OrderStatus><OrderId>1</OrderId></Order></OrderApproval>`)).valid).toBe(false);
  });

  // case: SWHJ9-C-1247@v1
  test("[SWHJ9-C-1247] the legacy invoice has locale default en_US and children in order", async ({ request }) => {
    const body = `<OrderId>1</OrderId><UserId>u</UserId><OrderDate>2026-01-01</OrderDate><ShippingDate>2026-01-02</ShippingDate>${lineItemDoc(LINE_ITEM)}`;
    const r = await valid(request, "legacyInvoice", `<Invoice>${body}</Invoice>`);
    expect(r.valid).toBe(true);
    expect(r.locale).toBe("en_US");
    expect((await valid(request, "legacyInvoice", `<Invoice locale="ja_JP">${body}</Invoice>`)).locale).toBe("ja_JP");
    expect((await valid(request, "legacyInvoice", `<Invoice><UserId>u</UserId><OrderId>1</OrderId>${body.slice(body.indexOf("<OrderDate>"))}</Invoice>`)).valid).toBe(false);
    expect((await valid(request, "legacyInvoice", `<Invoice><OrderId>1</OrderId><UserId>u</UserId><OrderDate>d</OrderDate><ShippingDate>d</ShippingDate></Invoice>`)).valid, "one or more LineItem").toBe(false);
  });

  // case: SWHJ9-C-1379@v1
  test("[SWHJ9-C-1379] a third-party invoice has root Invoice in the TPAInvoice namespace", async ({ request }) => {
    const r = await valid(request, "tpaInvoice", invoiceXml("1", [{ itemId: "A", quantity: 1 }]));
    expect(r.valid).toBe(true);
    expect(r.namespace).toBe(INVOICE_NS);
    expect((await valid(request, "tpaInvoice", invoiceXml("1", [{ itemId: "A", quantity: 1 }]).replaceAll(INVOICE_NS, "urn:other"))).valid).toBe(false);
    expect((await valid(request, "tpaInvoice", invoiceXml("1", [{ itemId: "A", quantity: 1 }]).replace("<tpai:UserId>u1</tpai:UserId>", ""))).valid).toBe(false);
  });

  // case: SWHJ9-C-1380@v1
  test("[SWHJ9-C-1380] an invoice needs at least one line item and unique itemIds", async ({ request }) => {
    expect((await valid(request, "tpaInvoice", invoiceXml("1", []))).valid).toBe(false);
    const dup = await valid(request, "tpaInvoice", invoiceXml("1", [{ itemId: "A", quantity: 1 }, { itemId: "A", quantity: 2 }]));
    expect(dup.valid).toBe(false);
    expect(JSON.stringify(dup.errors)).toContain("itemIdUniqueness");
    expect((await valid(request, "tpaInvoice", invoiceXml("1", [{ itemId: "A", quantity: 1 }, { itemId: "B", quantity: 2 }]))).valid).toBe(true);
  });

  // case: SWHJ9-C-1397@v1
  test("[SWHJ9-C-1397] the purchase order document has the specified structure", async ({ request }) => {
    const r = await valid(request, "purchaseOrder", poXml({ locale: null }));
    expect(r.valid).toBe(true);
    expect(r.locale).toBe("en_US");
    expect(r.children).toEqual(["OrderId", "UserId", "EmailId", "OrderDate", "ShipAddress", "BillAddress", "TotalPrice", "CreditCard", "LineItem"]);
    expect((await valid(request, "purchaseOrder", poXml({ items: 0 }))).valid, "one or more LineItem").toBe(false);
  });
});

test.describe("order-processing: TPA invoice", () => {



  // case: SWHJ9-C-1333@v1
  test("[SWHJ9-C-1333] the invoice XML names", async ({ request }) => {
    expect(await res(request, "tpaInvoice.names")).toMatchObject({
      invoice: "Invoice", orderId: "OrderId", lineItems: "LineItems", lineItem: "LineItem", itemId: "itemId", quantity: "quantity",
    });
  });




  // case: SWHJ9-C-1337@v1
  test("[SWHJ9-C-1337] the command line prints the error and exits 2 on a failing document", async ({ request }) => {
    const r = await res(request, "tpaInvoice.main", { args: ["Invoice.xml"], files: { "Invoice.xml": "<not-xml" } });
    expect(r.exitCode).toBe(2);
    expect(r.stderr.length).toBeGreaterThan(0);
    const ok = await res(request, "tpaInvoice.main", { args: [], files: { "Invoice.xml": invoiceXml("9", [{ itemId: "A", quantity: 1 }]) } });
    expect(ok.exitCode).toBe(0);
    expect(ok.stderr.join("\n")).toContain("Invoice.xml");
    expect(ok.stderr.join("\n")).toContain("9");
  });

  // case: SWHJ9-C-1389@v1
  test("[SWHJ9-C-1389] main uses DTD validation with no catalog and prints usage for more than one argument", async ({ request }) => {
    const u = await res(request, "tpaInvoice.main", { args: ["a.xml", "b.xml"] });
    expect(u.exitCode).toBe(1);
    expect(u.stderr.join("\n")).toContain("Usage: com.sun.j2ee.blueprints.opc.ejb.TPAInvoiceXDE [file-name]");
    const ok = await res(request, "tpaInvoice.main", { args: ["a.xml"], files: { "a.xml": invoiceXml("9", [{ itemId: "A", quantity: 1 }]) } });
    expect(ok.parser).toMatchObject({ validation: "DTD", catalog: null });
  });
});

test.describe("order-processing: line item", () => {
  const item = { categoryId: "C", productId: "P", itemId: "I", lineNumber: 3, quantity: 4, unitPrice: 2.5 };

  // case: SWHJ9-C-1202@v1
  test("[SWHJ9-C-1202] a line item created with explicit values stores them", async ({ request }) => {
    expect(await res(request, "lineItem.create", { ...item, quantityShipped: 1 })).toMatchObject({ ...item, quantityShipped: 1 });
  });



  // case: SWHJ9-C-1223@v1
  test("[SWHJ9-C-1223] a line item converts to XML with children in order", async ({ request }) => {
    const r = await res(request, "lineItemXml.toXml", { lineItem: item });
    expect(r.root).toBe("LineItem");
    expect(r.children).toEqual(LINE_ITEM);
  });

  // case: SWHJ9-C-1224@v1
  test("[SWHJ9-C-1224] reading a line item from XML requires the LineItem element and ordered children", async ({ request }) => {
    expect(await res(request, "lineItemXml.fromXml", { xml: lineItemDoc(LINE_ITEM).replace("<Quantity>x", "<Quantity>3").replace("<UnitPrice>x", "<UnitPrice>1.5") })).toMatchObject({ quantity: 3, unitPrice: 1.5 });
    expect((await failure(request, "lineItemXml.fromXml", { xml: "<Other/>" })).error).toContain("LineItem element expected.");
    await failure(request, "lineItemXml.fromXml", { xml: lineItemDoc(["ItemId", "CategoryId", "ProductId", "LineNum", "Quantity", "UnitPrice"]) });
    await failure(request, "lineItemXml.fromXml", { xml: lineItemDoc(LINE_ITEM.slice(0, 4)) });
  });

  // case: SWHJ9-C-1338@v1
  test("[SWHJ9-C-1338] the LineItem DTD public id", async ({ request }) => {
    expect((await res(request, "lineItemXml.constants")).dtdPublicId).toBe("-//Sun Microsystems, Inc. - J2EE Blueprints Group//DTD LineItem 1.1//EN");
  });

  // case: SWHJ9-C-1339@v1
  test("[SWHJ9-C-1339] the LineItem DTD system id", async ({ request }) => {
    expect((await res(request, "lineItemXml.constants")).dtdSystemId).toBe("/com/sun/j2ee/blueprints/lineitem/rsrc/schemas/LineItem.dtd");
  });

  // case: SWHJ9-C-1340@v1
  test("[SWHJ9-C-1340] a line item serialises to LineItem with its children", async ({ request }) => {
    const r = await res(request, "lineItemXml.toXml", { lineItem: item });
    expect(r.root).toBe("LineItem");
    expect(r.children).toEqual(LINE_ITEM);
    expect(r.xml).toContain("<ItemId>I</ItemId>");
  });



});

test.describe("order-processing: changed orders", () => {
  // case: SWHJ9-C-1226@v1
  test("[SWHJ9-C-1226] a document whose root is not Order fails", async ({ request }) => {
    const f = await failure(request, "changedOrder.fromXml", { xml: "<Other/>" });
    expect(f.errorType).toBe("XMLDocumentException");
    expect(f.error).toContain("Order element expected.");
  });

  // case: SWHJ9-C-1343@v1
  test("[SWHJ9-C-1343] the changed-order XML names", async ({ request }) => {
    expect(await res(request, "changedOrder.names")).toMatchObject({ order: "Order", orderId: "OrderId", orderStatus: "OrderStatus" });
  });


  // case: SWHJ9-C-1345@v1
  test("[SWHJ9-C-1345] a changed order serialises to Order with OrderId then OrderStatus", async ({ request }) => {
    const r = await res(request, "changedOrder.toXml", { orderId: "5", status: "DENIED" });
    expect(r.root).toBe("Order");
    expect(r.children).toEqual(["OrderId", "OrderStatus"]);
    expect(r.documentRoot).toBe("Order");
  });
});

test.describe("order-processing: order approval documents", () => {
  const xml = approvalXml([{ id: "1", status: "APPROVED" }, { id: "2", status: "DENIED" }]);


  // case: SWHJ9-C-1230@v1
  test("[SWHJ9-C-1230] a created order approval has an empty order list", async ({ request }) => {
    expect((await res(request, "orderApproval.create")).orders).toEqual([]);
  });

  // case: SWHJ9-C-1231@v1
  test("[SWHJ9-C-1231] parsing without options uses no catalog URL and validation", async ({ request }) => {
    expect(await res(request, "orderApproval.parseDefaults", { xml })).toMatchObject({ catalogUrl: null, validating: true });
  });


  // case: SWHJ9-C-1352@v1
  test("[SWHJ9-C-1352] the order approval identifiers", async ({ request }) => {
    expect(await res(request, "orderApproval.identifiers")).toMatchObject({
      dtdPublicId: APPROVAL_PUBLIC_ID, dtdSystemId: "OrderApproval.dtd", validating: true, rootElement: "OrderApproval",
    });
  });


  // case: SWHJ9-C-1354@v1
  test("[SWHJ9-C-1354] serialising uses the catalog when non-null, else OrderApproval.dtd, in default encoding", async ({ request }) => {
    expect(await res(request, "orderApproval.toXml", { orders: [{ orderId: "1", status: "APPROVED" }], catalogUrl: "http://x/cat" })).toMatchObject({ systemId: "http://x/cat", encodingDefault: true });
    expect(await res(request, "orderApproval.toXml", { orders: [{ orderId: "1", status: "APPROVED" }] })).toMatchObject({ systemId: "OrderApproval.dtd", encodingDefault: true });
  });


  // case: SWHJ9-C-1356@v1
  test("[SWHJ9-C-1356] the document has an OrderApproval root with one child per order", async ({ request }) => {
    const r = await res(request, "orderApproval.toDocument", { orders: [{ orderId: "1", status: "APPROVED" }, { orderId: "2", status: "DENIED" }] });
    expect(r.root).toBe("OrderApproval");
    expect(r.children).toEqual(["Order", "Order"]);
  });


});

test.describe("order-processing: purchase order document", () => {
  const full = {
    orderId: "PO-9", userId: "u1", emailId: "a@b.c", orderDate: "2026-03-15", locale: "en_US", totalPrice: 12.5,
    shippingInfo: { firstName: "Ann" }, billingInfo: { firstName: "Bob" }, creditCard: { cardNumber: "4111" },
    lineItems: [{ categoryId: "C", productId: "P", itemId: "I", lineNumber: 1, quantity: 1, unitPrice: 1 }],
  };

  // case: SWHJ9-C-1204@v1
  test("[SWHJ9-C-1204] a purchase order stores order id, user, email, date, shipping, billing, total and card", async ({ request }) => {
    expect(await res(request, "purchaseOrderXml.create", full)).toMatchObject({
      orderId: "PO-9", userId: "u1", emailId: "a@b.c", orderDate: "2026-03-15", totalPrice: 12.5,
      shippingInfo: { firstName: "Ann" }, billingInfo: { firstName: "Bob" }, creditCard: { cardNumber: "4111" },
    });
  });



  // case: SWHJ9-C-1357@v1
  test("[SWHJ9-C-1357] the purchase order DTD public id", async ({ request }) => {
    expect((await res(request, "purchaseOrderXml.constants")).dtdPublicId).toBe(PO_PUBLIC_ID);
  });

  // case: SWHJ9-C-1358@v1
  test("[SWHJ9-C-1358] the purchase order DTD system id without a catalog URL", async ({ request }) => {
    expect((await res(request, "purchaseOrderXml.toXml", { ...full })).systemId).toBe("/com/sun/j2ee/blueprints/purchaseorder/rsrc/schemas/PurchaseOrder.dtd");
  });


  // case: SWHJ9-C-1360@v1
  test("[SWHJ9-C-1360] a purchase order serialises with the named elements", async ({ request }) => {
    const r = await res(request, "purchaseOrderXml.toXml", { ...full });
    expect(r.root).toBe("PurchaseOrder");
    expect(r.localeAttribute).toBe("en_US");
    expect(r.children.slice(0, 8)).toEqual(["OrderId", "UserId", "EmailId", "OrderDate", "ShippingInfo", "BillingInfo", "TotalPrice", "CreditCard"]);
  });

  // case: SWHJ9-C-1361@v1
  test("[SWHJ9-C-1361] the order date is formatted and parsed as yyyy-MM-dd", async ({ request }) => {
    const r = await res(request, "purchaseOrderXml.dateRoundTrip", { date: "2026-03-05" });
    expect(r.formatted).toBe("2026-03-05");
    expect(r.parsed).toBe("2026-03-05");
  });










  // case: SWHJ9-C-1371@v1
  test("[SWHJ9-C-1371] the start of a SAX document is forwarded to the content handler", async ({ request }) => {
    expect((await res(request, "purchaseOrderXml.startDocument")).forwarded).toBe(true);
  });

});
