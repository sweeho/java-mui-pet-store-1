import { expect, test } from "@playwright/test";
import { TX, desc, insert, poXml, res, rows, uid } from "./harness";

// Written from the approved cases of order-processing; each test cites its case above it.

const HANDLERS = [
  "PurchaseOrderMDB",
  "InvoiceMDB",
  "OrderApprovalMDB",
  "InvoiceMailMDB",
  "OrderApprovalMailMDB",
  "CompletedOrderMailMDB",
];

test.describe("order-processing: order_manager table", () => {

  // case: SWHJ9-C-1199@v1
  test("[SWHJ9-C-1199] order_manager status accepts PENDING, APPROVED, DENIED, COMPLETED only", async ({ request }) => {
    for (const s of ["SHIPPED_PART", "XYZ"]) {
      expect((await insert(request, "order_manager", { order_id: uid("OM"), status: s })).accepted, s).toBe(false);
    }
    for (const s of ["PENDING", "APPROVED", "DENIED", "COMPLETED"]) {
      expect((await insert(request, "order_manager", { order_id: uid("OM"), status: s })).accepted, s).toBe(true);
    }
  });
});

test.describe("order-processing: security", () => {

});

test.describe("order-processing: configuration", () => {
  // case: SWHJ9-C-1206@v1
  test("[SWHJ9-C-1206] purchase order, invoice and approval XML are validated, XSD validation is off", async ({ request }) => {
    const s = await desc(request, "settings");
    expect(s["opc.xml.validation.PurchaseOrder"]).toBe(true);
    expect(s["opc.xml.validation.Invoice"]).toBe(true);
    expect(s["opc.xml.validation.OrderApproval"]).toBe(true);
    expect(s["opc.xml.xsdValidation"]).toBe(false);
  });











  // case: SWHJ9-C-1382@v1
  test("[SWHJ9-C-1382] orders up to 500 (en_US) and 50000 (ja_JP) are auto-approved, above them not", async ({ request }) => {
    const limits = (await desc(request, "settings"))["autoApprovalLimits"];
    expect(limits).toMatchObject({ en_US: 500, ja_JP: 50000 });
    for (const [locale, total, approved] of [
      ["en_US", 500, true],
      ["en_US", 500.01, false],
      ["ja_JP", 50000, true],
      ["ja_JP", 50000.01, false],
    ] as const) {
      const r = await res(request, "purchaseOrderMdb.onMessage", { message: poXml({ locale, total, orderId: uid("A") }) });
      expect(r.approvalSent, `${locale} ${total}`).toBe(approved);
    }
  });
});

test.describe("order-processing: listeners and bindings", () => {




});

test.describe("order-processing: setup", () => {

});

test.describe("order-processing: transactions", () => {
  const LI = [
    ["1266", "getCategoryId"],
    ["1267", "getProductId"],
    ["1268", "getItemId"],
    ["1269", "getLineNumber"],
    ["1270", "getQuantity"],
    ["1271", "getQuantityShipped"],
    ["1272", "setQuantityShipped"],
    ["1273", "ejbCreate(String,String,String,String,int,float,int)"],
    ["1274", "ejbCreate(LineItem,int)"],
    ["1275", "getData"],
  ];


  const pm: [string, string, string][] = [
    ["1294", "", "Manager.create(String,String)"],
    ["1295", "", "Manager.getStatus"],
    ["1296", "", "ManagerHome.remove(key)"],
    ["1297", "", "Manager.remove()"],
    ["1298", "", "ManagerHome.findByPrimaryKey"],
    ["1299", "", "ManagerHome.findOrdersByStatus"],
    ["1300", "", "Manager.setStatus"],
    ["1301", "", "Manager.getOrderId"],
    ["1303", "", "ProcessManager.updateStatus"],
    ["1304", "", "ProcessManager.getStatus"],
    ["1305", "", "ProcessManager.getOrdersByStatus"],
  ];


  const PO_CASES: [string, string][] = [
    ["getOrderId", "get order id"], ["getUserId", "get user id"], ["getEmailId", "get email id"], ["getDate", "get date"],
    ["getLocale", "get locale"], ["getValue", "get value"], ["getContactInfo", "get contact info"],
    ["setContactInfo", "set contact info"], ["getCreditCard", "get credit card"], ["setCreditCard", "set credit card"],
    ["getLineItems", "get line items"], ["addLineItem", "add line item"], ["getAllItems", "get all items"], ["getData", "get data"],
  ];
});

test.describe("order-processing: process manager components", () => {


  // case: SWHJ9-C-1293@v1
  test("[SWHJ9-C-1293] the process manager accesses Manager through a local reference", async ({ request }) => {
    const r = await desc(request, "ejb-local-refs");
    expect(r.ProcessManager["ejb/Manager"]).toMatchObject({ type: "Entity", local: "Manager" });
  });
});

test.describe("order-processing: JNDI names", () => {
  const names = async (request: Parameters<typeof desc>[0]): Promise<string[]> => (await desc(request, "jndi-names")) as string[];

  // case: SWHJ9-C-1306@v1
  test("[SWHJ9-C-1306] the line item component is resolved under java:comp/env/ejb/LineItem", async ({ request }) => {
    expect(await names(request)).toContain("java:comp/env/ejb/LineItem");
  });
  // case: SWHJ9-C-1310@v1
  test("[SWHJ9-C-1310] the purchase order component is looked up under java:comp/env/ejb/PurchaseOrder", async ({ request }) => {
    expect((await res(request, "crm.constants")).PURCHASE_ORDER).toBe("java:comp/env/ejb/PurchaseOrder");
  });
  // case: SWHJ9-C-1312@v1
  test("[SWHJ9-C-1312] the order processing names resolve", async ({ request }) => {
    const n = await names(request);
    for (const x of [
      "ejb/ProcessManager", "ejb/PurchaseOrder", "param/xml/validation/PurchaseOrder", "param/xml/validation/Invoice",
      "param/xml/validation/OrderApproval", "param/xml/XSDValidation", "url/EntityCatalogURL", "param/transitiondelegate/OrderApprovalTD",
    ]) {
      expect(n, x).toContain(`java:comp/env/${x}`);
    }
  });
  // case: SWHJ9-C-1315@v1
  test("[SWHJ9-C-1315] the queue connection factory is looked up under java:comp/env/jms/QueueConnectionFactory", async ({ request }) => {
    expect(await names(request)).toContain("java:comp/env/jms/QueueConnectionFactory");
  });
  // case: SWHJ9-C-1316@v1
  test("[SWHJ9-C-1316] the order approval queue is named java:comp/env/jms/OrderApprovalQueue", async ({ request }) => {
    expect(await names(request)).toContain("java:comp/env/jms/OrderApprovalQueue");
  });
});
