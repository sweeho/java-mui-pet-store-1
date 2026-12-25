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














  // case: SWHJ9-C-0534@v1
  test("[SWHJ9-C-0534] a sorter created with a model sets that model", async ({ request }) => {
    expect(await U(request, "sorter/create", { model: "m1" })).toMatchObject({ model: "m1" });
  });

  // case: SWHJ9-C-0535@v1
  test("[SWHJ9-C-0535] setting a model stores it, registers the sorter and resets the index to identity", async ({
    request,
  }) => {
    const r = await U(request, "sorter/set-model", { model: "m2", rowCount: 3 });
    expect(r).toMatchObject({ model: "m2", sorterRegistered: true, index: [0, 1, 2] });
  });




});

test.describe("order-administration: work queue and server actions", () => {




  // case: SWHJ9-C-0526@v1
  test("[SWHJ9-C-0526] the worker thread has the given name at minimum priority", async ({
    request,
  }) => {
    expect(await U(request, "workqueue/create", { name: "q" })).toMatchObject({
      workerName: "q",
      workerPriority: 1,
    });
  });

  // case: SWHJ9-C-0532@v1
  test("[SWHJ9-C-0532] server action constructors delegate to the base action constructor", async ({
    request,
  }) => {
    for (const args of [{}, { name: "n" }, { name: "n", icon: "i" }]) {
      expect((await U(request, "serveraction/create", args)).baseConstructorCalled).toBe(true);
    }
  });





  // case: SWHJ9-C-0533@v1
  test("[SWHJ9-C-0533] the default request returns null and response and exception handling do nothing", async ({
    request,
  }) => {
    expect(await U(request, "serveraction/default", {})).toEqual({
      request: null,
      responseDidNothing: true,
      exceptionDidNothing: true,
    });
  });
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

  // case: SWHJ9-C-0531@v1
  test("[SWHJ9-C-0531] a new proxy leaves target URL and document builder null", async ({
    request,
  }) => {
    expect(await U(request, "protocol/proxy-create", {})).toEqual({
      targetUrl: null,
      documentBuilder: null,
    });
  });

  // case: SWHJ9-C-0544@v1
  test("[SWHJ9-C-0544] a node without a first child has a null value", async ({ request }) => {
    expect(await U(request, "protocol/node-value", { xml: "<a/>" })).toBeNull();
    expect(await U(request, "protocol/node-value", { xml: "<a>t</a>" })).toBe("t");
  });


  // case: SWHJ9-C-0536@v1
  test("[SWHJ9-C-0536] initialising the rich-client servlet performs no initialisation", async ({
    request,
  }) => {
    expect(await U(request, "servlet/init", {})).toEqual({ performed: [] });
  });


});
