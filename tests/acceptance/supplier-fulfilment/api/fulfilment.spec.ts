import { expect, test } from "@playwright/test";
import { desc, fails, insert, poXml, res, rows, run } from "./harness";

// Generated from the approved cases of supplier-fulfilment; each test cites its case below.

const ids = (p: string) => `${p}-${Date.now().toString(36)}${Math.floor(Math.random() * 1e4)}`;
const processOrder = (request: any, lines: { itemId: string; quantity: number; quantityShipped?: number }[], inventory: Record<string, number>) =>
  res(request, "fulfilment/process-order", { lines, inventory });

test.describe("supplier-fulfilment: fulfilment, requests and documents", () => {
  // case: SWHJ9-C-0787@v1
  test("[SWHJ9-C-0787] supplier order XML is validated only when supplier.xml.validation.SupplierOrder is true", async ({ request }) => {
    const bad = '<tpaso:SupplierOrder xmlns:tpaso="http://blueprints.j2ee.sun.com/TPASupplierOrder"><tpaso:Bogus/></tpaso:SupplierOrder>';
    const on = await run(request, "fulfilment/parse-po", { xml: bad, settings: { "supplier.xml.validation.SupplierOrder": true } });
    expect(on.error).toBeTruthy();
    const off = await run(request, "fulfilment/parse-po", { xml: bad, settings: { "supplier.xml.validation.SupplierOrder": false } });
    expect(off.result?.validated).toBe(false);
  });

  // case: SWHJ9-C-0788@v1
  test("[SWHJ9-C-0788] inventory populate XML is read from InventoryList and Inventory elements", async ({ request }) => {
    const r = await res(request, "inventory/read-populate-xml", { xml: '<InventoryList><Inventory id="X-1" quantity="5"/><Inventory id="X-2" quantity="7"/></InventoryList>' });
    expect(r.items).toEqual([{ id: "X-1", quantity: 5 }, { id: "X-2", quantity: 7 }]);
  });













  // case: SWHJ9-C-0816@v1
  test("[SWHJ9-C-0816] the legacy order date is written and read as yyyy-MM-dd", async ({ request }) => {
    const r = await res(request, "legacy-order/date-roundtrip", { epochMs: Date.UTC(2026, 2, 15, 12) });
    expect(r.written).toBe("2026-03-15");
    expect(r.read).toBe("2026-03-15");
  });










  // case: SWHJ9-C-0827@v1
  test("[SWHJ9-C-0827] a supplier PO is built with the order id and address fields, without street name 2", async ({ request }) => {
    const r = await res(request, "fulfilment/build-supplier-po", { order: { poId: "PO-5", poDate: Date.UTC(2026, 2, 15, 12), contact: { givenName: "Ann", familyName: "Lee", email: "a@b.c", telephone: "555", address: { streetName1: "1 Main", streetName2: "SECRET-APT", city: "Oslo", state: "CA", country: "US", zipCode: "94000" } }, lines: [{ categoryId: "C", productId: "P", itemId: "EST-1", lineNumber: 1, quantity: 2, unitPrice: 10 }] } });

    expect(r.xml).toContain("PO-5");
    for (const v of ["Ann", "Lee", "1 Main", "Oslo", "CA", "US", "94000", "a@b.c", "555", "EST-1"]) expect(r.xml).toContain(v);
    expect(r.xml).not.toContain("SECRET-APT");
  });





  // case: SWHJ9-C-0838@v1
  test("[SWHJ9-C-0838] an incoming TPA supplier order is transformed into a SupplierOrder 1.1 document with order id and date", async ({ request }) => {
    const r = await res(request, "xsl/transform", { xml: poXml("PO-3", [{ itemId: "EST-1", quantity: 1 }]) });

    expect(r.xml).toContain("SupplierOrder 1.1");
    expect(r.xml).toMatch(/<OrderId>PO-3<\/OrderId>/);
    expect(r.xml).toMatch(/<OrderDate>2026-03-15<\/OrderDate>/);
  });

  // case: SWHJ9-C-0839@v1
  test("[SWHJ9-C-0839] the shipping address is mapped into ShippingInfo/ContactInfo with FamilyName from FirstName", async ({ request }) => {
    const r = await res(request, "xsl/transform", { xml: poXml("PO-3", [{ itemId: "EST-1", quantity: 1 }]) });

    expect(r.xml).toMatch(/<ShippingInfo>\s*<ContactInfo>/);
    expect(r.xml).toMatch(/<FamilyName>Ann<\/FamilyName>/);
    expect(r.xml).toMatch(/<GivenName>Lee<\/GivenName>/);
    expect(r.xml).toMatch(/<StreetName>1 Main St<\/StreetName>/);
    for (const t of ["City", "State", "ZipCode", "Country", "Email", "Phone"]) expect(r.xml).toContain("<" + t + ">");
  });

  // case: SWHJ9-C-0840@v1
  test("[SWHJ9-C-0840] each order line is mapped into a LineItem", async ({ request }) => {
    const r = await res(request, "xsl/transform", { xml: poXml("PO-3", [{ itemId: "EST-1", quantity: 1, lineNo: 1 }, { itemId: "EST-2", quantity: 4, lineNo: 2 }]) });

    expect(r.xml.match(/<LineItem>/g)).toHaveLength(2);
    expect(r.xml).toMatch(/<ItemId>EST-2<\/ItemId>/);
    expect(r.xml).toMatch(/<LineNum>2<\/LineNum>/);
    expect(r.xml).toMatch(/<Quantity>4<\/Quantity>/);
    for (const t of ["CategoryId", "ProductId", "UnitPrice"]) expect(r.xml).toContain("<" + t + ">");
  });

  // case: SWHJ9-C-0841@v1
  test("[SWHJ9-C-0841] the TPASupplierOrder style sheet is selected for the document id", async ({ request }) => {
    const dtd = await res(request, "xsl/select", { publicId: "-//Sun Microsystems, Inc. - J2EE Blueprints Group//DTD TPA-SupplierOrder 1.0//EN" });
    expect(dtd).toMatchObject({ stylesheet: "/com/sun/j2ee/blueprints/supplier/rsrc/xsl/TPASupplierOrder.xsl", xsdSupport: false });
    const xsd = await res(request, "xsl/select", { namespace: "http://blueprints.j2ee.sun.com/TPASupplierOrder" });
    expect(xsd).toMatchObject({ stylesheet: "/com/sun/j2ee/blueprints/supplier/rsrc/xsl/TPASupplierOrder.xsl", xsdSupport: true });
    const v11 = await res(request, "xsl/select", { publicId: "-//Sun Microsystems, Inc. - J2EE Blueprints Group//DTD SupplierOrder 1.1//EN" });
    expect(v11.stylesheet ?? null).toBeNull();
    expect(v11.xsdSupport).toBe(false);
  });


  // case: SWHJ9-C-0901@v1
  test("[SWHJ9-C-0901] an order placed and not yet approved is PENDING", async ({ request }) => {
    const r = await res(request, "order-status/for", { event: "placed" });
    expect(r.status).toBe("PENDING");
  });

  // case: SWHJ9-C-0902@v1
  test("[SWHJ9-C-0902] an approved order is APPROVED", async ({ request }) => {
    const r = await res(request, "order-status/for", { event: "approved" });
    expect(r.status).toBe("APPROVED");
  });

  // case: SWHJ9-C-0903@v1
  test("[SWHJ9-C-0903] a denied order is DENIED", async ({ request }) => {
    const r = await res(request, "order-status/for", { event: "denied" });
    expect(r.status).toBe("DENIED");
  });

  // case: SWHJ9-C-0904@v1
  test("[SWHJ9-C-0904] a completed order is COMPLETED and the lifecycle is PENDING to APPROVED to COMPLETED or PENDING to DENIED", async ({ request }) => {
    const r = await res(request, "order-status/for", { event: "completed" });
    expect(r.status).toBe("COMPLETED");
    expect(r.lifecycle).toEqual([["PENDING", "APPROVED"], ["APPROVED", "COMPLETED"], ["PENDING", "DENIED"]]);
  });


  // case: SWHJ9-C-0970@v1
  test("[SWHJ9-C-0970] an inventory entry has its item id set", async ({ request }) => {
    const r = await res(request, "inventory-entry/create", { itemId: "EST-5" });
    expect(r.itemId).toBe("EST-5");
  });






  // case: SWHJ9-C-0976@v1
  test("[SWHJ9-C-0976] an integer is parsed from a non-null value, the default for non-numeric text", async ({ request }) => {
    expect(await res(request, "config/get-int", { value: "5", default: 9 })).toBe(5);
    expect(await res(request, "config/get-int", { value: "x", default: 9 })).toBe(9);
  });

  // case: SWHJ9-C-0977@v1
  test("[SWHJ9-C-0977] constructing the purchase order helper initialises no state", async ({ request }) => {
    const r = await res(request, "fulfilment-helper/construct", {});
    expect(r.initialised).toBe(false);
  });

  // case: SWHJ9-C-0978@v1
  test("[SWHJ9-C-0978] the inventory display bean lifecycle call does nothing", async ({ request }) => {
    const r = await res(request, "inventory-display/lifecycle", {});
    expect(r.actions ?? []).toEqual([]);
  });

  // case: SWHJ9-C-0979@v1
  test("[SWHJ9-C-0979] the order transition delegate call does nothing", async ({ request }) => {
    const r = await res(request, "transition/noop-call", {});
    expect(r.actions ?? []).toEqual([]);
  });


  // case: SWHJ9-C-0981@v1
  test("[SWHJ9-C-0981] a transition's XML message is published as the invoice to jms/opc/InvoiceTopic", async ({ request }) => {
    const r = await res(request, "transition/perform", { xml: "<inv/>" });
    expect(r.published).toEqual({ destination: "jms/opc/InvoiceTopic", body: "<inv/>" });
  });





  // case: SWHJ9-C-0986@v1
  test("[SWHJ9-C-0986] session bean context, remove, activate and passivate callbacks do nothing", async ({ request }) => {
    const r = await res(request, "session-bean/callbacks", {});
    expect(r.actions ?? []).toEqual([]);
  });

  // case: SWHJ9-C-0987@v1
  test("[SWHJ9-C-0987] the supplier order DTD public id is the TPA-SupplierOrder 1.0 id", async ({ request }) => {
    const r = await res(request, "supplier-order-doc/constants", {});
    expect(r.dtdPublicId).toBe("-//Sun Microsystems, Inc. - J2EE Blueprints Group//DTD TPA-SupplierOrder 1.0//EN");
  });

  // case: SWHJ9-C-0988@v1
  test("[SWHJ9-C-0988] the supplier order XSD public id", async ({ request }) => {
    const r = await res(request, "supplier-order-doc/constants", {});
    expect(r.xsdPublicId).toBe("http://blueprints.j2ee.sun.com/TPASupplierOrder");
  });

  // case: SWHJ9-C-0989@v1
  test("[SWHJ9-C-0989] the supplier order namespace", async ({ request }) => {
    const r = await res(request, "supplier-order-doc/constants", {});
    expect(r.namespace).toBe("http://blueprints.j2ee.sun.com/TPASupplierOrder");
  });

  // case: SWHJ9-C-0990@v1
  test("[SWHJ9-C-0990] the supplier order prefix is tpaso", async ({ request }) => {
    const r = await res(request, "supplier-order-doc/constants", {});
    expect(r.prefix).toBe("tpaso");
  });



  // case: SWHJ9-C-0993@v1
  test("[SWHJ9-C-0993] supplier order elements are named with the tpaso prefix", async ({ request }) => {
    const r = await res(request, "supplier-order-doc/build", { orderId: "1", orderDate: Date.UTC(2026, 2, 15, 12), shippingAddress: { firstName: "A", lastName: "B", street: "S", city: "C", state: "ST", country: "US", zipCode: "1", email: "e", phone: "p" }, lineItems: [{ itemId: "I" }] });

    for (const n of ["SupplierOrder", "OrderId", "OrderDate", "ShippingAddress", "FirstName", "LastName", "Street", "City", "State", "Country", "ZipCode", "Email", "Phone", "LineItems"]) expect(r.xml, n).toContain("<tpaso:" + n);
  });

  // case: SWHJ9-C-0994@v1
  test("[SWHJ9-C-0994] the supplier order date is formatted yyyy-MM-dd", async ({ request }) => {
    const r = await res(request, "supplier-order-doc/set-order-date", { epochMs: Date.UTC(2026, 2, 15, 12) });
    expect(r.element).toBe("<tpaso:OrderDate>2026-03-15</tpaso:OrderDate>");
  });






  // case: SWHJ9-C-1000@v1
  test("[SWHJ9-C-1000] the invoice DTD public id", async ({ request }) => {
    const r = await res(request, "invoice-doc/constants", {});
    expect(r.dtdPublicId).toBe("-//Sun Microsystems, Inc. - J2EE Blueprints Group//DTD TPA-Invoice 1.0//EN");
  });

  // case: SWHJ9-C-1001@v1
  test("[SWHJ9-C-1001] the invoice XSD public id", async ({ request }) => {
    const r = await res(request, "invoice-doc/constants", {});
    expect(r.xsdPublicId).toBe("http://blueprints.j2ee.sun.com/TPAInvoice");
  });

  // case: SWHJ9-C-1002@v1
  test("[SWHJ9-C-1002] the invoice namespace and prefix", async ({ request }) => {
    const r = await res(request, "invoice-doc/constants", {});
    expect(r.namespace).toBe("http://blueprints.j2ee.sun.com/TPAInvoice");
    expect(r.prefix).toBe("tpai");
  });


  // case: SWHJ9-C-1004@v1
  test("[SWHJ9-C-1004] invoice elements are named tpai:Invoice, OrderId, UserId, OrderDate, ShippingDate and LineItems", async ({ request }) => {
    const r = await res(request, "invoice-doc/build", { orderId: "1", userId: "u", orderDate: Date.UTC(2026, 2, 15, 12), shippingDate: Date.UTC(2026, 2, 16, 12), lineItems: [{ itemId: "I" }] });
    for (const n of ["Invoice", "OrderId", "UserId", "OrderDate", "ShippingDate", "LineItems"]) expect(r.xml, n).toContain("<tpai:" + n);
  });

  // case: SWHJ9-C-1005@v1
  test("[SWHJ9-C-1005] invoice dates are formatted yyyy-MM-dd", async ({ request }) => {
    const r = await res(request, "invoice-doc/set-shipping-date", { epochMs: Date.UTC(2026, 2, 16, 12) });
    expect(r.element).toBe("<tpai:ShippingDate>2026-03-16</tpai:ShippingDate>");
  });






  // case: SWHJ9-C-1011@v1
  test("[SWHJ9-C-1011] order and shipping date elements are created formatted yyyy-MM-dd", async ({ request }) => {
    const r = await res(request, "invoice-doc/set-dates", { orderMs: Date.UTC(2026, 2, 15, 12), shippingMs: Date.UTC(2026, 2, 16, 12) });
    expect(r.orderDateElement).toBe("<tpai:OrderDate>2026-03-15</tpai:OrderDate>");
    expect(r.shippingDateElement).toBe("<tpai:ShippingDate>2026-03-16</tpai:ShippingDate>");
  });

  // case: SWHJ9-C-1012@v1
  test("[SWHJ9-C-1012] running the invoice class as a program builds and prints a sample order", async ({ request }) => {
    const body = await run(request, "invoice-doc/main");
    expect(body.error).toBeUndefined();
    expect((body.stdout ?? []).join("\n")).toContain("tpai:Invoice");
  });

  // case: SWHJ9-C-1013@v1
  test("[SWHJ9-C-1013] the legacy DTD public id", async ({ request }) => {
    const r = await res(request, "legacy-order/constants", {});
    expect(r.dtdPublicId).toBe("-//Sun Microsystems, Inc. - J2EE Blueprints Group//DTD SupplierOrder 1.1//EN");
  });



  // case: SWHJ9-C-1016@v1
  test("[SWHJ9-C-1016] the legacy elements are SupplierOrder, OrderId, OrderDate and ShippingInfo", async ({ request }) => {
    const r = await res(request, "legacy-order/to-xml", { orderId: "1", orderDate: Date.UTC(2026, 2, 15, 12), shippingInfo: {}, lineItems: [] });

    expect(r.xml).toMatch(/<SupplierOrder\b/);
    for (const n of ["OrderId", "OrderDate", "ShippingInfo"]) expect(r.xml).toContain("<" + n);
  });












  // case: SWHJ9-C-1028@v1
  test("[SWHJ9-C-1028] an order is created from supplier order data with PENDING status", async ({ request }) => {
    const po = ids("PO");
    const r = await res(request, "supplier-order/create-from-data", { poId: po, poDate: 1773537000000, lines: [{ itemId: "EST-1", quantity: 1 }, { itemId: "EST-2", quantity: 2 }] });
    expect(r).toMatchObject({ poId: po, poDate: 1773537000000, poStatus: "PENDING" });
    expect(r.lineItems).toHaveLength(2);
    expect(r.contactInfo).toBeTruthy();
  });



  // case: SWHJ9-C-1031@v1
  test("[SWHJ9-C-1031] an invoice is created with the order id, the dear customer user id and only shipped items", async ({ request }) => {
    const r = await res(request, "fulfilment/create-invoice", { order: { poId: "PO-8", poDate: Date.UTC(2026, 2, 15, 12), lines: [{ itemId: "EST-1", quantity: 1 }, { itemId: "EST-2", quantity: 1 }] }, shipped: ["EST-1"] });

    expect(r.xml).toContain("PO-8");
    expect(r.xml).toContain("Dear PetStore Customer");
    expect(r.xml).toContain("EST-1");
    expect(r.xml).not.toContain("EST-2");
    expect(r.xml).toContain("2026-03-15");
  });


  // case: SWHJ9-C-1033@v1
  test("[SWHJ9-C-1033] constructing the facade does nothing", async ({ request }) => {
    const r = await res(request, "facade/lifecycle", { call: "constructor" });
    expect(r.actions ?? []).toEqual([]);
  });

  // case: SWHJ9-C-1034@v1
  test("[SWHJ9-C-1034] the facade post-create does nothing", async ({ request }) => {
    const r = await res(request, "facade/lifecycle", { call: "postCreate" });
    expect(r.actions ?? []).toEqual([]);
  });

  // case: SWHJ9-C-1035@v1
  test("[SWHJ9-C-1035] removing the facade does nothing", async ({ request }) => {
    const r = await res(request, "facade/lifecycle", { call: "remove" });
    expect(r.actions ?? []).toEqual([]);
  });

  // case: SWHJ9-C-1036@v1
  test("[SWHJ9-C-1036] activating the facade does nothing", async ({ request }) => {
    const r = await res(request, "facade/lifecycle", { call: "activate" });
    expect(r.actions ?? []).toEqual([]);
  });

  // case: SWHJ9-C-1037@v1
  test("[SWHJ9-C-1037] passivating the facade does nothing", async ({ request }) => {
    const r = await res(request, "facade/lifecycle", { call: "passivate" });
    expect(r.actions ?? []).toEqual([]);
  });






  // case: SWHJ9-C-1044@v1
  test("[SWHJ9-C-1044] constructing the MDB does nothing", async ({ request }) => {
    const r = await res(request, "consumer/lifecycle", { call: "constructor" });
    expect(r.actions ?? []).toEqual([]);
  });

  // case: SWHJ9-C-1045@v1
  test("[SWHJ9-C-1045] removing the MDB releases no resources", async ({ request }) => {
    const r = await res(request, "consumer/lifecycle", { call: "remove" });
    expect(r.actions ?? []).toEqual([]);
  });










});
