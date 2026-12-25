import { expect, test } from "@playwright/test";
import { fails, poXml, res, rows, run } from "./harness";

const ids = (p: string) => `${p}-${Date.now().toString(36)}${Math.floor(Math.random() * 1e4)}`;
const itemId = () => ids("I").slice(0, 10);
const stockOf = async (request: any, id: string) => (await rows(request, "inventory", { itemId: id })).map((r: any) => r.quantity);
const seed = (request: any, id: string, quantity: number) => res(request, "inventory/create", { itemId: id, quantity });
const process = (request: any, lines: { itemId: string; quantity: number; quantityShipped?: number }[], inventory: Record<string, number>, extra: Record<string, unknown> = {}) =>
  run(request, "fulfilment/process-order", { lines, inventory, ...extra });
const BAD_PO = '<tpaso:SupplierOrder xmlns:tpaso="http://blueprints.j2ee.sun.com/TPASupplierOrder"><tpaso:Bogus/></tpaso:SupplierOrder>';
const TPA_DTD = "-//Sun Microsystems, Inc. - J2EE Blueprints Group//DTD TPA-SupplierOrder 1.0//EN";

test.describe("supplier-fulfilment: order consumer, messaging and configuration", () => {
  // case: SWHJ9-C-4443@v1
  test("[SWHJ9-C-4443] a sender with no role sends a valid supplier order message and it is processed", async ({ request }) => {
    const po = ids("PO");
    const r = await run(request, "consumer/on-message", { text: poXml(po, [{ itemId: "EST-1", quantity: 1 }]), caller: { roles: [] } });
    expect(r.error).toBeUndefined();
    expect(await rows(request, "supplier_order", { poId: po })).toHaveLength(1);
  });

  // case: SWHJ9-C-4444@v1
  test("[SWHJ9-C-4444] a caller with no role has pending purchase orders processed", async ({ request }) => {
    const r = await run(request, "fulfilment/process-pending", { caller: { roles: [] } });
    expect(r.error).toBeUndefined();
    expect(Array.isArray(r.result)).toBe(true);
  });

  // case: SWHJ9-C-4447@v1
  test("[SWHJ9-C-4447] sending 'hello' publishes one message and releases the connection", async ({ request }) => {
    const r = await res(request, "messaging/send-text", { text: "hello" });
    expect(r.published).toEqual(["hello"]);
    expect(r.connectionReleased).toBe(true);
  });

  // case: SWHJ9-C-4448@v1
  test("[SWHJ9-C-4448] an empty text is published as given", async ({ request }) => {
    const r = await res(request, "messaging/send-text", { text: "" });
    expect(r.published).toEqual([""]);
  });

  // case: SWHJ9-C-4449@v1
  test("[SWHJ9-C-4449] a send failure reaches the caller after the connection is released", async ({ request }) => {
    const r = await run(request, "messaging/send-text", { text: "x", fault: "send" });
    expect(r.error).toBeTruthy();
    expect(r.connectionReleased).toBe(true);
  });

  // case: SWHJ9-C-4450@v1
  test("[SWHJ9-C-4450] the consumer delivers an invoice through the configured sender", async ({ request }) => {
    const r = await res(request, "consumer/deliver-invoice", { xml: "<inv/>", settings: { "supplier.invoice.sender": "jms/opc/ConfiguredSender" } });
    expect(r.sender).toBe("jms/opc/ConfiguredSender");
  });

  // case: SWHJ9-C-4451@v1
  test("[SWHJ9-C-4451] the sender named by the setting delivers the invoice", async ({ request }) => {
    const r = await res(request, "consumer/deliver-invoice", { xml: "<inv/>", settings: { "supplier.invoice.sender": "jms/opc/NamedSender" } });
    expect(r.sender).toBe("jms/opc/NamedSender");
  });

  // case: SWHJ9-C-4452@v1
  test("[SWHJ9-C-4452] with validation on, a document breaking its definition is refused as invalid", async ({ request }) => {
    const r = await run(request, "fulfilment/parse-po", { xml: BAD_PO, settings: { "supplier.xml.validation.SupplierOrder": true } });
    expect(r.error).toBeTruthy();
  });

  // case: SWHJ9-C-4453@v1
  test("[SWHJ9-C-4453] with validation off, the same document is not checked against its definition", async ({ request }) => {
    const r = await run(request, "fulfilment/parse-po", { xml: BAD_PO, settings: { "supplier.xml.validation.SupplierOrder": false } });
    expect(r.result?.validated).toBe(false);
  });

  // case: SWHJ9-C-4454@v1
  test("[SWHJ9-C-4454] with order XSD validation on, an order breaking the XSD is refused", async ({ request }) => {
    const r = await run(request, "fulfilment/parse-po", { xml: BAD_PO, settings: { "supplier.xml.xsd.SupplierOrder": true } });
    expect(r.error).toBeTruthy();
  });

  // case: SWHJ9-C-4455@v1
  test("[SWHJ9-C-4455] with order XSD validation off, the same order is not checked against the XSD", async ({ request }) => {
    const r = await run(request, "fulfilment/parse-po", { xml: BAD_PO, settings: { "supplier.xml.xsd.SupplierOrder": false, "supplier.xml.validation.SupplierOrder": false } });
    expect(r.result?.xsdChecked).toBe(false);
  });

  // case: SWHJ9-C-4456@v1
  test("[SWHJ9-C-4456] with invoice XSD validation on, an invoice breaking the XSD is refused", async ({ request }) => {
    const r = await run(request, "invoice-doc/handle", { xml: "<tpai:Invoice xmlns:tpai=\"http://blueprints.j2ee.sun.com/TPAInvoice\"><tpai:Bogus/></tpai:Invoice>", settings: { "supplier.xml.xsd.Invoice": true } });
    expect(r.error).toBeTruthy();
  });

  // case: SWHJ9-C-4457@v1
  test("[SWHJ9-C-4457] with invoice XSD validation off, the same invoice is not checked against the XSD", async ({ request }) => {
    const r = await run(request, "invoice-doc/handle", { xml: "<tpai:Invoice xmlns:tpai=\"http://blueprints.j2ee.sun.com/TPAInvoice\"><tpai:Bogus/></tpai:Invoice>", settings: { "supplier.xml.xsd.Invoice": false } });
    expect(r.result?.xsdChecked).toBe(false);
  });

  // case: SWHJ9-C-4458@v1
  test("[SWHJ9-C-4458] a supplier order document is checked against the configured schema", async ({ request }) => {
    const r = await res(request, "fulfilment/parse-po", { xml: poXml("PO-1", [{ itemId: "EST-1", quantity: 1 }]), settings: { "supplier.xml.schema.SupplierOrder": "urn:configured-schema" } });
    expect(r.schema).toBe("urn:configured-schema");
  });

  // case: SWHJ9-C-4469@v1
  test("[SWHJ9-C-4469] shipments of 3 and then 4 accumulate to 7 on a line of 10", async ({ request }) => {
    const r = await res(request, "fulfilment/apply-shipments", { line: { itemId: "EST-1", quantity: 10, quantityShipped: 0 }, shipments: [3, 4] });
    expect(r.quantityShipped).toBe(7);
  });

  // case: SWHJ9-C-4470@v1
  test("[SWHJ9-C-4470] shipped never exceeds ordered when 5 arrive on a line of 10 with 8 shipped", async ({ request }) => {
    const r = await run(request, "fulfilment/apply-shipments", { line: { itemId: "EST-1", quantity: 10, quantityShipped: 8 }, shipments: [5] });
    const shipped = r.result?.quantityShipped ?? 8;
    expect(shipped).toBeLessThanOrEqual(10);
  });

  // case: SWHJ9-C-4471@v1
  test("[SWHJ9-C-4471] a line whose item is not among the shipped items is unchanged", async ({ request }) => {
    const r = await res(request, "fulfilment/apply-invoice", { line: { itemId: "EST-1", quantity: 10, quantityShipped: 2 }, shippedItems: [{ itemId: "EST-2", quantity: 3 }] });
    expect(r.quantityShipped).toBe(2);
  });

  // case: SWHJ9-C-4472@v1
  test("[SWHJ9-C-4472] an order with a line of 10 and 6 shipped is not complete", async ({ request }) => {
    expect(await res(request, "fulfilment/is-complete", { lines: [{ quantity: 10, quantityShipped: 6 }] })).toBe(false);
  });

  // case: SWHJ9-C-4473@v1
  test("[SWHJ9-C-4473] an order whose every line is shipped as ordered is complete", async ({ request }) => {
    expect(await res(request, "fulfilment/is-complete", { lines: [{ quantity: 3, quantityShipped: 3 }, { quantity: 5, quantityShipped: 5 }] })).toBe(true);
  });

  // case: SWHJ9-C-4474@v1
  test("[SWHJ9-C-4474] an order with no lines reports complete", async ({ request }) => {
    expect(await res(request, "fulfilment/is-complete", { lines: [] })).toBe(true);
  });

  // case: SWHJ9-C-4514@v1
  test("[SWHJ9-C-4514] a missing style sheet catalog stops order processing with a configuration error", async ({ request }) => {
    const r = await run(request, "xsl/start-processing", { settings: { "supplier.xsl.catalog": "/missing/catalog.xml" } });
    expect(r.error).toBeTruthy();
    expect(r.result?.processedOrders ?? 0).toBe(0);
  });

  // case: SWHJ9-C-4515@v1
  test("[SWHJ9-C-4515] a configured style sheet that does not exist fails with \"Can't access style sheet: \"", async ({ request }) => {
    const msg = await fails(request, "xsl/transform", { xml: poXml("PO-3", [{ itemId: "EST-1", quantity: 1 }]), stylesheet: "/missing/none.xsl" });
    expect(msg).toContain("Can't access style sheet: ");
  });

  // case: SWHJ9-C-4516@v1
  test("[SWHJ9-C-4516] an invalid style sheet fails with an error carrying the cause", async ({ request }) => {
    const msg = await fails(request, "xsl/transform", { xml: poXml("PO-3", [{ itemId: "EST-1", quantity: 1 }]), stylesheetSource: "<not-a-stylesheet>", fault: { stylesheetCompile: "compile broke" } });
    expect(msg).toContain("compile broke");
  });

  // case: SWHJ9-C-4517@v1
  test("[SWHJ9-C-4517] with no style sheet configured the document passes through unchanged", async ({ request }) => {
    const xml = '<doc><a>1</a></doc>';
    const r = await res(request, "xsl/transform", { xml, documentType: "unconfigured" });
    expect(r.xml).toContain("<a>1</a>");
  });

  // case: SWHJ9-C-4518@v1
  test("[SWHJ9-C-4518] the command-line tool without arguments prints usage and exits 1", async ({ request }) => {
    const r = await res(request, "cli/run", { args: [] });
    expect(r.exitCode).toBe(1);
    expect((r.stdout ?? []).concat(r.stderr ?? []).join("\n").toLowerCase()).toContain("usage");
  });

  // case: SWHJ9-C-4519@v1
  test("[SWHJ9-C-4519] the command-line tool with two arguments prints usage and exits 1", async ({ request }) => {
    const r = await res(request, "cli/run", { args: ["a", "b"] });
    expect(r.exitCode).toBe(1);
    expect((r.stdout ?? []).concat(r.stderr ?? []).join("\n").toLowerCase()).toContain("usage");
  });

  // case: SWHJ9-C-4520@v1
  test("[SWHJ9-C-4520] the command-line tool with one argument prints no usage message", async ({ request }) => {
    const r = await res(request, "cli/run", { args: ["one"] });
    expect((r.stdout ?? []).concat(r.stderr ?? []).join("\n").toLowerCase()).not.toContain("usage");
    expect(r.exitCode).not.toBe(1);
  });

  // case: SWHJ9-C-4526@v1
  test("[SWHJ9-C-4526] processing an order with enough stock ships both lines, requires an invoice and completes", async ({ request }) => {
    const r = (await process(request, [{ itemId: "A", quantity: 2 }, { itemId: "B", quantity: 3 }], { A: 5, B: 5 })).result;
    expect(r.lines.map((l: any) => l.quantityShipped)).toEqual([2, 3]);
    expect(r.invoiceRequired).toBe(true);
    expect(r.status).toBe("COMPLETED");
  });

  // case: SWHJ9-C-4527@v1
  test("[SWHJ9-C-4527] with stock for only one line the first ships, the second stays and the order is not completed", async ({ request }) => {
    const r = (await process(request, [{ itemId: "A", quantity: 2 }, { itemId: "B", quantity: 3 }], { A: 5, B: 1 })).result;
    expect(r.lines.map((l: any) => l.quantityShipped)).toEqual([2, 0]);
    expect(r.status).not.toBe("COMPLETED");
  });

  // case: SWHJ9-C-4528@v1
  test("[SWHJ9-C-4528] already shipped lines reduce no inventory and need no invoice, and the order is COMPLETED", async ({ request }) => {
    const r = (await process(request, [{ itemId: "A", quantity: 2, quantityShipped: 2 }], { A: 5 })).result;
    expect(r.inventory.A).toBe(5);
    expect(r.invoiceRequired).toBe(false);
    expect(r.status).toBe("COMPLETED");
  });

  // case: SWHJ9-C-4529@v1
  test("[SWHJ9-C-4529] an order with no lines is not set to COMPLETED", async ({ request }) => {
    const r = (await process(request, [], {})).result;
    expect(r.status).not.toBe("COMPLETED");
  });

  // case: SWHJ9-C-4530@v1
  test("[SWHJ9-C-4530] an order with one shipped line returns the invoice XML", async ({ request }) => {
    const r = (await process(request, [{ itemId: "A", quantity: 1 }], { A: 1 })).result;
    expect(typeof r.invoiceXml).toBe("string");
    expect(r.invoiceXml.length).toBeGreaterThan(0);
  });

  // case: SWHJ9-C-4531@v1
  test("[SWHJ9-C-4531] an order with nothing shippable returns null and changes nothing", async ({ request }) => {
    const r = (await process(request, [{ itemId: "A", quantity: 2 }], { A: 0 })).result;
    expect(r.invoiceXml ?? null).toBeNull();
    expect(r.lines[0].quantityShipped).toBe(0);
    expect(r.inventory.A).toBe(0);
  });

  // case: SWHJ9-C-4532@v1
  test("[SWHJ9-C-4532] a failed invoice undoes inventory, shipped quantities and status and reports the failure", async ({ request }) => {
    const r = await process(request, [{ itemId: "A", quantity: 2 }], { A: 5 }, { fault: "invoice-creation" });
    expect(r.error).toBeTruthy();
    const state = await res(request, "fulfilment/last-order-state");
    expect(state.inventory.A).toBe(5);
    expect(state.lines[0].quantityShipped).toBe(0);
    expect(state.status).toBe("PENDING");
  });

  // case: SWHJ9-C-4533@v1
  test("[SWHJ9-C-4533] a partial shipment keeps shipped lines, leaves the status and stays fulfilable later", async ({ request }) => {
    const r = (await process(request, [{ itemId: "A", quantity: 2 }, { itemId: "B", quantity: 3 }], { A: 5, B: 0 })).result;
    expect(r.lines[0].quantityShipped).toBe(2);
    expect(r.status).toBe("PENDING");
    const again = (await res(request, "fulfilment/process-existing", { inventory: { B: 3 } }));
    expect(again.lines[1].quantityShipped).toBe(3);
  });

  // case: SWHJ9-C-4534@v1
  test("[SWHJ9-C-4534] a valid update sets quantities 5 and 0 and processes pending orders", async ({ request }) => {
    const a = itemId(), b = itemId();
    await seed(request, a, 9); await seed(request, b, 9);
    const r = await res(request, "inventory/update", { updates: [{ itemId: a, marked: true, newQuantity: "5" }, { itemId: b, marked: true, newQuantity: "0" }] });
    expect(await stockOf(request, a)).toEqual([5]);
    expect(await stockOf(request, b)).toEqual([0]);
    expect(r.pendingProcessed).toBe(true);
  });

  // case: SWHJ9-C-4535@v1
  test("[SWHJ9-C-4535] a blank and a negative quantity change neither item", async ({ request }) => {
    const a = itemId(), b = itemId();
    await seed(request, a, 9); await seed(request, b, 9);
    await run(request, "inventory/update", { updates: [{ itemId: a, marked: true, newQuantity: "" }, { itemId: b, marked: true, newQuantity: "-3" }] });
    expect(await stockOf(request, a)).toEqual([9]);
    expect(await stockOf(request, b)).toEqual([9]);
  });

  // case: SWHJ9-C-4536@v1
  test("[SWHJ9-C-4536] an unknown item rolls back the valid one and tells the user the update failed", async ({ request }) => {
    const a = itemId();
    await seed(request, a, 9);
    const r = await run(request, "inventory/update", { updates: [{ itemId: a, marked: true, newQuantity: "5" }, { itemId: "NO-SUCH-ID", marked: true, newQuantity: "5" }] });
    expect(r.error).toBeTruthy();
    expect(await stockOf(request, a)).toEqual([9]);
  });

  // case: SWHJ9-C-4537@v1
  test("[SWHJ9-C-4537] an invoice that cannot be sent rolls back all changes and reports the failure", async ({ request }) => {
    const a = itemId();
    await seed(request, a, 0);
    const r = await run(request, "inventory/update", { updates: [{ itemId: a, marked: true, newQuantity: "9" }], fault: "invoice-send", pendingOrder: { itemId: a, quantity: 2 } });
    expect(r.error).toBeTruthy();
    expect(await stockOf(request, a)).toEqual([0]);
  });

  // case: SWHJ9-C-4539@v1
  test("[SWHJ9-C-4539] a GET and a POST handled at the same time are each treated as their own method", async ({ request }) => {
    const [g, p] = await Promise.all([
      request.get("/api/supplier/request-processor"),
      request.post("/api/supplier/request-processor", { form: { currentScreen: "logout" } }),
    ]);
    expect((await g.json()).forwardedTo).toBe("/index.jsp");
    expect((await p.json()).forwardedTo).not.toBe("/index.jsp");
  });

  // case: SWHJ9-C-4540@v1
  test("[SWHJ9-C-4540] many concurrent GETs and POSTs each get the response of their own method", async ({ request }) => {
    const calls = Array.from({ length: 40 }, (_, i) =>
      i % 2 === 0
        ? request.get("/api/supplier/request-processor").then(async (r) => ({ get: true, body: await r.json() }))
        : request.post("/api/supplier/request-processor", { form: { currentScreen: "logout" } }).then(async (r) => ({ get: false, body: await r.json() })),
    );
    for (const c of await Promise.all(calls)) {
      if (c.get) expect(c.body.forwardedTo).toBe("/index.jsp");
      else expect(c.body.forwardedTo).not.toBe("/index.jsp");
    }
  });

  // case: SWHJ9-C-4543@v1
  test("[SWHJ9-C-4543] a legacy supplier order document with all parts and one LineItem is accepted", async ({ request }) => {
    const r = await res(request, "schema/validate-structure", { document: "LegacySupplierOrder", children: ["orderid", "orderdate", "shipaddress", "LineItem"] });
    expect(r.valid).toBe(true);
  });

  // case: SWHJ9-C-4544@v1
  test("[SWHJ9-C-4544] a legacy supplier order document without a line item is refused", async ({ request }) => {
    const r = await res(request, "schema/validate-structure", { document: "LegacySupplierOrder", children: ["orderid", "orderdate", "shipaddress"] });
    expect(r.valid).toBe(false);
  });

  // case: SWHJ9-C-4545@v1
  test("[SWHJ9-C-4545] an order approval message on the approvals queue is received and handled", async ({ request }) => {
    const r = await res(request, "queue/deliver", { queue: "order-approvals", text: "<approval/>" });
    expect(r.received).toBe(true);
    expect(r.handled).toBe(true);
  });

  // case: SWHJ9-C-4546@v1
  test("[SWHJ9-C-4546] an address starting with /supplier is answered by the supplier application", async ({ request }) => {
    const r = await request.get("/supplier/");
    expect(r.status()).toBeLessThan(400);
  });

  // case: SWHJ9-C-4552@v1
  test("[SWHJ9-C-4552] an operation failing after changing the first of two records changes neither", async ({ request }) => {
    const a = itemId(), b = itemId();
    await seed(request, a, 9); await seed(request, b, 9);
    await fails(request, "unit-of-work/change-two", { itemIds: [a, b], quantity: 1, fault: "after-first" });
    expect(await stockOf(request, a)).toEqual([9]);
    expect(await stockOf(request, b)).toEqual([9]);
  });

  // case: SWHJ9-C-4553@v1
  test("[SWHJ9-C-4553] an operation called inside a caller's unit of work is rolled back with the caller", async ({ request }) => {
    const a = itemId();
    await seed(request, a, 9);
    await res(request, "unit-of-work/call-and-undo", { operation: "inventory/set-quantity", args: { itemId: a, quantity: 1 } });
    expect(await stockOf(request, a)).toEqual([9]);
  });

  // case: SWHJ9-C-4554@v1
  test("[SWHJ9-C-4554] a message whose handling fails after some changes leaves none of them", async ({ request }) => {
    const po = ids("PO");
    const r = await run(request, "consumer/on-message", { text: poXml(po, [{ itemId: "EST-1", quantity: 1 }]), fault: "after-store" });
    expect(r.error).toBeTruthy();
    expect(await rows(request, "supplier_order", { poId: po })).toEqual([]);
  });

  // case: SWHJ9-C-4557@v1
  test("[SWHJ9-C-4557] a supplier purchase order message on its queue is received and processed", async ({ request }) => {
    const po = ids("PO");
    const r = await res(request, "queue/deliver", { queue: "supplier-purchase-orders", text: poXml(po, [{ itemId: "EST-1", quantity: 1 }]) });
    expect(r.received).toBe(true);
    expect(await rows(request, "supplier_order", { poId: po })).toHaveLength(1);
  });

  // case: SWHJ9-C-4558@v1
  test("[SWHJ9-C-4558] order fulfilment uses the configured catalog service address", async ({ request }) => {
    const r = await res(request, "fulfilment/catalog-address", { settings: { "supplier.catalog.url": "http://catalog.env-a.test" } });
    expect(r.address).toBe("http://catalog.env-a.test");
  });

  // case: SWHJ9-C-4559@v1
  test("[SWHJ9-C-4559] another environment's configured catalog address is the one used", async ({ request }) => {
    const r = await res(request, "fulfilment/catalog-address", { settings: { "supplier.catalog.url": "http://catalog.env-b.test" } });
    expect(r.address).toBe("http://catalog.env-b.test");
  });

  // case: SWHJ9-C-4582@v1
  test("[SWHJ9-C-4582] the invoice step is ready to publish when the invoice topic is available", async ({ request }) => {
    const r = await res(request, "transition/prepare", {});
    expect(r.ready).toBe(true);
  });

  // case: SWHJ9-C-4583@v1
  test("[SWHJ9-C-4583] an unreachable invoice topic fails preparation with a transition error carrying the cause", async ({ request }) => {
    const msg = await fails(request, "transition/prepare", { fault: { invoiceTopic: "topic gone" } });
    expect(msg).toContain("topic gone");
  });

  // case: SWHJ9-C-4584@v1
  test("[SWHJ9-C-4584] an unavailable status store fails creation with 'Got naming exception! not bound'", async ({ request }) => {
    const msg = await fails(request, "order-status/create-manager", { fault: { statusStore: "not bound" } });
    expect(msg).toBe("Got naming exception! not bound");
  });

  // case: SWHJ9-C-4589@v1
  test("[SWHJ9-C-4589] by default a third-party order is checked against the DTD with no entity catalog", async ({ request }) => {
    const r = await res(request, "supplier-order-doc/handler-defaults", {});
    expect(r.xsd).toBe(false);
    expect(r.catalog ?? null).toBeNull();
  });

  // case: SWHJ9-C-4597@v1
  test("[SWHJ9-C-4597] by default an invoice document is checked against the DTD with no entity catalog", async ({ request }) => {
    const r = await res(request, "invoice-doc/handler-defaults", {});
    expect(r.xsd).toBe(false);
    expect(r.catalog ?? null).toBeNull();
  });

  // case: SWHJ9-C-4613@v1
  test("[SWHJ9-C-4613] by default supplier order XML is validated against TPA-SupplierOrder 1.0 with no catalog", async ({ request }) => {
    const r = await res(request, "supplier-order-doc/handler-defaults", {});
    expect(r.validating).toBe(true);
    expect(r.schema).toBe(TPA_DTD);
    expect(r.catalog ?? null).toBeNull();
  });

  // case: SWHJ9-C-4619@v1
  test("[SWHJ9-C-4619] the order fulfilment service is created and ready", async ({ request }) => {
    const r = await res(request, "fulfilment/create-service", {});
    expect(r.ready).toBe(true);
  });

  // case: SWHJ9-C-4620@v1
  test("[SWHJ9-C-4620] failing document handler setup fails creation with a runtime error carrying the cause", async ({ request }) => {
    const msg = await fails(request, "fulfilment/create-service", { fault: { documentHandlers: "handlers broke" } });
    expect(msg).toContain("handlers broke");
  });

  // case: SWHJ9-C-4621@v1
  test("[SWHJ9-C-4621] an unreachable store fails creation with a runtime error carrying the cause", async ({ request }) => {
    const msg = await fails(request, "fulfilment/create-service", { fault: { store: "store down" } });
    expect(msg).toContain("store down");
  });

  // case: SWHJ9-C-4622@v1
  test("[SWHJ9-C-4622] processing valid PO XML with stock stores the order and returns the invoice XML", async ({ request }) => {
    const po = ids("PO"), item = itemId();
    await seed(request, item, 10);
    const inv = await res(request, "fulfilment/receive-po", { xml: poXml(po, [{ itemId: item, quantity: 1 }]) });
    expect(await rows(request, "supplier_order", { poId: po })).toHaveLength(1);
    expect(typeof inv).toBe("string");
  });

  // case: SWHJ9-C-4623@v1
  test("[SWHJ9-C-4623] processing valid PO XML out of stock stores the order and returns null", async ({ request }) => {
    const po = ids("PO"), item = itemId();
    await seed(request, item, 0);
    const inv = await res(request, "fulfilment/receive-po", { xml: poXml(po, [{ itemId: item, quantity: 1 }]) });
    expect(inv ?? null).toBeNull();
    expect(await rows(request, "supplier_order", { poId: po })).toHaveLength(1);
  });

  // case: SWHJ9-C-4624@v1
  test("[SWHJ9-C-4624] unreadable PO XML reports an XML document error", async ({ request }) => {
    expect(await fails(request, "fulfilment/receive-po", { xml: "<<not xml" })).toMatch(/xml\s*document/i);
  });

  // case: SWHJ9-C-4625@v1
  test("[SWHJ9-C-4625] an order that cannot be stored reports the creation error", async ({ request }) => {
    const msg = await fails(request, "fulfilment/receive-po", { xml: poXml(ids("PO"), [{ itemId: "EST-1", quantity: 1 }]), fault: { create: "cannot store" } });
    expect(msg).toContain("cannot store");
  });

  // case: SWHJ9-C-4626@v1
  test("[SWHJ9-C-4626] the inventory request handler starts and accepts requests when its services are available", async ({ request }) => {
    const r = await res(request, "inventory-handler/start", {});
    expect(r.available).toBe(true);
  });

  // case: SWHJ9-C-4627@v1
  test("[SWHJ9-C-4627] a missing service is logged and the handler reports itself unavailable", async ({ request }) => {
    const r = await run(request, "inventory-handler/start", { fault: { service: "inventory" } });
    expect(r.result?.available).toBe(false);
    expect((r.stderr ?? []).length + (r.stdout ?? []).length).toBeGreaterThan(0);
  });

  // case: SWHJ9-C-4628@v1
  test("[SWHJ9-C-4628] an update producing two invoices sends both and keeps the changes", async ({ request }) => {
    const a = itemId();
    await seed(request, a, 0);
    const r = await res(request, "inventory/update", { updates: [{ itemId: a, marked: true, newQuantity: "7" }], pendingInvoices: 2 });
    expect(r.invoicesSent).toBe(2);
    expect(await stockOf(request, a)).toEqual([7]);
  });

  // case: SWHJ9-C-4629@v1
  test("[SWHJ9-C-4629] an invoice that cannot be sent rolls the request back and reports the failure", async ({ request }) => {
    const a = itemId();
    await seed(request, a, 0);
    const r = await run(request, "inventory/update", { updates: [{ itemId: a, marked: true, newQuantity: "7" }], pendingInvoices: 1, fault: "invoice-send" });
    expect(r.error).toBeTruthy();
    expect(await stockOf(request, a)).toEqual([0]);
  });

  // case: SWHJ9-C-4630@v1
  test("[SWHJ9-C-4630] an update naming a nonexistent item rolls the request back and reports the failure", async ({ request }) => {
    const a = itemId();
    await seed(request, a, 3);
    const r = await run(request, "inventory/update", { updates: [{ itemId: a, marked: true, newQuantity: "7" }, { itemId: "NO-SUCH-ID", marked: true, newQuantity: "1" }] });
    expect(r.error).toBeTruthy();
    expect(await stockOf(request, a)).toEqual([3]);
  });

  // case: SWHJ9-C-4632@v1
  test("[SWHJ9-C-4632] a POST naming logout arriving during a GET shows logout while the GET shows the entry page", async ({ request }) => {
    const [g, p] = await Promise.all([
      request.get("/api/supplier/request-processor"),
      request.post("/api/supplier/request-processor", { form: { currentScreen: "logout" } }),
    ]);
    expect((await g.json()).forwardedTo).toBe("/index.jsp");
    expect((await p.json()).forwardedTo).toMatch(/logout/i);
  });

  // case: SWHJ9-C-4633@v1
  test("[SWHJ9-C-4633] a POST naming display inventory after a GET shows the inventory display page", async ({ request }) => {
    await request.get("/api/supplier/request-processor");
    const p = await request.post("/api/supplier/request-processor", { form: { currentScreen: "displayinventory" } });
    expect((await p.json()).forwardedTo).toMatch(/inventory/i);
  });

  // case: SWHJ9-C-4639@v1
  test("[SWHJ9-C-4639] the consumer starts ready to receive messages when its services are set up", async ({ request }) => {
    const r = await res(request, "consumer/start", {});
    expect(r.ready).toBe(true);
  });

  // case: SWHJ9-C-4640@v1
  test("[SWHJ9-C-4640] a sender that cannot be set up fails the start with a runtime error carrying the cause", async ({ request }) => {
    const msg = await fails(request, "consumer/start", { fault: { sender: "sender broke" } });
    expect(msg).toContain("sender broke");
  });

  // case: SWHJ9-C-4641@v1
  test("[SWHJ9-C-4641] a message with a shippable purchase order has its invoice sent", async ({ request }) => {
    const po = ids("PO"), item = itemId();
    await seed(request, item, 10);
    const r = await res(request, "consumer/on-message", { text: poXml(po, [{ itemId: item, quantity: 1 }]) });
    expect(r.invoicesSent).toBe(1);
  });

  // case: SWHJ9-C-4642@v1
  test("[SWHJ9-C-4642] a message with an unshippable order sends nothing and the order waits for inventory", async ({ request }) => {
    const po = ids("PO"), item = itemId();
    await seed(request, item, 0);
    const r = await res(request, "consumer/on-message", { text: poXml(po, [{ itemId: item, quantity: 1 }]) });
    expect(r.invoicesSent).toBe(0);
    expect((await rows(request, "supplier_order", { poId: po }))[0].po_status).toBe("PENDING");
  });

  // case: SWHJ9-C-4643@v1
  test("[SWHJ9-C-4643] a message with unreadable XML fails handling with a runtime error carrying the cause", async ({ request }) => {
    expect(await fails(request, "consumer/on-message", { text: "<<not xml" })).toMatch(/xml\s*document/i);
  });

  // case: SWHJ9-C-4644@v1
  test("[SWHJ9-C-4644] an invoice that cannot be sent fails the message handling with the cause", async ({ request }) => {
    const item = itemId();
    await seed(request, item, 10);
    const msg = await fails(request, "consumer/on-message", { text: poXml(ids("PO"), [{ itemId: item, quantity: 1 }]), fault: { invoiceSend: "send broke" } });
    expect(msg).toContain("send broke");
  });

  // case: SWHJ9-C-4645@v1
  test("[SWHJ9-C-4645] three pending orders of which two ship give a collection of two invoices", async ({ request }) => {
    await res(request, "reset");
    const have = itemId(), none = itemId();
    await seed(request, have, 10); await seed(request, none, 0);
    for (const i of [have, none, have]) await res(request, "supplier-order/create-from-data", { poId: ids("PO"), poDate: 1773537000000, shippingDate: 1773537000000, lines: [{ itemId: i, quantity: 1 }] });
    expect(await res(request, "fulfilment/process-pending")).toHaveLength(2);
  });

  // case: SWHJ9-C-4646@v1
  test("[SWHJ9-C-4646] a document error on the second order is recorded with its id and the others are still processed", async ({ request }) => {
    await res(request, "reset");
    const item = itemId();
    await seed(request, item, 10);
    const pos = [ids("PO"), ids("PO"), ids("PO")];
    for (const p of pos) await res(request, "supplier-order/create-from-data", { poId: p, poDate: 1773537000000, shippingDate: 1773537000000, lines: [{ itemId: item, quantity: 1 }] });
    const r = await run(request, "fulfilment/process-pending", { fault: { documentErrorOrder: pos[1] } });
    expect(r.error).toBeUndefined();
    expect(r.result).toHaveLength(2);
    expect((r.stderr ?? []).concat(r.stdout ?? []).join("\n")).toContain(pos[1]);
  });

  // case: SWHJ9-C-4647@v1
  test("[SWHJ9-C-4647] processing with no PENDING orders returns an empty collection", async ({ request }) => {
    await res(request, "reset");
    expect(await res(request, "fulfilment/process-pending")).toEqual([]);
  });

  // case: SWHJ9-C-4648@v1
  test("[SWHJ9-C-4648] a failing search for pending orders reports the error to the caller", async ({ request }) => {
    const r = await run(request, "fulfilment/process-pending", { fault: "search" });
    expect(r.error).toBeTruthy();
  });

  // case: SWHJ9-C-4649@v1
  test("[SWHJ9-C-4649] starting the workflow creates a record with the order id and status", async ({ request }) => {
    const po = ids("PO");
    await res(request, "order-status/start-workflow", { orderId: po, status: "PENDING" });
    expect(await res(request, "order-status/get", { orderId: po })).toBe("PENDING");
  });

  // case: SWHJ9-C-4650@v1
  test("[SWHJ9-C-4650] starting the workflow with an empty status creates the record without a validation error", async ({ request }) => {
    const r = await run(request, "order-status/start-workflow", { orderId: ids("PO"), status: "" });
    expect(r.error).toBeUndefined();
  });

  // case: SWHJ9-C-4651@v1
  test("[SWHJ9-C-4651] a record that cannot be created reports the creation error", async ({ request }) => {
    const msg = await fails(request, "order-status/start-workflow", { orderId: ids("PO"), status: "PENDING", fault: { create: "create broke" } });
    expect(msg).toContain("create broke");
  });

  // case: SWHJ9-C-4652@v1
  test("[SWHJ9-C-4652] a mapped public id gives the mapped location when XSD is not supported", async ({ request }) => {
    const r = await res(request, "supplier-order-doc/create-handler", { catalog: { [TPA_DTD]: "file:///mapped/location.dtd" }, xsdSupported: false });
    expect(r.systemId).toBe("file:///mapped/location.dtd");
  });

  // case: SWHJ9-C-4653@v1
  test("[SWHJ9-C-4653] with no mapping and XSD supported the default XSD system id is used", async ({ request }) => {
    const r = await res(request, "supplier-order-doc/create-handler", { catalog: {}, xsdSupported: true });
    expect(r.systemId).toBe((await res(request, "supplier-order-doc/constants", {})).defaultXsdSystemId);
  });

  // case: SWHJ9-C-4654@v1
  test("[SWHJ9-C-4654] with no mapping and XSD not supported the default DTD system id is used", async ({ request }) => {
    const r = await res(request, "supplier-order-doc/create-handler", { catalog: {}, xsdSupported: false });
    expect(r.systemId).toBe((await res(request, "supplier-order-doc/constants", {})).defaultDtdSystemId);
  });

  // case: SWHJ9-C-4655@v1
  test("[SWHJ9-C-4655] an unreadable catalog writes the stack trace to the error output and raises an XML document error with the cause", async ({ request }) => {
    const r = await run(request, "supplier-order-doc/create-handler", { catalog: "unreadable", xsdSupported: false, fault: { catalog: "catalog broke" } });
    expect(r.error).toContain("catalog broke");
    expect((r.stderr ?? []).length).toBeGreaterThan(0);
  });

  // case: SWHJ9-C-4656@v1
  test("[SWHJ9-C-4656] a document builder failure is reported unwrapped", async ({ request }) => {
    const r = await run(request, "supplier-order-doc/create-handler", { catalog: {}, xsdSupported: false, fault: { documentBuilder: "builder broke" } });
    expect(r.error).toBe("builder broke");
  });

  // case: SWHJ9-C-4666@v1
  test("[SWHJ9-C-4666] inventory 3 against a line of 5 answers false and stays 3", async ({ request }) => {
    const id = itemId();
    await seed(request, id, 3);
    expect(await res(request, "fulfilment/reserve-inventory", { itemId: id, quantity: 5 })).toBe(false);
    expect(await stockOf(request, id)).toEqual([3]);
  });

  // case: SWHJ9-C-4667@v1
  test("[SWHJ9-C-4667] inventory 5 against a line of 5 answers true and becomes 0", async ({ request }) => {
    const id = itemId();
    await seed(request, id, 5);
    expect(await res(request, "fulfilment/reserve-inventory", { itemId: id, quantity: 5 })).toBe(true);
    expect(await stockOf(request, id)).toEqual([0]);
  });

  // case: SWHJ9-C-4668@v1
  test("[SWHJ9-C-4668] inventory 8 against a line of 5 answers true and becomes 3", async ({ request }) => {
    const id = itemId();
    await seed(request, id, 8);
    expect(await res(request, "fulfilment/reserve-inventory", { itemId: id, quantity: 5 })).toBe(true);
    expect(await stockOf(request, id)).toEqual([3]);
  });

  // case: SWHJ9-C-4669@v1
  test("[SWHJ9-C-4669] an item with no inventory record answers false without an error", async ({ request }) => {
    const r = await run(request, "fulfilment/reserve-inventory", { itemId: "NO-SUCH-ID", quantity: 1 });
    expect(r.error).toBeUndefined();
    expect(r.result).toBe(false);
  });
});
