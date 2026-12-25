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


  const status = async (r: Req, k: string) => (await res(r, "status.constants"))[k];
  // case: SWHJ9-C-1276@v1
  test("[SWHJ9-C-1276] status PENDING", async ({ request }) => expect(await status(request, "PENDING")).toBe("PENDING"));
  // case: SWHJ9-C-1277@v1
  test("[SWHJ9-C-1277] status APPROVED", async ({ request }) => expect(await status(request, "APPROVED")).toBe("APPROVED"));
  // case: SWHJ9-C-1278@v1
  test("[SWHJ9-C-1278] status DENIED", async ({ request }) => expect(await status(request, "DENIED")).toBe("DENIED"));
  // case: SWHJ9-C-1280@v1
  test("[SWHJ9-C-1280] status COMPLETED", async ({ request }) => expect(await status(request, "COMPLETED")).toBe("COMPLETED"));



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
});

test.describe("order-processing: queue helper and transitions", () => {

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
  // case: SWHJ9-C-1324@v1
  test("[SWHJ9-C-1324] constructing the delegate factory initialises no state", async ({ request }) => {
    expect((await res(request, "delegateFactory.construct")).stateInitialised).toBe(false);
  });
});

test.describe("order-processing: Manager and controller beans", () => {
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
});

test.describe("order-processing: invoice handling", () => {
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
});

test.describe("order-processing: purchase order handling", () => {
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
});
