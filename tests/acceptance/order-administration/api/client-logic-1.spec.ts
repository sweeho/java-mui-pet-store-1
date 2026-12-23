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
  // case: SWHJ9-C-0335@v1
  test("[SWHJ9-C-0335] string columns compare to -1, 1 or 0", async ({ request }) => {
    const cmp = (a: string, b: string) =>
      U(request, "sorter/compare-cells", { columnClass: "String", a, b });
    expect([await cmp("a", "b"), await cmp("b", "a"), await cmp("a", "a")]).toEqual([-1, 1, 0]);
  });

  // case: SWHJ9-C-0442@v1
  test("[SWHJ9-C-0442] null cells compare as less than everything", async ({ request }) => {
    const cmp = (a: unknown, b: unknown) =>
      U(request, "sorter/compare-cells", { columnClass: "String", a, b });
    expect([await cmp(null, null), await cmp(null, "x"), await cmp("x", null)]).toEqual([0, -1, 1]);
  });

  // case: SWHJ9-C-0336@v1
  test("[SWHJ9-C-0336] a model change reallocates indexes, re-sorts with the chosen columns, then notifies", async ({
    request,
  }) => {
    const r = await U(request, "sorter/model-changed", {
      sortColumn: 0,
      ascending: false,
      rows: [[1], [3], [2]],
    });
    expect(r.steps).toEqual(["reallocate", "sort", "notify"]);
    expect(r.order).toEqual([1, 2, 0]);
    const none = await U(request, "sorter/model-changed", {
      sortColumn: null,
      rows: [[1], [3], [2]],
    });
    expect(none.order).toEqual([0, 1, 2]);
  });

  // case: SWHJ9-C-0337@v1
  test("[SWHJ9-C-0337] a value write checks the model, then writes at the mapped row", async ({
    request,
  }) => {
    const r = await U(request, "sorter/set-value", {
      rows: [["a"], ["b"]],
      order: [1, 0],
      row: 0,
      column: 0,
      value: "z",
    });
    expect(r.rows).toEqual([["a"], ["z"]]);
    const stale = await op(request, "sorter/set-value", {
      rows: [["a"], ["b"]],
      order: [0],
      row: 0,
      column: 0,
      value: "z",
    });
    expect(stale.stderr).toContain("Sorter not informed of a change in model.");
  });

  // case: SWHJ9-C-0443@v1
  test("[SWHJ9-C-0443] rows compare by each sorting column in order, the first non-zero deciding", async ({
    request,
  }) => {
    const base = {
      rowA: ["x", 1],
      rowB: ["x", 2],
      columns: [0, 1],
      columnClasses: ["String", "Integer"],
    };
    const asc = await U(request, "sorter/compare-rows", { ...base, ascending: true });
    const desc = await U(request, "sorter/compare-rows", { ...base, ascending: false });
    const equal = await U(request, "sorter/compare-rows", {
      ...base,
      rowB: ["x", 1],
      ascending: true,
    });
    expect([asc.result, desc.result, equal.result]).toEqual([-1, 1, 0]);
    expect(asc.compares).toBe(1);
  });

  // case: SWHJ9-C-0444@v1
  test("[SWHJ9-C-0444] reallocating creates an identity index array of the model's row count", async ({
    request,
  }) => {
    expect(await U(request, "sorter/reallocate", { rowCount: 5 })).toEqual([0, 1, 2, 3, 4]);
  });

  // case: SWHJ9-C-0445@v1
  test("[SWHJ9-C-0445] a model/index mismatch writes the warning and continues without an exception", async ({
    request,
  }) => {
    const r = await op(request, "sorter/check-model", { indexLength: 3, rowCount: 5 });
    expect(r.stderr).toContain("Sorter not informed of a change in model.");
    expect(r.error ?? null).toBeNull();
  });

  // case: SWHJ9-C-0446@v1
  test("[SWHJ9-C-0446] sorting checks the model, resets the compare counter and is stable", async ({
    request,
  }) => {
    const r = await U(request, "sorter/sort", {
      rows: [
        ["b", 1],
        ["a", 2],
        ["b", 3],
        ["a", 4],
      ],
      column: 0,
    });
    expect(r.order.map((i: number) => [1, 2, 3, 4][i])).toEqual([2, 4, 1, 3]);
    expect(r.modelChecked).toBe(true);
    expect(r.counterBefore).toBe(0);
  });

  // case: SWHJ9-C-0447@v1
  test("[SWHJ9-C-0447] a range of fewer than two elements is returned without action", async ({
    request,
  }) => {
    for (const size of [0, 1]) {
      const r = await U(request, "sorter/sort-range", { size });
      expect(r.compares).toBe(0);
      expect(r.swaps).toBe(0);
    }
  });

  // case: SWHJ9-C-0448@v1
  test("[SWHJ9-C-0448] swapping exchanges two index entries", async ({ request }) => {
    expect(await U(request, "sorter/swap", { index: [0, 1, 2], i: 0, j: 2 })).toEqual([2, 1, 0]);
  });

  // case: SWHJ9-C-0449@v1
  test("[SWHJ9-C-0449] a value read returns the model value at the mapped row", async ({
    request,
  }) => {
    const r = await U(request, "sorter/get-value", {
      rows: [["a"], ["b"]],
      order: [1, 0],
      row: 0,
      column: 0,
    });
    expect(r).toEqual({ value: "b", modelChecked: true });
  });

  // case: SWHJ9-C-0450@v1
  test("[SWHJ9-C-0450] sorting by column without a direction sorts ascending", async ({
    request,
  }) => {
    const r = await U(request, "sorter/sort-by-column", {
      column: 1,
      rows: [
        [0, 2],
        [0, 1],
      ],
    });
    expect(r.ascending).toBe(true);
    expect(r.order).toEqual([1, 0]);
  });

  // case: SWHJ9-C-0451@v1
  test("[SWHJ9-C-0451] sorting by a column records it, replaces the sorting columns and notifies", async ({
    request,
  }) => {
    const r = await U(request, "sorter/sort-by-column", {
      first: 1,
      column: 2,
      ascending: false,
      rows: [
        [0, 0, 1],
        [0, 0, 2],
      ],
    });
    expect(r).toMatchObject({
      column: 2,
      ascending: false,
      sortingColumns: [2],
      notified: true,
      order: [1, 0],
    });
  });

  // case: SWHJ9-C-0513@v1
  test("[SWHJ9-C-0513] attaching the sorter disables column selection, adds a click listener and a default renderer", async ({
    request,
  }) => {
    const r = await U(request, "sorter/attach", {});
    expect(r).toMatchObject({
      columnSelection: false,
      headerClickListener: true,
      defaultRendererSet: true,
    });
  });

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

  // case: SWHJ9-C-0314@v1
  test("[SWHJ9-C-0314] the table map forwards reads to the underlying model", async ({
    request,
  }) => {
    const r = await U(request, "tablemap/read", {
      rows: [["a", 1]],
      columns: ["N", "V"],
      row: 0,
      column: 1,
    });
    expect(r).toEqual({
      value: 1,
      columnName: "V",
      columnClass: "Integer",
      editable: false,
      forwarded: true,
    });
    const none = await U(request, "tablemap/read", { model: null, row: 0, column: 0 });
    expect(none.forwarded).toBe(false);
  });

  // case: SWHJ9-C-0409@v1
  test("[SWHJ9-C-0409] value writes are forwarded to the underlying model", async ({ request }) => {
    const r = await U(request, "tablemap/write", { rows: [["a"]], row: 0, column: 0, value: "q" });
    expect(r.rows).toEqual([["q"]]);
  });

  // case: SWHJ9-C-0315@v1
  test("[SWHJ9-C-0315] a header cell takes the header's foreground, background and font", async ({
    request,
  }) => {
    const r = await U(request, "header/render-cell", {
      header: { foreground: "#111", background: "#eee", font: "Dialog-bold-12" },
    });
    expect(r).toMatchObject({ foreground: "#111", background: "#eee", font: "Dialog-bold-12" });
  });

  // case: SWHJ9-C-0410@v1
  test("[SWHJ9-C-0410] the default header renderer centres the label with text left of the icon", async ({
    request,
  }) => {
    const r = await U(request, "header/default-renderer", {});
    expect(r).toMatchObject({ horizontalAlignment: "CENTER", horizontalTextPosition: "LEFT" });
  });
});

test.describe("order-administration: work queue and server actions", () => {
  // case: SWHJ9-C-0316@v1
  test("[SWHJ9-C-0316] the worker waits while empty and runs items in FIFO order outside the lock", async ({
    request,
  }) => {
    const r = await U(request, "workqueue/run", { items: ["a", "b", "c"] });
    expect(r.ran).toEqual(["a", "b", "c"]);
    expect(r.ranOutsideLock).toBe(true);
    expect((await U(request, "workqueue/run", { items: [] })).waited).toBe(true);
  });

  // case: SWHJ9-C-0411@v1
  test("[SWHJ9-C-0411] a named work queue starts a worker carrying the name", async ({
    request,
  }) => {
    expect(await U(request, "workqueue/create", { name: "q" })).toMatchObject({
      workerStarted: true,
      workerName: "q",
    });
  });

  // case: SWHJ9-C-0412@v1
  test("[SWHJ9-C-0412] enqueue appends at the end under the lock and wakes the worker", async ({
    request,
  }) => {
    const r = await U(request, "workqueue/enqueue", { items: ["a", "b"] });
    expect(r).toMatchObject({ queue: ["a", "b"], underLock: true, workerWoken: true });
  });

  // case: SWHJ9-C-0413@v1
  test("[SWHJ9-C-0413] stop sets the stopped flag and wakes the worker so it exits", async ({
    request,
  }) => {
    expect(await U(request, "workqueue/stop", {})).toMatchObject({
      stopped: true,
      workerWoken: true,
      workerExited: true,
    });
  });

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

  // case: SWHJ9-C-0438@v1
  test("[SWHJ9-C-0438] performing an action enqueues the request on the shared queue off the event thread", async ({
    request,
  }) => {
    const r = await U(request, "serveraction/perform", {});
    expect(r).toMatchObject({ queued: true, queueName: "ServerAction", ranOnEventThread: false });
  });

  // case: SWHJ9-C-0439@v1
  test("[SWHJ9-C-0439] a completed request stores its result and invokes the response later on the event thread", async ({
    request,
  }) => {
    const r = await U(request, "serveraction/complete", { result: 42 });
    expect(r).toMatchObject({ stored: 42, responseInvokedWith: 42, onEventThread: true });
  });

  // case: SWHJ9-C-0440@v1
  test("[SWHJ9-C-0440] the response runnable calls the response with the stored value", async ({
    request,
  }) => {
    expect((await U(request, "serveraction/run-response", { value: "v" })).responseArg).toBe("v");
  });

  // case: SWHJ9-C-0441@v1
  test("[SWHJ9-C-0441] one shared queue named ServerAction is created once and reused", async ({
    request,
  }) => {
    expect(await U(request, "serveraction/perform-twice", {})).toEqual({
      queueName: "ServerAction",
      created: 1,
    });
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

  // case: SWHJ9-C-0427@v1
  test("[SWHJ9-C-0427] the proxy target URL is built from host, port and session id", async ({
    request,
  }) => {
    expect(await U(request, "protocol/proxy-setup", { host: "h", port: 8000, session: "s1" })).toBe(
      "http://h:8000/admin/ApplRequestProcessor;jsessionid=s1",
    );
    expect(
      (await op(request, "protocol/proxy-setup", { host: "h", port: "bad", session: "s" })).error,
    ).toBeTruthy();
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

  // case: SWHJ9-C-0327@v1
  test("[SWHJ9-C-0327] a node's body is its first child's value", async ({ request }) => {
    expect(await U(request, "protocol/node-body", { xml: "<a>text</a>" })).toBe("text");
    expect(await U(request, "protocol/node-body", { xml: null })).toBeNull();
  });

  // case: SWHJ9-C-0328@v1
  test("[SWHJ9-C-0328] a date node parses MM/dd/yyyy and yields null for unparseable text", async ({
    request,
  }) => {
    expect(await U(request, "protocol/node-date", { xml: "<d>01/31/2002</d>" })).toBe("2002-01-31");
    expect(await U(request, "protocol/node-date", { xml: "<d>abc</d>" })).toBeNull();
  });

  // case: SWHJ9-C-0329@v1
  test("[SWHJ9-C-0329] an order node maps element children only, with amount defaulting to -1.0", async ({
    request,
  }) => {
    const xml =
      "<Order>\n <OrderId>7</OrderId>\n <UserId>bob</UserId>\n <OrderDate>01/31/2002</OrderDate>\n <OrderStatus>PENDING</OrderStatus>\n</Order>";
    expect(await U(request, "protocol/parse-order", { xml })).toEqual({
      id: 7,
      userId: "bob",
      date: "2002-01-31",
      amount: -1.0,
      status: "PENDING",
    });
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

  // case: SWHJ9-C-0429@v1
  test("[SWHJ9-C-0429] an integer node parses, returning -1 on exception", async ({ request }) => {
    expect(await U(request, "protocol/node-int", { xml: "<n>5</n>" })).toBe(5);
    expect(await U(request, "protocol/node-int", { xml: "<n>x</n>" })).toBe(-1);
  });

  // case: SWHJ9-C-0430@v1
  test("[SWHJ9-C-0430] a float node parses, returning -1.0 on exception", async ({ request }) => {
    expect(await U(request, "protocol/node-float", { xml: "<n>2.5</n>" })).toBe(2.5);
    expect(await U(request, "protocol/node-float", { xml: "<n>x</n>" })).toBe(-1.0);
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

  // case: SWHJ9-C-0432@v1
  test("[SWHJ9-C-0432] status strings map to the four constants and others to null", async ({
    request,
  }) => {
    for (const s of ["PENDING", "APPROVED", "DENIED", "COMPLETED"]) {
      expect(await U(request, "protocol/status-from-string", { text: s })).toBe(s);
    }
    expect(await U(request, "protocol/status-from-string", { text: "OTHER" })).toBeNull();
    expect(await U(request, "protocol/status-from-string", { text: null })).toBeNull();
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

  // case: SWHJ9-C-0502@v1
  test("[SWHJ9-C-0502] a date parses as month/day/year with year-1900 and month-1", async ({
    request,
  }) => {
    expect(await U(request, "protocol/parse-date-string", { text: "03/15/2002" })).toEqual({
      year: 102,
      month: 2,
      day: 15,
    });
  });

  // case: SWHJ9-C-0536@v1
  test("[SWHJ9-C-0536] initialising the rich-client servlet performs no initialisation", async ({
    request,
  }) => {
    expect(await U(request, "servlet/init", {})).toEqual({ performed: [] });
  });

  // case: SWHJ9-C-0418@v1
  test("[SWHJ9-C-0418] the admin facade exception carries the given message and is checked", async ({
    request,
  }) => {
    expect(await U(request, "facade/exception", { message: "boom" })).toEqual({
      message: "boom",
      checked: true,
    });
  });

  // case: SWHJ9-C-0419@v1
  test("[SWHJ9-C-0419] the admin facade exception without arguments is checked with no message", async ({
    request,
  }) => {
    const r = await U(request, "facade/exception", {});
    expect(r.checked).toBe(true);
    expect(r.message ?? null).toBeNull();
  });
});
