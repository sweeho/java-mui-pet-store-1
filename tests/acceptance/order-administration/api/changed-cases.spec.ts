import { expect, request as pwRequest, test, type APIRequestContext } from "@playwright/test";
import type { Server } from "node:http";
import { appl, backendLog, fresh, o, op, REPLY_HEADER, seed, startSession } from "./harness";
import { startIdp, token } from "./idp";

// Server-side and client-logic cases of the admin capability, reached through the HTTP surface
// described in harness.ts. Signed-in calls carry a token of the stand-in provider (idp.ts).
let idp: Server;
let api: APIRequestContext;
const baseURL = () => test.info().project.use.baseURL;
const as = (...roles: string[]) =>
  pwRequest.newContext({
    baseURL: baseURL(),
    extraHTTPHeaders: { authorization: `Bearer ${token(...roles)}` },
  });
const U = async (a: APIRequestContext, name: string, args: Record<string, unknown> = {}) =>
  (await op(a, name, args)).result;
const body = (type: string, rest = "") => `<Type>${type}</Type>${rest}`;
const chartBody = (type: string, extra = "", start = "01/01/2001") =>
  body(type, `<Start>${start}</Start><End>12/31/2002</End>${extra}`);
const lines = [
  { category: "FISH", item: "Goldfish", quantity: 2, unitPrice: 5.5 },
  { category: "FISH", item: "Angelfish", quantity: 1, unitPrice: 1.25 },
  { category: "CATS", item: "Manx", quantity: 3, unitPrice: 10 },
];
const seedSales = (a: APIRequestContext, l: unknown[] = lines) => op(a, "seed-sales", { lines: l });
const afterResponse = (text: string) => text.slice(text.indexOf("<Response>"));
const failure = (r: { userMessage?: string; logged?: boolean; running?: boolean }) => {
  expect(r.userMessage).toBeTruthy();
  expect(r.logged).toBe(true);
  expect(r.running).toBe(true);
};

test.beforeAll(async () => {
  idp = await startIdp();
});
test.afterAll(async () => {
  await new Promise((r) => idp.close(r));
});
test.beforeEach(async () => {
  api = await as("administrator");
  await op(api, "reset");
  await startSession(api);
});
test.afterEach(async () => {
  await api.dispose();
});

test.describe("order-administration: reading orders by status and the store server client", () => {
  // case: SWHJ9-C-4108@v1
  test("[SWHJ9-C-4108] a read for a status takes part in the caller's transaction", async () => {
    const r = await U(api, "facade/get-orders-by-status", {
      status: "PENDING",
      callerTransaction: true,
    });
    expect(r.joinedCallerTransaction).toBe(true);
  });

  // case: SWHJ9-C-4109@v1
  test("[SWHJ9-C-4109] a read without a caller transaction runs in a new one that ends with the request", async () => {
    const r = await U(api, "facade/get-orders-by-status", {
      status: "PENDING",
      callerTransaction: false,
    });
    expect(r.joinedCallerTransaction).toBe(false);
    expect(r.newTransaction).toBe(true);
    expect(r.transactionEnded).toBe(true);
  });

  // case: SWHJ9-C-4145@v1
  test("[SWHJ9-C-4145] a request to the store server is a form POST with the JSESSIONID header", async () => {
    const r = await op(api, "client/get-orders", { status: "PENDING" });
    expect(r.captured.method).toBe("POST");
    expect(r.captured.headers["content-type"]).toContain("application/x-www-form-urlencoded");
    expect(r.captured.headers["jsessionid"]).toBe("HAHAHAHA");
  });

  // case: SWHJ9-C-4146@v1
  test("[SWHJ9-C-4146] an unreachable store server gives a clear error, a logged cause and a running client", async () => {
    failure(await U(api, "client/get-orders", { status: "PENDING", serverReachable: false }));
  });

  // case: SWHJ9-C-4152@v1
  test("[SWHJ9-C-4152] three PENDING orders on the store server are returned as three orders", async () => {
    await seed(api, [o(1, "PENDING"), o(2, "PENDING"), o(3, "PENDING"), o(4, "APPROVED")]);
    const r = await U(api, "client/get-orders", { status: "PENDING" });
    expect(r.orders).toHaveLength(3);
  });

  // case: SWHJ9-C-4153@v1
  test("[SWHJ9-C-4153] a failing request for orders gives a clear error, a logged cause and a running client", async () => {
    failure(await U(api, "client/get-orders", { status: "PENDING", serverReachable: false }));
  });

  // case: SWHJ9-C-4181@v1
  test("[SWHJ9-C-4181] an unusable store server address tells the user and requests no data", async () => {
    const r = await U(api, "client/start", { address: "not a usable address" });
    expect(r.userMessage).toBeTruthy();
    expect(r.requestsSent).toBe(0);
  });

  // case: SWHJ9-C-4279@v1
  test("[SWHJ9-C-4279] setup directs requests to the administration endpoint of the host and port in the session", async () => {
    const r = await U(api, "proxy/setup", { host: "shop.example", port: 8080, sessionId: "S123" });
    expect(r.endpoint).toContain("shop.example:8080");
    expect(r.endpoint).toContain("admin");
    expect(JSON.stringify(r)).toContain("S123");
  });

  // case: SWHJ9-C-4280@v1
  test("[SWHJ9-C-4280] a host that yields a malformed address fails setup, logs the cause and sends nothing", async () => {
    const r = await U(api, "proxy/setup", { host: "bad host ^", port: 8080, sessionId: "S123" });
    expect(r.userMessage).toBeTruthy();
    expect(r.logged).toBe(true);
    expect(r.requestsSent).toBe(0);
  });

  // case: SWHJ9-C-4316@v1
  test("[SWHJ9-C-4316] orders of all statuses come back in one list: pending, approved, denied, completed", async () => {
    await seed(api, [
      o(1, "DENIED"),
      o(2, "PENDING"),
      o(3, "COMPLETED"),
      o(4, "APPROVED"),
      o(5, "PENDING"),
    ]);
    const r = await U(api, "client/get-all-orders");
    expect(r.orders.map((x: { status: string }) => x.status)).toEqual([
      "PENDING",
      "PENDING",
      "APPROVED",
      "DENIED",
      "COMPLETED",
    ]);
  });

  // case: SWHJ9-C-4326@v1
  test("[SWHJ9-C-4326] an update answered SUCCESS is treated as done", async () => {
    const r = await U(api, "client/update-orders", {
      orders: [o(1, "APPROVED"), o(2, "DENIED")],
      serverAnswer: "SUCCESS",
    });
    expect(r.updated).toBe(true);
  });

  // case: SWHJ9-C-4327@v1
  test("[SWHJ9-C-4327] an update answered with a status other than SUCCESS fails and is not treated as done", async () => {
    const r = await U(api, "client/update-orders", {
      orders: [o(1, "APPROVED"), o(2, "DENIED")],
      serverAnswer: "FAILURE",
    });
    expect(r.userMessage).toBeTruthy();
    expect(r.updated).toBe(false);
  });

  // case: SWHJ9-C-4328@v1
  test("[SWHJ9-C-4328] an update with no usable answer tells the user it failed", async () => {
    const r = await U(api, "client/update-orders", {
      orders: [o(1, "APPROVED")],
      serverAnswer: null,
    });
    expect(r.userMessage).toBeTruthy();
  });

  // case: SWHJ9-C-4329@v1
  test("[SWHJ9-C-4329] updating one order sends an update with a total count of 1", async () => {
    const r = await op(api, "client/update-order", { order: o(7, "APPROVED"), status: "APPROVED" });
    expect(r.captured).toContain("<TotalCount>1</TotalCount>");
    expect(r.captured).toContain("<OrderId>7</OrderId>");
  });

  // case: SWHJ9-C-4340@v1
  test("[SWHJ9-C-4340] pie chart data is asked for as revenue for exactly the held dates and view mode", async () => {
    const r = await op(api, "client/fetch-pie-data", {
      start: "03/04/2001",
      end: "05/06/2002",
      viewMode: "FISH",
    });
    for (const s of ["REVENUE", "03/04/2001", "05/06/2002", "FISH"])
      expect(r.captured).toContain(s);
  });

  // case: SWHJ9-C-4341@v1
  test("[SWHJ9-C-4341] bar chart data is asked for as orders for exactly the held dates and view mode", async () => {
    const r = await op(api, "client/fetch-bar-data", {
      start: "03/04/2001",
      end: "05/06/2002",
      viewMode: "FISH",
    });
    for (const s of ["ORDERS", "03/04/2001", "05/06/2002", "FISH"]) expect(r.captured).toContain(s);
  });

  // case: SWHJ9-C-4349@v1
  test("[SWHJ9-C-4349] a refresh asks for orders first, then pie chart sales, then bar chart sales", async () => {
    const r = await U(api, "client/refresh");
    expect(r.fetchOrder).toEqual(["GETORDERS", "REVENUE", "ORDERS"]);
  });

  // case: SWHJ9-C-4388@v1
  test("[SWHJ9-C-4388] a failing revenue request gives a clear error, a logged cause and a running client", async () => {
    failure(await U(api, "client/get-sales-revenue", { serverReachable: false }));
  });
});

test.describe("order-administration: request processing and replies", () => {
  // case: SWHJ9-C-4166@v1
  test("[SWHJ9-C-4166] a request without a session gets a text/xml session-timed-out error and is not processed", async () => {
    await seed(api, [o(1, "PENDING")]);
    const noSession = await as("administrator");
    const r = await appl(noSession, body("GETORDERS", "<Status>PENDING</Status>"));
    expect(r.headers["content-type"]).toContain("text/xml");
    expect(r.text).toContain(
      "Session Timed Out; Please exit and login as admin from the login page",
    );
    expect(r.text).not.toContain("<OrderId>");
    await noSession.dispose();
  });

  // case: SWHJ9-C-4167@v1
  test("[SWHJ9-C-4167] a request with a session is processed and answered as text/xml", async () => {
    await seed(api, [o(1, "PENDING")]);
    const r = await appl(api, body("GETORDERS", "<Status>PENDING</Status>"));
    expect(r.headers["content-type"]).toContain("text/xml");
    expect(r.text).toContain("<OrderId>1</OrderId>");
  });

  // case: SWHJ9-C-4168@v1
  test("[SWHJ9-C-4168] when the back end cannot list orders the reply is an XML error naming the failure, never 'null'", async () => {
    await op(api, "fault", { target: "order-listing", message: "listing-down" });
    const r = await appl(api, body("GETORDERS", "<Status>PENDING</Status>"));
    expect(r.text).toContain("<Error>");
    expect(r.text).toContain("listing-down");
    expect(r.text).not.toContain("null");
  });

  // case: SWHJ9-C-4169@v1
  test("[SWHJ9-C-4169] no orders for the status gives a normal reply with total count 0", async () => {
    const r = await appl(api, body("GETORDERS", "<Status>DENIED</Status>"));
    expect(r.text).toContain("<TotalCount>0</TotalCount>");
    expect(r.text).not.toContain("<Error>");
  });

  // case: SWHJ9-C-4170@v1
  test("[SWHJ9-C-4170] the characters < and & in order values are escaped in the reply", async () => {
    await seed(api, [o(1, "PENDING", { userId: "a<b&c" })]);
    const r = await appl(api, body("GETORDERS", "<Status>PENDING</Status>"));
    expect(r.text).toContain("a&lt;b&amp;c");
    expect(r.text).not.toContain("a<b&c");
  });

  // case: SWHJ9-C-4171@v1
  test("[SWHJ9-C-4171] two PENDING orders give a reply with GETORDERS, the status, total count 2 and two full entries", async () => {
    await seed(api, [o(1, "PENDING"), o(2, "PENDING")]);
    const t = (await appl(api, body("GETORDERS", "<Status>PENDING</Status>"))).text;
    expect(t).toContain("<Type>GETORDERS</Type>");
    expect(t).toContain("<Status>PENDING</Status>");
    expect(t).toContain("<TotalCount>2</TotalCount>");
    const entries = t.match(/<Order>[\s\S]*?<\/Order>/g) ?? [];
    expect(entries).toHaveLength(2);
    for (const e of entries)
      for (const tag of ["OrderId", "UserId", "OrderDate", "OrderAmount", "OrderStatus"])
        expect(e).toContain(`<${tag}>`);
    expect(t.trimEnd().endsWith("</Response>")).toBe(true);
  });

  // case: SWHJ9-C-4172@v1
  test("[SWHJ9-C-4172] no orders gives a valid reply with total count 0 and no order entries", async () => {
    const t = (await appl(api, body("GETORDERS", "<Status>DENIED</Status>"))).text;
    expect(t.startsWith(REPLY_HEADER)).toBe(true);
    expect(t).toContain("<TotalCount>0</TotalCount>");
    expect(t).not.toContain("<Order>");
    expect(t.trimEnd().endsWith("</Response>")).toBe(true);
  });

  // case: SWHJ9-C-4173@v1
  test("[SWHJ9-C-4173] when the back end cannot retrieve orders the reply is an error response", async () => {
    await op(api, "fault", { target: "order-listing", message: "retrieve-down" });
    const t = (await appl(api, body("GETORDERS", "<Status>PENDING</Status>"))).text;
    expect(t).toContain("<Error>");
    expect(t).not.toContain("<OrderId>");
  });

  // case: SWHJ9-C-4174@v1
  test("[SWHJ9-C-4174] the character & in an order value is escaped", async () => {
    await seed(api, [o(1, "PENDING", { userId: "x&y" })]);
    const t = (await appl(api, body("GETORDERS", "<Status>PENDING</Status>"))).text;
    expect(t).toContain("x&amp;y");
  });

  // case: SWHJ9-C-4191@v1
  test("[SWHJ9-C-4191] three DENIED orders are all returned for status DENIED", async () => {
    await seed(api, [o(1, "DENIED"), o(2, "DENIED"), o(3, "DENIED"), o(4, "PENDING")]);
    const r = await U(api, "facade/get-orders-by-status", { status: "DENIED" });
    expect(r.orders).toHaveLength(3);
  });

  // case: SWHJ9-C-4192@v1
  test("[SWHJ9-C-4192] a failing order lookup is passed on to the caller", async () => {
    await op(api, "fault", { target: "order-lookup", message: "lookup-4192" });
    const r = await U(api, "facade/get-orders-by-status", { status: "DENIED" });
    expect(r.error.message).toContain("lookup-4192");
  });

  // case: SWHJ9-C-4211@v1
  test("[SWHJ9-C-4211] listing PENDING orders returns id, user, date, value and status of an order", async () => {
    await seed(api, [o(7, "PENDING", { userId: "j2ee", amount: 12.5 })]);
    const t = (await appl(api, body("GETORDERS", "<Status>PENDING</Status>"))).text;
    expect(t).toContain("<OrderId>7</OrderId>");
    expect(t).toContain("<UserId>j2ee</UserId>");
    expect(t).toContain("01/15/2002");
    expect(t).toMatch(/<OrderAmount>12\.5/);
    expect(t).toContain("<OrderStatus>PENDING</OrderStatus>");
  });

  // case: SWHJ9-C-4212@v1
  test("[SWHJ9-C-4212] an order placed on 3 February 2002 is listed with a zero-padded standard date", async () => {
    await seed(api, [o(7, "PENDING", { date: "02/03/2002" })]);
    const t = (await appl(api, body("GETORDERS", "<Status>PENDING</Status>"))).text;
    expect(t).toMatch(/<OrderDate>02\/03\/2002<\/OrderDate>/);
  });

  // case: SWHJ9-C-4213@v1
  test("[SWHJ9-C-4213] a failed lookup of orders by status fails with the lookup message and logs it", async () => {
    await op(api, "fault", { target: "order-lookup", message: "lookup-x-4213" });
    const r = await U(api, "facade/get-orders-by-status", { status: "PENDING" });
    expect(r.error.message).toBe("Unable to find PurchaseOrders of given status : lookup-x-4213");
    expect(backendLog()).toContain("finder Ex while getOrdByStat :");
    expect(backendLog()).toContain("lookup-x-4213");
  });

  // case: SWHJ9-C-4214@v1
  test("[SWHJ9-C-4214] a failed chart lookup logs 'finder Ex while getChart :' with the message", async () => {
    await op(api, "fault", { target: "chart-lookup", message: "lookup-y-4214" });
    await U(api, "facade/get-chart", {
      type: "REVENUE",
      start: "01/01/2001",
      end: "12/31/2002",
      category: null,
    });
    expect(backendLog()).toContain("finder Ex while getChart :");
    expect(backendLog()).toContain("lookup-y-4214");
  });

  // case: SWHJ9-C-4215@v1
  test("[SWHJ9-C-4215] chart data is returned when sales exist in the range", async () => {
    await seedSales(api);
    const r = await U(api, "facade/get-chart", {
      type: "REVENUE",
      start: "01/01/2001",
      end: "12/31/2002",
      category: null,
    });
    expect(JSON.stringify(r)).toContain("FISH");
  });

  // case: SWHJ9-C-4216@v1
  test("[SWHJ9-C-4216] a failing back end call is logged and fails the request with its message", async () => {
    await op(api, "fault", { target: "backend-call", message: "down-4216" });
    const r = await U(api, "facade/get-chart", {
      type: "REVENUE",
      start: "01/01/2001",
      end: "12/31/2002",
      category: null,
    });
    expect(r.error.message).toBe("down-4216");
    expect(backendLog()).toContain("down-4216");
  });

  // case: SWHJ9-C-4217@v1
  test("[SWHJ9-C-4217] an administration failure from the back end is logged and fails the request with its message", async () => {
    await op(api, "fault", { target: "administration", message: "bad-4217" });
    const r = await U(api, "facade/get-chart", {
      type: "REVENUE",
      start: "01/01/2001",
      end: "12/31/2002",
      category: null,
    });
    expect(r.error.message).toBe("bad-4217");
    expect(backendLog()).toContain("bad-4217");
  });

  // case: SWHJ9-C-4218@v1
  test("[SWHJ9-C-4218] a chart request without category echoes type, start and end, has an empty ReqCategory and Category entries", async () => {
    await seedSales(api);
    const t = (await appl(api, chartBody("REVENUE", "<ReqCategory></ReqCategory>"))).text;
    expect(t.startsWith(REPLY_HEADER)).toBe(true);
    expect(t).toContain("<Type>REVENUE</Type>\n");
    expect(t).toContain("<Start>01/01/2001</Start>\n");
    expect(t).toContain("<End>12/31/2002</End>\n");
    expect(t).toContain("<ReqCategory/>\n");
    expect(t).toContain("<Category");
  });

  // case: SWHJ9-C-4219@v1
  test("[SWHJ9-C-4219] a chart request with category Cats echoes it and names entries Item", async () => {
    await seedSales(api, [{ category: "Cats", item: "Manx", quantity: 1, unitPrice: 10 }]);
    const t = (await appl(api, chartBody("REVENUE", "<ReqCategory>Cats</ReqCategory>"))).text;
    expect(t).toContain("<ReqCategory>Cats</ReqCategory>\n");
    expect(t).toContain("<Item");
  });

  // case: SWHJ9-C-4220@v1
  test("[SWHJ9-C-4220] a chart request with start date 'abc' gives a validation error and fetches no chart data", async () => {
    const t = (await appl(api, chartBody("REVENUE", "", "abc"))).text;
    expect(t).toContain("<Error>");
    expect((await op(api, "last-chart-request")).result).toBeNull();
  });

  // case: SWHJ9-C-4221@v1
  test("[SWHJ9-C-4221] the launch document starts with the XML declaration and a jnlp codebase for the server and port", async () => {
    const t: string = await U(api, "launch-document", {
      serverName: "shop.example",
      serverPort: 8080,
      sessionId: "S1",
    });
    expect(t.startsWith('<?xml version="1.0" encoding="UTF-8"?>')).toBe(true);
    expect(t).toContain('<jnlp codebase="http://shop.example:8080/admin">');
    expect(t).toContain("<title>Pet Store Admin Rich Client</title>");
    expect(t).toContain("<vendor>J2EE BluePrints</vendor>");
    for (const r of [
      '<j2se version="1.4"/>',
      '<j2se version="1.3"/>',
      '<jar href="AdminApp.jar"/>',
      '<jar href="jaxp.jar"/>',
      '<jar href="crimson.jar"/>',
    ])
      expect(t).toContain(r);
  });

  // case: SWHJ9-C-4222@v1
  test('[SWHJ9-C-4222] the characters " and < in the server name are escaped in the launch document', async () => {
    const t: string = await U(api, "launch-document", {
      serverName: 'sh"op<x',
      serverPort: 8080,
      sessionId: "S1",
    });
    expect(t).toContain("sh&quot;op&lt;x");
    expect(t).not.toContain('sh"op<x');
  });

  // case: SWHJ9-C-4223@v1
  test("[SWHJ9-C-4223] a GET to the admin request processor shows the admin landing page", async () => {
    const res = await api.get("/api/admin/request-processor");
    expect(res.status()).toBe(200);
    expect(await res.text()).toContain("Java Pet Store Admin Page");
  });

  // case: SWHJ9-C-4224@v1
  test("[SWHJ9-C-4224] an administration operation that fails after part of its work keeps none of its changes", async () => {
    const r = await U(api, "facade/run-in-transaction", { failAfterPartialWork: true });
    expect(r.changesKept).toBe(0);
  });

  // case: SWHJ9-C-4225@v1
  test("[SWHJ9-C-4225] an operation called inside a caller's transaction commits or is undone with the caller's work", async () => {
    const committed = await U(api, "facade/run-in-transaction", {
      callerTransaction: true,
      callerOutcome: "commit",
    });
    expect(committed.changesKept).toBeGreaterThan(0);
    const undone = await U(api, "facade/run-in-transaction", {
      callerTransaction: true,
      callerOutcome: "rollback",
    });
    expect(undone.changesKept).toBe(0);
  });

  // case: SWHJ9-C-4272@v1
  test("[SWHJ9-C-4272] an order administration failure raised with a message carries that message", async () => {
    const r = await U(api, "admin-failure/raise", { message: "boom" });
    expect(r.error.message).toBe("boom");
  });
});

test.describe("order-administration: admin launcher and access", () => {
  // case: SWHJ9-C-4267@v1
  test("[SWHJ9-C-4267] a signed-in administrator's call to the entry point is processed", async () => {
    const res = await api.post("/api/admin/request-processor", {
      form: { currentScreen: "manageorders" },
    });
    expect(res.status()).toBe(200);
  });

  // case: SWHJ9-C-4268@v1
  test("[SWHJ9-C-4268] a call to the entry point without signing in is refused with 401", async () => {
    const anon = await fresh();
    const res = await anon.post("/api/admin/request-processor", {
      form: { currentScreen: "manageorders" },
    });
    expect(res.status()).toBe(401);
    await anon.dispose();
  });

  // case: SWHJ9-C-4269@v1
  test("[SWHJ9-C-4269] a signed-in user without the administrator role is refused with 403", async () => {
    const other = await as("customer");
    const res = await other.post("/api/admin/request-processor", {
      form: { currentScreen: "manageorders" },
    });
    expect(res.status()).toBe(403);
    await other.dispose();
  });

  // case: SWHJ9-C-4369@v1
  test("[SWHJ9-C-4369] a POST without a screen choice returns no content", async () => {
    const res = await api.post("/api/admin/request-processor", { form: {} });
    expect(await res.text()).toBe("");
  });

  // case: SWHJ9-C-4370@v1
  test("[SWHJ9-C-4370] a logout choice with surrounding spaces sends the user to the logout page and outputs nothing more", async () => {
    const res = await api.post("/api/admin/request-processor", {
      form: { currentScreen: " logout " },
      maxRedirects: 0,
    });
    expect(res.status()).toBeGreaterThanOrEqual(300);
    expect(res.status()).toBeLessThan(400);
    expect(res.headers()["location"]).toBeTruthy();
    expect(await res.text()).toBe("");
  });

  // case: SWHJ9-C-4371@v1
  test("[SWHJ9-C-4371] the order management choice answers with the launch file as application/x-java-jnlp-file", async () => {
    const res = await api.post("/api/admin/request-processor", {
      form: { currentScreen: "manageorders" },
    });
    expect(res.headers()["content-type"]).toContain("application/x-java-jnlp-file");
    expect(await res.text()).toContain("<jnlp");
  });

  // case: SWHJ9-C-4372@v1
  test("[SWHJ9-C-4372] an unknown screen choice forwards nowhere and writes no content", async () => {
    const res = await api.post("/api/admin/request-processor", {
      form: { currentScreen: "somethingelse" },
      maxRedirects: 0,
    });
    expect(res.headers()["location"]).toBeUndefined();
    expect(await res.text()).toBe("");
  });

  // case: SWHJ9-C-4373@v1
  test("[SWHJ9-C-4373] a signed-in administrator can call an admin order operation", async () => {
    const res = await api.post("/api/admin/ops/facade/get-orders-by-status", {
      data: { status: "PENDING" },
    });
    expect(res.status()).toBe(200);
  });

  // case: SWHJ9-C-4374@v1
  test("[SWHJ9-C-4374] an admin order operation is refused to a user without the role (403) and to a caller not signed in (401)", async () => {
    const other = await as("customer");
    const anon = await fresh();
    const call = "/api/admin/ops/facade/get-orders-by-status";
    expect((await other.post(call, { data: { status: "PENDING" } })).status()).toBe(403);
    expect((await anon.post(call, { data: { status: "PENDING" } })).status()).toBe(401);
    await other.dispose();
    await anon.dispose();
  });

  // case: SWHJ9-C-4375@v1
  test("[SWHJ9-C-4375] a message from a sender that is not a trusted internal sender is refused by an order handler", async () => {
    const r = await op(api, "order-handler/deliver", { sender: "untrusted-external" });
    expect(r.result.refused).toBe(true);
  });
});

test.describe("order-administration: order updates, revenue and chart replies", () => {
  const update = (id: number, status: string | null) =>
    body(
      "UPDATESTATUS",
      `<TotalCount>1</TotalCount><Order><OrderId>${id}</OrderId>${
        status ? `<OrderStatus>${status}</OrderStatus>` : ""
      }</Order>`,
    );

  // case: SWHJ9-C-4389@v1
  test("[SWHJ9-C-4389] an update with one complete order replies UPDATEORDERS and SUCCESS", async () => {
    await seed(api, [o(1, "PENDING")]);
    const t = (await appl(api, update(1, "APPROVED"))).text;
    expect(t).toContain("<Type>UPDATEORDERS</Type>");
    expect(t).toContain("<Status>SUCCESS</Status>");
  });

  // case: SWHJ9-C-4390@v1
  test("[SWHJ9-C-4390] an order without OrderStatus is not approved and the reply names it as an error", async () => {
    await seed(api, [o(77, "PENDING")]);
    const t = (await appl(api, update(77, null))).text;
    expect(t).toContain("<Error>");
    expect(t).toContain("77");
    const listed = (await appl(api, body("GETORDERS", "<Status>PENDING</Status>"))).text;
    expect(listed).toContain("<OrderId>77</OrderId>");
  });

  // case: SWHJ9-C-4391@v1
  test("[SWHJ9-C-4391] an update with no valid orders submits no approval and says nothing was updated", async () => {
    await seed(api, [o(5, "PENDING")]);
    const t = (await appl(api, update(5, null))).text;
    expect(t).toMatch(/nothing|no .*updated|not updated/i);
    expect(t).not.toContain("<Status>SUCCESS</Status>");
    expect((await op(api, "last-approval")).result).toBeNull();
  });

  // case: SWHJ9-C-4392@v1
  test("[SWHJ9-C-4392] a back end failure replies with the exception text and ends the response", async () => {
    await seed(api, [o(1, "PENDING")]);
    await op(api, "fault", { target: "approval", message: "M-4392" });
    const t = (await appl(api, update(1, "APPROVED"))).text;
    expect(t).toContain("<Error>Exception while processing : M-4392. Please try again</Error>");
    expect(t.trimEnd().endsWith("</Response>")).toBe(true);
  });

  // case: SWHJ9-C-4409@v1
  test("[SWHJ9-C-4409] revenue without a category is one exact total per category", async () => {
    await seedSales(api);
    const t = afterResponse((await appl(api, chartBody("REVENUE"))).text);
    expect(t).toMatch(/name="FISH"[^>]*>[^<]*12\.25/);
    expect(t).toMatch(/name="CATS"[^>]*>[^<]*30(\.0+)?\D/);
  });

  // case: SWHJ9-C-4410@v1
  test("[SWHJ9-C-4410] revenue with a category counts only that category's line items, per item", async () => {
    await seedSales(api);
    const t = afterResponse(
      (await appl(api, chartBody("REVENUE", "<ReqCategory>FISH</ReqCategory>"))).text,
    );
    expect(t).toMatch(/name="Goldfish"[^>]*>[^<]*11(\.0+)?\D/);
    expect(t).toMatch(/name="Angelfish"[^>]*>[^<]*1\.25/);
    expect(t).not.toContain("Manx");
  });

  // case: SWHJ9-C-4411@v1
  test("[SWHJ9-C-4411] quantity 3 at unit price 0.10 gives a revenue of exactly 0.30", async () => {
    await seedSales(api, [{ category: "FISH", item: "Guppy", quantity: 3, unitPrice: 0.1 }]);
    const t = afterResponse((await appl(api, chartBody("REVENUE"))).text);
    expect(t).toMatch(/name="FISH"[^>]*>[^<]*0\.30?\D/);
    expect(t).not.toContain("0.30000000000000004");
  });

  // case: SWHJ9-C-4412@v1
  test("[SWHJ9-C-4412] quantity data without a category gives whole-number totals per category", async () => {
    await seedSales(api);
    const t = afterResponse((await appl(api, chartBody("ORDERS"))).text);
    expect(t).toMatch(/name="FISH"[^>]*>\s*3\s*</);
    expect(t).toMatch(/name="CATS"[^>]*>\s*3\s*</);
  });

  // case: SWHJ9-C-4413@v1
  test("[SWHJ9-C-4413] quantity data with a category counts only its line items, per item", async () => {
    await seedSales(api);
    const t = afterResponse(
      (await appl(api, chartBody("ORDERS", "<ReqCategory>FISH</ReqCategory>"))).text,
    );
    expect(t).toMatch(/name="Goldfish"[^>]*>\s*2\s*</);
    expect(t).not.toContain("Manx");
  });

  // case: SWHJ9-C-4414@v1
  test("[SWHJ9-C-4414] a failing purchase order lookup fails the request with the period message", async () => {
    await op(api, "fault", { target: "purchase-order-lookup", message: "M-4414" });
    const r = await U(api, "facade/get-chart", {
      type: "REVENUE",
      start: "01/01/2001",
      end: "12/31/2002",
      category: null,
    });
    expect(r.error.message).toBe("Unable to find PurchaseOrders in given period : M-4414");
  });

  // case: SWHJ9-C-4415@v1
  test("[SWHJ9-C-4415] a chart request without a type is rejected with a clear error", async () => {
    const r = await U(api, "facade/get-chart", {
      type: null,
      start: "01/01/2001",
      end: "12/31/2002",
      category: null,
    });
    expect(r.error.message).toBeTruthy();
  });

  // case: SWHJ9-C-4416@v1
  test("[SWHJ9-C-4416] a chart request with an undefined type is rejected with a clear error", async () => {
    const r = await U(api, "facade/get-chart", {
      type: "BOGUS",
      start: "01/01/2001",
      end: "12/31/2002",
      category: null,
    });
    expect(r.error.message).toBeTruthy();
  });

  // case: SWHJ9-C-4417@v1
  test("[SWHJ9-C-4417] an order approval update is converted to XML and sent as an asynchronous message", async () => {
    const r = await U(api, "facade/submit-approval", { orders: [o(1, "APPROVED")] });
    expect(r.convertedToXml).toBe(true);
    expect(r.sentAsynchronously).toBe(true);
  });

  const submitFault = async (key: string, fault: string) => {
    const message = `original-${key}`;
    await op(api, "fault", { target: fault, message });
    const r = await U(api, "facade/submit-approval", { orders: [o(1, "APPROVED")] });
    expect(r.error.message).toBe(message);
    expect(backendLog()).toContain(message);
  };

  // case: SWHJ9-C-4418@v1
  test("[SWHJ9-C-4418] a sender that cannot be found is logged and raised as an admin error with the original message", async () => {
    await submitFault("4418", "sender-lookup");
  });

  // case: SWHJ9-C-4419@v1
  test("[SWHJ9-C-4419] a sender that cannot be created is logged and raised as an admin error with the original message", async () => {
    await submitFault("4419", "sender-creation");
  });

  // case: SWHJ9-C-4420@v1
  test("[SWHJ9-C-4420] a failed XML conversion is logged and raised as an admin error with the original message", async () => {
    await submitFault("4420", "xml-conversion");
  });

  // case: SWHJ9-C-4421@v1
  test("[SWHJ9-C-4421] a REVENUE reply has an element per entry and TotalSales 15.0", async () => {
    const r = await U(api, "chart-xml/generate", {
      type: "REVENUE",
      entries: [
        { name: "A", revenue: 10.5 },
        { name: "B", revenue: 4.5 },
      ],
    });
    expect(r.xml).toContain('name="A"');
    expect(r.xml).toContain('name="B"');
    expect(r.xml).toContain("10.5");
    expect(r.xml).toContain("4.5");
    expect(r.xml).toMatch(/<TotalSales>15\.0<\/TotalSales>/);
  });

  // case: SWHJ9-C-4422@v1
  test("[SWHJ9-C-4422] an orders reply has whole-number quantities and TotalSales 7", async () => {
    const r = await U(api, "chart-xml/generate", {
      type: "ORDERS",
      entries: [
        { name: "A", quantity: 3 },
        { name: "B", quantity: 4 },
      ],
    });
    expect(r.xml).toMatch(/name="A"[^>]*>\s*3\s*</);
    expect(r.xml).toMatch(/name="B"[^>]*>\s*4\s*</);
    expect(r.xml).toMatch(/<TotalSales>7<\/TotalSales>/);
  });

  // case: SWHJ9-C-4423@v1
  test("[SWHJ9-C-4423] a category containing <&> is escaped in the chart XML", async () => {
    const r = await U(api, "chart-xml/generate", { type: "REVENUE", category: "<&>", entries: [] });
    expect(r.xml).toContain("&lt;&amp;&gt;");
    expect(r.xml).not.toContain("<&>");
  });

  // case: SWHJ9-C-4424@v1
  test("[SWHJ9-C-4424] a request type that is neither REVENUE nor orders is rejected with a clear error", async () => {
    const r = await U(api, "chart-xml/generate", { type: "BOGUS", entries: [] });
    expect(r.error.message).toBeTruthy();
  });

  // case: SWHJ9-C-4425@v1
  test("[SWHJ9-C-4425] a failing admin data service is logged and answered with a clear error response, not null", async () => {
    await op(api, "fault", { target: "admin-data-service", message: "M-4425" });
    const r = await U(api, "chart-xml/generate", { type: "REVENUE", entries: [] });
    expect(r.xml).not.toBeNull();
    expect(JSON.stringify(r)).toContain("M-4425");
    expect(backendLog()).toContain("M-4425");
  });
});
