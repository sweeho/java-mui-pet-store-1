import { expect, test } from "@playwright/test";
import { failure, res, run, type PageResult } from "./harness";
import { seedOnce } from "./seed";

// Cases SWHJ9-C-3298..3353 and 3355..3359 of catalog-browsing. Operations as in queries.spec.ts;
// SQL failures are forced with inject { fail: "sql", message }, a missing connection with
// inject { fail: "naming", message }.
const ensure = seedOnce();
test.beforeEach(async ({ request }) => ensure(request));

const SQLFAIL = { fail: "sql", message: "boom" };
const ids = (p: PageResult) => p.list.map((x) => x.itemid ?? x.itemId ?? x.productid ?? x.productId ?? x.catid);
const page = (request: any, op: string, a: Record<string, unknown>) => res(request, op, a) as Promise<PageResult>;
const sqlError = async (request: any, op: string, a: Record<string, unknown>, msg = "SQLException: boom") => {
  const b = await failure(request, op, { ...a, inject: SQLFAIL });
  expect(b.error).toBe(msg);
  return b;
};
const tool = (request: any, args: string[]) => run(request, "tool.catalogSql", { args });
const usage = "[file-name] [database-type]";

test.describe("catalog-browsing: statements file and requests", () => {
  // case: SWHJ9-C-3298@v1
  test("[SWHJ9-C-3298] an invalid statements file is logged and no statements are loaded", async ({ request }) => {
    const b = await run(request, "sql.loadFile", { fileName: "invalid-statements.xml", database: "d" });
    expect(b.error ?? b.errorType).toBeTruthy();
    expect([...(b.stderr ?? []), ...(b.stdout ?? [])].join("\n").length).toBeGreaterThan(0);
    const s = await res(request, "sql.start", {});
    expect(s?.statements ?? []).toHaveLength(0);
  });

  // case: SWHJ9-C-3299@v1
  test("[SWHJ9-C-3299] a valid statements file is loaded at start", async ({ request }) => {
    const r = await res(request, "sql.loadFile", { fileName: "CatalogDAOSQL.xml", database: "d" });
    expect(Object.keys(r.statements ?? r).length).toBeGreaterThan(0);
  });

  // case: SWHJ9-C-3300@v1
  test("[SWHJ9-C-3300] the same request by GET and POST gives the same response", async ({ request }) => {
    const q = { category_id: "DOGS", start: "0", count: "2" };
    const url = "/catalog/en_US/category";
    const g = await request.get(url, { params: q });
    const p = await request.post(url, { form: q });
    expect(p.status()).toBe(g.status());
    expect(await p.text()).toBe(await g.text());
  });

  // case: SWHJ9-C-3301@v1
  test("[SWHJ9-C-3301] a session without a language gets the default language before the next screen", async ({ request }) => {
    const r = await res(request, "request.handle", { method: "GET", path: "main.screen", sessionLocale: null });
    expect(r.sessionLocale).toBe("en_US");
    expect(r.screenLocale).toBe("en_US");
  });

  // case: SWHJ9-C-3302@v1
  test("[SWHJ9-C-3302] a session with ja_JP keeps ja_JP", async ({ request }) => {
    const r = await res(request, "request.handle", { method: "GET", path: "main.screen", sessionLocale: "ja_JP" });
    expect(r.sessionLocale).toBe("ja_JP");
  });

  // case: SWHJ9-C-3303@v1
  test("[SWHJ9-C-3303] the request is processed first and the next screen is shown afterwards", async ({ request }) => {
    const r = await res(request, "request.handle", { method: "GET", path: "main.screen" });
    const steps: string[] = r.steps;
    expect(steps.indexOf("process")).toBeGreaterThanOrEqual(0);
    expect(steps.indexOf("process")).toBeLessThan(steps.indexOf("show"));
  });
});

test.describe("catalog-browsing: ordering and lookups", () => {
  // case: SWHJ9-C-3304@v1
  test("[SWHJ9-C-3304] items are ordered by name, Alsatian before Bulldog", async ({ request }) => {
    await res(request, "catalog.addItemsForTest", { productId: "K9-BD-01", items: [{ itemId: "EST-90", name: "Bulldog" }, { itemId: "EST-91", name: "Alsatian" }], locale: "en_US" });
    const p = await page(request, "catalog.getItems", { locale: "en_US", productId: "K9-BD-01", start: 0, count: 50 });
    const n = p.list.map((x) => x.name);
    expect(n.indexOf("Alsatian")).toBeLessThan(n.indexOf("Bulldog"));
  });

  // case: SWHJ9-C-3305@v1
  test("[SWHJ9-C-3305] items with the same name are ordered by item id", async ({ request }) => {
    const p = await page(request, "catalog.getItems", { locale: "en_US", productId: "K9-BD-01", start: 0, count: 50 });
    const same = p.list.filter((x) => x.name === "Bulldog").map((x) => String(x.itemid ?? x.itemId));
    expect(same.length).toBeGreaterThan(1);
    expect(same).toEqual([...same].sort());
  });

  // case: SWHJ9-C-3306@v1
  test("[SWHJ9-C-3306] a missing database connection fails with the naming message", async ({ request }) => {
    const b = await failure(request, "catalog.getCategories", { locale: "en_US", start: 0, count: 2, inject: { fail: "naming", message: "no ctx" } });
    expect(b.error).toBe("NamingException while looking up DB context : no ctx");
  });

  // case: SWHJ9-C-3307@v1
  test("[SWHJ9-C-3307] an existing category is returned with its name and description", async ({ request }) => {
    expect(await res(request, "catalog.getCategory", { locale: "en_US", catid: "DOGS" })).toMatchObject({ catid: "DOGS", name: "Dogs", descn: "DOGS description en_US" });
  });

  // case: SWHJ9-C-3308@v1
  test("[SWHJ9-C-3308] an unknown category returns nothing", async ({ request }) => {
    expect(await res(request, "catalog.getCategory", { locale: "en_US", catid: "NOPE" }) ?? null).toBeNull();
  });

  // case: SWHJ9-C-3309@v1
  test("[SWHJ9-C-3309] a category database error fails with SQLException and releases resources", async ({ request }) => {
    const b = await sqlError(request, "catalog.getCategory", { locale: "en_US", catid: "DOGS" }, "SQLException: boom");
    expect(Object.values(b.resources ?? {})).toEqual(["closed", "closed", "closed"]);
  });

  // case: SWHJ9-C-3310@v1
  test("[SWHJ9-C-3310] an existing product returns id, name and description", async ({ request }) => {
    const prod = await res(request, "catalog.getProduct", { locale: "en_US", productId: "K9-PO-02" });
    expect(prod).toMatchObject({ name: "Poodle", descn: "Cute dog from France" });
    expect(prod.productid ?? prod.productId).toBe("K9-PO-02");
  });

  // case: SWHJ9-C-3311@v1
  test("[SWHJ9-C-3311] an unknown product returns nothing", async ({ request }) => {
    expect(await res(request, "catalog.getProduct", { locale: "en_US", productId: "XX-00" }) ?? null).toBeNull();
  });

  // case: SWHJ9-C-3312@v1
  test("[SWHJ9-C-3312] a product database error fails with SQLException", async ({ request }) => {
    await sqlError(request, "catalog.getProduct", { locale: "en_US", productId: "K9-PO-02" });
  });
});

test.describe("catalog-browsing: pages", () => {
  // case: SWHJ9-C-3313@v1
  test("[SWHJ9-C-3313] a products page of 2 from 5 reports more", async ({ request }) => {
    const p = await page(request, "catalog.getProducts", { locale: "en_US", catid: "DOGS", start: 0, count: 2 });
    expect(p.list).toHaveLength(2);
    expect(p.hasNext).toBe(true);
  });

  // case: SWHJ9-C-3314@v1
  test("[SWHJ9-C-3314] count 0 gives an empty page of categories, products and items", async ({ request }) => {
    for (const [op, a] of [["catalog.getCategories", {}], ["catalog.getProducts", { catid: "DOGS" }], ["catalog.getItems", { productId: "K9-BD-01" }]] as const) {
      const p = await page(request, op, { locale: "en_US", start: 0, count: 0, ...a });
      expect(p.list).toHaveLength(0);
    }
  });

  // case: SWHJ9-C-3315@v1
  test("[SWHJ9-C-3315] a start beyond the end gives an empty page", async ({ request }) => {
    const p = await page(request, "catalog.getProducts", { locale: "en_US", catid: "DOGS", start: 5, count: 2 });
    expect(p.list).toHaveLength(0);
  });

  // case: SWHJ9-C-3316@v1
  test("[SWHJ9-C-3316] a products page database error fails with SQLException", async ({ request }) => {
    await sqlError(request, "catalog.getProducts", { locale: "en_US", catid: "DOGS", start: 0, count: 2 }, "SQLException: boom");
  });

  // case: SWHJ9-C-3317@v1
  test("[SWHJ9-C-3317] search ignores letter case", async ({ request }) => {
    const p = await page(request, "catalog.searchItems", { locale: "en_US", query: "BULL", start: 0, count: 50 });
    expect(ids(p)).toContain("EST-6");
  });

  // case: SWHJ9-C-3318@v1
  test("[SWHJ9-C-3318] repeated words give the same result as one", async ({ request }) => {
    const a = await page(request, "catalog.searchItems", { locale: "en_US", query: "dog dog", start: 0, count: 50 });
    const b = await page(request, "catalog.searchItems", { locale: "en_US", query: "dog", start: 0, count: 50 });
    expect(ids(a).length).toBeGreaterThan(0);
    expect(ids(a)).toEqual(ids(b));
  });

  // case: SWHJ9-C-3319@v1
  test("[SWHJ9-C-3319] a spaces-only query gives an empty page", async ({ request }) => {
    const p = await page(request, "catalog.searchItems", { locale: "en_US", query: "   ", start: 0, count: 50 });
    expect(p.list).toHaveLength(0);
  });

  // case: SWHJ9-C-3320@v1
  test("[SWHJ9-C-3320] an existing category is returned with id, name and description", async ({ request }) => {
    expect(await res(request, "catalog.getCategory", { locale: "en_US", catid: "FISH" })).toMatchObject({ catid: "FISH", name: "Fish", descn: "FISH description en_US" });
  });

  // case: SWHJ9-C-3321@v1
  test("[SWHJ9-C-3321] a missing category returns nothing", async ({ request }) => {
    expect(await res(request, "catalog.getCategory", { locale: "en_US", catid: "NONE" }) ?? null).toBeNull();
  });

  // case: SWHJ9-C-3322@v1
  test("[SWHJ9-C-3322] a category lookup database error is SQLException: boom", async ({ request }) => {
    await sqlError(request, "catalog.getCategory", { locale: "en_US", catid: "FISH" });
  });

  // case: SWHJ9-C-3323@v1
  test("[SWHJ9-C-3323] an existing product returns id, name and description", async ({ request }) => {
    const prod = await res(request, "catalog.getProduct", { locale: "en_US", productId: "FI-SW-01" });
    expect(prod).toMatchObject({ name: "Angelfish", descn: "Salt Water fish from Australia" });
    expect(prod.productid ?? prod.productId).toBe("FI-SW-01");
  });

  // case: SWHJ9-C-3324@v1
  test("[SWHJ9-C-3324] a missing product returns nothing", async ({ request }) => {
    expect(await res(request, "catalog.getProduct", { locale: "en_US", productId: "ZZ-99" }) ?? null).toBeNull();
  });

  // case: SWHJ9-C-3325@v1
  test("[SWHJ9-C-3325] a product lookup database error is SQLException: boom", async ({ request }) => {
    await sqlError(request, "catalog.getProduct", { locale: "en_US", productId: "FI-SW-01" });
  });

  // case: SWHJ9-C-3326@v1
  test("[SWHJ9-C-3326] first page of a category of 3 products reports more", async ({ request }) => {
    await res(request, "catalog.addProductsForTest", { catid: "FISH", count: 2 });
    const p = await page(request, "catalog.getProducts", { locale: "en_US", catid: "FISH", start: 0, count: 2 });
    expect(p.list).toHaveLength(2);
    expect(p.hasNext).toBe(true);
  });

  // case: SWHJ9-C-3327@v1
  test("[SWHJ9-C-3327] start 3 of 3 products gives an empty page", async ({ request }) => {
    const p = await page(request, "catalog.getProducts", { locale: "en_US", catid: "FISH", start: 3, count: 2 });
    expect(p.list).toHaveLength(0);
  });

  // case: SWHJ9-C-3328@v1
  test("[SWHJ9-C-3328] a products page database error is SQLException: boom", async ({ request }) => {
    await sqlError(request, "catalog.getProducts", { locale: "en_US", catid: "FISH", start: 0, count: 2 });
  });

  // case: SWHJ9-C-3329@v1
  test("[SWHJ9-C-3329] an existing item is returned with its details and id", async ({ request }) => {
    expect(await res(request, "catalog.getItem", { locale: "en_US", itemId: "EST-1" })).toMatchObject({ itemId: "EST-1", listPrice: 16.5, unitCost: 10 });
  });

  // case: SWHJ9-C-3330@v1
  test("[SWHJ9-C-3330] a missing item returns nothing", async ({ request }) => {
    expect(await res(request, "catalog.getItem", { locale: "en_US", itemId: "EST-999" }) ?? null).toBeNull();
  });

  // case: SWHJ9-C-3331@v1
  test("[SWHJ9-C-3331] an item lookup database error is SQLException: boom", async ({ request }) => {
    await sqlError(request, "catalog.getItem", { locale: "en_US", itemId: "EST-1" });
  });
});

test.describe("catalog-browsing: SQL tool", () => {
  // case: SWHJ9-C-3332@v1
  test("[SWHJ9-C-3332] the tool with two arguments prints the statements and the three sample keywords and exits 0", async ({ request }) => {
    const b = await tool(request, ["CatalogDAOSQL.xml", "generic"]);
    expect(b.exitCode ?? b.result?.exitCode).toBe(0);
    const out = (b.stdout ?? []).join("\n");
    for (const k of ["Chien", "Chat", "Poisson"]) expect(out).toContain(k);
    // statements for a category, categories, a product, products, an item and items, then three keyword searches
    for (const t of ["categor", "product", "item"]) expect(out.toLowerCase()).toContain(t);
    expect(out.split("\n").filter((l) => l.trim() !== "").length).toBeGreaterThanOrEqual(9);
  });

  // case: SWHJ9-C-3333@v1
  test("[SWHJ9-C-3333] the tool with one argument prints the usage and exits 1", async ({ request }) => {
    const b = await tool(request, ["CatalogDAOSQL.xml"]);
    expect(b.exitCode ?? b.result?.exitCode).toBe(1);
    expect([...(b.stdout ?? []), ...(b.stderr ?? [])].join("\n")).toContain(usage);
  });

  // case: SWHJ9-C-3334@v1
  test("[SWHJ9-C-3334] the tool with no arguments prints the usage and exits 1", async ({ request }) => {
    const b = await tool(request, []);
    expect(b.exitCode ?? b.result?.exitCode).toBe(1);
    expect([...(b.stdout ?? []), ...(b.stderr ?? [])].join("\n")).toContain(usage);
  });

  // case: SWHJ9-C-3335@v1
  test("[SWHJ9-C-3335] the tool with an unreadable file exits 2", async ({ request }) => {
    const b = await tool(request, ["no-such-file.xml", "generic"]);
    expect(b.exitCode ?? b.result?.exitCode).toBe(2);
  });

  // case: SWHJ9-C-3355@v1
  test("[SWHJ9-C-3355] the tool without arguments prints the usage to the error output and exits 1", async ({ request }) => {
    const b = await tool(request, []);
    expect((b.stderr ?? []).join("\n")).toContain(usage);
    expect(b.exitCode ?? b.result?.exitCode).toBe(1);
  });

  // case: SWHJ9-C-3356@v1
  test("[SWHJ9-C-3356] the tool with one argument prints the usage and exits 1", async ({ request }) => {
    const b = await tool(request, ["a.xml"]);
    expect((b.stderr ?? []).join("\n")).toContain(usage);
    expect(b.exitCode ?? b.result?.exitCode).toBe(1);
  });

  // case: SWHJ9-C-3357@v1
  test("[SWHJ9-C-3357] the tool with three arguments prints the usage and exits 1", async ({ request }) => {
    const b = await tool(request, ["a.xml", "generic", "extra"]);
    expect((b.stderr ?? []).join("\n")).toContain(usage);
    expect(b.exitCode ?? b.result?.exitCode).toBe(1);
  });

  // case: SWHJ9-C-3358@v1
  test("[SWHJ9-C-3358] a runtime error prints the stack trace and error to the error output and exits 2", async ({ request }) => {
    const b = await tool(request, ["no-such-file.xml", "generic"]);
    const err = (b.stderr ?? []).join("\n");
    expect(err).toContain("no-such-file.xml");
    expect(err).toMatch(/^\s*at\s+\S+/m);
    expect(b.exitCode ?? b.result?.exitCode).toBe(2);
  });

  // case: SWHJ9-C-3359@v1
  test("[SWHJ9-C-3359] the tool prints one French item search statement for each of Chien, Chat and Poisson", async ({ request }) => {
    const b = await tool(request, ["CatalogDAOSQL.xml", "generic"]);
    const out = (b.stdout ?? []).join("\n");
    for (const k of ["Chien", "Chat", "Poisson"]) expect(out.split(k).length - 1).toBe(1);
  });
});

test.describe("catalog-browsing: page size, start, locale and explicit values", () => {
  const view = async (request: any, params: Record<string, string>) => {
    const r = await request.get("/catalog/en_US/product", { params: { product_id: "K9-BD-01", ...params } });
    expect(r.status()).toBeLessThan(400);
    return r;
  };
  const count = async (request: any, params: Record<string, string>) =>
    (await res(request, "catalog.pageRequest", { screen: "product", params })) as { start: number; count: number; list: unknown[] };

  // case: SWHJ9-C-3336@v1
  test("[SWHJ9-C-3336] a missing page size shows 2 entries and no error", async ({ request }) => {
    await view(request, {});
    const r = await count(request, {});
    expect(r.count).toBe(2);
    expect(r.list).toHaveLength(2);
  });

  // case: SWHJ9-C-3337@v1
  test("[SWHJ9-C-3337] page size abc shows 2 entries and no error", async ({ request }) => {
    await view(request, { count: "abc" });
    expect((await count(request, { count: "abc" })).list).toHaveLength(2);
  });

  // case: SWHJ9-C-3338@v1
  test("[SWHJ9-C-3338] page size 0 or -3 shows 2 entries and no error", async ({ request }) => {
    for (const c of ["0", "-3"]) {
      await view(request, { count: c });
      expect((await count(request, { count: c })).list).toHaveLength(2);
    }
  });

  // case: SWHJ9-C-3339@v1
  test("[SWHJ9-C-3339] page size 4 holds up to 4 entries", async ({ request }) => {
    const r = await count(request, { count: "4" });
    expect(r.count).toBe(4);
    expect(r.list.length).toBeLessThanOrEqual(4);
  });

  // case: SWHJ9-C-3340@v1
  test("[SWHJ9-C-3340] a missing start begins at the first result", async ({ request }) => {
    await view(request, {});
    expect((await count(request, {})).start).toBe(0);
  });

  // case: SWHJ9-C-3341@v1
  test("[SWHJ9-C-3341] start xyz begins at the first result", async ({ request }) => {
    await view(request, { start: "xyz" });
    expect((await count(request, { start: "xyz" })).start).toBe(0);
  });

  // case: SWHJ9-C-3342@v1
  test("[SWHJ9-C-3342] start -5 begins at the first result", async ({ request }) => {
    await view(request, { start: "-5" });
    expect((await count(request, { start: "-5" })).start).toBe(0);
  });

  // case: SWHJ9-C-3343@v1
  test("[SWHJ9-C-3343] start 2 begins at the third result", async ({ request }) => {
    const all = await page(request, "catalog.getProducts", { locale: "en_US", catid: "DOGS", start: 0, count: 10 });
    const r = await page(request, "catalog.getProducts", { locale: "en_US", catid: "DOGS", start: 2, count: 2 });
    expect(r.list[0]).toEqual(all.list[2]);
  });

  // case: SWHJ9-C-3344@v1
  test("[SWHJ9-C-3344] a search with the locale text fr_FR returns the matching fr_FR items", async ({ request }) => {
    await res(request, "catalog.addItemsForTest", { productId: "K9-BD-01", locale: "fr_FR", items: [{ itemId: "EST-80", name: "Chien" }] });
    const p = await page(request, "catalog.search", { keywords: "Chien", start: 0, count: 10, locale: "fr_FR" });
    expect(ids(p)).toContain("EST-80");
  });

  // case: SWHJ9-C-3345@v1
  test("[SWHJ9-C-3345] a search with a locale value returns the same items", async ({ request }) => {
    const a = await page(request, "catalog.search", { keywords: "Chien", start: 0, count: 10, locale: "fr_FR" });
    const b = await page(request, "catalog.search", { keywords: "Chien", start: 0, count: 10, locale: { language: "fr", country: "FR" } });
    expect(ids(b)).toEqual(ids(a));
    expect(ids(b).length).toBeGreaterThan(0);
  });

  // case: SWHJ9-C-3346@v1
  test("[SWHJ9-C-3346] categories with start 1, count 2 en_US return the second and third and more follow", async ({ request }) => {
    const all = await page(request, "catalog.getCategories", { locale: "en_US", start: 0, count: 10 });
    const p = await page(request, "catalog.getCategories", { locale: "en_US", start: 1, count: 2 });
    expect(p.list).toEqual(all.list.slice(1, 3));
    expect(p.hasNext).toBe(true);
  });

  // case: SWHJ9-C-3347@v1
  test("[SWHJ9-C-3347] categories without values use those set earlier", async ({ request }) => {
    await res(request, "catalog.setRequest", { start: 0, count: 2, locale: "en_US" });
    const p = await page(request, "catalog.getCategories", {});
    const all = await page(request, "catalog.getCategories", { locale: "en_US", start: 0, count: 10 });
    expect(p.list).toEqual(all.list.slice(0, 2));
  });

  // case: SWHJ9-C-3348@v1
  test("[SWHJ9-C-3348] products of a category with start 0, count 2 return the first two and more follow", async ({ request }) => {
    const p = await page(request, "catalog.getProducts", { catid: "DOGS", start: 0, count: 2, locale: "en_US" });
    expect(p.list).toHaveLength(2);
    expect(p.hasNext).toBe(true);
  });

  // case: SWHJ9-C-3349@v1
  test("[SWHJ9-C-3349] products without values use the category, start, count and locale set earlier", async ({ request }) => {
    await res(request, "catalog.setRequest", { catid: "DOGS", start: 1, count: 2, locale: "en_US" });
    const p = await page(request, "catalog.getProducts", {});
    const q = await page(request, "catalog.getProducts", { catid: "DOGS", start: 1, count: 2, locale: "en_US" });
    expect(p.list.length).toBe(2);
    expect(p.list).toEqual(q.list);
  });

  // case: SWHJ9-C-3350@v1
  test("[SWHJ9-C-3350] items of a product with 3 items, start 0, count 2 return two and more follow", async ({ request }) => {
    const p = await page(request, "catalog.getItems", { productId: "K9-BD-01", start: 0, count: 2, locale: "en_US" });
    expect(p.list).toHaveLength(2);
    expect(p.hasNext).toBe(true);
  });

  // case: SWHJ9-C-3351@v1
  test("[SWHJ9-C-3351] items without values use the product, start, count and locale set earlier", async ({ request }) => {
    await res(request, "catalog.setRequest", { productId: "K9-BD-01", start: 0, count: 2, locale: "en_US" });
    const p = await page(request, "catalog.getItems", {});
    const q = await page(request, "catalog.getItems", { productId: "K9-BD-01", start: 0, count: 2, locale: "en_US" });
    expect(p.list.length).toBe(2);
    expect(p.list).toEqual(q.list);
  });

  // case: SWHJ9-C-3352@v1
  test("[SWHJ9-C-3352] an item with locale text ja_JP returns its Japanese details", async ({ request }) => {
    const it = await res(request, "catalog.getItem", { itemId: "EST-1", locale: "ja_JP" });
    expect(it.itemId ?? it.itemid).toBe("EST-1");
    expect(JSON.stringify(it)).toContain("ja_JP");
  });

  // case: SWHJ9-C-3353@v1
  test("[SWHJ9-C-3353] an item without values uses the item id and locale set earlier", async ({ request }) => {
    await res(request, "catalog.setRequest", { itemId: "EST-1", locale: "ja_JP" });
    const it = await res(request, "catalog.getItem", {});
    expect(it.itemId ?? it.itemid).toBe("EST-1");
    expect(JSON.stringify(it)).toContain("ja_JP");
  });
});
