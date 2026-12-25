import { expect, test } from "@playwright/test";
import { descriptor, o, op, seed } from "./harness";

test.describe("order-administration: deployment descriptors", () => {
  // case: SWHJ9-C-0304@v1
  test("[SWHJ9-C-0304] the order-by-status query of the facade runs in a transaction", async ({
    request,
  }) => {
    const d = await descriptor(request, "opc-admin-facade");
    expect(d.methods.getOrdersByStatus.transaction).toBeTruthy();
  });

  // case: SWHJ9-C-0318@v1
  test("[SWHJ9-C-0318] the welcome file list names index.html", async ({ request }) => {
    const d = await descriptor(request, "admin-web");
    expect(d.welcomeFiles).toEqual(["index.html"]);
  });

  // case: SWHJ9-C-0319@v1
  test("[SWHJ9-C-0319] the AsyncSender queue connection factory reference maps to the admin factory", async ({
    request,
  }) => {
    const d = await descriptor(request, "async-sender");
    expect(d.resourceRefs["jms/QueueConnectionFactory"] ?? Object.values(d.resourceRefs)[0]).toBe(
      "jms/admin/QueueConnectionFactory",
    );
  });

  // case: SWHJ9-C-0368@v1
  test("[SWHJ9-C-0368] the application includes a web module with context root admin", async ({
    request,
  }) => {
    const d = await descriptor(request, "application");
    expect(d.webModules).toEqual(
      expect.arrayContaining([expect.objectContaining({ contextRoot: "admin" })]),
    );
  });

  // case: SWHJ9-C-0369@v1
  test("[SWHJ9-C-0369] the chart info operation requires a transaction that joins the caller's", async ({
    request,
  }) => {
    const d = await descriptor(request, "opc-admin-facade");
    expect(d.methods.getChartInfo.signature).toEqual(["String", "Date", "Date", "String"]);
    expect(d.methods.getChartInfo.transaction).toBe("Required");
  });

  // case: SWHJ9-C-0370@v1
  test("[SWHJ9-C-0370] the facade remote interface is available at its lookup name", async ({
    request,
  }) => {
    const r = await op(request, "jndi-lookup", { name: "ejb/opc/opc/OPCAdminFacadeEJBRemote" });
    expect(r.result.found).toBe(true);
  });

  // case: SWHJ9-C-0416@v2
  test("[SWHJ9-C-0416] the admin web module's facade reference resolves to the remote name", async ({
    request,
  }) => {
    const d = await descriptor(request, "admin-web");
    expect(d.ejbRefs["ejb/OPCAdminFacadeRemote"].jndiName).toBe(
      "ejb/opc/opc/OPCAdminFacadeEJBRemote",
    );
  });

  // case: SWHJ9-C-0417@v1
  test("[SWHJ9-C-0417] the AsyncSender queue reference maps to the order approval queue", async ({
    request,
  }) => {
    const d = await descriptor(request, "async-sender");
    expect(Object.values(d.resourceEnvRefs)).toContain("jms/opc/OrderApprovalQueue");
  });

  // case: SWHJ9-C-0505@v1
  test("[SWHJ9-C-0505] the facade is stateless, container-managed and remote", async ({
    request,
  }) => {
    const d = await descriptor(request, "opc-admin-facade");
    expect(d).toMatchObject({
      sessionType: "Stateless",
      transactionType: "Container",
      remoteHome: expect.any(String),
      remote: expect.any(String),
    });
  });

  // case: SWHJ9-C-0506@v1
  test("[SWHJ9-C-0506] all methods of the facade and the message handlers are unchecked", async ({
    request,
  }) => {
    const d = await descriptor(request, "method-permissions");
    for (const bean of [
      "OPCAdminFacadeEJB",
      "PurchaseOrderEJB",
      "InvoiceEJB",
      "OrderApprovalMDB",
      "InvoiceMailMDB",
      "ApprovalMailMDB",
      "CompletedOrderMailMDB",
    ]) {
      expect(d.unchecked[bean], bean).toContain("*");
    }
  });

  // case: SWHJ9-C-0527@v1
  test("[SWHJ9-C-0527] the admin web application references the remote session bean", async ({
    request,
  }) => {
    const d = await descriptor(request, "admin-web");
    expect(d.ejbRefs["ejb/OPCAdminFacadeRemote"]).toMatchObject({
      type: "Session",
      interface: "Remote",
    });
  });

  // case: SWHJ9-C-0528@v1
  test("[SWHJ9-C-0528] the admin web application references the local AsyncSender linked to AsyncSenderEJB", async ({
    request,
  }) => {
    const d = await descriptor(request, "admin-web");
    expect(d.ejbLocalRefs["ejb/AsyncSender"]).toMatchObject({
      type: "Session",
      link: "AsyncSenderEJB",
    });
  });

  // case: SWHJ9-C-0529@v1
  test("[SWHJ9-C-0529] the AsyncSender is bound at its JNDI name", async ({ request }) => {
    const r = await op(request, "jndi-lookup", { name: "ejb/admin/asyncsender/AsyncSender" });
    expect(r.result.found).toBe(true);
  });

  // case: SWHJ9-C-0530@v1
  test("[SWHJ9-C-0530] the AsyncSender queue connection factory resolves to jms/admin/QueueConnectionFactory", async ({
    request,
  }) => {
    const r = await op(request, "jndi-resolve", {
      component: "AsyncSender",
      reference: "QueueConnectionFactory",
    });
    expect(r.result).toBe("jms/admin/QueueConnectionFactory");
  });
});

test.describe("order-administration: facade and business delegate", () => {
  test.beforeEach(async ({ request }) => {
    await op(request, "reset");
  });

  // case: SWHJ9-C-0349@v1
  test("[SWHJ9-C-0349] orders of a status are the finder's collection with no distinctness enforced", async ({
    request,
  }) => {
    await op(request, "inject", { finderEntries: { PENDING: [1, 1, 2] } });
    await seed(request, [o(1, "PENDING"), o(2, "PENDING")]);
    const r = await op(request, "facade/orders-by-status", { status: "PENDING" });
    expect(r.result.map((x: { id: number }) => x.id)).toEqual([1, 1, 2]);
  });

  // case: SWHJ9-C-0361@v1
  test("[SWHJ9-C-0361] each manager entry's purchase order is found by id and added with the requested status", async ({
    request,
  }) => {
    await seed(request, [o(5, "PENDING", { userId: "bob", amount: 42 })]);
    const r = await op(request, "facade/orders-by-status", {
      status: "APPROVED",
      managerEntries: [5],
    });
    expect(r.result).toEqual([
      expect.objectContaining({ id: 5, userId: "bob", amount: 42, status: "APPROVED" }),
    ]);
  });

  // case: SWHJ9-C-0362@v1
  test("[SWHJ9-C-0362] a purchase order that cannot be found raises the facade exception and logs the finder message", async ({
    request,
  }) => {
    const r = await op(request, "facade/orders-by-status", {
      status: "PENDING",
      managerEntries: [999],
      finderFails: "no such po",
    });
    expect(r.error.message).toBe("Unable to find PurchaseOrders of given status : no such po");
    expect(r.stderr).toContain("finder Ex while getOrdByStat :no such po");
  });

  // case: SWHJ9-C-0363@v1
  test("[SWHJ9-C-0363] the delegate chart operation returns the facade's chart map", async ({
    request,
  }) => {
    await op(request, "seed-revenue", { entries: { FISH: 3 } });
    const r = await op(request, "delegate/chart-info", {
      request: "REVENUE",
      start: "01/01/2001",
      end: "12/31/2002",
      category: null,
    });
    expect(r.result).toEqual({ FISH: 3 });
  });

  // case: SWHJ9-C-0498@v1
  test("[SWHJ9-C-0498] creating the facade bean looks up both homes and creates and caches a process manager", async ({
    request,
  }) => {
    const r = await op(request, "facade/create-bean", {});
    expect(r.result.lookups).toEqual(
      expect.arrayContaining([
        "java:comp/env/ejb/PurchaseOrder",
        "java:comp/env/ejb/ProcessManager",
      ]),
    );
    expect(r.result.processManagerCreated).toBe(true);
    expect(r.result.cached).toBe(true);
  });

  // case: SWHJ9-C-0541@v1
  test("[SWHJ9-C-0541] the purchase order home comes from java:comp/env/ejb/PurchaseOrder", async ({
    request,
  }) => {
    const r = await op(request, "facade/create-bean", {});
    expect(r.result.purchaseOrderHome).toBe("java:comp/env/ejb/PurchaseOrder");
  });

  // case: SWHJ9-C-0542@v1
  test("[SWHJ9-C-0542] the process manager home comes from java:comp/env/ejb/ProcessManager", async ({
    request,
  }) => {
    const r = await op(request, "facade/create-bean", {});
    expect(r.result.processManagerHome).toBe("java:comp/env/ejb/ProcessManager");
  });

  // case: SWHJ9-C-0543@v1
  test("[SWHJ9-C-0543] the delegate locates the remote facade at java:comp/env/ejb/OPCAdminFacadeRemote", async ({
    request,
  }) => {
    const r = await op(request, "delegate/construct", {});
    expect(r.result.facadeName).toBe("java:comp/env/ejb/OPCAdminFacadeRemote");
  });

  // case: SWHJ9-C-0499@v1
  test("[SWHJ9-C-0499] constructing the delegate looks up the remote home and creates the facade", async ({
    request,
  }) => {
    const r = await op(request, "delegate/construct", {});
    expect(r.result.remoteHomeLookedUp).toBe(true);
    expect(r.result.facadeCreated).toBe(true);
  });

  // case: SWHJ9-C-0500@v1
  test("[SWHJ9-C-0500] the delegate returns the facade's orders of the requested status", async ({
    request,
  }) => {
    await seed(request, [o(1, "PENDING"), o(2, "DENIED")]);
    const r = await op(request, "delegate/orders-by-status", { status: "DENIED" });
    expect(r.result.map((x: { id: number }) => x.id)).toEqual([2]);
  });

  // case: SWHJ9-C-0524@v1
  test("[SWHJ9-C-0524] an approval update is converted to XML and sent asynchronously as a message", async ({
    request,
  }) => {
    const r = await op(request, "delegate/send-approval", {
      orders: [{ id: 1, status: "APPROVED" }],
    });
    expect(r.result.queue).toBe("jms/opc/OrderApprovalQueue");
    expect(r.result.messageBody).toContain("<OrderId>1</OrderId>");
    expect(r.result.async).toBe(true);
  });

  // case: SWHJ9-C-0522@v1
  test("[SWHJ9-C-0522] chart info takes the purchase orders between the dates from the finder and aggregates every line item", async ({
    request,
  }) => {
    await op(request, "inject", {
      purchaseOrders: [
        {
          date: "02/01/2002",
          lineItems: [
            { category: "FISH", item: "F1", quantity: 2, price: 5 },
            { category: "DOGS", item: "D1", quantity: 1, price: 7 },
          ],
        },
        {
          date: "02/01/2003",
          lineItems: [{ category: "FISH", item: "F1", quantity: 9, price: 5 }],
        },
      ],
    });
    const r = await op(request, "facade/chart-info", {
      request: "REVENUE",
      start: "01/01/2002",
      end: "12/31/2002",
      category: null,
    });
    expect(r.result).toEqual({ FISH: 10, DOGS: 7 });
  });

  // case: SWHJ9-C-0523@v1
  test("[SWHJ9-C-0523] ORDERS sums quantities per category id, or per item id for a category", async ({
    request,
  }) => {
    await op(request, "inject", {
      purchaseOrders: [
        {
          date: "02/01/2002",
          lineItems: [
            { category: "FISH", item: "F1", quantity: 2 },
            { category: "FISH", item: "F2", quantity: 3 },
            { category: "DOGS", item: "D1", quantity: 4 },
          ],
        },
      ],
    });
    const byCat = await op(request, "facade/chart-info", {
      request: "ORDERS",
      start: "01/01/2002",
      end: "12/31/2002",
      category: null,
    });
    expect(byCat.result).toEqual({ FISH: 5, DOGS: 4 });
    const byItem = await op(request, "facade/chart-info", {
      request: "ORDERS",
      start: "01/01/2002",
      end: "12/31/2002",
      category: "FISH",
    });
    expect(byItem.result).toEqual({ F1: 2, F2: 3 });
  });
});
