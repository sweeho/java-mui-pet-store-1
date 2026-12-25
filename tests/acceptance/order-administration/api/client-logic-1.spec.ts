import { expect, test } from "@playwright/test";
import { op } from "./harness";

// Client-side logic (sorter, table models, chart models, protocol helpers) reached through
// POST /api/admin/ops/{operation}; see harness.ts.
const U = async (
  request: Parameters<typeof op>[0],
  name: string,
  args: Record<string, unknown> = {},
) => (await op(request, name, args)).result;

test.describe("order-administration: table sorter and table plumbing", () => {



















});

test.describe("order-administration: work queue and server actions", () => {










});

test.describe("order-administration: client protocol helpers", () => {
  // case: SWHJ9-C-0325@v1
  test("[SWHJ9-C-0325] request dates are formatted and order dates parsed with MM/dd/yyyy", async ({
    request,
  }) => {
    expect(await U(request, "protocol/format-date", { iso: "2002-01-31" })).toBe("01/31/2002");
    expect(await U(request, "protocol/parse-date", { text: "01/31/2002" })).toBe("2002-01-31");
    expect(await U(request, "protocol/parse-date", { text: "not a date" })).toBeNull();
  });

  // case: SWHJ9-C-0426@v1
  test("[SWHJ9-C-0426] every request begins with the XML declaration header", async ({
    request,
  }) => {
    const r = await U(request, "protocol/build-request", { body: "<Type>GETORDERS</Type>" });
    expect(r.startsWith('<?xml version="1.0" encoding="ISO-8859-1" standalone="yes"?>')).toBe(true);
  });


  // case: SWHJ9-C-0428@v1
  test("[SWHJ9-C-0428] a request is the header, Request open and newline, the body, then Request close and newline", async ({
    request,
  }) => {
    const r = await U(request, "protocol/build-request", { body: "<B/>" });
    expect(r).toBe(
      '<?xml version="1.0" encoding="ISO-8859-1" standalone="yes"?><Request>\n<B/></Request>\n',
    );
  });




  // case: SWHJ9-C-0331@v1
  test("[SWHJ9-C-0331] a sales request has Type, Start, End and ReqCategory elements", async ({
    request,
  }) => {
    const r: string = await U(request, "protocol/sales-request", {
      type: "ORDERS",
      start: "01/01/2001",
      end: "12/31/2002",
      category: "FISH",
    });
    for (const tag of ["Type", "Start", "End", "ReqCategory"]) expect(r).toContain(`<${tag}>`);
  });



  // case: SWHJ9-C-0431@v1
  test("[SWHJ9-C-0431] an attribute value is returned when present, otherwise null", async ({
    request,
  }) => {
    expect(await U(request, "protocol/node-attr", { xml: '<n name="x"/>', attr: "name" })).toBe(
      "x",
    );
    expect(
      await U(request, "protocol/node-attr", { xml: '<n name="x"/>', attr: "other" }),
    ).toBeNull();
    expect(await U(request, "protocol/node-attr", { xml: "<n/>", attr: "name" })).toBeNull();
  });


  // case: SWHJ9-C-0433@v1
  test("[SWHJ9-C-0433] appending an element emits tag, value, closing tag and a newline", async ({
    request,
  }) => {
    expect(await U(request, "protocol/append-element", { tag: "a", value: "v" })).toBe(
      "<a>v</a>\n",
    );
  });






});
