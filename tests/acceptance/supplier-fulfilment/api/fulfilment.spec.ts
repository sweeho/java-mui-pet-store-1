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

  // case: SWHJ9-C-0789@v1
  test("[SWHJ9-C-0789] sending a message creates a connection and a non-transacted session, sends and closes without starting", async ({ request }) => {
    const r = await res(request, "transition/send", { message: "<m/>" });

    expect(r.steps).toEqual(["create-connection", "create-session:non-transacted:AUTO_ACKNOWLEDGE", "create-publisher", "create-text-message", "publish", "close-connection"]);
    expect(r.steps).not.toContain("start-connection");
  });

  // case: SWHJ9-C-0803@v1
  test("[SWHJ9-C-0803] a line whose item id is in the shipped map gets the shipped quantity added cumulatively", async ({ request }) => {
    const a = await res(request, "fulfilment/add-shipped", { lineItem: { itemId: "EST-1", quantity: 2, quantityShipped: 1 }, shipped: { "EST-1": 5 } });
    expect(a.quantityShipped).toBe(6);
    const b = await res(request, "fulfilment/add-shipped", { lineItem: { itemId: "EST-2", quantity: 2, quantityShipped: 1 }, shipped: { "EST-1": 5 } });
    expect(b.quantityShipped).toBe(1);
  });

  // case: SWHJ9-C-0804@v1
  test("[SWHJ9-C-0804] an order with any line not fully shipped is not complete", async ({ request }) => {
    const f = (lines: { quantity: number; quantityShipped: number }[]) => res(request, "fulfilment/is-complete", { lines });
    expect(await f([{ quantity: 2, quantityShipped: 2 }, { quantity: 2, quantityShipped: 1 }])).toBe(false);
    expect(await f([{ quantity: 2, quantityShipped: 3 }])).toBe(false);
    expect(await f([{ quantity: 2, quantityShipped: 2 }])).toBe(true);
    expect(await f([])).toBe(true);
  });

  // case: SWHJ9-C-0805@v1
  test("[SWHJ9-C-0805] the inventory home is looked up only when not already held", async ({ request }) => {
    const r = await res(request, "inventory-display/retrieve", { calls: 2 });
    expect(r.homeLookups).toBe(1);
    expect(r.finderCalls).toBe(2);
  });

  // case: SWHJ9-C-0806@v1
  test("[SWHJ9-C-0806] creating inventory removes the existing one first on every call", async ({ request }) => {
    const id = ids("E").slice(0, 10);
    const first = await res(request, "inventory/populate-create", { itemId: id, quantity: 3 });
    const second = await res(request, "inventory/populate-create", { itemId: id, quantity: 8 });
    expect(first.removeCalls).toBe(1);
    expect(second.removeCalls).toBe(1);
    expect((await rows(request, "inventory", { itemId: id }))).toEqual([expect.objectContaining({ quantity: 8 })]);
  });

  // case: SWHJ9-C-0807@v1
  test("[SWHJ9-C-0807] copying an invoice document creates the tpai:Invoice root", async ({ request }) => {
    const r = await res(request, "invoice-doc/build", { orderId: "1", userId: "u", orderDate: Date.UTC(2026, 2, 15, 12), shippingDate: Date.UTC(2026, 2, 16, 12), lineItems: [{ categoryId: "C", productId: "P", itemId: "I", lineNo: 1, quantity: 1, unitPrice: 1.5 }] });
    expect(r.xml).toMatch(/<tpai:Invoice[^>]*xmlns:tpai="http:\/\/blueprints\.j2ee\.sun\.com\/TPAInvoice"/);
  });

  // case: SWHJ9-C-0808@v1
  test("[SWHJ9-C-0808] setting the order id on an invoice creates the order id element", async ({ request }) => {
    const r = await res(request, "invoice-doc/set-order-id", { orderId: "PO-7" });
    expect(r.element).toBe("<tpai:OrderId>PO-7</tpai:OrderId>");
  });

  // case: SWHJ9-C-0809@v1
  test("[SWHJ9-C-0809] setting the order date on an invoice creates the element formatted yyyy-MM-dd", async ({ request }) => {
    const r = await res(request, "invoice-doc/set-order-date", { epochMs: Date.UTC(2026, 2, 15, 12) });
    expect(r.element).toBe("<tpai:OrderDate>2026-03-15</tpai:OrderDate>");
  });

  // case: SWHJ9-C-0810@v1
  test("[SWHJ9-C-0810] setting the shipping address creates the ShippingAddress element with its children in order", async ({ request }) => {
    const r = await res(request, "supplier-order-doc/set-shipping-address", { firstName: "Ann", lastName: "Lee", street: "1 Main", city: "Oslo", state: "CA", country: "US", zipCode: "94000", email: "a@b.c", phone: "555" });

    const names = ["ShippingAddress", "FirstName", "LastName", "Street", "City", "State", "Country", "ZipCode", "Email", "Phone"].map((n) => r.element.indexOf("tpaso:" + n));
    expect(names.every((i: number) => i >= 0)).toBe(true);
    expect([...names].sort((a: number, b: number) => a - b)).toEqual(names);
  });

  // case: SWHJ9-C-0813@v1
  test("[SWHJ9-C-0813] an invoice document has root tpai:Invoice in the invoice namespace", async ({ request }) => {
    const r = await res(request, "invoice-doc/build", { orderId: "1", userId: "u", orderDate: Date.UTC(2026, 2, 15, 12), shippingDate: Date.UTC(2026, 2, 15, 12), lineItems: [] });
    expect(r.rootName).toBe("tpai:Invoice");
    expect(r.rootNamespace).toBe("http://blueprints.j2ee.sun.com/TPAInvoice");
  });

  // case: SWHJ9-C-0814@v1
  test("[SWHJ9-C-0814] order id and user id elements are created", async ({ request }) => {
    const r = await res(request, "invoice-doc/set-ids", { orderId: "PO-7", userId: "u1" });
    expect(r.orderIdElement).toBe("<tpai:OrderId>PO-7</tpai:OrderId>");
    expect(r.userIdElement).toBe("<tpai:UserId>u1</tpai:UserId>");
  });

  // case: SWHJ9-C-0815@v1
  test("[SWHJ9-C-0815] the line item container is created on the first call only", async ({ request }) => {
    const r = await res(request, "invoice-doc/add-line-items", { items: [{ itemId: "A" }, { itemId: "B" }] });
    expect(r.containersCreated).toBe(1);
    expect(r.lineItemCount).toBe(2);
  });

  // case: SWHJ9-C-0816@v1
  test("[SWHJ9-C-0816] the legacy order date is written and read as yyyy-MM-dd", async ({ request }) => {
    const r = await res(request, "legacy-order/date-roundtrip", { epochMs: Date.UTC(2026, 2, 15, 12) });
    expect(r.written).toBe("2026-03-15");
    expect(r.read).toBe("2026-03-15");
  });

  // case: SWHJ9-C-0817@v1
  test("[SWHJ9-C-0817] a new legacy supplier order has all fields null", async ({ request }) => {
    const r = await res(request, "legacy-order/new", {});
    expect(r).toEqual({ orderId: null, orderDate: null, shippingInfo: null, lineItems: null });
  });

  // case: SWHJ9-C-0818@v1
  test("[SWHJ9-C-0818] a catalog URL is passed on to the parser", async ({ request }) => {
    const r = await res(request, "legacy-order/parse", { xml: "<SupplierOrder/>", catalogUrl: "http://localhost:8000/opc/EntityCatalog.jsp" });
    expect(r.parserArgs.catalogUrl).toBe("http://localhost:8000/opc/EntityCatalog.jsp");
  });

  // case: SWHJ9-C-0819@v1
  test("[SWHJ9-C-0819] with trace on, serialising prints SupplierOrder.toXML: plus the XML", async ({ request }) => {
    const body = await run(request, "legacy-order/to-xml", { trace: true });
    expect(body.error).toBeUndefined();
    expect((body.stderr ?? []).join("\n")).toContain("SupplierOrder.toXML: " + body.result.xml);
  });

  // case: SWHJ9-C-0820@v1
  test("[SWHJ9-C-0820] parsing from a string prints the whole text to the error stream", async ({ request }) => {
    const xml = "<SupplierOrder><OrderId>X</OrderId></SupplierOrder>";
    const body = await run(request, "legacy-order/parse-string", { xml });
    expect((body.stderr ?? []).join("\n")).toContain(xml);
  });

  // case: SWHJ9-C-0821@v1
  test("[SWHJ9-C-0821] a node named SupplierOrder is read into an order from its children", async ({ request }) => {
    const r = await res(request, "legacy-order/read-node", { xml: "<SupplierOrder><OrderId>PO-9</OrderId><OrderDate>2026-03-15</OrderDate></SupplierOrder>" });
    expect(r.orderId).toBe("PO-9");
    expect(r.orderDate).toBe("2026-03-15");
  });

  // case: SWHJ9-C-0822@v1
  test("[SWHJ9-C-0822] an order with no line items returns null, not an empty collection", async ({ request }) => {
    const r = await res(request, "legacy-order/line-items", { added: 0 });
    expect(r).toBeNull();
  });

  // case: SWHJ9-C-0823@v1
  test("[SWHJ9-C-0823] the parser stores its URL, validating flag and schema URI", async ({ request }) => {
    const r = await res(request, "xml-transformer/create", { catalogUrl: "http://x/c", validating: true, schemaUri: "S-URI" });
    expect(r).toMatchObject({ catalogUrl: "http://x/c", validating: true, schemaUri: "S-URI" });
  });

  // case: SWHJ9-C-0824@v1
  test("[SWHJ9-C-0824] the command-line tool prints usage and exits 1 with 2 or more arguments", async ({ request }) => {
    const many = await run(request, "legacy-order/cli", { args: ["a", "b"] });
    expect(many.result.exitCode).toBe(1);
    expect((many.stdout ?? []).join("\n")).toMatch(/usage/i);
    const none = await run(request, "legacy-order/cli", { args: [] });
    expect(none.error).toMatch(/index/i);
    expect(none.result?.exitCode).not.toBe(1);
  });

  // case: SWHJ9-C-0825@v1
  test("[SWHJ9-C-0825] the last parsed order is returned, null if none", async ({ request }) => {
    await res(request, "legacy-order/reset");
    expect(await res(request, "legacy-order/last-parsed")).toBeNull();
    await res(request, "legacy-order/parse-string", { xml: "<SupplierOrder><OrderId>FIRST</OrderId></SupplierOrder>" });
    await res(request, "legacy-order/parse-string", { xml: "<SupplierOrder><OrderId>SECOND</OrderId></SupplierOrder>" });
    expect((await res(request, "legacy-order/last-parsed")).orderId).toBe("SECOND");
  });

  // case: SWHJ9-C-0827@v1
  test("[SWHJ9-C-0827] a supplier PO is built with the order id and address fields, without street name 2", async ({ request }) => {
    const r = await res(request, "fulfilment/build-supplier-po", { order: { poId: "PO-5", poDate: Date.UTC(2026, 2, 15, 12), contact: { givenName: "Ann", familyName: "Lee", email: "a@b.c", telephone: "555", address: { streetName1: "1 Main", streetName2: "SECRET-APT", city: "Oslo", state: "CA", country: "US", zipCode: "94000" } }, lines: [{ categoryId: "C", productId: "P", itemId: "EST-1", lineNumber: 1, quantity: 2, unitPrice: 10 }] } });

    expect(r.xml).toContain("PO-5");
    for (const v of ["Ann", "Lee", "1 Main", "Oslo", "CA", "US", "94000", "a@b.c", "555", "EST-1"]) expect(r.xml).toContain(v);
    expect(r.xml).not.toContain("SECRET-APT");
  });

  // case: SWHJ9-C-0828@v1
  test("[SWHJ9-C-0828] a line item whose quantity equals its quantity shipped is skipped", async ({ request }) => {
    const r = await processOrder(request, [{ itemId: "EST-1", quantity: 2, quantityShipped: 2 }, { itemId: "EST-2", quantity: 1 }], { "EST-1": 10, "EST-2": 10 });
    expect(r.inventory["EST-1"]).toBe(10);
    expect(r.inventory["EST-2"]).toBe(9);
    expect(r.invoice).not.toContain("EST-1");
  });

  // case: SWHJ9-C-0829@v1
  test("[SWHJ9-C-0829] an invoice is produced only when at least one item shipped", async ({ request }) => {
    const some = await processOrder(request, [{ itemId: "EST-1", quantity: 1 }], { "EST-1": 5 });
    expect(some.invoice).toEqual(expect.any(String));
    const none = await processOrder(request, [{ itemId: "EST-1", quantity: 9 }], { "EST-1": 5 });
    expect(none.invoice).toBeNull();
  });

  // case: SWHJ9-C-0830@v1
  test("[SWHJ9-C-0830] only parameters whose trimmed name starts with item_ are used", async ({ request }) => {
    const a = ids("A").slice(0, 10), b = ids("B").slice(0, 10), d = ids("D").slice(0, 10);
    for (const id of [a, b, d]) await res(request, "inventory/create", { itemId: id, quantity: 1 });
    const r = await request.post("/api/supplier/request-processor", { form: { currentScreen: "updateinventory", ["item_" + a]: "false", ["qty_" + a]: "5", ["qty_" + b]: "9", [" item_" + d + " "]: "false", ["qty_" + d]: "3" } });
    expect(r.status()).toBe(200);
    const q = async (id: string) => (await rows(request, "inventory", { itemId: id }))[0].quantity;
    expect(await q(a)).toBe(5);
    expect(await q(b)).toBe(1);
    expect(await q(d)).toBe(3);
  });

  // case: SWHJ9-C-0831@v1
  test("[SWHJ9-C-0831] concurrent requests share the fromDoGet flag", async ({ request }) => {
    const r = await res(request, "request-processor/concurrent", {});
    expect(r.postObservedFlag).toBe(true);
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

  // case: SWHJ9-C-0847@v1
  test("[SWHJ9-C-0847] the delegate looks up java:comp/env/jms/opc/InvoiceTopic", async ({ request }) => {
    const r = await res(request, "transition/setup", {});
    expect(r.lookups).toContain("java:comp/env/jms/opc/InvoiceTopic");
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

  // case: SWHJ9-C-0969@v1
  test("[SWHJ9-C-0969] reducing inventory sets the quantity to current minus the reduction without a stock check", async ({ request }) => {
    expect(await res(request, "inventory-bean/reduce", { itemId: "I", quantity: 5, amount: 2 })).toBe(3);
    expect(await res(request, "inventory-bean/reduce", { itemId: "I", quantity: 1, amount: 4 })).toBe(-3);
  });

  // case: SWHJ9-C-0970@v1
  test("[SWHJ9-C-0970] an inventory entry has its item id set", async ({ request }) => {
    const r = await res(request, "inventory-entry/create", { itemId: "EST-5" });
    expect(r.itemId).toBe("EST-5");
  });

  // case: SWHJ9-C-0971@v1
  test("[SWHJ9-C-0971] the inventory populator uses its default root tag", async ({ request }) => {
    const r = await res(request, "inventory-populator/create-default", {});
    expect(["XML_INVENTORYLIST", "InventoryList"]).toContain(r.rootTag);
  });

  // case: SWHJ9-C-0972@v1
  test("[SWHJ9-C-0972] the populator check returns false with no items or on an exception, true otherwise", async ({ request }) => {
    expect(await res(request, "inventory-populator/check", { itemCount: 0 })).toBe(false);
    expect(await res(request, "inventory-populator/check", { itemCount: 3 })).toBe(true);
    expect(await res(request, "inventory-populator/check", { failWith: "boom" })).toBe(false);
  });

  // case: SWHJ9-C-0973@v1
  test("[SWHJ9-C-0973] the supplier XML database handler has the lazy flag false by default", async ({ request }) => {
    const r = await res(request, "xml-db-handler/create", {});
    expect(r.lazy).toBe(false);
  });

  // case: SWHJ9-C-0974@v1
  test("[SWHJ9-C-0974] the value for a name is the supplied value when present, otherwise the default", async ({ request }) => {
    expect(await res(request, "config/get-string", { value: "v", default: "d" })).toBe("v");
    expect(await res(request, "config/get-string", { value: null, default: "d" })).toBe("d");
  });

  // case: SWHJ9-C-0975@v1
  test("[SWHJ9-C-0975] a boolean is read from a non-null value", async ({ request }) => {
    expect(await res(request, "config/get-boolean", { value: "true", default: false })).toBe(true);
    expect(await res(request, "config/get-boolean", { value: "false", default: true })).toBe(false);
    expect(await res(request, "config/get-boolean", { value: null, default: true })).toBe(true);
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

  // case: SWHJ9-C-0980@v1
  test("[SWHJ9-C-0980] delegate setup looks up the topic connection factory and the topic", async ({ request }) => {
    const r = await res(request, "transition/setup", {});
    expect(r.lookups).toEqual(expect.arrayContaining(["java:comp/env/jms/TopicConnectionFactory", "java:comp/env/jms/opc/InvoiceTopic"]));
  });

  // case: SWHJ9-C-0981@v1
  test("[SWHJ9-C-0981] a transition's XML message is published as the invoice to jms/opc/InvoiceTopic", async ({ request }) => {
    const r = await res(request, "transition/perform", { xml: "<inv/>" });
    expect(r.published).toEqual({ destination: "jms/opc/InvoiceTopic", body: "<inv/>" });
  });

  // case: SWHJ9-C-0982@v1
  test("[SWHJ9-C-0982] creating a process manager looks up the Manager home and creates an instance", async ({ request }) => {
    const r = await res(request, "process-manager/create", {});
    expect(r.lookups).toContain("java:comp/env/ejb/Manager");
    expect(r.created).toBe(true);
  });

  // case: SWHJ9-C-0983@v1
  test("[SWHJ9-C-0983] a failed Manager home lookup fails creation with the naming message", async ({ request }) => {
    const msg = await fails(request, "process-manager/create", { failLookup: "boom" });
    expect(msg).toContain("Got naming exception! boom");
  });

  // case: SWHJ9-C-0984@v1
  test("[SWHJ9-C-0984] a status update sets the status of the order's Manager", async ({ request }) => {
    const id = ids("M");
    await res(request, "process-manager/new-order", { orderId: id, status: "PENDING" });
    await res(request, "process-manager/update-status", { orderId: id, status: "APPROVED" });
    expect(await res(request, "process-manager/get-status", { orderId: id })).toBe("APPROVED");
    await fails(request, "process-manager/update-status", { orderId: "missing-" + id, status: "APPROVED" });
  });

  // case: SWHJ9-C-0985@v1
  test("[SWHJ9-C-0985] the status of an order is the stored status", async ({ request }) => {
    const id = ids("M");
    await res(request, "process-manager/new-order", { orderId: id, status: "COMPLETED" });
    expect(await res(request, "process-manager/get-status", { orderId: id })).toBe("COMPLETED");
    await fails(request, "process-manager/get-status", { orderId: "missing-" + id });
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

  // case: SWHJ9-C-0991@v1
  test("[SWHJ9-C-0991] the default DTD system id", async ({ request }) => {
    const r = await res(request, "supplier-order-doc/constants", {});
    expect(r.dtdSystemId).toBe("/com/sun/j2ee/blueprints/xmldocuments/rsrc/schemas/TPASupplierOrder.dtd");
  });

  // case: SWHJ9-C-0992@v1
  test("[SWHJ9-C-0992] the default XSD system id", async ({ request }) => {
    const r = await res(request, "supplier-order-doc/constants", {});
    expect(r.xsdSystemId).toBe("/com/sun/j2ee/blueprints/xmldocuments/rsrc/schemas/TPASupplierOrder.xsd");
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

  // case: SWHJ9-C-0995@v1
  test("[SWHJ9-C-0995] the default constructor has no entity catalog and XSD validation off", async ({ request }) => {
    const r = await res(request, "supplier-order-doc/create", {});
    expect(r).toMatchObject({ catalogUrl: null, xsdValidation: false });
  });

  // case: SWHJ9-C-0996@v1
  test("[SWHJ9-C-0996] a new document is a fresh empty document with the parts cleared", async ({ request }) => {
    const r = await res(request, "supplier-order-doc/new-document", {});
    expect(r).toMatchObject({ orderId: null, orderDate: null, shippingAddress: null, lineItems: null });
  });

  // case: SWHJ9-C-0997@v1
  test("[SWHJ9-C-0997] the DOM source is the serialised document", async ({ request }) => {
    const r = await res(request, "supplier-order-doc/dom-source", { orderId: "PO-1" });
    expect(r.source).toContain("PO-1");
  });

  // case: SWHJ9-C-0998@v1
  test("[SWHJ9-C-0998] the document as a string is serialised in the default encoding", async ({ request }) => {
    const r = await res(request, "supplier-order-doc/to-string", { orderId: "PO-1" });
    expect(r.text).toContain("<tpaso:OrderId>PO-1</tpaso:OrderId>");
  });

  // case: SWHJ9-C-0999@v1
  test("[SWHJ9-C-0999] an inventory element is created with its id and quantity defaulting to 0", async ({ request }) => {
    expect(await res(request, "inventory-element/create", { id: "EL-1", quantity: 4 })).toMatchObject({ id: "EL-1", quantity: 4 });
    expect(await res(request, "inventory-element/create", { id: "EL-2" })).toMatchObject({ id: "EL-2", quantity: 0 });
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

  // case: SWHJ9-C-1003@v1
  test("[SWHJ9-C-1003] the invoice default schema locations", async ({ request }) => {
    const r = await res(request, "invoice-doc/constants", {});
    expect(r.dtdSystemId).toBe("/com/sun/j2ee/blueprints/xmldocuments/rsrc/schemas/TPAInvoice.dtd");
    expect(r.xsdSystemId).toBe("/com/sun/j2ee/blueprints/xmldocuments/rsrc/schemas/TPAInvoice.xsd");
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

  // case: SWHJ9-C-1006@v1
  test("[SWHJ9-C-1006] the default invoice object has no catalog and DTD mode", async ({ request }) => {
    const r = await res(request, "invoice-doc/create", {});
    expect(r).toMatchObject({ catalogUrl: null, xsdValidation: false });
  });

  // case: SWHJ9-C-1007@v1
  test("[SWHJ9-C-1007] the XSD public id is looked up in the catalog when XSD is used", async ({ request }) => {
    const r = await res(request, "invoice-doc/create", { catalogUrl: "http://x/c", xsd: true, mappings: { "http://blueprints.j2ee.sun.com/TPAInvoice": "/mapped/TPAInvoice.xsd" } });
    expect(r.lookups).toEqual(["http://blueprints.j2ee.sun.com/TPAInvoice"]);
    expect(r.systemId).toBe("/mapped/TPAInvoice.xsd");
  });

  // case: SWHJ9-C-1008@v1
  test("[SWHJ9-C-1008] a new invoice document is empty with all element fields cleared", async ({ request }) => {
    const r = await res(request, "invoice-doc/new-document", {});
    expect(r).toMatchObject({ orderId: null, userId: null, orderDate: null, shippingDate: null, lineItems: null });
  });

  // case: SWHJ9-C-1009@v1
  test("[SWHJ9-C-1009] the invoice DOM source is the serialised document", async ({ request }) => {
    const r = await res(request, "invoice-doc/dom-source", { orderId: "PO-1", userId: "u", orderDate: Date.UTC(2026, 2, 15, 12), shippingDate: Date.UTC(2026, 2, 15, 12) });
    expect(r.source).toContain("PO-1");
  });

  // case: SWHJ9-C-1010@v1
  test("[SWHJ9-C-1010] the invoice as text is the serialised document", async ({ request }) => {
    const r = await res(request, "invoice-doc/to-string", { orderId: "PO-1", userId: "u", orderDate: Date.UTC(2026, 2, 15, 12), shippingDate: Date.UTC(2026, 2, 15, 12) });
    expect(r.text).toContain("<tpai:OrderId>PO-1</tpai:OrderId>");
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

  // case: SWHJ9-C-1014@v1
  test("[SWHJ9-C-1014] the legacy DTD system id", async ({ request }) => {
    const r = await res(request, "legacy-order/constants", {});
    expect(r.dtdSystemId).toBe("/com/sun/j2ee/blueprints/supplierpo/rsrc/schemas/SupplierOrder.dtd");
  });

  // case: SWHJ9-C-1015@v1
  test("[SWHJ9-C-1015] reading XML without options parses with the defaults, validating on and no catalog", async ({ request }) => {
    const r = await res(request, "legacy-order/read-xml", { xml: "<SupplierOrder><OrderId>1</OrderId></SupplierOrder>" });
    expect(r.options).toEqual({ catalogUrl: null, validating: true });
  });

  // case: SWHJ9-C-1016@v1
  test("[SWHJ9-C-1016] the legacy elements are SupplierOrder, OrderId, OrderDate and ShippingInfo", async ({ request }) => {
    const r = await res(request, "legacy-order/to-xml", { orderId: "1", orderDate: Date.UTC(2026, 2, 15, 12), shippingInfo: {}, lineItems: [] });

    expect(r.xml).toMatch(/<SupplierOrder\b/);
    for (const n of ["OrderId", "OrderDate", "ShippingInfo"]) expect(r.xml).toContain("<" + n);
  });

  // case: SWHJ9-C-1017@v1
  test("[SWHJ9-C-1017] the shipping contact info is stored on the order", async ({ request }) => {
    const r = await res(request, "legacy-order/set-shipping", { contact: { givenName: "Ann" } });
    expect(r.shippingInfo).toMatchObject({ givenName: "Ann" });
  });

  // case: SWHJ9-C-1018@v1
  test("[SWHJ9-C-1018] adding the first line item creates the container and adds the item", async ({ request }) => {
    const r = await res(request, "legacy-order/line-items", { added: 1 });
    expect(r).toHaveLength(1);
  });

  // case: SWHJ9-C-1019@v1
  test("[SWHJ9-C-1019] serialising with no catalog URL serialises without catalog", async ({ request }) => {
    const r = await res(request, "legacy-order/to-xml", { catalogUrl: null });
    expect(r.writerArgs.catalogUrl).toBeNull();
  });

  // case: SWHJ9-C-1020@v1
  test("[SWHJ9-C-1020] parsing with no explicit options uses the defaults", async ({ request }) => {
    const r = await res(request, "legacy-order/parse", { xml: "<SupplierOrder/>" });
    expect(r.parserArgs).toMatchObject({ catalogUrl: null, validating: true });
  });

  // case: SWHJ9-C-1021@v1
  test("[SWHJ9-C-1021] a new legacy document has the order as its root", async ({ request }) => {
    const r = await res(request, "legacy-order/new-document", {});
    expect(r.rootName).toBe("SupplierOrder");
  });

  // case: SWHJ9-C-1022@v1
  test("[SWHJ9-C-1022] the order is written as OrderId, OrderDate, ShippingInfo and then each line item in order", async ({ request }) => {
    const r = await res(request, "legacy-order/to-xml", { orderId: "1", orderDate: Date.UTC(2026, 2, 15, 12), shippingInfo: {}, lineItems: [{ itemId: "A" }, { itemId: "B" }] });

    const at = ["OrderId", "OrderDate", "ShippingInfo", "LineItem"].map((n) => r.xml.indexOf("<" + n));
    expect(at.every((i: number) => i >= 0)).toBe(true);
    expect([...at].sort((a: number, b: number) => a - b)).toEqual(at);
    expect(r.xml).toContain("<OrderDate>2026-03-15</OrderDate>");
  });

  // case: SWHJ9-C-1023@v1
  test("[SWHJ9-C-1023] an order is built from the root element", async ({ request }) => {
    const r = await res(request, "legacy-order/read-node", { xml: "<SupplierOrder><OrderId>R-1</OrderId></SupplierOrder>" });
    expect(r.orderId).toBe("R-1");
  });

  // case: SWHJ9-C-1024@v1
  test("[SWHJ9-C-1024] default construction of the XML document class", async ({ request }) => {
    const r = await res(request, "legacy-order/create-document", {});
    expect(r).toMatchObject({ validating: true, catalogUrl: null, schemaUri: "-//Sun Microsystems, Inc. - J2EE Blueprints Group//DTD TPA-SupplierOrder 1.0//EN" });
  });

  // case: SWHJ9-C-1025@v1
  test("[SWHJ9-C-1025] a document given as a string is parsed", async ({ request }) => {
    const r = await res(request, "legacy-order/set-document", { xml: "<SupplierOrder><OrderId>S-1</OrderId></SupplierOrder>" });
    expect(r.orderId).toBe("S-1");
  });

  // case: SWHJ9-C-1026@v1
  test("[SWHJ9-C-1026] setting a document clears the previous order", async ({ request }) => {
    const r = await res(request, "legacy-order/set-document-twice", { first: "<SupplierOrder><OrderId>A</OrderId></SupplierOrder>", second: "<SupplierOrder><OrderId>B</OrderId></SupplierOrder>" });
    expect(r.orderId).toBe("B");
    expect(r.previousCleared).toBe(true);
  });

  // case: SWHJ9-C-1027@v1
  test("[SWHJ9-C-1027] a line item added to an order is appended to the document", async ({ request }) => {
    const r = await res(request, "legacy-order/line-items", { added: 2 });
    expect(r).toHaveLength(2);
  });

  // case: SWHJ9-C-1028@v1
  test("[SWHJ9-C-1028] an order is created from supplier order data with PENDING status", async ({ request }) => {
    const po = ids("PO");
    const r = await res(request, "supplier-order/create-from-data", { poId: po, poDate: 1773537000000, lines: [{ itemId: "EST-1", quantity: 1 }, { itemId: "EST-2", quantity: 2 }] });
    expect(r).toMatchObject({ poId: po, poDate: 1773537000000, poStatus: "PENDING" });
    expect(r.lineItems).toHaveLength(2);
    expect(r.contactInfo).toBeTruthy();
  });

  // case: SWHJ9-C-1029@v1
  test("[SWHJ9-C-1029] all items of an order are returned as data objects, null when there is no line item collection", async ({ request }) => {
    const po = ids("PO");
    await res(request, "supplier-order/create-from-data", { poId: po, poDate: 1, lines: [{ itemId: "EST-1", quantity: 1 }, { itemId: "EST-2", quantity: 1 }] });
    const items = await res(request, "supplier-order/get-all-items", { poId: po });
    expect(items.map((i: { itemId: string }) => i.itemId).sort()).toEqual(["EST-1", "EST-2"]);
    expect(await res(request, "supplier-order/get-all-items", { poId: po, lineItemCollection: null })).toBeNull();
  });

  // case: SWHJ9-C-1030@v1
  test("[SWHJ9-C-1030] the facade creation builds the document handlers from the configuration and looks up the homes", async ({ request }) => {
    const r = await res(request, "fulfilment/create-facade");
    expect(r.invoiceHandler).toBeTruthy();
    expect(r.supplierOrderHandler).toBeTruthy();
    expect(r.catalogUrl).toBe("http://localhost:8000/opc/EntityCatalog.jsp");
    expect(r.homes).toHaveLength(2);
    const msg = await fails(request, "fulfilment/create-facade", { failLookup: "no home" });
    expect(msg).toContain("no home");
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

  // case: SWHJ9-C-1032@v1
  test("[SWHJ9-C-1032] purchase order XML is parsed into a supplier order, persisted and fulfilled", async ({ request }) => {
    const po = ids("PO");
    const inv = ids("S").slice(0, 10);
    await res(request, "inventory/create", { itemId: inv, quantity: 10 });
    const r = await res(request, "fulfilment/receive-po", { xml: poXml(po, [{ itemId: inv, quantity: 2 }]) });
    expect(r.invoice).toContain(po);
    expect((await res(request, "supplier-order/load", { poId: po })).poStatus).toBe("COMPLETED");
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

  // case: SWHJ9-C-1038@v1
  test("[SWHJ9-C-1038] initialising the inventory servlet looks up the inventory home and the facade home and creates the facade", async ({ request }) => {
    const r = await res(request, "request-processor/init", {});
    expect(r.lookups).toHaveLength(2);
    expect(r.facadeCreated).toBe(true);
  });

  // case: SWHJ9-C-1039@v1
  test("[SWHJ9-C-1039] a transition is built and sent for each invoice", async ({ request }) => {
    const r = await res(request, "request-processor/send-invoices", { invoices: ["<i1/>", "<i2/>"] });
    expect(r.transitions.map((t: { xml: string }) => t.xml)).toEqual(["<i1/>", "<i2/>"]);
    expect(r.transitions.every((t: { setUp: boolean }) => t.setUp)).toBe(true);
  });

  // case: SWHJ9-C-1040@v1
  test("[SWHJ9-C-1040] a GET sets the fromDoGet flag while delegating, then resets it", async ({ request }) => {
    const r = await res(request, "request-processor/get", {});
    expect(r.flagDuringProcessing).toBe(true);
    expect(r.flagAfter).toBe(false);
  });

  // case: SWHJ9-C-1042@v1
  test("[SWHJ9-C-1042] creating the supplier order MDB creates the facade and the transition delegate", async ({ request }) => {
    const r = await res(request, "consumer/create", {});
    expect(r.facade).toBe(true);
    expect(r.delegate).toMatchObject({ setUp: true });
  });

  // case: SWHJ9-C-1043@v1
  test("[SWHJ9-C-1043] a text message sent to the supplier queue is processed as a PO", async ({ request }) => {
    const po = ids("PO");
    const inv = ids("S").slice(0, 10);
    await res(request, "inventory/create", { itemId: inv, quantity: 10 });
    const r = await res(request, "consumer/on-message", { text: poXml(po, [{ itemId: inv, quantity: 1 }]) });
    expect(r.processed).toBe(true);
    expect(r.invoiceSent).toBe(true);
    expect(await res(request, "supplier-order/load", { poId: po })).toMatchObject({ poId: po });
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

  // case: SWHJ9-C-1049@v1
  test("[SWHJ9-C-1049] pending orders are found and fulfilment is attempted for each", async ({ request }) => {
    const p = ids("PE"), c = ids("CO");
    await res(request, "entity/create", { entity: "SupplierOrder", fields: { poId: p, poDate: 1, poStatus: "PENDING" } });
    await res(request, "entity/create", { entity: "SupplierOrder", fields: { poId: c, poDate: 1, poStatus: "COMPLETED" } });
    const r = await res(request, "fulfilment/process-pending");
    expect(r.attempted).toContain(p);
    expect(r.attempted).not.toContain(c);
    expect(Array.isArray(r.invoices)).toBe(true);
  });

  // case: SWHJ9-C-1051@v1
  test("[SWHJ9-C-1051] the local get order id methods return the order id", async ({ request }) => {
    const po = ids("PO");
    await res(request, "entity/create", { entity: "SupplierOrder", fields: { poId: po, poDate: 1, poStatus: "PENDING" } });
    expect(await res(request, "supplier-order/get-order-id", { poId: po })).toBe(po);
  });

  // case: SWHJ9-C-1052@v1
  test("[SWHJ9-C-1052] a new purchase order creates a Manager with the given order id and status", async ({ request }) => {
    const id = ids("M");
    expect(await res(request, "process-manager/new-order", { orderId: id, status: "PENDING" })).toMatchObject({ orderId: id, status: "PENDING" });
    expect(await res(request, "process-manager/get-status", { orderId: id })).toBe("PENDING");
  });

  // case: SWHJ9-C-1053@v1
  test("[SWHJ9-C-1053] the XSD public id is used for the catalog lookup when XSD is supported, else the DTD id", async ({ request }) => {
    const x = await res(request, "supplier-order-doc/resolve", { xsd: true, catalogUrl: "http://x/c" });
    expect(x.lookups).toEqual(["http://blueprints.j2ee.sun.com/TPASupplierOrder"]);
    const d = await res(request, "supplier-order-doc/resolve", { xsd: false, catalogUrl: "http://x/c" });
    expect(d.lookups).toEqual(["-//Sun Microsystems, Inc. - J2EE Blueprints Group//DTD TPA-SupplierOrder 1.0//EN"]);
  });

  // case: SWHJ9-C-1054@v1
  test("[SWHJ9-C-1054] adding the first line item creates the line items element", async ({ request }) => {
    const r = await res(request, "supplier-order-doc/add-line-items", { items: [{ itemId: "A" }, { itemId: "B" }] });
    expect(r.containersCreated).toBe(1);
    expect(r.lineItemCount).toBe(2);
  });

  // case: SWHJ9-C-1055@v1
  test("[SWHJ9-C-1055] null order and shipping dates fail with a null pointer", async ({ request }) => {
    for (const op of ["supplier-order-doc/set-order-date", "invoice-doc/set-shipping-date"]) {
      const b = await run(request, op, { epochMs: null });
      expect(b.error, op).toBeTruthy();
      expect(b.errorType, op).toBe("NullPointerException");
    }
    const inv = await run(request, "invoice-doc/set-order-date", { epochMs: null });
    expect(inv.error).toBeTruthy();
    expect(inv.errorType).toBe("NullPointerException");
  });

  // case: SWHJ9-C-1056@v1
  test("[SWHJ9-C-1056] post-create of a supplier order creates a contact info and links it", async ({ request }) => {
    const po = ids("PO");
    const r = await res(request, "supplier-order/create-from-data", { poId: po, poDate: 1, lines: [{ itemId: "EST-1", quantity: 1 }] });
    expect(r.contactInfo).toBeTruthy();
    expect(r.lineItems.every((l: { quantityShipped: number }) => l.quantityShipped === 0)).toBe(true);
  });

  // case: SWHJ9-C-1057@v1
  test("[SWHJ9-C-1057] inventory is looked up by the line item's item id and reduced only when sufficient", async ({ request }) => {
    const ok = await res(request, "fulfilment/check-inventory", { itemId: "EST-1", quantity: 5, inventory: { "EST-1": 5 } });
    expect(ok).toMatchObject({ result: true, lookedUp: "EST-1", remaining: 0 });
    const short = await res(request, "fulfilment/check-inventory", { itemId: "EST-1", quantity: 6, inventory: { "EST-1": 5 } });
    expect(short).toMatchObject({ result: false, remaining: 5 });
    const missing = await res(request, "fulfilment/check-inventory", { itemId: "NOPE", quantity: 1, inventory: {} });
    expect(missing.result).toBe(false);
  });

  // case: SWHJ9-C-1058@v1
  test("[SWHJ9-C-1058] the updateinventory screen begins a transaction, updates inventory, commits and forwards to /back.jsp", async ({ request }) => {
    const id = ids("U").slice(0, 10);
    await res(request, "inventory/create", { itemId: id, quantity: 1 });
    const r = await request.post("/api/supplier/request-processor", { form: { currentScreen: "updateinventory", ["item_" + id]: "false", ["qty_" + id]: "42" } });
    expect(r.status()).toBe(200);
    const body = await r.json();
    expect(body.steps).toEqual(["begin", "update-inventory", "process-pending", "send-invoices", "commit"]);
    expect(body.forwardedTo).toBe("/back.jsp");
    expect((await rows(request, "inventory", { itemId: id }))[0].quantity).toBe(42);
  });

});
