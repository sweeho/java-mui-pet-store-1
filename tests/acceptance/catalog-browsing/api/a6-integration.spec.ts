import { expect, test, type APIRequestContext } from "@playwright/test";
import { clearCaches, failure, res, run } from "./harness";
import { seedOnce } from "./seed";

// Integration cases 3362-3366, 3399, 3403-3417 and 3422-3424 of catalog-browsing.
// Operations used (POST /api/catalog/ops/{name}):
//   page.render { screen, locale, params } -> { html }; sql.build { fragments, values };
//   catalog.getItem; session.locale (settings may override default_locale);
//   request.handle { address, requestLocale?, sessionLocale?, inject? } -> { screen, locale, sessionCreated };
//   sql.loadFile { fileName, database }.

const ensure = seedOnce();
test.beforeEach(async ({ request }) => {
  await ensure(request);
  await clearCaches(request);
});

const render = async (request: APIRequestContext, screen: string, locale: string, params: Record<string, string | number> = {}): Promise<string> =>
  String((await res(request, "page.render", { screen, locale, params })).html);
const frag = (text: string, parameterNumber = 0, variable = false) => ({ text, parameterNumber, variable });
const joined = (b: { stdout?: string[]; stderr?: string[] }) => [...(b.stdout ?? []), ...(b.stderr ?? [])].join("\n");
const SQLFRAGS = [frag("select * from item where a = ?", 1), frag(" and b = ?", 1)];

test.describe("catalog-browsing: page caches", () => {
  // case: SWHJ9-C-3362@v1
  test("[SWHJ9-C-3362] the FISH page is shown after BIRDS was shown", async ({ request }) => {
    await render(request, "category", "en_US", { category_id: "BIRDS", start: 0, count: 2 });
    const fish = await render(request, "category", "en_US", { category_id: "FISH", start: 0, count: 2 });
    expect(fish).toContain("Angelfish");
  });

  // case: SWHJ9-C-3363@v1
  test("[SWHJ9-C-3363] start 2 shows the content of start 2, not start 0", async ({ request }) => {
    const first = await render(request, "category", "en_US", { category_id: "DOGS", start: 0, count: 2 });
    const second = await render(request, "category", "en_US", { category_id: "DOGS", start: 2, count: 2 });
    expect(first).toContain("Bulldog");
    expect(second).toContain("Poodle");
    expect(second).not.toContain("Bulldog");
  });

  // case: SWHJ9-C-3364@v1
  test("[SWHJ9-C-3364] the same request shows the same content", async ({ request }) => {
    const a = await render(request, "category", "en_US", { category_id: "DOGS", start: 0, count: 2 });
    const b = await render(request, "category", "en_US", { category_id: "DOGS", start: 0, count: 2 });
    expect(b).toBe(a);
    expect(a).toContain("Bulldog");
  });

  // case: SWHJ9-C-3365@v1
  test("[SWHJ9-C-3365] another product shows its own items", async ({ request }) => {
    await render(request, "product", "en_US", { product_id: "K9-BD-01", start: 0, count: 2 });
    const b = await render(request, "product", "en_US", { product_id: "K9-DL-01", start: 0, count: 2 });
    expect(b).toContain("EST-9");
    expect(b).not.toContain("EST-6");
  });

  // case: SWHJ9-C-3366@v1
  test("[SWHJ9-C-3366] the second page of a product shows the second page items", async ({ request }) => {
    const first = await render(request, "product", "en_US", { product_id: "K9-BD-01", start: 0, count: 2 });
    const second = await render(request, "product", "en_US", { product_id: "K9-BD-01", start: 2, count: 2 });
    expect(first).toContain("EST-6");
    expect(second).toContain("EST-8");
    expect(second).not.toContain("EST-6");
  });

  // case: SWHJ9-C-3399@v1
  test("[SWHJ9-C-3399] the Chinese sidebar shown twice within 300000 ms is the same", async ({ request }) => {
    const a = await render(request, "sidebar", "zh_CN");
    const b = await render(request, "sidebar", "zh_CN");
    expect(a.length).toBeGreaterThan(0);
    expect(b).toBe(a);
  });
});

test.describe("catalog-browsing: query building", () => {
  // case: SWHJ9-C-3403@v1
  test("[SWHJ9-C-3403] a query needing 2 values with 2 supplied runs", async ({ request }) => {
    const r = await res(request, "sql.build", { fragments: SQLFRAGS, values: ["x", "y"] });
    expect(r).toBeDefined();
    expect(JSON.stringify(r)).toContain("select * from item");
  });

  // case: SWHJ9-C-3404@v1
  test("[SWHJ9-C-3404] 3 values for a query needing 2 are rejected", async ({ request }) => {
    const b = await failure(request, "sql.build", { fragments: SQLFRAGS, values: ["x", "y", "z"] });
    expect(b.result).toBeUndefined();
  });

  // case: SWHJ9-C-3405@v1
  test("[SWHJ9-C-3405] 1 value for a query needing 2 is rejected", async ({ request }) => {
    const b = await failure(request, "sql.build", { fragments: SQLFRAGS, values: ["x"] });
    expect(b.result).toBeUndefined();
  });

  // case: SWHJ9-C-3406@v1
  test("[SWHJ9-C-3406] a query needing no values runs without values", async ({ request }) => {
    const b = await run(request, "sql.build", { fragments: [frag("select * from category")] });
    expect(b.error).toBeUndefined();
    expect(b.errorType).not.toBe("NullPointerException");
    expect(JSON.stringify(b.result)).toContain("select * from category");
  });
});

test.describe("catalog-browsing: retrievals", () => {
  // case: SWHJ9-C-3407@v1
  test("[SWHJ9-C-3407] an item is retrieved complete by id and locale", async ({ request }) => {
    const i = await res(request, "catalog.getItem", { locale: "en_US", itemId: "EST-1" });
    expect(JSON.stringify(i)).toContain("EST-1");
    expect(JSON.stringify(i)).toContain("Angelfish");
  });

  // case: SWHJ9-C-3408@v1
  test("[SWHJ9-C-3408] a failed retrieval returns no partial data and changes nothing", async ({ request }) => {
    const before = await res(request, "catalog.getItem", { locale: "en_US", itemId: "EST-1" });
    const b = await run(request, "catalog.getItem", { locale: "en_US", itemId: "EST-1", inject: { fail: "sql", message: "boom" } });
    expect(b.error).toBeTruthy();
    expect(b.result).toBeUndefined();
    expect(await res(request, "catalog.getItem", { locale: "en_US", itemId: "EST-1" })).toEqual(before);
  });
});

test.describe("catalog-browsing: default language setting", () => {
  const localeOf = async (request: APIRequestContext, settings: Record<string, unknown>) =>
    run(request, "session.locale", { settings });

  // case: SWHJ9-C-3409@v1
  test("[SWHJ9-C-3409] default_locale ja_JP gives new sessions ja_JP", async ({ request }) => {
    const b = await localeOf(request, { default_locale: "ja_JP" });
    expect(b.error).toBeUndefined();
    expect(JSON.stringify(b.result)).toContain("ja_JP");
  });

  // case: SWHJ9-C-3410@v1
  test("[SWHJ9-C-3410] a missing default_locale gives en_US and is reported", async ({ request }) => {
    const b = await localeOf(request, { default_locale: null });
    expect(JSON.stringify(b.result)).toContain("en_US");
    expect(joined(b)).toContain("default_locale");
  });

  // case: SWHJ9-C-3411@v1
  test("[SWHJ9-C-3411] an invalid default_locale gives en_US and is reported", async ({ request }) => {
    const b = await localeOf(request, { default_locale: "not a locale!" });
    expect(JSON.stringify(b.result)).toContain("en_US");
    expect(joined(b)).toContain("default_locale");
  });
});

test.describe("catalog-browsing: error page mapping", () => {
  // case: SWHJ9-C-3412@v1
  test("[SWHJ9-C-3412] a mapped failure shows the error page without a stack trace", async ({ request }) => {
    const b = await run(request, "request.handle", { address: "main", inject: { fail: "forward", errorPage: true } });
    expect(b.error).toBeUndefined();
    expect(b.result.screen).toBe("error");
    expect(joined(b)).not.toMatch(/\n\s+at \S+\(/);
  });

  // case: SWHJ9-C-3413@v1
  test("[SWHJ9-C-3413] an unmapped failure logs the trace and is refused with MainServlet: unknown exception: ", async ({ request }) => {
    const b = await run(request, "request.handle", { address: "main", inject: { fail: "forward", errorPage: false } });
    expect(b.error).toContain("MainServlet: unknown exception: ");
    expect(b.error!.length).toBeGreaterThan("MainServlet: unknown exception: ".length);
    expect(joined(b)).toMatch(/\bat \S+\(/);
  });

  // case: SWHJ9-C-3414@v1
  test("[SWHJ9-C-3414] a failure of the error page itself is reported", async ({ request }) => {
    const b = await run(request, "request.handle", { address: "main", inject: { fail: "forward", errorPage: true, errorPageFails: true } });
    expect(b.error ?? b.errorType).toBeTruthy();
  });
});

test.describe("catalog-browsing: statements loading", () => {
  // case: SWHJ9-C-3415@v1
  test("[SWHJ9-C-3415] a valid file and database load their statements", async ({ request }) => {
    const r = await res(request, "sql.loadFile", { fileName: "CatalogDAOSQL.xml", database: "oracle" });
    expect(r).toBeTruthy();
    expect(JSON.stringify(r).length).toBeGreaterThan(2);
  });

  // case: SWHJ9-C-3416@v1
  test("[SWHJ9-C-3416] tracing on writes a trace of the loading", async ({ request }) => {
    const b = await run(request, "sql.loadFile", { fileName: "CatalogDAOSQL.xml", database: "oracle", settings: { tracing: true } });
    expect(b.error).toBeUndefined();
    expect(joined(b).length).toBeGreaterThan(0);
  });

  // case: SWHJ9-C-3417@v1
  test("[SWHJ9-C-3417] an unreadable file prints stack trace and message and raises a catalog system error", async ({ request }) => {
    const b = await failure(request, "sql.loadFile", { fileName: "does-not-exist.xml", database: "oracle" });
    expect(b.errorType).toBe("CatalogSystemException");
    const err = (b.stderr ?? []).join("\n");
    expect(err).toContain("does-not-exist.xml");
    expect(err).toMatch(/^\s*at\s+\S+/m);
  });
});

test.describe("catalog-browsing: locale and screen of a request", () => {
  // case: SWHJ9-C-3422@v1
  test("[SWHJ9-C-3422] the locale in the request wins over the session locale", async ({ request }) => {
    const r = await res(request, "request.handle", { address: "main", sessionLocale: "en_US", requestLocale: "ja_JP" });
    expect(r.locale).toBe("ja_JP");
  });

  // case: SWHJ9-C-3423@v1
  test("[SWHJ9-C-3423] with no locale anywhere the default locale is used", async ({ request }) => {
    const r = await res(request, "request.handle", { address: "main" });
    expect(r.locale).toBe("en_US");
  });

  // case: SWHJ9-C-3424@v1
  test("[SWHJ9-C-3424] a request without a session creates one", async ({ request }) => {
    const r = await res(request, "request.handle", { address: "main", noSession: true });
    expect(r.sessionCreated).toBe(true);
  });
});
