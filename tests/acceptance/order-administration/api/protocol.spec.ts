import { expect, test } from "@playwright/test";
import { appl, fresh, op, o, REPLY_HEADER, seed, startSession, wrap } from "./harness";

test.describe("order-administration: rich-client XML endpoint and admin request processor", () => {
  test.beforeEach(async ({ request }) => {
    await op(request, "reset");
    await startSession(request);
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


});
