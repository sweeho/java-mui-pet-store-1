import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { res, run, screen } from "./harness";
import { seedOnce } from "./seed";

// Integration cases of catalog-browsing (layout, settings, request text, error log, welcome link,
// product page caches). Operations used (POST /api/catalog/ops/{name}):
//   screen.define { name, template? }, session.view { name }, session.saved, request.parameter { value },
//   welcome.links { contextPath }, page.product { productId, start, count, locale } -> { items: [itemid] },
//   catalog.getItems with inject { fail: "sql", message }.
const ensure = seedOnce();
test.beforeEach(async ({ request }) => ensure(request));

test.describe("catalog-browsing: layout and settings", () => {
  // case: SWHJ9-C-3064@v1
  test("[SWHJ9-C-3064] a screen naming no layout is shown in the common layout", async ({ request }) => {
    await res(request, "screen.define", { name: "plain" });
    const common = await screen(request, "main");
    const s = await screen(request, "plain");
    expect(s.template).toBeTruthy();
    expect(s.template).toBe(common.template);
  });

  // case: SWHJ9-C-3065@v1
  test("[SWHJ9-C-3065] a screen naming another layout is shown in that layout and not the common one", async ({ request }) => {
    await res(request, "screen.define", { name: "own", template: "other-layout" });
    const common = await screen(request, "main");
    const s = await screen(request, "own");
    expect(s.template).toContain("other-layout");
    expect(s.template).not.toBe(common.template);
  });

  // case: SWHJ9-C-3092@v1
  test("[SWHJ9-C-3092] by default the previous screen's attributes and parameters are not stored", async ({ request }) => {
    await res(request, "session.view", { name: "main", parameters: { a: "1" }, attributes: { b: "2" } });
    const saved = await res(request, "session.saved");
    expect(saved.parameters ?? {}).toEqual({});
    expect(saved.attributes ?? {}).toEqual({});
  });

  // case: SWHJ9-C-3093@v1
  test("[SWHJ9-C-3093] an address ending in .do is processed as an action and shows its page", async ({ request }) => {
    const r = await request.get("/api/catalog/flow/changelocale.do");
    expect(r.status()).toBe(200);
    const f = await r.json();
    expect(f.handler).toBeTruthy();
    expect(f.screen).toBeTruthy();
  });

  // case: SWHJ9-C-3114@v1
  test("[SWHJ9-C-3114] Chinese text submitted to a page is read as UTF-8 and not garbled", async ({ request }) => {
    const text = "中文搜索";
    expect(await res(request, "request.parameter", { value: text })).toBe(text);
  });

  // case: SWHJ9-C-3126@v1
  test("[SWHJ9-C-3126] a server error is logged with its message and full stack trace", async ({ request }) => {
    const msg = "a3-error-marker-3126";
    await run(request, "catalog.getItems", { locale: "en_US", productId: "K9-BD-01", start: 0, count: 2, inject: { fail: "sql", message: msg } });
    const log = readFileSync(process.env.ACCEPTANCE_BACKEND_LOG as string, "utf8");
    const i = log.indexOf(msg);
    expect(i).toBeGreaterThanOrEqual(0);
    expect(log.slice(i, i + 4000)).toMatch(/\bat [\w.$]+\(/);
  });

  // case: SWHJ9-C-3130@v1
  test("[SWHJ9-C-3130] the administrator client link is built under the application's context path", async ({ request }) => {
    const l = await res(request, "welcome.links", { contextPath: "/anyctx" });
    expect(String(l.administrator)).toMatch(/^(https?:\/\/[^/]+)?\/anyctx\//);
  });
});

const product = (request: Parameters<typeof res>[0], productId: string, start: number, count = 2) =>
  res(request, "page.product", { productId, start, count, locale: "en_US" }).then((r) => r.items as string[]);

test.describe("catalog-browsing: product page caching", () => {
  // case: SWHJ9-C-3138@v1
  test("[SWHJ9-C-3138] a different product within five minutes shows its own items", async ({ request }) => {
    const a = await product(request, "K9-BD-01", 0);
    const b = await product(request, "FI-SW-01", 0);
    expect(a.length).toBeGreaterThan(0);
    expect(b).toEqual(["EST-1"]);
  });

  // case: SWHJ9-C-3139@v1
  test("[SWHJ9-C-3139] a different page of the same product within five minutes shows the items of that start", async ({ request }) => {
    const first = await product(request, "K9-BD-01", 0);
    const second = await product(request, "K9-BD-01", 2);
    expect(first).toHaveLength(2);
    expect(second).toHaveLength(1);
    expect(first).not.toContain(second[0]);
  });

  // case: SWHJ9-C-3153@v1
  test("[SWHJ9-C-3153] another product requested within a minute shows its items", async ({ request }) => {
    await product(request, "K9-BD-01", 0);
    expect(await product(request, "K9-DL-01", 0)).toEqual(["EST-9"]);
  });

  // case: SWHJ9-C-3154@v1
  test("[SWHJ9-C-3154] another start requested within a minute shows the items from that start", async ({ request }) => {
    const first = await product(request, "K9-BD-01", 0);
    const second = await product(request, "K9-BD-01", 2);
    expect(second.length).toBeGreaterThan(0);
    for (const id of second) expect(first).not.toContain(id);
  });

  // case: SWHJ9-C-3162@v1
  test("[SWHJ9-C-3162] a page with no results has no items, start 0 and no next page", async ({ request }) => {
    const p = await res(request, "Page.empty");
    expect(p.list).toEqual([]);
    expect(p.start).toBe(0);
    expect(p.hasNext).toBe(false);
  });
});
