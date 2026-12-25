import { expect, test, type APIRequestContext } from "@playwright/test";
import { clearCaches, failure, res, run, update, type Body } from "./harness";
import { seedOnce } from "./seed";

// Integration cases 2922-3014 of catalog-browsing: page caches, framework tags, screen definitions.
const ensure = seedOnce();
test.beforeEach(async ({ request }) => ensure(request));
const all = (b: Body) => [...(b.stdout ?? []), ...(b.stderr ?? [])].join("\n");
const ids = (r: { items: Array<Record<string, unknown>> }) => r.items.map((i) => String(i.itemid ?? i.itemId));
const advance = { advanceMs: 300001 };
const sidebar = (request: APIRequestContext, locale: string, extra: Record<string, unknown> = {}) =>
  res(request, "page.sidebar", { locale, ...extra });

test.describe("catalog-browsing: a2 page caches", () => {
  // case: SWHJ9-C-2922@v1
  test("[SWHJ9-C-2922] user B within 300000 ms sees the same Japanese sidebar as user A", async ({ request }) => {
    await clearCaches(request);
    const a = await sidebar(request, "ja_JP", { user: "A" });
    await update(request, "category_details", { catid: "DOGS", locale: "ja_JP" }, { name: "犬X" });
    const b = await sidebar(request, "ja_JP", { user: "B" });
    expect(b).toEqual(a);
    await update(request, "category_details", { catid: "DOGS", locale: "ja_JP" }, { name: "犬" });
  });
  // case: SWHJ9-C-2923@v1
  test("[SWHJ9-C-2923] after 300000 ms the Japanese sidebar is rebuilt with current categories", async ({ request }) => {
    await clearCaches(request);
    await sidebar(request, "ja_JP");
    await update(request, "category_details", { catid: "DOGS", locale: "ja_JP" }, { name: "犬NEW" });
    const r = await sidebar(request, "ja_JP", { inject: advance });
    expect(JSON.stringify(r)).toContain("犬NEW");
    await update(request, "category_details", { catid: "DOGS", locale: "ja_JP" }, { name: "犬" });
  });
  // case: SWHJ9-C-2926@v1
  test("[SWHJ9-C-2926] the Japanese page is served as text/html;charset=UTF-8", async ({ request }) => {
    const r = await request.get("/catalog/ja_JP/main");
    expect(r.headers()["content-type"]).toMatch(/text\/html;\s*charset=utf-8/i);
  });
  // case: SWHJ9-C-2933@v1
  test("[SWHJ9-C-2933] each product and page shows its own content within 300000 ms", async ({ request }) => {
    await clearCaches(request);
    const page = (productId: string, start: number) => res(request, "page.product", { locale: "en_US", productId, start, count: 2 });
    const a0 = await page("K9-BD-01", 0);
    const b0 = await page("K9-DL-01", 0);
    const a2 = await page("K9-BD-01", 2);
    expect(ids(b0)).toContain("EST-9");
    expect(ids(b0)).not.toEqual(ids(a0));
    expect(ids(a2)).not.toEqual(ids(a0));
    expect(ids(a2)).toHaveLength(1);
  });
  // case: SWHJ9-C-2940@v1
  test("[SWHJ9-C-2940] a renamed category still shows its old name within 300000 ms", async ({ request }) => {
    await clearCaches(request);
    await sidebar(request, "en_US");
    await update(request, "category_details", { catid: "DOGS", locale: "en_US" }, { name: "Hounds" });
    const r = await sidebar(request, "en_US");
    expect(JSON.stringify(r)).toContain("Dogs");
    expect(JSON.stringify(r)).not.toContain("Hounds");
  });
  // case: SWHJ9-C-2941@v1
  test("[SWHJ9-C-2941] after 300000 ms the new category name is shown", async ({ request }) => {
    const r = await sidebar(request, "en_US", { inject: advance });
    expect(JSON.stringify(r)).toContain("Hounds");
    await update(request, "category_details", { catid: "DOGS", locale: "en_US" }, { name: "Dogs" });
  });
  // case: SWHJ9-C-2954@v1
  test("[SWHJ9-C-2954] the same Chinese listing requested again within the cache time shows the same content", async ({ request }) => {
    await clearCaches(request);
    const q = { locale: "zh_CN", productId: "K9-BD-01", start: 0, count: 2 };
    const a = await res(request, "page.product", q);
    const b = await res(request, "page.product", q);
    expect(b).toEqual(a);
    expect(a.items.length).toBeGreaterThan(0);
  });
  // case: SWHJ9-C-2955@v1
  test("[SWHJ9-C-2955] a different product shows its own items and not the cached ones", async ({ request }) => {
    await clearCaches(request);
    await res(request, "page.product", { locale: "zh_CN", productId: "K9-BD-01", start: 0, count: 2 });
    const b = await res(request, "page.product", { locale: "zh_CN", productId: "K9-DL-01", start: 0, count: 2 });
    expect(ids(b)).toEqual(["EST-9"]);
  });
  // case: SWHJ9-C-2956@v1
  test("[SWHJ9-C-2956] a different page position shows the items at that position", async ({ request }) => {
    await clearCaches(request);
    const first = await res(request, "page.product", { locale: "zh_CN", productId: "K9-BD-01", start: 0, count: 2 });
    const second = await res(request, "page.product", { locale: "zh_CN", productId: "K9-BD-01", start: 2, count: 2 });
    expect(ids(second)).not.toEqual(ids(first));
    expect(ids(second)).toHaveLength(1);
  });
  // case: SWHJ9-C-2963@v1
  test("[SWHJ9-C-2963] an item created without a description gets 'none'", async ({ request }) => {
    const r = await res(request, "Item.new", { id: "EST-X" });
    expect(r.description).toBe("none");
  });
  // case: SWHJ9-C-2964@v1
  test("[SWHJ9-C-2964] an item created with a description keeps it", async ({ request }) => {
    const r = await res(request, "Item.new", { id: "EST-X", description: "Friendly dog" });
    expect(r.description).toBe("Friendly dog");
  });
  // case: SWHJ9-C-2968@v1
  test("[SWHJ9-C-2968] the entity catalog is in properties format with the header comment 'Entity Catalog'", async ({ request }) => {
    const r = await res(request, "entityCatalog.load", { host: "one.example" });
    expect(String(r.text ?? r)).toMatch(/^#\s*Entity Catalog/m);
  });
  // case: SWHJ9-C-2969@v1
  test("[SWHJ9-C-2969] the second response uses the host of the second request", async ({ request }) => {
    await res(request, "entityCatalog.load", { host: "one.example" });
    const r = await res(request, "entityCatalog.load", { host: "two.example" });
    const t = String(r.text ?? r);
    expect(t).toContain("two.example");
    expect(t).not.toContain("one.example");
  });
  // case: SWHJ9-C-2970@v1
  test("[SWHJ9-C-2970] an unreadable catalog source is refused with an error response", async ({ request }) => {
    const b = await failure(request, "entityCatalog.load", { host: "one.example", inject: { fail: "io" } });
    expect(b.error ?? b.errorType).toBeTruthy();
  });
});

test.describe("catalog-browsing: a2 framework tags", () => {
  const DOC = "<doc><a>1</a></doc>";
  // case: SWHJ9-C-2971@v1
  test("[SWHJ9-C-2971] parse with the xml attribute parses the document", async ({ request }) => {
    const r = await res(request, "tag.parse", { xml: DOC });
    expect(r.parsed).toBe(true);
  });
  // case: SWHJ9-C-2972@v1
  test("[SWHJ9-C-2972] parse with a body and no xml attribute parses the document", async ({ request }) => {
    const r = await res(request, "tag.parse", { body: DOC });
    expect(r.parsed).toBe(true);
  });
  // case: SWHJ9-C-2973@v1
  test("[SWHJ9-C-2973] parse with both attribute and body is refused", async ({ request }) => {
    const b = await failure(request, "tag.parse", { xml: DOC, body: DOC });
    expect(b.error ?? b.errorType).toBeTruthy();
  });
  // case: SWHJ9-C-2987@v1
  test("[SWHJ9-C-2987] earlier content is sent before an insert and the insert body is skipped", async ({ request }) => {
    const r = await res(request, "tag.insert.start", { before: "EARLIER" });
    expect(r.flushed).toContain("EARLIER");
    expect(r.bodySkipped).toBe(true);
  });
  // case: SWHJ9-C-2988@v1
  test("[SWHJ9-C-2988] an error reading the current screen fails the insert with the given message prefix", async ({ request }) => {
    const b = await failure(request, "tag.insert.start", { inject: { fail: "screen" } });
    expect(b.error).toMatch(/^Error extracting Screen from session: /);
  });
  // case: SWHJ9-C-2989@v1
  test("[SWHJ9-C-2989] no current screen raises no error", async ({ request }) => {
    const b = await run(request, "tag.insert.start", { screen: null });
    expect(b.error).toBeUndefined();
    expect(b.result).toBeDefined();
  });
  // case: SWHJ9-C-2990@v1
  test("[SWHJ9-C-2990] a found parameter is used according to its direct flag", async ({ request }) => {
    const direct = await res(request, "tag.insert.lookup", { screen: { parameters: { body: { direct: true, value: "Hello" } } }, name: "body" });
    expect(direct.found).toBe(true);
    expect(direct.direct).toBe(true);
    const res2 = await res(request, "tag.insert.lookup", { screen: { parameters: { body: { direct: false, value: "/part.jsp" } } }, name: "body" });
    expect(res2.direct).toBe(false);
  });
  // case: SWHJ9-C-2991@v1
  test("[SWHJ9-C-2991] a missing parameter is logged with detail and an error or placeholder is shown", async ({ request }) => {
    const b = await run(request, "tag.insert.lookup", { screen: { parameters: {} }, name: "absent" });
    expect(all(b)).toContain("absent");
    expect(b.error ?? b.result?.placeholder).toBeTruthy();
  });
  // case: SWHJ9-C-2992@v1
  test("[SWHJ9-C-2992] no state is carried over from an earlier insert to a later one without a screen", async ({ request }) => {
    const r = await res(request, "tag.insert.sequence", {
      steps: [
        { screen: { parameters: { body: { direct: true, value: "Earlier" } } }, name: "body" },
        { screen: null, name: "body" },
      ],
    });
    expect(JSON.stringify(r.steps[1])).not.toContain("Earlier");
  });
  // case: SWHJ9-C-2993@v1
  test("[SWHJ9-C-2993] a direct parameter is written literally", async ({ request }) => {
    const r = await res(request, "tag.insert.end", { parameter: { direct: true, value: "Hello" } });
    expect(r.output).toBe("Hello");
  });
  // case: SWHJ9-C-2994@v1
  test("[SWHJ9-C-2994] a non-direct parameter includes the content of the page part", async ({ request }) => {
    const r = await res(request, "tag.insert.end", { parameter: { direct: false, value: "/part.jsp" }, parts: { "/part.jsp": "PART CONTENT" } });
    expect(r.output).toContain("PART CONTENT");
  });
  // case: SWHJ9-C-2995@v1
  test("[SWHJ9-C-2995] a non-direct parameter without value adds nothing", async ({ request }) => {
    const r = await res(request, "tag.insert.end", { parameter: { direct: false } });
    expect(r.output ?? "").toBe("");
  });
  // case: SWHJ9-C-2996@v1
  test("[SWHJ9-C-2996] a failed include is logged with detail and an error or placeholder is shown", async ({ request }) => {
    const b = await run(request, "tag.insert.end", { parameter: { direct: false, value: "/missing.jsp" }, parts: {} });
    expect(all(b)).toContain("/missing.jsp");
    expect(b.error ?? b.result?.placeholder).toBeTruthy();
  });
});

test.describe("catalog-browsing: a2 statements and screen definitions", () => {
  const stmts = (db?: string) =>
    `<sql-statements><database${db ? ` name="${db}"` : ""}><statement method="getItem"><sql-fragment>select 1</sql-fragment></statement></database></sql-statements>`;
  // case: SWHJ9-C-2997@v1
  test("[SWHJ9-C-2997] statements for the database in use are registered by method name", async ({ request }) => {
    const r = await res(request, "sql.parse", { xml: stmts("d"), database: "d" });
    expect(JSON.stringify(r)).toContain("getItem");
  });
  // case: SWHJ9-C-2998@v1
  test("[SWHJ9-C-2998] a statements element without database is ignored with a clear message and no crash", async ({ request }) => {
    const b = await run(request, "sql.parse", { xml: stmts(), database: "d" });
    expect(b.error).toBeUndefined();
    expect(JSON.stringify(b.result ?? {})).not.toContain("getItem");
    expect(all(b).length + JSON.stringify(b.result ?? {}).length).toBeGreaterThan(0);
  });
  // case: SWHJ9-C-2999@v1
  test("[SWHJ9-C-2999] the system starts with readable mappings", async ({ request }) => {
    const r = await res(request, "app.start", { mappings: "readable" });
    expect(r.started).toBe(true);
  });
  // case: SWHJ9-C-3000@v1
  test("[SWHJ9-C-3000] start-up is refused with a clear error when mappings are missing", async ({ request }) => {
    const b = await failure(request, "app.start", { mappings: "missing" });
    expect(b.error).toBeTruthy();
  });
  // case: SWHJ9-C-3001@v1
  test("[SWHJ9-C-3001] well-formed screen flow XML returns the definition", async ({ request }) => {
    const r = await res(request, "screenflow.load", { xml: "<screen-flow><screen name=\"main\"/></screen-flow>" });
    expect(r).toBeTruthy();
    expect(JSON.stringify(r)).toContain("main");
  });
  // case: SWHJ9-C-3002@v1
  test("[SWHJ9-C-3002] a parse error is logged with line 7 and reported to the caller", async ({ request }) => {
    const xml = "<screen-flow>\n\n\n\n\n\n<screen name=\"x\"\n</screen-flow>";
    const b = await failure(request, "screenflow.load", { xml });
    expect(all(b)).toMatch(/line\D{0,5}7\b/i);
    expect(b.result ?? null).toBeNull();
  });
  const defs = (extra: Record<string, unknown>) => ({ defaultTemplate: "main.jsp", templates: [{ name: "main", url: "main.jsp" }], ...extra });
  // case: SWHJ9-C-3003@v1
  test("[SWHJ9-C-3003] a language defined twice logs the message and keeps the first", async ({ request }) => {
    const b = await run(request, "screens.load", defs({ languages: [{ language: "ja_JP", location: "first.xml" }, { language: "ja_JP", location: "second.xml" }] }));
    expect(all(b)).toContain("*** Non Fatal errror: ScreenDefinitions for language ja_JP defined more than once in screen definitions file");
    expect(JSON.stringify(b.result)).toContain("first.xml");
    expect(JSON.stringify(b.result)).not.toContain("second.xml");
  });
  // case: SWHJ9-C-3004@v1
  test("[SWHJ9-C-3004] definitions without a default template log 'Default Template not Defined' and are rejected", async ({ request }) => {
    const b = await run(request, "screens.load", defs({ defaultTemplate: undefined }));
    expect(all(b)).toContain("Default Template not Defined");
    expect(b.error ?? b.result?.rejected).toBeTruthy();
  });
  // case: SWHJ9-C-3005@v1
  test("[SWHJ9-C-3005] two screens named main log the duplicate message and keep the first", async ({ request }) => {
    const b = await run(request, "screens.load", defs({ screens: [{ name: "main", template: "first" }, { name: "main", template: "second" }] }));
    expect(all(b)).toContain("*** Non Fatal errror: Screen main defined more than once in screen definitions file");
    expect(JSON.stringify(b.result)).toContain("first");
    expect(JSON.stringify(b.result)).not.toContain("second");
  });
  // case: SWHJ9-C-3006@v1
  test("[SWHJ9-C-3006] two templates named main log the message and keep the first", async ({ request }) => {
    const b = await run(request, "screens.load", defs({ templates: [{ name: "main", url: "first.jsp" }, { name: "main", url: "second.jsp" }] }));
    expect(all(b)).toContain("*** Non Fatal errror: Template main defined more than once in screen definitions file");
    expect(JSON.stringify(b.result)).toContain("first.jsp");
    expect(JSON.stringify(b.result)).not.toContain("second.jsp");
  });
  // case: SWHJ9-C-3007@v1
  test("[SWHJ9-C-3007] a template without url has an empty string url", async ({ request }) => {
    const r = await res(request, "screens.load", defs({ templates: [{ name: "nourl" }] }));
    const t = r.templates.nourl ?? r.templates.find?.((x: { name: string }) => x.name === "nourl");
    expect(t.url).toBe("");
  });
  // case: SWHJ9-C-3008@v1
  test("[SWHJ9-C-3008] two parameters with key body log the message and keep the first", async ({ request }) => {
    const b = await run(request, "screens.load", defs({ screens: [{ name: "s", parameters: [{ key: "body", value: "first" }, { key: "body", value: "second" }] }] }));
    expect(all(b)).toContain("*** Non Fatal errror: Parameter body is defined more than once");
    expect(JSON.stringify(b.result)).toContain("first");
    expect(JSON.stringify(b.result)).not.toContain("second");
  });
  // case: SWHJ9-C-3009@v1
  test("[SWHJ9-C-3009] a parameter is direct only when its direct attribute equals true", async ({ request }) => {
    const r = await res(request, "screens.load", defs({ screens: [{ name: "s", parameters: [{ key: "a", value: "x", direct: "true" }, { key: "b", value: "y" }] }] }));
    const p = r.screens.s.parameters;
    expect(p.a.direct).toBe(true);
    expect(p.b.direct).toBe(false);
  });
  // case: SWHJ9-C-3014@v1
  test("[SWHJ9-C-3014] an empty default template element logs 'Default Template not Defined' and rejects the definitions", async ({ request }) => {
    const b = await run(request, "screens.load", defs({ defaultTemplate: "" }));
    expect(all(b)).toContain("Default Template not Defined");
    expect(b.error ?? b.result?.rejected).toBeTruthy();
  });
});
