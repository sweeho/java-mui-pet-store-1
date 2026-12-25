import { expect, test } from "@playwright/test";
import { failure, res, run, type PageResult } from "./harness";
import { insert } from "./harness";
import { seedOnce } from "./seed";

// Integration cases 3015-3058 of catalog-browsing: catalog queries, request/screen resolution.
const ensure = seedOnce();
test.beforeEach(async ({ request }) => ensure(request));
const SQLFAIL = { fail: "sql", message: "boom" };
const ids = (p: PageResult) => p.list.map((x) => String(x.itemid ?? x.itemId ?? x.productid ?? x.catid));
const post = async (request: import("@playwright/test").APIRequestContext, name: string, data: Record<string, unknown>) => {
  const r = await request.post(`/api/catalog/ops/${name}`, { data });
  expect(r.status()).toBe(200);
  return (await r.json()) as import("./harness").Body;
};
const all = (b: { stdout?: string[]; stderr?: string[] }) => [...(b.stdout ?? []), ...(b.stderr ?? [])].join("\n");

test.describe("catalog-browsing: a2 categories, items, search", () => {
  // case: SWHJ9-C-3015@v1
  test("[SWHJ9-C-3015] 5 categories, start 0, count 2 give 2 categories and a more-follow flag", async ({ request }) => {
    const p = (await res(request, "catalog.getCategories", { locale: "en_US", start: 0, count: 2 })) as PageResult;
    expect(p.list).toHaveLength(2);
    expect(p.hasNext).toBe(true);
  });
  // case: SWHJ9-C-3016@v1
  test("[SWHJ9-C-3016] categories with count 0 give an empty page", async ({ request }) => {
    const p = (await res(request, "catalog.getCategories", { locale: "en_US", start: 0, count: 0 })) as PageResult;
    expect(p.list).toHaveLength(0);
  });
  // case: SWHJ9-C-3017@v1
  test("[SWHJ9-C-3017] a database failure on categories raises a catalog system error starting 'SQLException: '", async ({ request }) => {
    const b = await failure(request, "catalog.getCategories", { locale: "en_US", start: 0, count: 2, inject: SQLFAIL });
    expect(b.error).toMatch(/^SQLException: /);
  });
  // case: SWHJ9-C-3018@v1
  test("[SWHJ9-C-3018] an existing item is returned with its data", async ({ request }) => {
    const r = await res(request, "catalog.getItem", { locale: "en_US", itemId: "EST-1" });
    const s = JSON.stringify(r);
    expect(s).toContain("EST-1");
    expect(s).toContain("FI-SW-01");
    expect(s).toContain("FISH");
  });
  // case: SWHJ9-C-3019@v1
  test("[SWHJ9-C-3019] an unknown item id returns nothing", async ({ request }) => {
    const r = await res(request, "catalog.getItem", { locale: "en_US", itemId: "NOPE-1" });
    expect(r ?? null).toBeNull();
  });
  // case: SWHJ9-C-3020@v1
  test("[SWHJ9-C-3020] a database failure on item lookup raises 'SQLException: '", async ({ request }) => {
    const b = await failure(request, "catalog.getItem", { locale: "en_US", itemId: "EST-1", inject: SQLFAIL });
    expect(b.error).toMatch(/^SQLException: /);
  });
  // case: SWHJ9-C-3021@v1
  test("[SWHJ9-C-3021] items page start 2 count 2 holds the third and fourth items with a more-follow flag", async ({ request }) => {
    for (const i of ["EST-20", "EST-21"]) {
      expect((await insert(request, "item", { itemid: i, productid: "K9-BD-01" })).accepted).toBe(true);
      expect(
        (await insert(request, "item_details", { itemid: i, locale: "en_US", listprice: 1, unitcost: 1, image: "x.gif", descn: "d" })).accepted,
      ).toBe(true);
    }
    const full = (await res(request, "catalog.getItems", { locale: "en_US", productId: "K9-BD-01", start: 0, count: 10 })) as PageResult;
    expect(full.list).toHaveLength(5);
    const p = (await res(request, "catalog.getItems", { locale: "en_US", productId: "K9-BD-01", start: 2, count: 2 })) as PageResult;
    expect(ids(p)).toEqual(ids(full).slice(2, 4));
    expect(p.hasNext).toBe(true);
  });
  // case: SWHJ9-C-3022@v1
  test("[SWHJ9-C-3022] items with count 0 give an empty page", async ({ request }) => {
    const p = (await res(request, "catalog.getItems", { locale: "en_US", productId: "K9-BD-01", start: 0, count: 0 })) as PageResult;
    expect(p.list).toHaveLength(0);
  });
  // case: SWHJ9-C-3023@v1
  test("[SWHJ9-C-3023] a database failure on items raises 'SQLException: '", async ({ request }) => {
    const b = await failure(request, "catalog.getItems", { locale: "en_US", productId: "K9-BD-01", start: 0, count: 2, inject: SQLFAIL });
    expect(b.error).toMatch(/^SQLException: /);
  });
  // case: SWHJ9-C-3024@v1
  test("[SWHJ9-C-3024] when statements cannot be loaded, data access start prints the error and raises a catalog system error with its message", async ({ request }) => {
    const b = await failure(request, "sql.loadFile", { fileName: "/no/such/file.xml", database: "d" });
    expect(b.errorType).toBe("CatalogSystemException");
    expect(b.error).toBeTruthy();
    expect(all(b)).toContain(String(b.error));
  });
  // case: SWHJ9-C-3049@v1
  test("[SWHJ9-C-3049] a page of 2 from start 0 returns 2 items and reports a further result", async ({ request }) => {
    const p = (await res(request, "catalog.searchItems", { locale: "en_US", query: "dog", start: 0, count: 2 })) as PageResult;
    expect(p.list).toHaveLength(2);
    expect(p.hasNext).toBe(true);
  });
  // case: SWHJ9-C-3050@v1
  test("[SWHJ9-C-3050] the last page ends exactly: 2 items and no further result", async ({ request }) => {
    const f = (await res(request, "catalog.searchItems", { locale: "en_US", query: "dog", start: 0, count: 50 })) as PageResult;
    const n = f.list.length;
    const p = (await res(request, "catalog.searchItems", { locale: "en_US", query: "dog", start: n - 2, count: 2 })) as PageResult;
    expect(p.list).toHaveLength(2);
    expect(p.hasNext).toBe(false);
  });
  // case: SWHJ9-C-3051@v1
  test("[SWHJ9-C-3051] a search page of 0 items is empty", async ({ request }) => {
    const p = (await res(request, "catalog.searchItems", { locale: "en_US", query: "dog", start: 0, count: 0 })) as PageResult;
    expect(p.list).toHaveLength(0);
  });
  // case: SWHJ9-C-3052@v1
  test("[SWHJ9-C-3052] a start beyond the results gives an empty page", async ({ request }) => {
    const p = (await res(request, "catalog.searchItems", { locale: "en_US", query: "dog", start: 99, count: 2 })) as PageResult;
    expect(p.list).toHaveLength(0);
  });
  // case: SWHJ9-C-3053@v1
  test("[SWHJ9-C-3053] a query of only spaces returns an empty page", async ({ request }) => {
    const p = (await res(request, "catalog.searchItems", { locale: "en_US", query: "   ", start: 0, count: 10 })) as PageResult;
    expect(p.list).toHaveLength(0);
  });
  // case: SWHJ9-C-3054@v1
  test("[SWHJ9-C-3054] a lower-case search finds an item whose name has the capitalised word", async ({ request }) => {
    const p = (await res(request, "catalog.searchItems", { locale: "en_US", query: "bulldog", start: 0, count: 10 })) as PageResult;
    expect(ids(p)).toContain("EST-6");
  });
  // case: SWHJ9-C-3055@v1
  test("[SWHJ9-C-3055] an item matching only the first of two keywords is found", async ({ request }) => {
    const p = (await res(request, "catalog.searchItems", { locale: "en_US", query: "bulldog zzzznomatch", start: 0, count: 10 })) as PageResult;
    expect(ids(p)).toContain("EST-6");
  });
  // case: SWHJ9-C-3056@v1
  test("[SWHJ9-C-3056] 4 matches, page of 3 from 0 gives 3 items and more to follow", async ({ request }) => {
    const p = (await res(request, "catalog.searchItems", { locale: "en_US", query: "bulldog dalmation", start: 0, count: 3 })) as PageResult;
    expect(p.list).toHaveLength(3);
    expect(p.hasNext).toBe(true);
  });
  // case: SWHJ9-C-3057@v1
  test("[SWHJ9-C-3057] a page of 0 items is empty", async ({ request }) => {
    const p = (await res(request, "catalog.searchItems", { locale: "en_US", query: "bulldog", start: 0, count: 0 })) as PageResult;
    expect(p.list).toHaveLength(0);
  });
  // case: SWHJ9-C-3058@v1
  test("[SWHJ9-C-3058] a database failure on search reports 'SQLException: ' with the database message and releases resources", async ({ request }) => {
    const b = await failure(request, "catalog.searchItems", { locale: "en_US", query: "bulldog", start: 0, count: 2, inject: SQLFAIL });
    expect(b.error).toBe("SQLException: boom");
    expect(JSON.stringify(b.resources)).not.toContain("open");
  });
});

test.describe("catalog-browsing: a2 locale change and request handling", () => {
  // case: SWHJ9-C-3025@v1
  test("[SWHJ9-C-3025] a valid locale is remembered for a user without a session and confirmed", async ({ request }) => {
    await res(request, "session.reset", {});
    const r = await res(request, "locale.change", { locale: "ja_JP" });
    expect(r.confirmed).toBe(true);
    expect(r.sessionExists).toBe(true);
    expect(await res(request, "session.locale", {})).toMatch(/ja_JP/);
  });
  // case: SWHJ9-C-3026@v1
  test("[SWHJ9-C-3026] an unusable locale is refused with the message and the stored locale is unchanged", async ({ request }) => {
    await res(request, "locale.change", { locale: "en_US" });
    const b = await failure(request, "locale.change", { locale: "!!bad!!" });
    expect(b.error).toBe("ChangeLocaleAction: Unable to change language to !!bad!!");
    expect(await res(request, "session.locale", {})).toMatch(/en_US/);
  });
  // case: SWHJ9-C-3027@v1
  test("[SWHJ9-C-3027] an address ending with the search page name shows the search screen", async ({ request }) => {
    const r = await res(request, "request.screen", { address: "/petstore/search.screen" });
    expect(r.screen).toBe("search");
  });
  // case: SWHJ9-C-3028@v1
  test("[SWHJ9-C-3028] the flow result names the screen when the definition names none", async ({ request }) => {
    const r = await res(request, "request.screen", { address: "/petstore/flowdemo.do", inject: { flow: { definitionScreen: null, resultScreen: "category" } } });
    expect(r.screen).toBe("category");
  });
  // case: SWHJ9-C-3029@v1
  test("[SWHJ9-C-3029] no screen determinable fails with 'Screen not found for <name>'", async ({ request }) => {
    const b = await failure(request, "request.screen", { address: "/petstore/nothing.do", inject: { flow: { definitionScreen: null, resultScreen: null } } });
    expect(b.error).toBe("Screen not found for nothing");
  });
  // case: SWHJ9-C-3030@v1
  test("[SWHJ9-C-3030] a flow load failure is logged and reported, not the root page", async ({ request }) => {
    const b = await run(request, "request.screen", { address: "/petstore/flowdemo.do", inject: { fail: "flow-load" } });
    expect(b.error).toBeTruthy();
    expect(all(b).length).toBeGreaterThan(0);
    expect(JSON.stringify(b.result ?? {})).not.toMatch(/"root"/);
  });
  // case: SWHJ9-C-3031@v1
  test("[SWHJ9-C-3031] an unmapped screen name is sent to the application root without an error", async ({ request }) => {
    const b = await post(request, "request.screen", { address: "/petstore/unmapped.screen", inject: { mapping: null } });
    expect(b.error).toBeUndefined();
    expect(b.result.redirect).toBe("/");
  });
  // case: SWHJ9-C-3033@v1
  test("[SWHJ9-C-3033] PREVIOUS shows the remembered screen without its extension", async ({ request }) => {
    const r = await res(request, "request.resolve", { address: "/petstore/PREVIOUS.screen", previous: "search.screen" });
    expect(r.screen).toBe("search");
  });
  // case: SWHJ9-C-3034@v1
  test("[SWHJ9-C-3034] an address without extension is an unknown screen and does not fail", async ({ request }) => {
    const b = await post(request, "request.resolve", { address: "/petstore/noextension" });
    expect(b.error).toBeUndefined();
    expect(b.result.found).toBe(false);
  });
  // case: SWHJ9-C-3035@v1
  test("[SWHJ9-C-3035] PREVIOUS with nothing remembered is an unknown screen and does not fail", async ({ request }) => {
    const b = await post(request, "request.resolve", { address: "/petstore/PREVIOUS.screen", previous: null });
    expect(b.error).toBeUndefined();
    expect(b.result.found).toBe(false);
  });
  // case: SWHJ9-C-3036@v1
  test("[SWHJ9-C-3036] saved parameters are offered as a copy and the originals are unchanged", async ({ request }) => {
    const r = await res(request, "request.previous", { rememberParameters: true, saved: { parameters: { a: "saved" } }, parameters: { a: "orig" } });
    expect(r.savedParameters).toEqual({ a: "saved" });
    expect(r.parameters).toEqual({ a: "orig" });
  });
  // case: SWHJ9-C-3037@v1
  test("[SWHJ9-C-3037] a saved attribute replaces a current attribute of the same name", async ({ request }) => {
    const r = await res(request, "request.previous", { rememberAttributes: true, saved: { attributes: { k: "saved" } }, attributes: { k: "current" } });
    expect(r.attributes.k).toBe("saved");
  });
  // case: SWHJ9-C-3038@v1
  test("[SWHJ9-C-3038] with nothing saved the previous screen is shown normally", async ({ request }) => {
    const b = await post(request, "request.previous", { rememberParameters: true, rememberAttributes: true, saved: {} });
    expect(b.error).toBeUndefined();
    expect(b.result).toBeTruthy();
  });
  // case: SWHJ9-C-3039@v1
  test("[SWHJ9-C-3039] the previous screen name with extension is always remembered", async ({ request }) => {
    const r = await res(request, "request.remember", { screen: "search.screen", rememberParameters: false, rememberAttributes: false });
    expect(r.previousScreen).toBe("search.screen");
  });
  // case: SWHJ9-C-3040@v1
  test("[SWHJ9-C-3040] parameters are remembered only when the setting is on", async ({ request }) => {
    const on = await res(request, "request.remember", { screen: "search.screen", parameters: { q: "1" }, rememberParameters: true });
    const off = await res(request, "request.remember", { screen: "search.screen", parameters: { q: "1" }, rememberParameters: false });
    expect(on.savedParameters).toEqual({ q: "1" });
    expect(off.savedParameters ?? null).toBeNull();
  });
  // case: SWHJ9-C-3041@v1
  test("[SWHJ9-C-3041] attributes are remembered only when the setting is on", async ({ request }) => {
    const on = await res(request, "request.remember", { screen: "main.screen", attributes: { k: "v" }, rememberAttributes: true });
    const off = await res(request, "request.remember", { screen: "main.screen", attributes: { k: "v" }, rememberAttributes: false });
    expect(on.savedAttributes).toEqual({ k: "v" });
    expect(off.savedAttributes ?? null).toBeNull();
  });
  // case: SWHJ9-C-3042@v1
  test("[SWHJ9-C-3042] a screen defined only for the default language is shown and the fallback is logged", async ({ request }) => {
    const b = await post(request, "screen.show", { name: "onlydefault", locale: "ja_JP", inject: { definedOnlyIn: "en_US" } });
    expect(b.error).toBeUndefined();
    expect(b.result.locale).toBe("en_US");
    expect(all(b)).toContain("Screen not Found loading default from ");
  });
  // case: SWHJ9-C-3043@v1
  test("[SWHJ9-C-3043] a screen defined nowhere answers with the not-found text and content type", async ({ request }) => {
    const r = await res(request, "screen.show", { name: "ghost", locale: "en_US", inject: { definedOnlyIn: null } });
    expect(r.contentType).toBe("text/html;charset=8859_1");
    expect(r.body).toBe("<font size=+4>Error:</font><br>Definition for screen ghost not found");
  });
  // case: SWHJ9-C-3044@v1
  test("[SWHJ9-C-3044] with no default-language definitions the not-found message is shown and the problem logged", async ({ request }) => {
    const b = await post(request, "screen.show", { name: "ghost", locale: "en_US", inject: { definedOnlyIn: null, defaultLanguageLoaded: false } });
    expect(JSON.stringify(b.result ?? {}) + (b.error ?? "")).toContain("ghost");
    expect(all(b).length).toBeGreaterThan(0);
  });
  // case: SWHJ9-C-3045@v1
  test("[SWHJ9-C-3045] a screen without a template gives an empty response", async ({ request }) => {
    const r = await res(request, "screen.show", { name: "notemplate", locale: "en_US", inject: { template: null } });
    expect(r.body).toBe("");
  });
  // case: SWHJ9-C-3046@v1
  test("[SWHJ9-C-3046] a screen that renders is committed and shown", async ({ request }) => {
    const r = await res(request, "screen.show", { name: "main", locale: "en_US" });
    expect(r.transaction).toBe("committed");
    expect(r.body).toBeTruthy();
  });
  // case: SWHJ9-C-3047@v1
  test("[SWHJ9-C-3047] a render failure rolls back and answers with an error response", async ({ request }) => {
    const b = await run(request, "screen.show", { name: "main", locale: "en_US", inject: { fail: "render" } });
    expect(b.error ?? b.result?.status).toBeTruthy();
    expect(b.result?.transaction).toBe("rolled-back");
  });
  // case: SWHJ9-C-3048@v1
  test("[SWHJ9-C-3048] when no transaction can start the failure is logged and an error response is given", async ({ request }) => {
    const b = await run(request, "screen.show", { name: "main", locale: "en_US", inject: { fail: "tx-begin" } });
    expect(b.error ?? b.result?.status).toBeTruthy();
    expect(all(b).length).toBeGreaterThan(0);
  });
});
