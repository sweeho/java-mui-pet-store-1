import { expect, test } from "@playwright/test";
import { approvalXml, as, failure, invoiceXml, poXml, queue, res, reset, rows, run, uid } from "./harness";

// Written from the approved cases of order-processing (changed cases); each test cites its case above it.

test.beforeEach(async ({ request }) => reset(request));

type Req = Parameters<typeof res>[0];
const pm = (r: Req, orderId: string, status: string) => res(r, "manager.create", { orderId, status });
const invoice = (id: string) => invoiceXml(id, [{ itemId: "A", quantity: 1 }]);

test.describe("order-processing: caller role and XML validation switches", () => {
  // case: SWHJ9-C-3706@v1
  test("[SWHJ9-C-3706] a purchase order message from a sender with no role is processed", async ({ request }) => {
    const r = await run(request, "purchaseOrderMdb.onMessage", { message: poXml({ orderId: uid("PO") }), ...as([]) });
    expect(r.error).toBeUndefined();
    expect(r.status).toBeUndefined();
  });

  // case: SWHJ9-C-3707@v1
  test("[SWHJ9-C-3707] an invoice message from a sender with no role is processed", async ({ request }) => {
    const id = uid("INV");
    await pm(request, id, "APPROVED");
    const r = await run(request, "invoiceMdb.onMessage", { message: invoice(id), orderItemsShipped: "all", ...as([]) });
    expect(r.error).toBeUndefined();
    expect(r.status).toBeUndefined();
  });

  const badPo = () => poXml({ orderId: uid("PO") }).replace("</PurchaseOrder>", "<Unknown/></PurchaseOrder>");
  // case: SWHJ9-C-3712@v1
  test("[SWHJ9-C-3712] with purchase order validation on, a non-conforming document is refused", async ({ request }) => {
    await failure(request, "purchaseOrderMdb.onMessage", { message: badPo(), settings: { "opc.xml.validation.PurchaseOrder": true } });
  });
  // case: SWHJ9-C-3713@v1
  test("[SWHJ9-C-3713] with purchase order validation off, a non-conforming document is not rejected", async ({ request }) => {
    const r = await run(request, "purchaseOrderMdb.onMessage", { message: badPo(), settings: { "opc.xml.validation.PurchaseOrder": false } });
    expect(r.error).toBeUndefined();
  });

  const badInvoice = (id: string) => invoice(id).replace("</tpai:Invoice>", "<tpai:Unknown/></tpai:Invoice>");
  // case: SWHJ9-C-3714@v1
  test("[SWHJ9-C-3714] with invoice validation on, a non-conforming invoice is refused", async ({ request }) => {
    const id = uid("INV");
    await pm(request, id, "APPROVED");
    await failure(request, "invoiceMdb.onMessage", { message: badInvoice(id), orderItemsShipped: "all", settings: { "opc.xml.validation.Invoice": true } });
  });
  // case: SWHJ9-C-3715@v1
  test("[SWHJ9-C-3715] with invoice validation off, a non-conforming invoice is not rejected", async ({ request }) => {
    const id = uid("INV");
    await pm(request, id, "APPROVED");
    const r = await run(request, "invoiceMdb.onMessage", { message: badInvoice(id), orderItemsShipped: "all", settings: { "opc.xml.validation.Invoice": false } });
    expect(r.error).toBeUndefined();
  });
  // case: SWHJ9-C-3812@v1
  test("[SWHJ9-C-3812] with invoice validation configured off, conformance of an invoice is not checked", async ({ request }) => {
    const id = uid("INV");
    await pm(request, id, "APPROVED");
    const r = await run(request, "invoiceMdb.onMessage", { message: badInvoice(id), orderItemsShipped: "all", settings: { "opc.xml.validation.Invoice": false } });
    expect(r.error).toBeUndefined();
  });

  const schemaBadInvoice = (id: string) => invoice(id).replace('quantity="1"', 'quantity="not-a-number"');
  const schemaOnly = { "opc.xml.validation.Invoice": false };
  // case: SWHJ9-C-3716@v1
  test("[SWHJ9-C-3716] with invoice schema validation on, a schema-violating invoice is refused", async ({ request }) => {
    const id = uid("INV");
    await pm(request, id, "APPROVED");
    await failure(request, "invoiceMdb.onMessage", { message: schemaBadInvoice(id), orderItemsShipped: "all", settings: { ...schemaOnly, "opc.xml.xsdValidation.Invoice": true } });
  });
  // case: SWHJ9-C-3717@v1
  test("[SWHJ9-C-3717] with invoice schema validation off, a schema-violating invoice is not rejected on schema grounds", async ({ request }) => {
    const id = uid("INV");
    await pm(request, id, "APPROVED");
    const r = await run(request, "invoiceMdb.onMessage", { message: schemaBadInvoice(id), orderItemsShipped: "all", settings: { ...schemaOnly, "opc.xml.xsdValidation.Invoice": false } });
    expect(r.error).toBeUndefined();
  });

  const badApproval = (id: string) => approvalXml([{ id, status: "APPROVED" }]).replace("</OrderApproval>", "<Unknown/></OrderApproval>");
  // case: SWHJ9-C-3718@v1
  test("[SWHJ9-C-3718] with order approval validation on, a non-conforming approval is refused", async ({ request }) => {
    const id = uid("O");
    await pm(request, id, "PENDING");
    await failure(request, "orderApprovalMdb.onMessage", { message: badApproval(id), settings: { "opc.xml.validation.OrderApproval": true } });
  });
  // case: SWHJ9-C-3719@v1
  test("[SWHJ9-C-3719] with order approval validation off, a non-conforming approval is not rejected", async ({ request }) => {
    const id = uid("O");
    await pm(request, id, "DENIED");
    const r = await run(request, "orderApprovalMdb.onMessage", { message: badApproval(id), settings: { "opc.xml.validation.OrderApproval": false } });
    expect(r.error).toBeUndefined();
  });

  const schemaBadApproval = (id: string) => approvalXml([{ id, status: "DENIED" }]).replace("<OrderStatus>", '<OrderStatus bad="1">');
  // case: SWHJ9-C-3720@v1
  test("[SWHJ9-C-3720] with approval schema validation on, a schema-violating approval is refused", async ({ request }) => {
    const id = uid("O");
    await pm(request, id, "PENDING");
    await failure(request, "orderApprovalMdb.onMessage", { message: schemaBadApproval(id), settings: { "opc.xml.validation.OrderApproval": false, "opc.xml.xsdValidation.OrderApproval": true } });
  });
  // case: SWHJ9-C-3721@v1
  test("[SWHJ9-C-3721] with approval schema validation off, a schema-violating approval is not rejected on schema grounds", async ({ request }) => {
    const id = uid("O");
    await pm(request, id, "PENDING");
    const r = await run(request, "orderApprovalMdb.onMessage", { message: schemaBadApproval(id), settings: { "opc.xml.validation.OrderApproval": false, "opc.xml.xsdValidation.OrderApproval": false } });
    expect(r.error).toBeUndefined();
  });

  // case: SWHJ9-C-3864@v1
  test("[SWHJ9-C-3864] XSD validation is on for invoices and off for order approvals independently", async ({ request }) => {
    const settings = { "opc.xml.validation.Invoice": false, "opc.xml.validation.OrderApproval": false, "opc.xml.xsdValidation.Invoice": true, "opc.xml.xsdValidation.OrderApproval": false };
    const inv = uid("INV");
    await pm(request, inv, "APPROVED");
    await failure(request, "invoiceMdb.onMessage", { message: schemaBadInvoice(inv), orderItemsShipped: "all", settings });
    const ap = uid("O");
    await pm(request, ap, "PENDING");
    const r = await run(request, "orderApprovalMdb.onMessage", { message: schemaBadApproval(ap), settings });
    expect(r.error).toBeUndefined();
  });

  // case: SWHJ9-C-3813@v1
  test("[SWHJ9-C-3813] the document type of an XML document is resolved through the configured catalog address", async ({ request }) => {
    const url = "http://catalog.example.test/catalog";
    const r = await res(request, "xmlDocument.resolveDocumentType", { document: poXml(), settings: { "url/EntityCatalogURL": url } });
    expect(JSON.stringify(r)).toContain(url);
  });

  // case: SWHJ9-C-3781@v1
  test("[SWHJ9-C-3781] each environment handles an order document with its own entity catalog address", async ({ request }) => {
    for (const url of ["http://catalog.dev.test/c", "http://catalog.prod.test/c"]) {
      const r = await res(request, "xmlDocument.resolveDocumentType", { document: poXml(), settings: { "url/EntityCatalogURL": url } });
      expect(JSON.stringify(r)).toContain(url);
    }
  });
});

test.describe("order-processing: queue sending", () => {
  // case: SWHJ9-C-3724@v1
  test("[SWHJ9-C-3724] a text message sent to a reachable queue returns without error and arrives", async ({ request }) => {
    const text = `<m id="${uid("m")}"/>`;
    await res(request, "jms.sendText", { queue: "OrderQueue", text });
    expect(await queue(request, "OrderQueue")).toEqual([text]);
  });
  // case: SWHJ9-C-3725@v1
  test("[SWHJ9-C-3725] a send the queue cannot accept is reported to the caller", async ({ request }) => {
    await failure(request, "jms.sendText", { queue: "OrderQueue", text: "<m/>", inject: { fail: "send" } });
    expect(await queue(request, "OrderQueue")).toEqual([]);
  });
  // case: SWHJ9-C-3726@v1
  test("[SWHJ9-C-3726] a failing close after a send is written to the error output and not reported", async ({ request }) => {
    const r = await run(request, "jms.sendText", { queue: "OrderQueue", text: "<m/>", inject: { fail: "close" } });
    expect(r.error).toBeUndefined();
    const lines = r.stderr ?? [];
    const i = lines.findIndex((l) => /clos/i.test(l));
    expect(i, "a line says closing the connection failed").toBeGreaterThanOrEqual(0);
    expect(lines.length, "the exception follows that line").toBeGreaterThan(i + 1);
  });
});

test.describe("order-processing: order event controller", () => {
  // case: SWHJ9-C-3727@v1
  test("[SWHJ9-C-3727] an event sent to a removed controller is not processed", async ({ request }) => {
    const id = uid("PO");
    await res(request, "orderEventController.remove");
    const r = await run(request, "orderEventController.handleEvent", { event: poXml({ orderId: id }) });
    expect(r.result?.processed).not.toBe(true);
    expect(await rows(request, "purchase_order", { poId: id })).toEqual([]);
  });
  // case: SWHJ9-C-3816@v1
  test("[SWHJ9-C-3816] a handleable event returns the response of its handling", async ({ request }) => {
    const r = await res(request, "orderEventController.handleEvent", { event: poXml({ orderId: uid("PO") }) });
    expect(r).toBeTruthy();
  });
  // case: SWHJ9-C-3817@v1
  test("[SWHJ9-C-3817] an event whose handling fails reports the failure to the caller", async ({ request }) => {
    await failure(request, "orderEventController.handleEvent", { event: poXml({ orderId: uid("PO") }), inject: { fail: "handler" } });
  });
});

test.describe("order-processing: approval transition", () => {
  const pos = ["<PO n='1'/>", "<PO n='2'/>"];
  const mail = "<Mail/>";
  // case: SWHJ9-C-3728@v1
  test("[SWHJ9-C-3728] all sends succeed: both purchase orders in order, then the mail message", async ({ request }) => {
    await res(request, "orderApprovalTransition.perform", { purchaseOrders: pos, mail });
    expect(await queue(request, "SupplierPurchaseOrderQueue")).toEqual(pos);
    expect(await queue(request, "MailQueue")).toEqual([mail]);
  });
  // case: SWHJ9-C-3729@v1
  test("[SWHJ9-C-3729] a refused mail message raises a transition failure and leaves no purchase order sent", async ({ request }) => {
    const f = await failure(request, "orderApprovalTransition.perform", { purchaseOrders: pos, mail, inject: { fail: "send", target: "MailQueue" } });
    expect(f.errorType).toBe("TransitionException");
    expect(f.cause).toBeTruthy();
    expect(await queue(request, "SupplierPurchaseOrderQueue")).toEqual([]);
  });
  // case: SWHJ9-C-3730@v1
  test("[SWHJ9-C-3730] a second purchase order that cannot be sent leaves no purchase order and no mail sent", async ({ request }) => {
    const f = await failure(request, "orderApprovalTransition.perform", { purchaseOrders: pos, mail, inject: { fail: "send", target: "SupplierPurchaseOrderQueue", index: 1 } });
    expect(f.errorType).toBe("TransitionException");
    expect(f.cause).toBeTruthy();
    expect(await queue(request, "SupplierPurchaseOrderQueue")).toEqual([]);
    expect(await queue(request, "MailQueue")).toEqual([]);
  });

  // case: SWHJ9-C-3821@v1
  test("[SWHJ9-C-3821] a set-up approval transition sends to both queues", async ({ request }) => {
    await res(request, "orderApprovalTransition.setup");
    await res(request, "orderApprovalTransition.perform", { purchaseOrders: [pos[0]], mail });
    expect(await queue(request, "SupplierPurchaseOrderQueue")).toEqual([pos[0]]);
    expect(await queue(request, "MailQueue")).toEqual([mail]);
  });
  // case: SWHJ9-C-3822@v1
  test("[SWHJ9-C-3822] an unavailable supplier queue fails the set-up with a transition failure carrying the cause", async ({ request }) => {
    const f = await failure(request, "orderApprovalTransition.setup", { inject: { fail: "lookup", target: "SupplierPurchaseOrderQueue" } });
    expect(f.errorType).toBe("TransitionException");
    expect(f.cause).toBeTruthy();
  });
});

test.describe("order-processing: purchase order and invoice transitions", () => {
  // case: SWHJ9-C-3823@v1
  test("[SWHJ9-C-3823] a set-up purchase order transition sends to the order approval queue", async ({ request }) => {
    await res(request, "purchaseOrderTransition.setup");
    await res(request, "purchaseOrderTransition.perform", { xml: "<a/>" });
    expect(await queue(request, "OrderApprovalQueue")).toEqual(["<a/>"]);
  });
  // case: SWHJ9-C-3824@v1
  test("[SWHJ9-C-3824] an unavailable messaging connection fails the set-up with a transition failure carrying the cause", async ({ request }) => {
    const f = await failure(request, "purchaseOrderTransition.setup", { inject: { fail: "lookup", target: "connection" } });
    expect(f.errorType).toBe("TransitionException");
    expect(f.cause).toBeTruthy();
  });

  // case: SWHJ9-C-3818@v1
  // case: SWHJ9-C-3870@v1
  test("[SWHJ9-C-3818] [SWHJ9-C-3870] an invoice message with content is sent to the completed-order mail queue", async ({ request }) => {
    await res(request, "invoiceTransition.setup");
    await res(request, "invoiceTransition.perform", { xml: "<Mail/>" });
    expect(await queue(request, "MailCompletedOrderQueue")).toEqual(["<Mail/>"]);
  });
  // case: SWHJ9-C-3819@v1
  test("[SWHJ9-C-3819] a missing invoice message sends nothing and records the reason", async ({ request }) => {
    const r = await res(request, "invoiceTransition.perform", {});
    expect(await queue(request, "MailCompletedOrderQueue")).toEqual([]);
    expect(r?.reason).toBeTruthy();
  });
  // case: SWHJ9-C-3820@v1
  test("[SWHJ9-C-3820] a messaging error on send raises a transition failure carrying the cause", async ({ request }) => {
    const f = await failure(request, "invoiceTransition.perform", { xml: "<Mail/>", inject: { fail: "send" } });
    expect(f.errorType).toBe("TransitionException");
    expect(f.cause).toBeTruthy();
  });
  // case: SWHJ9-C-3871@v1
  test("[SWHJ9-C-3871] an empty invoice message is not sent", async ({ request }) => {
    await res(request, "invoiceTransition.setup");
    await res(request, "invoiceTransition.perform", { xml: "" });
    expect(await queue(request, "MailCompletedOrderQueue")).toEqual([]);
  });
  // case: SWHJ9-C-3872@v1
  test("[SWHJ9-C-3872] an unobtainable completed-order mail queue fails the set-up with a transition failure carrying the cause", async ({ request }) => {
    const f = await failure(request, "invoiceTransition.setup", { inject: { fail: "lookup", target: "MailCompletedOrderQueue" } });
    expect(f.errorType).toBe("TransitionException");
    expect(f.cause).toBeTruthy();
  });

  const delegate = "OrderApprovalTransitionDelegate";
  // case: SWHJ9-C-3814@v1
  test("[SWHJ9-C-3814] the configured existing transition handler is created and used", async ({ request }) => {
    const r = await res(request, "transitionDelegate.create", { settings: { "param/transitiondelegate/OrderApprovalTD": delegate } });
    expect(JSON.stringify(r)).toContain(delegate);
  });
  // case: SWHJ9-C-3815@v1
  test("[SWHJ9-C-3815] an unknown transition handler name fails with a message-less transition failure carrying the original failure", async ({ request }) => {
    const f = await failure(request, "transitionDelegate.create", { settings: { "param/transitiondelegate/OrderApprovalTD": "NoSuchHandler" } });
    expect(f.errorType).toBe("TransitionException");
    expect(f.error ?? "").toBe("");
    expect(f.cause).toBeTruthy();
  });
});

test.describe("order-processing: invoice message handling", () => {
  // case: SWHJ9-C-3739@v1
  test("[SWHJ9-C-3739] an invoice for an unknown order fails with the cause and is delivered again", async ({ request }) => {
    const f = await failure(request, "invoiceMdb.onMessage", { message: invoice(uid("NONE")), inject: { fail: "finder" } });
    expect(f.cause).toBeTruthy();
    expect(f.redelivered).toBe(true);
  });
  // case: SWHJ9-C-3740@v1
  test("[SWHJ9-C-3740] an unreadable invoice document fails with the cause and is delivered again", async ({ request }) => {
    const f = await failure(request, "invoiceMdb.onMessage", { message: "<not-xml", inject: { fail: "xml" } });
    expect(f.cause).toBeTruthy();
    expect(f.redelivered).toBe(true);
  });
  // case: SWHJ9-C-3741@v1
  test("[SWHJ9-C-3741] an invoice message that is not text fails with a runtime error that wraps no other", async ({ request }) => {
    const f = await failure(request, "invoiceMdb.onMessage", { messageType: "bytes" });
    expect(f.cause).toBeUndefined();
  });
  // case: SWHJ9-C-3742@v1
  test("[SWHJ9-C-3742] an invoice that completes order O-1 performs the completed-order transition for O-1", async ({ request }) => {
    const id = uid("O-1");
    await pm(request, id, "APPROVED");
    const r = await res(request, "invoiceMdb.onMessage", { message: invoice(id), orderItemsShipped: "all" });
    expect(r.transitions).toEqual([expect.objectContaining({ orderId: id })]);
  });
  // case: SWHJ9-C-3743@v1
  test("[SWHJ9-C-3743] a failing completed-order transition is reported with its cause", async ({ request }) => {
    const id = uid("O-1");
    await pm(request, id, "APPROVED");
    const f = await failure(request, "invoiceMdb.onMessage", { message: invoice(id), orderItemsShipped: "all", inject: { fail: "transition" } });
    expect(f.cause).toBeTruthy();
  });
  // case: SWHJ9-C-3780@v1
  test("[SWHJ9-C-3780] an invoice published on the invoice topic is received and handled", async ({ request }) => {
    const id = uid("INV");
    await pm(request, id, "APPROVED");
    const r = await res(request, "jms.publish", { topic: "InvoiceTopic", text: invoice(id), orderItemsShipped: "all" });
    expect(r.handled).toBe(true);
  });
  // case: SWHJ9-C-3836@v1
  test("[SWHJ9-C-3836] an invoice handler whose needed destination is unavailable does not start and reports the cause", async ({ request }) => {
    const f = await failure(request, "invoiceMdb.start", { inject: { fail: "lookup" } });
    expect(f.cause).toBeTruthy();
  });
});

test.describe("order-processing: approval message handling", () => {
  const stored = async (r: Req, id: string) => {
    await pm(r, id, "PENDING");
    await res(r, "purchaseOrder.create", { order: { orderId: id, userId: "u", emailId: "e", orderDate: "2026-03-15", locale: "en_US", totalPrice: 1, lineItems: [] } });
  };
  // case: SWHJ9-C-3767@v1
  test("[SWHJ9-C-3767] an approval message with one approved order performs the transition with its supplier purchase order and mail approval", async ({ request }) => {
    const id = uid("O");
    await stored(request, id);
    const r = await res(request, "orderApprovalMdb.onMessage", { message: approvalXml([{ id, status: "APPROVED" }]) });
    expect(r.transition.supplierPurchaseOrders).toHaveLength(1);
    expect(r.transition.mailXml).toContain(id);
  });
  // case: SWHJ9-C-3768@v1
  test("[SWHJ9-C-3768] an approval message with no orders performs the transition with an empty supplier list and empty mail XML", async ({ request }) => {
    const r = await res(request, "orderApprovalMdb.onMessage", { message: approvalXml([]), settings: { "opc.xml.validation.OrderApproval": false } });
    expect(r.transition.supplierPurchaseOrders).toEqual([]);
    expect(r.transition.mailXml).not.toContain("<OrderId>");
  });
  // case: SWHJ9-C-3769@v1
  test("[SWHJ9-C-3769] an approval for an order that cannot be found fails with the cause", async ({ request }) => {
    const f = await failure(request, "orderApprovalMdb.onMessage", { message: approvalXml([{ id: uid("NONE"), status: "APPROVED" }]), inject: { fail: "finder" } });
    expect(f.cause).toBeTruthy();
  });
  // case: SWHJ9-C-3853@v1
  test("[SWHJ9-C-3853] the order approval handler starts ready to process approval messages", async ({ request }) => {
    expect((await res(request, "orderApprovalMdb.start")).ready).toBe(true);
  });
  // case: SWHJ9-C-3854@v1
  test("[SWHJ9-C-3854] a failing transition handler set-up stops the approval handler from starting with the original cause", async ({ request }) => {
    const f = await failure(request, "orderApprovalMdb.start", { inject: { fail: "transition" } });
    expect(f.cause).toBeTruthy();
  });
  // case: SWHJ9-C-3855@v1
  test("[SWHJ9-C-3855] purchase orders that cannot be reached stop the approval handler from starting with the original cause", async ({ request }) => {
    const f = await failure(request, "orderApprovalMdb.start", { inject: { fail: "lookup" } });
    expect(f.cause).toBeTruthy();
  });
  // case: SWHJ9-C-3863@v1
  test("[SWHJ9-C-3863] an approval message that fails part way stores none of its changes", async ({ request }) => {
    const id = uid("O");
    await stored(request, id);
    const f = await failure(request, "orderApprovalMdb.onMessage", { message: approvalXml([{ id, status: "APPROVED" }]), inject: { fail: "midway" } });
    expect(f.rolledBack).toBe(true);
    expect(await res(request, "processManager.getStatus", { orderId: id })).toBe("PENDING");
  });
});

test.describe("order-processing: purchase order message handling", () => {
  // case: SWHJ9-C-3775@v1
  test("[SWHJ9-C-3775] an auto-approvable purchase order has its approval XML sent onward", async ({ request }) => {
    const id = uid("PO");
    await res(request, "purchaseOrderMdb.onMessage", { message: poXml({ orderId: id, locale: "en_US", total: 100 }) });
    const sent = await queue(request, "OrderApprovalQueue");
    expect(sent).toHaveLength(1);
    expect(sent[0]).toContain(id);
  });
  // case: SWHJ9-C-3776@v1
  test("[SWHJ9-C-3776] a purchase order that cannot be auto-approved sends nothing and waits", async ({ request }) => {
    const id = uid("PO");
    await res(request, "purchaseOrderMdb.onMessage", { message: poXml({ orderId: id, locale: "en_US", total: 900 }) });
    expect(await queue(request, "OrderApprovalQueue")).toEqual([]);
    expect(await res(request, "processManager.getStatus", { orderId: id })).toBe("PENDING");
  });
  // case: SWHJ9-C-3777@v1
  test("[SWHJ9-C-3777] a failing transition fails the handling with the cause", async ({ request }) => {
    const f = await failure(request, "purchaseOrderMdb.onMessage", { message: poXml({ orderId: uid("PO"), total: 100 }), inject: { fail: "transition" } });
    expect(f.cause).toBeTruthy();
  });
  // case: SWHJ9-C-3778@v1
  test("[SWHJ9-C-3778] a purchase order message that is not text fails with an unwrapped runtime error", async ({ request }) => {
    const f = await failure(request, "purchaseOrderMdb.onMessage", { messageType: "bytes" });
    expect(f.cause).toBeUndefined();
  });
  // case: SWHJ9-C-3856@v1
  test("[SWHJ9-C-3856] the purchase order message handler starts ready to process messages", async ({ request }) => {
    expect((await res(request, "purchaseOrderMdb.start")).ready).toBe(true);
  });
  // case: SWHJ9-C-3857@v1
  test("[SWHJ9-C-3857] a status service that cannot be created stops the handler from starting with the original cause", async ({ request }) => {
    const f = await failure(request, "purchaseOrderMdb.start", { inject: { fail: "create", target: "ProcessManager" } });
    expect(f.cause).toBeTruthy();
  });
  // case: SWHJ9-C-3861@v1
  test("[SWHJ9-C-3861] a purchase order message that fails part way stores none of its changes", async ({ request }) => {
    const id = uid("PO");
    const f = await failure(request, "purchaseOrderMdb.onMessage", { message: poXml({ orderId: id }), inject: { fail: "midway" } });
    expect(f.rolledBack).toBe(true);
    expect(await rows(request, "purchase_order", { poId: id })).toEqual([]);
  });

  const check = async (r: Req, locale: string, total: number) => {
    const id = uid("PO");
    const out = await res(r, "purchaseOrderMdb.onMessage", { message: poXml({ orderId: id, locale, total }) });
    return { id, sent: await queue(r, "OrderApprovalQueue"), out };
  };
  // case: SWHJ9-C-3885@v1
  test("[SWHJ9-C-3885] a US order of 499.99 is auto-approved", async ({ request }) => {
    const { id, sent } = await check(request, "en_US", 499.99);
    expect(sent).toHaveLength(1);
    expect(sent[0]).toContain(id);
  });
  // case: SWHJ9-C-3886@v1
  test("[SWHJ9-C-3886] a US order of 500 sends no approval and waits for an administrator", async ({ request }) => {
    const { id, sent } = await check(request, "en_US", 500);
    expect(sent).toEqual([]);
    expect(await res(request, "processManager.getStatus", { orderId: id })).toBe("PENDING");
  });
  // case: SWHJ9-C-3887@v1
  test("[SWHJ9-C-3887] a Japan order of 49999 is auto-approved", async ({ request }) => {
    const { id, sent } = await check(request, "ja_JP", 49999);
    expect(sent).toHaveLength(1);
    expect(sent[0]).toContain(id);
  });
  // case: SWHJ9-C-3888@v1
  test("[SWHJ9-C-3888] a Japan order of 50000 sends no approval and waits for an administrator", async ({ request }) => {
    const { id, sent } = await check(request, "ja_JP", 50000);
    expect(sent).toEqual([]);
    expect(await res(request, "processManager.getStatus", { orderId: id })).toBe("PENDING");
  });
  // case: SWHJ9-C-3889@v1
  test("[SWHJ9-C-3889] an order of another locale sends no approval and waits for an administrator", async ({ request }) => {
    const { id, sent } = await check(request, "fr_FR", 1);
    expect(sent).toEqual([]);
    expect(await res(request, "processManager.getStatus", { orderId: id })).toBe("PENDING");
  });
});

test.describe("order-processing: applying status changes", () => {
  const stored = async (r: Req, id: string, status = "PENDING") => {
    await pm(r, id, status);
    await res(r, "purchaseOrder.create", { order: { orderId: id, userId: "u", emailId: "e", orderDate: "2026-03-15", locale: "en_US", totalPrice: 1, lineItems: [] } });
  };
  const statusOf = (r: Req, id: string) => res(r, "processManager.getStatus", { orderId: id });

  // case: SWHJ9-C-3770@v1
  test("[SWHJ9-C-3770] approving a pending order produces a supplier purchase order, a mail entry and status APPROVED", async ({ request }) => {
    const id = uid("O");
    await stored(request, id);
    const r = await res(request, "orderApprovalWork.process", { message: approvalXml([{ id, status: "APPROVED" }]) });
    expect(r.supplierPurchaseOrders).toHaveLength(1);
    expect(r.mailXml).toContain(id);
    expect(await statusOf(request, id)).toBe("APPROVED");
  });
  // case: SWHJ9-C-3771@v1
  test("[SWHJ9-C-3771] denying a pending order sets DENIED, adds a mail entry and produces no supplier purchase order", async ({ request }) => {
    const id = uid("O");
    await pm(request, id, "PENDING");
    const r = await res(request, "orderApprovalWork.process", { message: approvalXml([{ id, status: "DENIED" }]) });
    expect(r.supplierPurchaseOrders).toEqual([]);
    expect(r.mailXml).toContain(id);
    expect(await statusOf(request, id)).toBe("DENIED");
  });
  // case: SWHJ9-C-3772@v1
  test("[SWHJ9-C-3772] approving an order whose purchase order does not exist fails and leaves the status", async ({ request }) => {
    const id = uid("O");
    await pm(request, id, "PENDING");
    await failure(request, "orderApprovalWork.process", { message: approvalXml([{ id, status: "APPROVED" }]) });
    expect(await statusOf(request, id)).toBe("PENDING");
  });
  // case: SWHJ9-C-3773@v1
  test("[SWHJ9-C-3773] a customer notification that cannot be produced leaves the status as it was and reports the failure", async ({ request }) => {
    const id = uid("O");
    await stored(request, id);
    await failure(request, "orderApprovalWork.process", { message: approvalXml([{ id, status: "APPROVED" }]), inject: { fail: "notification" } });
    expect(await statusOf(request, id)).toBe("PENDING");
  });
  // case: SWHJ9-C-3774@v1
  test("[SWHJ9-C-3774] an update with no orders returns an empty mail XML and an empty supplier list", async ({ request }) => {
    const r = await res(request, "orderApprovalWork.process", { message: approvalXml([]), settings: { "opc.xml.validation.OrderApproval": false } });
    expect(r.supplierPurchaseOrders).toEqual([]);
    expect(r.mailXml).not.toContain("<OrderId>");
  });
  // case: SWHJ9-C-3881@v1
  test("[SWHJ9-C-3881] a pending order approved is in the customer mail list, has a supplier purchase order and status APPROVED", async ({ request }) => {
    const id = uid("O");
    await stored(request, id);
    const r = await res(request, "orderApprovalWork.process", { message: approvalXml([{ id, status: "APPROVED" }]) });
    expect(r.mailXml).toContain(id);
    expect(r.supplierPurchaseOrders).toHaveLength(1);
    expect(await statusOf(request, id)).toBe("APPROVED");
  });
  // case: SWHJ9-C-3882@v1
  test("[SWHJ9-C-3882] an order that is not pending is skipped: not in the mail list, status unchanged, no supplier purchase order", async ({ request }) => {
    const id = uid("O");
    await stored(request, id, "APPROVED");
    const r = await res(request, "orderApprovalWork.process", { message: approvalXml([{ id, status: "DENIED" }]) });
    expect(r.mailXml).not.toContain(id);
    expect(r.supplierPurchaseOrders).toEqual([]);
    expect(await statusOf(request, id)).toBe("APPROVED");
  });
  // case: SWHJ9-C-3883@v1
  test("[SWHJ9-C-3883] a pending order whose notification cannot be produced stays PENDING and the failure is reported", async ({ request }) => {
    const id = uid("O");
    await stored(request, id);
    await failure(request, "orderApprovalWork.process", { message: approvalXml([{ id, status: "DENIED" }]), inject: { fail: "notification" } });
    expect(await statusOf(request, id)).toBe("PENDING");
  });
  // case: SWHJ9-C-3884@v1
  test("[SWHJ9-C-3884] an approval for an order id that does not exist fails and the failure is reported", async ({ request }) => {
    await failure(request, "orderApprovalWork.process", { message: approvalXml([{ id: uid("NONE"), status: "APPROVED" }]) });
  });
});
