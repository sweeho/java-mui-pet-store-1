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
  // case: SWHJ9-C-1198@v1
  test("[SWHJ9-C-1198] order_manager order_id is unique, mandatory and at most 40 characters; status is mandatory, at most 20", async ({ request }) => {
    const id = uid("OM");
    expect((await insert(request, "order_manager", { order_id: id, status: "PENDING" })).accepted).toBe(true);
    expect((await insert(request, "order_manager", { order_id: id, status: "PENDING" })).accepted).toBe(false);
    expect((await insert(request, "order_manager", { order_id: null, status: "PENDING" })).accepted).toBe(false);
    expect((await insert(request, "order_manager", { order_id: "x".repeat(41), status: "PENDING" })).accepted).toBe(false);
    expect((await insert(request, "order_manager", { order_id: uid("OM"), status: null })).accepted).toBe(false);
    expect((await insert(request, "order_manager", { order_id: uid("OM"), status: "x".repeat(21) })).accepted).toBe(false);
    const ok = "y".repeat(40);
    expect((await insert(request, "order_manager", { order_id: ok, status: "APPROVED" })).accepted).toBe(true);
    expect((await rows(request, "order_manager", { orderId: id })).map((r) => r.status)).toEqual(["PENDING"]);
  });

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
  // case: SWHJ9-C-1200@v1
  test("[SWHJ9-C-1200] message handlers are open to any caller", async ({ request }) => {
    const s = await desc(request, "security");
    for (const h of HANDLERS) {
      expect(s.unchecked, h).toContain(h);
      expect(s.rolesRequired?.[h] ?? [], h).toEqual([]);
    }
  });

  // case: SWHJ9-C-1265@v1
  test("[SWHJ9-C-1265] line item methods are open to any caller", async ({ request }) => {
    const s = await desc(request, "security");
    expect(s.unchecked).toContain("LineItem");
    expect(s.rolesRequired?.["LineItem"] ?? []).toEqual([]);
  });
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

  // case: SWHJ9-C-1207@v1
  test("[SWHJ9-C-1207] messaging destinations are configured", async ({ request }) => {
    const d = await desc(request, "destinations");
    expect(d.order).toBe("jms/opc/OrderQueue");
    expect(d.orderApproval).toBe("jms/opc/OrderApprovalQueue");
    expect(d.invoice).toBe("jms/opc/InvoiceTopic");
    expect(d.supplierPurchaseOrder).toBe("jms/supplier/PurchaseOrderQueue");
    expect(d.mail).toBe("jms/opc/MailQueue");
  });

  // case: SWHJ9-C-1208@v1
  test("[SWHJ9-C-1208] purchase order XML validation is a Boolean setting", async ({ request }) => {
    const e = await desc(request, "po-env-entries");
    expect(e["param/xml/validation/PurchaseOrder"]).toMatchObject({ type: "Boolean" });
  });

  // case: SWHJ9-C-1209@v1
  test("[SWHJ9-C-1209] the invoice processor is container-transacted, listens on a topic and references the completed order mail queue", async ({ request }) => {
    const p = await desc(request, "invoice-processor");
    expect(p.transactionType).toBe("Container");
    expect(p.destinationType).toBe("Topic");
    expect(p.resourceEnvRefs.some((r: string) => /Completed/i.test(r) && /Mail/i.test(r))).toBe(true);
  });

  // case: SWHJ9-C-1210@v1
  test("[SWHJ9-C-1210] invoice XML validation is a Boolean setting", async ({ request }) => {
    const e = await desc(request, "invoice-env-entries");
    expect(e["param/xml/validation/Invoice"]).toMatchObject({ type: "Boolean" });
  });

  // case: SWHJ9-C-1211@v1
  test("[SWHJ9-C-1211] invoice XSD validation is a Boolean setting", async ({ request }) => {
    const e = await desc(request, "invoice-env-entries");
    expect(e["param/xml/XSDValidation"]).toMatchObject({ type: "Boolean" });
  });

  // case: SWHJ9-C-1212@v1
  test("[SWHJ9-C-1212] order approval XML validation is a Boolean setting", async ({ request }) => {
    const e = await desc(request, "approval-env-entries");
    expect(e["param/xml/validation/OrderApproval"]).toMatchObject({ type: "Boolean" });
  });

  // case: SWHJ9-C-1213@v1
  test("[SWHJ9-C-1213] order approval XSD validation is a Boolean setting", async ({ request }) => {
    const e = await desc(request, "approval-env-entries");
    expect(e["param/xml/XSDValidation"]).toMatchObject({ type: "Boolean" });
  });

  // case: SWHJ9-C-1383@v1
  test("[SWHJ9-C-1383] the purchase order processor has no XSD validation setting", async ({ request }) => {
    const po = await desc(request, "po-env-entries");
    expect(Object.keys(po).length).toBeGreaterThan(0);
    expect(Object.keys(po).filter((k) => /xsd/i.test(k))).toEqual([]);
    expect(Object.keys(await desc(request, "invoice-env-entries")).some((k) => /xsd/i.test(k))).toBe(true);
  });

  // case: SWHJ9-C-1384@v1
  test("[SWHJ9-C-1384] invoice and approval processors each define their own Boolean XSD setting", async ({ request }) => {
    const inv = await desc(request, "invoice-env-entries");
    const app = await desc(request, "approval-env-entries");
    expect(inv["param/xml/XSDValidation"]).toMatchObject({ type: "Boolean" });
    expect(app["param/xml/XSDValidation"]).toMatchObject({ type: "Boolean" });
    expect(inv["param/xml/XSDValidation"]).toHaveProperty("value");
    expect(app["param/xml/XSDValidation"]).toHaveProperty("value");
  });

  // case: SWHJ9-C-1386@v1
  test("[SWHJ9-C-1386] the controller has a string setting for the order event handler", async ({ request }) => {
    const e = await desc(request, "controller-env-entries");
    const k = Object.keys(e).find((n) => /order/i.test(n) && /event/i.test(n));
    expect(k, "an order event handler entry").toBeTruthy();
    expect(e[k as string]).toMatchObject({ type: "String" });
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
  // case: SWHJ9-C-1214@v1
  test("[SWHJ9-C-1214] the order listener listens on OrderQueue with its mappings", async ({ request }) => {
    const l = await desc(request, "order-listener");
    expect(l.destination).toBe("jms/opc/OrderQueue");
    expect(l.defaultPrincipal).toBe("j2ee");
    expect(l.mappings).toMatchObject({
      "jms/QueueConnectionFactory": "jms/opc/QueueConnectionFactory",
      "ejb/ProcessManager": "ejb/opc/processmanager/ProcessManager",
      "url/EntityCatalogURL": "http://localhost:8000/opc/EntityCatalog.jsp",
      "jms/OrderApprovalQueue": "jms/opc/OrderApprovalQueue",
    });
  });

  // case: SWHJ9-C-1252@v1
  test("[SWHJ9-C-1252] the invoice listener listens on InvoiceTopic with its mappings", async ({ request }) => {
    const l = await desc(request, "invoice-listener");
    expect(l.destination).toBe("jms/opc/InvoiceTopic");
    expect(l.connectionFactory).toBe("jms/TopicConnectionFactory");
    expect(l.defaultPrincipal).toBe("j2ee");
    expect(l.mappings).toMatchObject({
      "ejb/ProcessManager": "ejb/opc/processmanager/ProcessManager",
      "jms/QueueConnectionFactory": "jms/opc/QueueConnectionFactory",
      "url/EntityCatalogURL": "http://localhost:8000/opc/EntityCatalog.jsp",
    });
    expect(Object.values(l.mappings)).toContain("jms/opc/MailCompletedOrderQueue");
  });

  // case: SWHJ9-C-1215@v1
  test("[SWHJ9-C-1215] the process manager is published with its Manager reference and the manager's security", async ({ request }) => {
    const p = await desc(request, "process-manager");
    expect(p.jndiName).toBe("ejb/opc/processmanager/ProcessManager");
    expect(p.ejbRefs["ejb/Manager"]).toBe("ejb/opc/processmanager/ProcessManager");
    const v = await desc(request, "vendor-security");
    expect(v.ProcessManager).toBeTruthy();
    expect(v.ProcessManager).toEqual(v.Manager);
  });

  // case: SWHJ9-C-1385@v1
  test("[SWHJ9-C-1385] the Manager component is published with username_password authentication", async ({ request }) => {
    const v = await desc(request, "vendor");
    expect(v.Manager.jndiName).toBe("ejb/opc/processmanager/Manager");
    expect(v.Manager.authMethod).toBe("username_password");
    expect(v.Manager.realm).toBe("default");
    for (const k of ["integrity", "confidentiality", "establishTrustInTarget", "establishTrustInClient", "callerPropagation"]) {
      expect(v.Manager.transport[k], k).toBe("supported");
    }
  });

  // case: SWHJ9-C-1264@v1
  test("[SWHJ9-C-1264] the OPC web module is deployed at context root opc", async ({ request }) => {
    const m = await desc(request, "modules");
    expect(m).toEqual(expect.arrayContaining([expect.objectContaining({ name: "opc.war", contextRoot: "opc" })]));
  });
});

test.describe("order-processing: setup", () => {
  // case: SWHJ9-C-1243@v1
  test("[SWHJ9-C-1243] setup creates the JMS queues and the invoice topic", async ({ request }) => {
    await res(request, "setup.run");
    const j = await desc(request, "jms-resources");
    for (const q of [
      "jms/opc/MailOrderApprovalQueue",
      "jms/opc/MailCompletedOrderQueue",
      "jms/opc/MailQueue",
      "jms/opc/OrderApprovalQueue",
      "jms/opc/OrderQueue",
      "jms/supplier/PurchaseOrderQueue",
    ]) {
      expect(j.destinations, q).toEqual(expect.arrayContaining([{ name: q, type: "queue" }]));
    }
    expect(j.destinations).toEqual(expect.arrayContaining([{ name: "jms/opc/InvoiceTopic", type: "topic" }]));
  });

  // case: SWHJ9-C-1244@v1
  test("[SWHJ9-C-1244] setup registers the connection factories", async ({ request }) => {
    await res(request, "setup.run");
    const j = await desc(request, "jms-resources");
    for (const n of [
      "jms/opc/QueueConnectionFactory",
      "jms/supplier/QueueConnectionFactory",
      "jms/petstore/QueueConnectionFactory",
      "jms/admin/QueueConnectionFactory",
    ]) {
      expect(j.connectionFactories, n).toEqual(expect.arrayContaining([{ name: n, type: "queue" }]));
    }
    for (const n of ["jms/opc/TopicConnectionFactory", "jms/supplier/TopicConnectionFactory"]) {
      expect(j.connectionFactories, n).toEqual(expect.arrayContaining([{ name: n, type: "topic" }]));
    }
  });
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
  // case: SWHJ9-C-1266@v1
  test("[SWHJ9-C-1266] reading the line item category id runs in a transaction", async ({ request }) => {
    expect(TX).toContain((await desc(request, "transactions"))[`LineItem.${LI[0][1]}`]);
  });
  // case: SWHJ9-C-1267@v1
  test("[SWHJ9-C-1267] reading the line item product id runs in a transaction", async ({ request }) => {
    expect(TX).toContain((await desc(request, "transactions"))[`LineItem.${LI[1][1]}`]);
  });
  // case: SWHJ9-C-1268@v1
  test("[SWHJ9-C-1268] reading the line item item id runs in a transaction", async ({ request }) => {
    expect(TX).toContain((await desc(request, "transactions"))[`LineItem.${LI[2][1]}`]);
  });
  // case: SWHJ9-C-1269@v1
  test("[SWHJ9-C-1269] reading the line item line number runs in a transaction", async ({ request }) => {
    expect(TX).toContain((await desc(request, "transactions"))[`LineItem.${LI[3][1]}`]);
  });
  // case: SWHJ9-C-1270@v1
  test("[SWHJ9-C-1270] reading the line item quantity runs in a transaction", async ({ request }) => {
    expect(TX).toContain((await desc(request, "transactions"))[`LineItem.${LI[4][1]}`]);
  });
  // case: SWHJ9-C-1271@v1
  test("[SWHJ9-C-1271] reading the quantity shipped runs in a transaction", async ({ request }) => {
    expect(TX).toContain((await desc(request, "transactions"))[`LineItem.${LI[5][1]}`]);
  });
  // case: SWHJ9-C-1272@v1
  test("[SWHJ9-C-1272] setting the quantity shipped runs in a transaction", async ({ request }) => {
    expect(TX).toContain((await desc(request, "transactions"))[`LineItem.${LI[6][1]}`]);
  });
  // case: SWHJ9-C-1273@v1
  test("[SWHJ9-C-1273] creating a line item from seven values runs in a transaction", async ({ request }) => {
    expect(TX).toContain((await desc(request, "transactions"))[`LineItem.${LI[7][1]}`]);
  });
  // case: SWHJ9-C-1274@v1
  test("[SWHJ9-C-1274] creating a line item from a line item and an int runs in a transaction", async ({ request }) => {
    expect(TX).toContain((await desc(request, "transactions"))[`LineItem.${LI[8][1]}`]);
  });
  // case: SWHJ9-C-1275@v1
  test("[SWHJ9-C-1275] retrieving the line item data runs in a transaction", async ({ request }) => {
    expect(TX).toContain((await desc(request, "transactions"))[`LineItem.${LI[9][1]}`]);
  });

  // case: SWHJ9-C-1216@v1
  test("[SWHJ9-C-1216] no transaction attribute is declared for ProcessManager and Manager lifecycle methods", async ({ request }) => {
    const t = await desc(request, "transactions");
    expect(t["ProcessManager.updateStatus"], "the descriptor lists declared attributes").toBeTruthy();
    for (const m of [
      "ProcessManager.create",
      "ProcessManager.remove",
      "ProcessManager.getPrimaryKey",
      "ProcessManager.getEJBLocalHome",
      "ProcessManager.isIdentical",
      "Manager.getPrimaryKey",
      "Manager.getEJBLocalHome",
      "Manager.isIdentical",
    ]) {
      expect(t[m], m).toBeUndefined();
    }
  });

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
  // case: SWHJ9-C-1294@v1
  test("[SWHJ9-C-1294] creating a Manager joins the caller's transaction or starts one", async ({ request }) => {
    expect((await desc(request, "transactions"))[pm[0][2]]).toBe("Required");
  });
  // case: SWHJ9-C-1295@v1
  test("[SWHJ9-C-1295] Manager getStatus runs in a transaction", async ({ request }) => {
    expect(TX).toContain((await desc(request, "transactions"))[pm[1][2]]);
  });
  // case: SWHJ9-C-1296@v1
  test("[SWHJ9-C-1296] removing a Manager by key through the home runs in a transaction", async ({ request }) => {
    expect(TX).toContain((await desc(request, "transactions"))[pm[2][2]]);
  });
  // case: SWHJ9-C-1297@v1
  test("[SWHJ9-C-1297] Manager remove runs in a transaction", async ({ request }) => {
    expect(TX).toContain((await desc(request, "transactions"))[pm[3][2]]);
  });
  // case: SWHJ9-C-1298@v1
  test("[SWHJ9-C-1298] Manager find by primary key runs in a transaction", async ({ request }) => {
    expect(TX).toContain((await desc(request, "transactions"))[pm[4][2]]);
  });
  // case: SWHJ9-C-1299@v1
  test("[SWHJ9-C-1299] Manager find orders by status runs in a transaction", async ({ request }) => {
    expect(TX).toContain((await desc(request, "transactions"))[pm[5][2]]);
  });
  // case: SWHJ9-C-1300@v1
  test("[SWHJ9-C-1300] Manager setStatus runs in a transaction", async ({ request }) => {
    expect(TX).toContain((await desc(request, "transactions"))[pm[6][2]]);
  });
  // case: SWHJ9-C-1301@v1
  test("[SWHJ9-C-1301] Manager getOrderId runs in a transaction", async ({ request }) => {
    expect(TX).toContain((await desc(request, "transactions"))[pm[7][2]]);
  });
  // case: SWHJ9-C-1303@v1
  test("[SWHJ9-C-1303] ProcessManager updateStatus runs in a transaction", async ({ request }) => {
    expect(TX).toContain((await desc(request, "transactions"))[pm[8][2]]);
  });
  // case: SWHJ9-C-1304@v1
  test("[SWHJ9-C-1304] ProcessManager getStatus runs in a transaction", async ({ request }) => {
    expect(TX).toContain((await desc(request, "transactions"))[pm[9][2]]);
  });
  // case: SWHJ9-C-1305@v1
  test("[SWHJ9-C-1305] ProcessManager getOrdersByStatus runs in a transaction", async ({ request }) => {
    expect(TX).toContain((await desc(request, "transactions"))[pm[10][2]]);
  });

  // case: SWHJ9-C-1302@v1
  test("[SWHJ9-C-1302] ProcessManager creating a Manager is all or nothing", async ({ request }) => {
    const id = uid("TX");
    const b = await (await request.post("/api/order-processing/ops/processManager.create", { data: { orderId: id, status: "PENDING", inject: { fail: "midway" } } })).json();
    expect(b.error).toBeTruthy();
    expect(await rows(request, "order_manager", { orderId: id })).toEqual([]);
  });

  const PO_CASES: [string, string][] = [
    ["getOrderId", "get order id"], ["getUserId", "get user id"], ["getEmailId", "get email id"], ["getDate", "get date"],
    ["getLocale", "get locale"], ["getValue", "get value"], ["getContactInfo", "get contact info"],
    ["setContactInfo", "set contact info"], ["getCreditCard", "get credit card"], ["setCreditCard", "set credit card"],
    ["getLineItems", "get line items"], ["addLineItem", "add line item"], ["getAllItems", "get all items"], ["getData", "get data"],
  ];
  // case: SWHJ9-C-1307@v1
  test("[SWHJ9-C-1307] purchase order operations run in a transaction (Required)", async ({ request }) => {
    const t = await desc(request, "transactions");
    for (const [m, label] of PO_CASES) expect(t[`PurchaseOrder.${m}`], label).toBe("Required");
  });
  // case: SWHJ9-C-1308@v1
  test("[SWHJ9-C-1308] purchase order create and finders run in a transaction (Required)", async ({ request }) => {
    const t = await desc(request, "transactions");
    for (const m of ["PurchaseOrder.create", "PurchaseOrderHome.findByPrimaryKey", "PurchaseOrderHome.findOrdersBetween(long,long)"]) {
      expect(t[m], m).toBe("Required");
    }
  });
});

test.describe("order-processing: process manager components", () => {
  // case: SWHJ9-C-1289@v1
  test("[SWHJ9-C-1289] Manager is a container-persisted entity keyed by String orderId", async ({ request }) => {
    const m = (await desc(request, "entities")).Manager;
    expect(m).toMatchObject({ persistence: "Container", primKeyClass: "java.lang.String", primKeyField: "orderId", reentrant: false, securityIdentity: "caller" });
  });

  // case: SWHJ9-C-1292@v1
  test("[SWHJ9-C-1292] the process manager is stateless with container-managed transactions and the caller's identity", async ({ request }) => {
    const s = (await desc(request, "session-beans")).ProcessManager;
    expect(s).toMatchObject({ type: "Stateless", transactionType: "Container", securityIdentity: "caller" });
  });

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
  // case: SWHJ9-C-1311@v1
  test("[SWHJ9-C-1311] invoice processor settings are read from java:comp/env/param/xml/...", async ({ request }) => {
    const n = await names(request);
    for (const x of ["param/xml/validation/Invoice", "param/xml/validation/OrderApproval", "param/xml/XSDValidation", "url/EntityCatalogURL"]) {
      expect(n, x).toContain(`java:comp/env/${x}`);
    }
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
