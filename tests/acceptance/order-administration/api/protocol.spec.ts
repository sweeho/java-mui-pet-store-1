import { expect, test } from "@playwright/test";
import { appl, fresh, op, o, REPLY_HEADER, seed, startSession, wrap } from "./harness";

test.describe("order-administration: rich-client XML endpoint and admin request processor", () => {
  test.beforeEach(async ({ request }) => {
    await op(request, "reset");
    await startSession(request);
  });

  // case: SWHJ9-C-0339@v1
  test("[SWHJ9-C-0339] a request without a session gets the session-timed-out error and is not processed", async () => {
    const anon = await fresh();
    const r = await appl(anon, "<Type>GETORDERS</Type><Status>PENDING</Status>");
    expect(r.text).toContain(REPLY_HEADER);
    expect(r.text).toContain(
      "<Error>Session Timed Out; Please exit and login as admin from the login page</Error>",
    );
    expect(r.text).not.toContain("<Order>");
    expect(r.headers["content-type"] ?? "").not.toContain("xml");
    await anon.dispose();
  });

  // case: SWHJ9-C-0340@v1
  test("[SWHJ9-C-0340] a null orders listing prints null with no XML error reply", async ({
    request,
  }) => {
    await op(request, "inject", { ordersListing: "null" });
    const r = await appl(request, "<Type>GETORDERS</Type><Status>PENDING</Status>");
    expect(r.text).toContain("null");
    expect(r.text).not.toContain("<Error>");
  });

  // case: SWHJ9-C-0341@v1
  test("[SWHJ9-C-0341] null orders for the requested Status return null with no response body", async ({
    request,
  }) => {
    await op(request, "inject", { ordersForStatus: "null" });
    const r = await appl(request, "<Type>GETORDERS</Type><Status>DENIED</Status>");
    expect(r.text).toContain("null");
    expect(r.text).not.toContain("<Order>");
    expect(r.text).not.toContain("<Status>");
  });

  // case: SWHJ9-C-0364@v1
  test("[SWHJ9-C-0364] a chart request reads Start, End and ReqCategory and echoes Type, Start and End", async ({
    request,
  }) => {
    await seed(request, [o(1, "COMPLETED")]);
    const r = await appl(
      request,
      "<Type>REVENUE</Type>\n<Start>01/01/2002</Start>\n<End>12/31/2002</End>\n<ReqCategory>FISH</ReqCategory>\n",
    );
    expect(r.text).toContain(
      "<Type>REVENUE</Type>\n<Start>01/01/2002</Start>\n<End>12/31/2002</End>\n",
    );
    const last = await op(request, "last-chart-request");
    expect(last.result).toMatchObject({
      type: "REVENUE",
      start: "01/01/2002",
      end: "12/31/2002",
      category: "FISH",
    });
  });

  // case: SWHJ9-C-0452@v1
  test("[SWHJ9-C-0452] every reply starts with the reply header followed by Response", async ({
    request,
  }) => {
    const r = await appl(request, "<Type>FOO</Type>");
    expect(r.text.startsWith(REPLY_HEADER)).toBe(true);
    expect(r.text.replace(REPLY_HEADER, "").trimStart().startsWith("<Response>")).toBe(true);
  });

  // case: SWHJ9-C-0453@v1
  test("[SWHJ9-C-0453] GET is handled exactly as POST", async ({ request }) => {
    await seed(request, [o(1, "PENDING")]);
    const body = "<Type>GETORDERS</Type><Status>PENDING</Status>";
    const post = await appl(request, body, "POST");
    const get = await appl(request, body, "GET");
    expect(get.text).toBe(post.text);
    expect(post.text).toContain("<OrderId>1</OrderId>");
  });

  // case: SWHJ9-C-0454@v1
  test("[SWHJ9-C-0454] the first Type element selects orders, update or chart information", async ({
    request,
  }) => {
    await seed(request, [o(1, "PENDING"), o(2, "COMPLETED")]);
    const orders = await appl(request, "<Type>GETORDERS</Type><Status>PENDING</Status>");
    expect(orders.text).toContain("<OrderId>1</OrderId>");
    const upd = await appl(
      request,
      "<Type>UPDATESTATUS</Type><TotalCount>1</TotalCount><Order><OrderId>1</OrderId><OrderStatus>APPROVED</OrderStatus></Order>",
    );
    expect(upd.text).toContain("<Type>UPDATEORDERS</Type>");
    for (const type of ["REVENUE", "ORDERS"]) {
      const c = await appl(
        request,
        `<Type>${type}</Type><Start>01/01/2001</Start><End>12/31/2002</End>`,
      );
      expect(c.text).toContain(`<Type>${type}</Type>`);
    }
  });

  // case: SWHJ9-C-0455@v1
  test("[SWHJ9-C-0455] an unknown request type is answered with the unknown-type error", async ({
    request,
  }) => {
    const r = await appl(request, "<Type>FOO</Type>");
    expect(r.text).toContain(
      "<Error>Unable to process request : Unknown request type - FOO</Error>",
    );
    expect(r.text).toContain("</Response>");
  });

  // case: SWHJ9-C-0514@v1
  test("[SWHJ9-C-0514] an update sends changed orders for approval and replies UPDATEORDERS SUCCESS", async ({
    request,
  }) => {
    await seed(request, [o(1, "PENDING"), o(2, "PENDING")]);
    const r = await appl(
      request,
      "<Type>UPDATESTATUS</Type><TotalCount>2</TotalCount>" +
        "<Order><OrderId>1</OrderId><OrderStatus>APPROVED</OrderStatus></Order>" +
        "<Order><OrderId>2</OrderId><OrderStatus>DENIED</OrderStatus></Order>",
    );
    expect(r.text).toContain("<Type>UPDATEORDERS</Type>");
    expect(r.text).toContain("<Status>SUCCESS</Status>");
    expect(r.text).toContain("</Response>");
    const sent = await op(request, "last-approval");
    expect(sent.result).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ orderId: "1", status: "APPROVED" }),
        expect.objectContaining({ orderId: "2", status: "DENIED" }),
      ]),
    );
  });

  // case: SWHJ9-C-0504@v1
  test("[SWHJ9-C-0504] a POST without currentScreen returns no response content", async ({
    request,
  }) => {
    const res = await request.post("/api/admin/request-processor", { form: {} });
    expect(res.status()).toBe(200);
    expect(await res.text()).toBe("");
  });

  // case: SWHJ9-C-0367@v1
  test("[SWHJ9-C-0367] a GET to the admin request processor forwards to the index page", async ({
    request,
  }) => {
    const res = await request.get("/api/admin/request-processor", { maxRedirects: 0 });
    const forwarded = res.headers()["x-forwarded-to"] ?? res.headers()["location"] ?? "";
    expect(forwarded).toContain("/index.jsp");
  });

  // case: SWHJ9-C-0365@v1
  test("[SWHJ9-C-0365] manageorders returns a JNLP document built from the request", async ({
    request,
  }) => {
    const res = await request.post("/api/admin/request-processor", {
      form: { currentScreen: "manageorders" },
    });
    const text = await res.text();
    expect(text.startsWith('<?xml version="1.0" encoding="UTF-8"?>')).toBe(true);
    expect(text).toMatch(/<jnlp codebase="http:\/\/[^":/]+:\d+\/admin">/);
    expect(res.headers()["content-type"]).toContain("application/x-java-jnlp-file");
  });

  // case: SWHJ9-C-0366@v1
  test("[SWHJ9-C-0366] the JNLP names the client main class and its four arguments", async ({
    request,
  }) => {
    const text = await startSession(request);
    expect(text).toContain("com.sun.j2ee.blueprints.admin.client.PetStoreAdminClient");
    expect(text).toContain(
      "<argument>com.sun.j2ee.blueprints.admin.client.HttpPostPetStoreProxy</argument>",
    );
    expect((text.match(/<argument>/g) ?? []).length).toBe(4);
    expect(text).toContain("</application-desc>");
    expect(text.trimEnd().endsWith("</jnlp>")).toBe(true);
  });

  // case: SWHJ9-C-0510@v1
  test("[SWHJ9-C-0510] the admin request processor is restricted to the administrator role", async ({
    request,
  }) => {
    const anon = await fresh();
    for (const method of ["get", "post"] as const) {
      const res = await anon[method]("/api/admin/request-processor");
      expect([401, 403]).toContain(res.status());
    }
    await anon.dispose();
    // The default context carries the administrator role: both methods are allowed.
    const get = await request.get("/api/admin/request-processor", { maxRedirects: 0 });
    expect([401, 403]).not.toContain(get.status());
    const post = await request.post("/api/admin/request-processor", {
      form: { currentScreen: "manageorders" },
    });
    expect([401, 403]).not.toContain(post.status());
  });

  // case: SWHJ9-C-0414@v1
  test("[SWHJ9-C-0414] the Appl request processor has no security constraint", async ({
    request,
  }) => {
    const d = await op(request, "descriptor-constraints", { servlet: "/ApplRequestProcessor" });
    expect(d.result).toEqual({ securityConstraint: null });
    const res = await request.post("/api/admin/appl-request", { data: wrap("<Type>FOO</Type>") });
    expect([401, 403]).not.toContain(res.status());
  });

  // case: SWHJ9-C-0330@v1
  test("[SWHJ9-C-0330] getting orders posts GETORDERS with the unescaped status and parses every Order", async ({
    request,
  }) => {
    await seed(request, [o(1, "PENDING"), o(2, "PENDING"), o(3, "PENDING")]);
    const r = await op(request, "client/get-orders", { status: "PENDING" });
    expect(r.captured).toContain("<Type>GETORDERS</Type>");
    expect(r.captured).toContain("<Status>PENDING</Status>");
    expect(r.result).toHaveLength(3);
    const raw = await op(request, "client/get-orders", { status: "A&B" });
    expect(raw.captured).toContain("<Status>A&B</Status>");
  });

  // case: SWHJ9-C-0466@v1
  test("[SWHJ9-C-0466] the update request carries UPDATESTATUS, TotalCount and an Order per order", async ({
    request,
  }) => {
    const r = await op(request, "client/update-orders", {
      orders: [
        { id: 1, status: "APPROVED" },
        { id: 2, status: "DENIED" },
      ],
    });
    expect(r.captured).toContain("<Type>UPDATESTATUS</Type>");
    expect(r.captured).toContain("<TotalCount>2</TotalCount>");
    expect(r.captured).toContain("<Order>");
    expect(r.captured).toContain("<OrderId>2</OrderId>");
    expect(r.captured).toContain("<OrderStatus>DENIED</OrderStatus>");
    expect(r.captured).toContain("</Order>");
  });

  // case: SWHJ9-C-0512@v1
  test("[SWHJ9-C-0512] a revenue request includes entries only with a name and revenue of at least zero", async ({
    request,
  }) => {
    const r = await op(request, "client/revenue-request", {
      entries: [
        { name: "FISH", revenue: 5 },
        { name: null, revenue: 7 },
        { name: "DOGS", revenue: -1 },
        { name: "BIRDS", revenue: 0 },
      ],
    });
    expect(r.result).toContain("<Type>REVENUE</Type>");
    expect(r.result).toContain("FISH");
    expect(r.result).toContain("BIRDS");
    expect(r.result).not.toContain("DOGS");
  });

  // case: SWHJ9-C-0517@v1
  test("[SWHJ9-C-0517] an ORDERS sales request reads Category when category is null, otherwise Item, keyed by name", async ({
    request,
  }) => {
    const none = await op(request, "client/get-sales-orders", { category: null });
    expect(none.captured).toContain("<Type>ORDERS</Type>");
    expect(none.result.elementName).toBe("Category");
    const some = await op(request, "client/get-sales-orders", { category: "FISH" });
    expect(some.result.elementName).toBe("Item");
    expect(some.result.keyAttribute).toBe("name");
  });

  // case: SWHJ9-C-0525@v1
  test("[SWHJ9-C-0525] a REVENUE reply has one named element per entry and a float TotalSales", async ({
    request,
  }) => {
    await op(request, "seed-revenue", { entries: { FISH: 10.5, DOGS: 4.5 } });
    const r = await appl(
      request,
      "<Type>REVENUE</Type><Start>01/01/2001</Start><End>12/31/2002</End>",
    );
    expect(r.text).toMatch(/name="FISH">10\.5</);
    expect(r.text).toMatch(/name="DOGS">4\.5</);
    expect(r.text).toContain("<TotalSales>15.0</TotalSales>\n");
  });

  // case: SWHJ9-C-0478@v1
  test("[SWHJ9-C-0478] pie data is fetched as revenue for the pie model's dates and view mode", async ({
    request,
  }) => {
    const r = await op(request, "client/fetch-pie-data", {
      start: "01/01/2002",
      end: "06/30/2002",
      viewMode: "FISH",
    });
    expect(r.captured).toContain("<Type>REVENUE</Type>");
    expect(r.captured).toContain("<Start>01/01/2002</Start>");
    expect(r.captured).toContain("<End>06/30/2002</End>");
    expect(r.captured).toContain("<ReqCategory>FISH</ReqCategory>");
  });

  // case: SWHJ9-C-0479@v1
  test("[SWHJ9-C-0479] bar data is fetched as orders for the bar model's dates and view mode", async ({
    request,
  }) => {
    const r = await op(request, "client/fetch-bar-data", {
      start: "01/01/2002",
      end: "06/30/2002",
      viewMode: "DOGS",
    });
    expect(r.captured).toContain("<Type>ORDERS</Type>");
    expect(r.captured).toContain("<Start>01/01/2002</Start>");
    expect(r.captured).toContain("<ReqCategory>DOGS</ReqCategory>");
  });

  // case: SWHJ9-C-0482@v1
  test("[SWHJ9-C-0482] update sends APPROVED only if any, then DENIED only if any, then re-fetches orders", async ({
    request,
  }) => {
    const both = await op(request, "client/run-update", {
      approved: [1],
      denied: [2],
    });
    expect(both.result.calls).toEqual(["UPDATE:APPROVED", "UPDATE:DENIED", "GETORDERS"]);
    const none = await op(request, "client/run-update", { approved: [], denied: [] });
    expect(none.result.calls).toEqual(["GETORDERS"]);
    const onlyDenied = await op(request, "client/run-update", { approved: [], denied: [2] });
    expect(onlyDenied.result.calls).toEqual(["UPDATE:DENIED", "GETORDERS"]);
  });

  // case: SWHJ9-C-0486@v1
  test("[SWHJ9-C-0486] a refresh fetches orders, then pie sales, then bar sales", async ({
    request,
  }) => {
    const r = await op(request, "client/refresh", {});
    expect(r.result.calls).toEqual(["GETORDERS", "REVENUE", "ORDERS"]);
  });

  // case: SWHJ9-C-0326@v1
  test("[SWHJ9-C-0326] the proxy posts urlencoded with the placeholder JSESSIONID header", async ({
    request,
  }) => {
    const r = await op(request, "client/proxy-send", { body: "<Type>GETORDERS</Type>" });
    expect(r.result.method).toBe("POST");
    expect(r.result.headers["content-type"]).toBe("application/x-www-form-urlencoded");
    expect(r.result.headers["jsessionid"]).toBe("HAHAHAHA");
    expect(r.result.useCaches).toBe(false);
    expect(r.result.doOutput).toBe(true);
  });
});
