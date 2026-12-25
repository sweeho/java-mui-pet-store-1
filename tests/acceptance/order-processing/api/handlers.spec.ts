import { expect, test } from "@playwright/test";
import { approvalXml, failure, invoiceXml, poXml, queue, res, reset, rows, uid } from "./harness";

// Written from the approved cases of order-processing; each test cites its case above it.

test.beforeEach(async ({ request }) => reset(request));

type Req = Parameters<typeof res>[0];
const pm = (r: Req, orderId: string, status: string) => res(r, "manager.create", { orderId, status });
const work = (r: Req, approvals: { id: string; status: string }[], extra: Record<string, unknown> = {}) =>
  res(r, "orderApprovalWork.process", { message: approvalXml(approvals), ...extra });

test.describe("order-processing: constants and value objects", () => {
  // case: SWHJ9-C-1248@v1
  test("[SWHJ9-C-1248] an attribute returns the stored value, or null if none", async ({ request }) => {
    expect(await res(request, "attributes.lookup", { attributes: { a: "1" }, key: "a" })).toBe("1");
    expect(await res(request, "attributes.lookup", { attributes: { a: "1" }, key: "b" })).toBeNull();
  });

  // case: SWHJ9-C-1249@v1
  test("[SWHJ9-C-1249] an event mapping stores the event class and EJB action class names", async ({ request }) => {
    expect(await res(request, "eventMapping.create", { eventClassName: "com.x.Evt", ejbActionClassName: "com.x.Act" })).toMatchObject({ eventClassName: "com.x.Evt", ejbActionClassName: "com.x.Act" });
  });

  const status = async (r: Req, k: string) => (await res(r, "status.constants"))[k];
  // case: SWHJ9-C-1276@v1
  test("[SWHJ9-C-1276] status PENDING", async ({ request }) => expect(await status(request, "PENDING")).toBe("PENDING"));
  // case: SWHJ9-C-1277@v1
  test("[SWHJ9-C-1277] status APPROVED", async ({ request }) => expect(await status(request, "APPROVED")).toBe("APPROVED"));
  // case: SWHJ9-C-1278@v1
  test("[SWHJ9-C-1278] status DENIED", async ({ request }) => expect(await status(request, "DENIED")).toBe("DENIED"));
  // case: SWHJ9-C-1280@v1
  test("[SWHJ9-C-1280] status COMPLETED", async ({ request }) => expect(await status(request, "COMPLETED")).toBe("COMPLETED"));

  // case: SWHJ9-C-1309@v1
  test("[SWHJ9-C-1309] locale parsing", async ({ request }) => {
    expect(await res(request, "locale.parse", { value: null })).toBeNull();
    expect(await res(request, "locale.parse", { value: "DeFault" })).toMatchObject({ jvmDefault: true });
    expect(await res(request, "locale.parse", { value: "en" })).toBeNull();
    expect(await res(request, "locale.parse", { value: "en_US" })).toMatchObject({ language: "en", country: "US" });
    expect((await failure(request, "locale.parse", { value: "a_b_c" })).errorType).toBe("NullPointerException");
  });

  // case: SWHJ9-C-1381@v1
  test("[SWHJ9-C-1381] a locale string with two or more underscores fails with a null pointer error", async ({ request }) => {
    expect((await failure(request, "locale.parse", { value: "en_US_POSIX" })).errorType).toBe("NullPointerException");
    expect(await res(request, "locale.parse", { value: "en_" })).toMatchObject({ language: "en", country: "" });
    expect(await res(request, "locale.parse", { value: "_US" })).toMatchObject({ language: "", country: "US" });
  });

  // case: SWHJ9-C-1313@v1
  test("[SWHJ9-C-1313] the customer relations constants cannot be instantiated", async ({ request }) => {
    expect((await res(request, "class.instantiate", { class: "CRMConstants" })).instantiable).toBe(false);
  });
  // case: SWHJ9-C-1314@v1
  test("[SWHJ9-C-1314] the order processing constants cannot be instantiated", async ({ request }) => {
    expect((await res(request, "class.instantiate", { class: "OPCConstants" })).instantiable).toBe(false);
  });
  // case: SWHJ9-C-1318@v1
  test("[SWHJ9-C-1318] the JNDI names holder has static constants and cannot be instantiated", async ({ request }) => {
    const r = await res(request, "class.instantiate", { class: "JNDINames" });
    expect(r.instantiable).toBe(false);
    expect(Object.keys(r.constants ?? {}).length).toBeGreaterThan(0);
  });
});

test.describe("order-processing: transition exception and info", () => {
  // case: SWHJ9-C-1281@v1
  test("[SWHJ9-C-1281] a transition exception keeps the message and the wrapped exception", async ({ request }) => {
    expect(await res(request, "transitionException.create", { message: "m", wrapped: { type: "IOException", message: "io" } })).toMatchObject({ message: "m", wrapped: { type: "IOException", message: "io" } });
  });
  // case: SWHJ9-C-1282@v1
  test("[SWHJ9-C-1282] a transition exception with only a message wraps null", async ({ request }) => {
    expect(await res(request, "transitionException.create", { message: "m" })).toMatchObject({ message: "m", wrapped: null });
  });
  // case: SWHJ9-C-1283@v1
  test("[SWHJ9-C-1283] a transition exception with only an exception has a null message and wraps it", async ({ request }) => {
    expect(await res(request, "transitionException.create", { wrapped: { type: "IOException", message: "io" } })).toMatchObject({ message: null, wrapped: { type: "IOException" } });
  });
  // case: SWHJ9-C-1284@v1
  test("[SWHJ9-C-1284] the root cause is itself when nothing is wrapped, otherwise the wrapped exception (recursively)", async ({ request }) => {
    expect((await res(request, "transitionException.rootCause", { message: "m" })).message).toBe("m");
    expect(await res(request, "transitionException.rootCause", { message: "m", wrapped: { type: "IOException", message: "io" } })).toMatchObject({ type: "IOException", message: "io" });
    expect(await res(request, "transitionException.rootCause", { message: "outer", wrapped: { type: "TransitionException", message: "mid", wrapped: { type: "IOException", message: "deep" } } })).toMatchObject({ type: "IOException", message: "deep" });
  });
  // case: SWHJ9-C-1285@v1
  test("[SWHJ9-C-1285] the string form is the standard one, or the wrapped exception's without its own message", async ({ request }) => {
    const plain = await res(request, "transitionException.toString", { message: "m" });
    expect(plain).toContain("TransitionException");
    expect(plain).toContain("m");
    const wrapped = await res(request, "transitionException.toString", { message: "own", wrapped: { type: "IOException", message: "io" } });
    expect(wrapped).toContain("IOException");
    expect(wrapped).toContain("io");
    expect(wrapped).not.toContain("own");
  });
  // case: SWHJ9-C-1286@v1
  test("[SWHJ9-C-1286] transition info with an XML message stores it and leaves the batch unset", async ({ request }) => {
    expect(await res(request, "transitionInfo.create", { message: "<x/>" })).toMatchObject({ message: "<x/>", batch: null });
  });
  // case: SWHJ9-C-1287@v1
  test("[SWHJ9-C-1287] transition info with a batch stores it and leaves the message unset", async ({ request }) => {
    expect(await res(request, "transitionInfo.create", { batch: ["a", "b"] })).toMatchObject({ message: null, batch: ["a", "b"] });
  });
  // case: SWHJ9-C-1288@v1
  test("[SWHJ9-C-1288] transition info with both stores both", async ({ request }) => {
    expect(await res(request, "transitionInfo.create", { message: "<x/>", batch: ["a"] })).toMatchObject({ message: "<x/>", batch: ["a"] });
  });
});

test.describe("order-processing: queue helper and transitions", () => {
  // case: SWHJ9-C-1217@v1
  test("[SWHJ9-C-1217] a send failure propagates, the connection is closed, a close failure is written to stderr", async ({ request }) => {
    const f = await failure(request, "queueHelper.send", { message: "m", inject: { fail: "send" } });
    expect(f.errorType).toBe("JMSException");
    expect(f.connectionClosed).toBe(true);
    const c = await res(request, "queueHelper.send", { message: "m", inject: { fail: "close" } });
    expect(JSON.stringify(c.stderr)).toContain("OPC.QueueHelper GOT EXCEPTION closing connection");
  });
  // case: SWHJ9-C-1317@v1
  test("[SWHJ9-C-1317] the queue helper stores the connection factory and queue", async ({ request }) => {
    expect(await res(request, "queueHelper.create", { connectionFactory: "cf", queue: "q" })).toMatchObject({ connectionFactory: "cf", queue: "q" });
  });
  // case: SWHJ9-C-1218@v1
  test("[SWHJ9-C-1218] removing the controller clears its state machine", async ({ request }) => {
    expect((await res(request, "controller.remove")).stateMachine).toBeNull();
    await failure(request, "controller.processEvent", { removed: true, event: "x" });
  });
  // case: SWHJ9-C-1325@v1
  test("[SWHJ9-C-1325] creating the controller creates a state machine bound to the bean and session context", async ({ request }) => {
    expect((await res(request, "controller.create")).stateMachine).toMatchObject({ boundToBean: true, boundToSessionContext: true });
  });
  // case: SWHJ9-C-1326@v1
  test("[SWHJ9-C-1326] an event exception propagates to the caller", async ({ request }) => {
    expect((await failure(request, "controller.processEvent", { event: "x", inject: { fail: "event" } })).errorType).toBe("EventException");
  });

  // case: SWHJ9-C-1219@v1
  test("[SWHJ9-C-1219] a send failure raises a transition failure, stops the remaining sends and leaves sent POs", async ({ request }) => {
    const f = await failure(request, "orderApprovalTransition.perform", { batch: { mail: "<m/>", purchaseOrders: ["<p1/>", "<p2/>"] }, inject: { fail: "send", at: "purchaseOrder:2" } });
    expect(f.errorType).toBe("TransitionException");
    expect(f.cause).toBeTruthy();
    expect(await queue(request, "MailQueue")).toEqual([]);
    expect(await queue(request, "SupplierPurchaseOrderQueue")).toEqual(["<p1/>"]);
    await reset(request);
    const m = await failure(request, "orderApprovalTransition.perform", { batch: { mail: "<m/>", purchaseOrders: ["<p1/>", "<p2/>"] }, inject: { fail: "send", at: "mail" } });
    expect(m.errorType).toBe("TransitionException");
    expect(m.cause).toBeTruthy();
    expect(await queue(request, "MailQueue")).toEqual([]);
    expect(await queue(request, "SupplierPurchaseOrderQueue")).toEqual(["<p1/>", "<p2/>"]);
    const n = await failure(request, "orderApprovalTransition.perform", { batch: null });
    expect(n.errorType).toBe("NullPointerException");
  });
  // case: SWHJ9-C-1327@v1
  test("[SWHJ9-C-1327] the invoice transition sends even a null message and raises a transition failure on a JMS error", async ({ request }) => {
    const ok = await res(request, "invoiceTransition.perform", { xml: null });
    expect(ok.sent).toEqual([null]);
    expect((await failure(request, "invoiceTransition.perform", { xml: "<i/>", inject: { fail: "jms" } })).errorType).toBe("TransitionException");
  });
  // case: SWHJ9-C-1328@v1
  test("[SWHJ9-C-1328] a lookup failure in setup is rethrown as a transition failure wrapping the cause", async ({ request }) => {
    const f = await failure(request, "orderApprovalTransition.setup", { inject: { fail: "lookup" } });
    expect(f.errorType).toBe("TransitionException");
    expect(f.cause?.type).toBeTruthy();
  });
  // case: SWHJ9-C-1329@v1
  test("[SWHJ9-C-1329] a lookup failure in the approval and purchase order transition setup wraps the cause", async ({ request }) => {
    for (const op of ["orderApprovalTransition.setup", "purchaseOrderTransition.setup"]) {
      const f = await failure(request, op, { inject: { fail: "lookup" } });
      expect(f.errorType, op).toBe("TransitionException");
      expect(f.cause, op).toBeTruthy();
    }
  });
  // case: SWHJ9-C-1330@v1
  test("[SWHJ9-C-1330] a send failure raises a transition failure wrapping the cause", async ({ request }) => {
    const f = await failure(request, "purchaseOrderTransition.perform", { xml: "<a/>", inject: { fail: "send" } });
    expect(f.errorType).toBe("TransitionException");
    expect(f.cause).toBeTruthy();
  });
  // case: SWHJ9-C-1331@v1
  test("[SWHJ9-C-1331] constructing the approval transition acquires no resources", async ({ request }) => {
    expect(await res(request, "orderApprovalTransition.construct")).toMatchObject({ mailQueue: null, supplierPurchaseOrderQueue: null, mailHelper: null, supplierHelper: null, resourcesAcquired: false });
  });
  // case: SWHJ9-C-1332@v1
  test("[SWHJ9-C-1332] constructing the purchase order transition acquires no resources", async ({ request }) => {
    expect(await res(request, "purchaseOrderTransition.construct")).toMatchObject({ orderApprovalQueue: null, helper: null, resourcesAcquired: false });
  });
  // case: SWHJ9-C-1388@v1
  test("[SWHJ9-C-1388] the invoice transition sends to the completed-order mail queue", async ({ request }) => {
    await res(request, "invoiceTransition.perform", { xml: "<invoice/>" });
    expect(await queue(request, "MailCompletedOrderQueue")).toEqual(["<invoice/>"]);
    expect((await failure(request, "invoiceTransition.setup", { inject: { fail: "lookup" } })).errorType).toBe("TransitionException");
  });
  // case: SWHJ9-C-1321@v1
  test("[SWHJ9-C-1321] a delegate creation failure is a transition error wrapping the original with no message", async ({ request }) => {
    for (const fail of ["classNotFound", "wrongType", "instantiation"]) {
      const f = await failure(request, "delegateFactory.create", { className: "x.Y", inject: { fail } });
      expect(f.errorType, fail).toBe("TransitionException");
      expect(f.message ?? null, fail).toBeNull();
      expect(f.cause, fail).toBeTruthy();
    }
  });
  // case: SWHJ9-C-1324@v1
  test("[SWHJ9-C-1324] constructing the delegate factory initialises no state", async ({ request }) => {
    expect((await res(request, "delegateFactory.construct")).stateInitialised).toBe(false);
  });
  // case: SWHJ9-C-1376@v1
  test("[SWHJ9-C-1376] the transition delegate performs with the mail XML and supplier PO list; failure is a transition error", async ({ request }) => {
    const r = await res(request, "orderApprovalMdb.performTransition", { mailXml: "<m/>", supplierPos: ["<p/>"] });
    expect(r.performedWith).toEqual({ mailXml: "<m/>", supplierPos: ["<p/>"] });
    expect((await failure(request, "orderApprovalMdb.performTransition", { mailXml: "<m/>", supplierPos: [], inject: { fail: "transition" } })).errorType).toBe("TransitionException");
  });
});

test.describe("order-processing: Manager and controller beans", () => {
  // case: SWHJ9-C-1319@v1
  test("[SWHJ9-C-1319] creating a Manager stores the order id and status and returns a null primary key", async ({ request }) => {
    expect(await res(request, "manager.ejbCreate", { orderId: "7", status: "PENDING" })).toMatchObject({ orderId: "7", status: "PENDING", primaryKey: null });
  });
  // case: SWHJ9-C-1320@v1
  test("[SWHJ9-C-1320] unsetting the Manager context clears it", async ({ request }) => {
    expect((await res(request, "manager.unsetContext")).context).toBeNull();
  });
  // case: SWHJ9-C-1322@v1
  test("[SWHJ9-C-1322] no additional initialisation after a Manager is created", async ({ request }) => {
    expect((await res(request, "manager.postCreate")).initialised).toBe(false);
  });
  // case: SWHJ9-C-1323@v1
  test("[SWHJ9-C-1323] removing a Manager takes no extra action and is never rejected", async ({ request }) => {
    expect(await res(request, "manager.ejbRemove")).toMatchObject({ extraAction: false, rejected: false });
  });
  // case: SWHJ9-C-1387@v1
  test("[SWHJ9-C-1387] Manager creation accepts two Strings, including empty and null, without validation", async ({ request }) => {
    for (const [o, s] of [["a", "b"], ["", ""], [null, null]]) {
      expect((await res(request, "manager.ejbCreate", { orderId: o, status: s })).accepted, `${o}/${s}`).toBe(true);
    }
  });
});

test.describe("order-processing: transactions across handlers", () => {
  // case: SWHJ9-C-1250@v1
  test("[SWHJ9-C-1250] order, approval, invoice and mail handlers run all or nothing", async ({ request }) => {
    for (const handler of ["PurchaseOrderMDB", "OrderApprovalMDB", "InvoiceMDB", "InvoiceMailMDB", "OrderApprovalMailMDB", "CompletedOrderMailMDB"]) {
      const r = await failure(request, "handler.invoke", { handler, inject: { fail: "midway" } });
      expect(r.rolledBack, handler).toBe(true);
      expect(r.effects ?? [], handler).toEqual([]);
    }
  });
  // case: SWHJ9-C-1251@v1
  test("[SWHJ9-C-1251] approval, invoice and the three mail handlers run all or nothing", async ({ request }) => {
    for (const handler of ["OrderApprovalMDB", "InvoiceMDB", "InvoiceMailMDB", "OrderApprovalMailMDB", "CompletedOrderMailMDB"]) {
      const r = await failure(request, "handler.invoke", { handler, inject: { fail: "midway" } });
      expect(r.rolledBack, handler).toBe(true);
    }
  });
});

test.describe("order-processing: purchase order entity", () => {
  // case: SWHJ9-C-1236@v1
  test("[SWHJ9-C-1236] creating an order with a null date or locale fails with a null pointer error", async ({ request }) => {
    for (const k of ["orderDate", "locale"]) {
      const f = await failure(request, "purchaseOrder.ejbCreate", { poId: "X", orderDate: "2026-01-01", locale: "en_US", [k]: null });
      expect(f.errorType, k).toBe("NullPointerException");
    }
  });
  // case: SWHJ9-C-1237@v1
  test("[SWHJ9-C-1237] a service locator failure while persisting the CMR fails creation with the specified message", async ({ request }) => {
    const f = await failure(request, "purchaseOrder.ejbPostCreate", { inject: { fail: "serviceLocator", message: "no home" } });
    expect(f.error).toBe("ServiceLocator Ex while persisting PO CMR :no home");
    const o = await failure(request, "purchaseOrder.ejbPostCreate", { inject: { fail: "other", message: "boom" } });
    expect(o.error).toBe("boom");
    expect(o.error).not.toContain("ServiceLocator");
  });
  // case: SWHJ9-C-1238@v1
  test("[SWHJ9-C-1238] requesting data with null line items, contact info or card fails with a null pointer error", async ({ request }) => {
    for (const k of ["lineItems", "contactInfo", "creditCard"]) {
      const f = await failure(request, "purchaseOrder.getData", { lineItems: [], contactInfo: {}, creditCard: {}, [k]: null });
      expect(f.errorType, k).toBe("NullPointerException");
    }
  });
  // case: SWHJ9-C-1372@v1
  test("[SWHJ9-C-1372] a line item is added to the purchase order's collection", async ({ request }) => {
    const r = await res(request, "purchaseOrder.addLineItem", { lineItems: [], lineItem: { itemId: "A", quantity: 1 } });
    expect(r.lineItems.map((l: { itemId: string }) => l.itemId)).toEqual(["A"]);
  });
  // case: SWHJ9-C-1373@v1
  test("[SWHJ9-C-1373] line items are returned as value objects, or null for a null collection", async ({ request }) => {
    expect(await res(request, "purchaseOrder.getLineItems", { lineItems: null })).toBeNull();
    const r = await res(request, "purchaseOrder.getLineItems", { lineItems: [{ itemId: "A" }, { itemId: "B" }] });
    expect(r.map((l: { itemId: string }) => l.itemId)).toEqual(["A", "B"]);
  });
  // case: SWHJ9-C-1393@v1
  test("[SWHJ9-C-1393] after creation, contact info comes from shipping info and a credit card is linked; billing is not stored", async ({ request }) => {
    const r = await res(request, "purchaseOrder.createFromXml", { xml: poXml({ orderId: uid("PO") }) });
    expect(r.contactInfo).toMatchObject({ firstName: "Ann", street: "1 Main St" });
    expect(r.creditCard).toMatchObject({ cardNumber: "4111", cardType: "VISA" });
    expect(JSON.stringify(r)).not.toContain("BillingInfo");
    expect(r.billingStored).toBe(false);
  });
});

test.describe("order-processing: invoice handling", () => {
  // case: SWHJ9-C-1227@v1
  test("[SWHJ9-C-1227] a processing failure becomes an EJBException and is redelivered; a non-text message is a ClassCastException", async ({ request }) => {
    for (const fail of ["transition", "xml", "jms", "finder"]) {
      const f = await failure(request, "invoiceMdb.onMessage", { message: invoiceXml("1", [{ itemId: "A", quantity: 1 }]), inject: { fail } });
      expect(f.errorType, fail).toBe("EJBException");
      expect(f.cause, fail).toBeTruthy();
      expect(f.redelivered, fail).toBe(true);
    }
    const c = await failure(request, "invoiceMdb.onMessage", { messageType: "bytes" });
    expect(c.errorType).toBe("ClassCastException");
  });
  // case: SWHJ9-C-1228@v1
  test("[SWHJ9-C-1228] a completed order creates transition info with its id for the delegate; a failure becomes an EJBException", async ({ request }) => {
    const r = await res(request, "invoiceMdb.performCompletedOrderTransition", { orderId: "42" });
    expect(r.transitionInfo).toMatchObject({ orderId: "42" });
    expect(r.mailSent).toBe(false);
    const f = await failure(request, "invoiceMdb.performCompletedOrderTransition", { orderId: "42", inject: { fail: "transition" } });
    expect(f.errorType).toBe("EJBException");
  });
  // case: SWHJ9-C-1346@v1
  test("[SWHJ9-C-1346] creating the invoice bean looks up the PO home, creates the manager, reads settings and sets up the transition", async ({ request }) => {
    const r = await res(request, "invoiceMdb.ejbCreate");
    expect(r.purchaseOrderHomeLookedUp).toBe(true);
    expect(r.processManagerCreated).toBe(true);
    expect(Object.keys(r.settingsRead).sort()).toEqual(expect.arrayContaining(["entityCatalogUrl", "invoiceValidation", "xsdValidation"]));
    expect(r.transitionSetUp).toBe(true);
  });
  // case: SWHJ9-C-1347@v1
  test("[SWHJ9-C-1347] a failure creating the invoice bean is an EJBException wrapping the cause", async ({ request }) => {
    for (const fail of ["transition", "serviceLocator", "create", "xml"]) {
      const f = await failure(request, "invoiceMdb.ejbCreate", { inject: { fail } });
      expect(f.errorType, fail).toBe("EJBException");
      expect(f.cause, fail).toBeTruthy();
    }
  });
  // case: SWHJ9-C-1348@v1
  test("[SWHJ9-C-1348] a completing invoice performs the completed-order transition, otherwise nothing further", async ({ request }) => {
    const id = uid("INV");
    await pm(request, id, "APPROVED");
    const done = await res(request, "invoiceMdb.onMessage", { message: invoiceXml(id, [{ itemId: "A", quantity: 1 }]), orderItemsShipped: "all" });
    expect(done.transitions).toEqual([expect.objectContaining({ orderId: id })]);
    const id2 = uid("INV");
    await pm(request, id2, "APPROVED");
    const partial = await res(request, "invoiceMdb.onMessage", { message: invoiceXml(id2, [{ itemId: "A", quantity: 1 }]), orderItemsShipped: "part" });
    expect(partial.transitions).toEqual([]);
  });
  // case: SWHJ9-C-1349@v1
  test("[SWHJ9-C-1349] all items shipped gives COMPLETED and the order id; otherwise SHIPPED_PART and null", async ({ request }) => {
    const all = await res(request, "invoiceMdb.processInvoice", { orderId: "O1", orderItemsShipped: "all" });
    expect(all).toMatchObject({ status: "COMPLETED", result: "O1" });
    const part = await res(request, "invoiceMdb.processInvoice", { orderId: "O2", orderItemsShipped: "part" });
    expect(part).toMatchObject({ status: "SHIPPED_PART", result: null });
  });
  // case: SWHJ9-C-1350@v1
  test("[SWHJ9-C-1350] constructing the invoice bean does nothing", async ({ request }) => {
    expect((await res(request, "invoiceMdb.setMessageDrivenContext")).actions).toEqual([]);
  });
  // case: SWHJ9-C-1351@v1
  test("[SWHJ9-C-1351] removing the invoice bean performs no cleanup", async ({ request }) => {
    expect(await res(request, "invoiceMdb.ejbRemove")).toMatchObject({ cleanup: false, resourcesReleased: [] });
  });
});

test.describe("order-processing: order approval handling", () => {
  // case: SWHJ9-C-1239@v1
  test("[SWHJ9-C-1239] with nothing to send, the transition is still performed with an empty supplier list and empty mail XML", async ({ request }) => {
    const r = await res(request, "orderApprovalMdb.onMessage", { message: approvalXml([{ id: "ghost", status: "APPROVED" }]) , currentStatuses: { ghost: "COMPLETED" } });
    expect(r.transitions).toHaveLength(1);
    expect(r.transitions[0].supplierPos).toEqual([]);
    expect(r.transitions[0].mailXml).toContain("OrderApproval");
    const f = await failure(request, "orderApprovalMdb.onMessage", { message: approvalXml([]), inject: { fail: "transition" } });
    expect(f.error).toBeTruthy();
    expect(f.cause).toBeTruthy();
  });
  // case: SWHJ9-C-1240@v1
  test("[SWHJ9-C-1240] status update rules for DENIED, APPROVED and a missing purchase order", async ({ request }) => {
    const d = uid("D");
    const a = uid("A");
    await pm(request, d, "PENDING");
    await pm(request, a, "PENDING");
    const denied = await work(request, [{ id: d, status: "DENIED" }]);
    expect(denied.supplierPos).toEqual([]);
    expect(denied.mailList).toEqual([expect.objectContaining({ orderId: d })]);
    expect((await rows(request, "order_manager", { orderId: d }))[0].status).toBe("DENIED");
    const approved = await work(request, [{ id: a, status: "APPROVED" }], { purchaseOrders: { [a]: poXml({ orderId: a }) } });
    expect(approved.supplierPos).toHaveLength(1);
    expect((await rows(request, "order_manager", { orderId: a }))[0].status).toBe("APPROVED");
    const empty = await work(request, []);
    expect(empty.mailXml).toContain("OrderApproval");
    const m = uid("M");
    await pm(request, m, "PENDING");
    expect((await failure(request, "orderApprovalWork.process", { message: approvalXml([{ id: m, status: "APPROVED" }]), purchaseOrders: {} })).errorType).toBe("FinderException");
  });
  // case: SWHJ9-C-1374@v1
  test("[SWHJ9-C-1374] approval work returns the mail order approvals XML with the supplier purchase orders", async ({ request }) => {
    const a = uid("A");
    await pm(request, a, "PENDING");
    const r = await work(request, [{ id: a, status: "APPROVED" }], { purchaseOrders: { [a]: poXml({ orderId: a }) } });
    expect(r.mailXml).toContain(a);
    expect(r.supplierPos).toHaveLength(1);
  });
  // case: SWHJ9-C-1375@v1
  test("[SWHJ9-C-1375] a creation failure of the approval handler wraps the cause", async ({ request }) => {
    for (const fail of ["transition", "serviceLocator", "create", "xml"]) {
      const f = await failure(request, "orderApprovalMdb.ejbCreate", { inject: { fail } });
      expect(f.errorType, fail).toBe("EJBException");
      expect(f.cause, fail).toBeTruthy();
    }
  });
  // case: SWHJ9-C-1394@v1
  test("[SWHJ9-C-1394] only PENDING orders are processed; others are skipped", async ({ request }) => {
    const done = uid("C");
    const pending = uid("P");
    await pm(request, done, "COMPLETED");
    await pm(request, pending, "PENDING");
    const r = await work(request, [{ id: done, status: "APPROVED" }, { id: pending, status: "DENIED" }]);
    expect(r.mailList.map((o: { orderId: string }) => o.orderId)).toEqual([pending]);
    expect((await rows(request, "order_manager", { orderId: done }))[0].status).toBe("COMPLETED");
    expect(r.supplierPos).toEqual([]);
    expect((await failure(request, "orderApprovalWork.process", { message: approvalXml([{ id: "unknown-" + uid("X"), status: "APPROVED" }]) })).error).toBeTruthy();
  });
});

test.describe("order-processing: purchase order handling", () => {
  // case: SWHJ9-C-1241@v1
  test("[SWHJ9-C-1241] an order over the limit sends nothing and waits for admin; failures are EJBExceptions, a non-text message a ClassCastException", async ({ request }) => {
    const r = await res(request, "purchaseOrderMdb.onMessage", { message: poXml({ locale: "en_US", total: 900, orderId: uid("W") }) });
    expect(r.approvalSent).toBe(false);
    expect(await queue(request, "OrderApprovalQueue")).toEqual([]);
    for (const fail of ["xml", "create", "transition", "jms"]) {
      const f = await failure(request, "purchaseOrderMdb.onMessage", { message: poXml({ orderId: uid("F") }), inject: { fail } });
      expect(f.errorType, fail).toBe("EJBException");
    }
    expect((await failure(request, "purchaseOrderMdb.onMessage", { messageType: "bytes" })).errorType).toBe("ClassCastException");
  });
  // case: SWHJ9-C-1377@v1
  test("[SWHJ9-C-1377] a transition, service locator or create failure in setup is an EJBException wrapping the cause", async ({ request }) => {
    for (const fail of ["transition", "serviceLocator", "create"]) {
      const f = await failure(request, "purchaseOrderMdb.ejbCreate", { inject: { fail } });
      expect(f.errorType, fail).toBe("EJBException");
      expect(f.cause, fail).toBeTruthy();
    }
  });
  // case: SWHJ9-C-1378@v1
  test("[SWHJ9-C-1378] an approved order's approval XML is sent to the order approval queue", async ({ request }) => {
    const id = uid("OK");
    await res(request, "purchaseOrderMdb.onMessage", { message: poXml({ locale: "en_US", total: 10, orderId: id }) });
    const sent = await queue(request, "OrderApprovalQueue");
    expect(sent).toHaveLength(1);
    expect(sent[0]).toContain(id);
    expect(sent[0]).toContain("APPROVED");
  });
  // case: SWHJ9-C-1395@v1
  test("[SWHJ9-C-1395] within the limit, a PENDING manager entry is created and an APPROVED approval is returned; otherwise none", async ({ request }) => {
    const ok = uid("OK");
    const r = await res(request, "purchaseOrderMdb.onMessage", { message: poXml({ locale: "en_US", total: 499.99, orderId: ok }) });
    expect(r.steps).toEqual(["parse", "createPurchaseOrder", "createManager"]);
    expect(r.managerStatusAtCreate).toBe("PENDING");
    expect(r.approvalXml).toContain("APPROVED");
    const over = await res(request, "purchaseOrderMdb.onMessage", { message: poXml({ locale: "en_US", total: 600, orderId: uid("OV") }) });
    expect(over.approvalXml ?? null).toBeNull();
  });
  // case: SWHJ9-C-1396@v1
  test("[SWHJ9-C-1396] an order at or over the threshold, or of another locale, is not auto-approved and is compared without conversion", async ({ request }) => {
    for (const [locale, total] of [["en_US", 500.01], ["en_US", 500], ["ja_JP", 50000], ["ja_JP", 50000.01], ["fr_FR", 1]] as const) {
      const r = await res(request, "purchaseOrderMdb.onMessage", { message: poXml({ locale, total, orderId: uid("L") }) });
      expect(r.approvalSent, `${locale} ${total}`).toBe(false);
    }
    expect(await queue(request, "OrderApprovalQueue")).toEqual([]);
    const jp = await res(request, "purchaseOrderMdb.onMessage", { message: poXml({ locale: "ja_JP", total: 49999, orderId: uid("L") }) });
    expect(jp.approvalSent).toBe(true);
  });
});
