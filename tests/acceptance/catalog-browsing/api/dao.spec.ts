import { expect, test } from "@playwright/test";
import { desc, failure, res, run, TXSET } from "./harness";
import { seedOnce } from "./seed";

// Written from the approved cases of catalog-browsing (model classes, page arithmetic, the SQL data
// access object, the web-tier helper and the catalog SQL tool); each test cites its case above it.
// Component operations (POST /api/catalog/ops/{name}):
//   Category.new / Product.new / Item.new { id, name, description, ... } -> the object's fields
//   Item.defaults, Item.getAttribute { attrs: [a1..a5], index? }, Item.costs { listPrice, unitCost }
//   Page.new { list, hasNext, mutate? }, Page.empty, Page.hasPrevious / nextStart / previousStart / size
//   sql.debug / sql.build { fragments: [{ text, parameterNumber, variable }], values } -> { sql, ... }
//   sql.parse { xml, database }, sql.prepare { key }, sql.close { fail?: string[] }, sql.start,
//   sql.loadFile { fileName, database }, catalog.dao.get, catalog.searchSql { keywords },
//   catalog.searchParams { locale, query, variant? }, tool.catalogSql { args }
//   helper.* : the web-tier helper; `mode` is "fast-lane" (data access object) or "ejb".

const ensure = seedOnce();
const frag = (text: string, parameterNumber = 0, variable = false) => ({ text, parameterNumber, variable });

test.describe("catalog-browsing: debug SQL and statement building", () => {
  // case: SWHJ9-C-1443@v1
  test("[SWHJ9-C-1443] debug SQL repeats a variable fragment while values remain, quotes values and fails on too few values", async ({ request }) => {
    const r = await res(request, "sql.debug", { fragments: [frag("select * from t where", 0), frag("id = ? or", 1, true)], values: ["a", "b", "c"] });
    expect(r.sql.startsWith(" select * from t where")).toBe(true);
    expect(r.sql.split("id = ").length - 1).toBe(3);
    expect(r.sql).toContain("'a'");
    expect(r.sql).toContain("'c'");
    expect(r.sql.endsWith(";\n")).toBe(true);
    const q = await res(request, "sql.debug", { fragments: [frag("x = ?", 1)], values: ["it's"] });
    expect(q.sql).toContain("'it's'");
    const n = await res(request, "sql.debug", { fragments: [frag("x = ?", 1)], values: [null] });
    expect(n.sql).toContain("null");
    const few = await failure(request, "sql.debug", { fragments: [frag("a = ? and b = ?", 0)], values: ["only"] });
    expect(few.errorType).toBe("ArrayIndexOutOfBoundsException");
    expect((await failure(request, "sql.debug", { fragments: [frag("a = ?", 0)], values: null })).errorType).toBe("NullPointerException");
  });

  // case: SWHJ9-C-1444@v1
  test("[SWHJ9-C-1444] a parameter count mismatch is written to the error stream and processing continues", async ({ request }) => {
    const b = await run(request, "sql.debug", { fragments: [frag("a = ?", 1)], values: ["x", "y", "z"] });
    expect(b.error).toBeUndefined();
    expect((b.stderr ?? []).join("\n")).toContain("Number of values doesn't match number of parameters: 2/3");
  });

  // case: SWHJ9-C-1709@v1
  test("[SWHJ9-C-1709] catalog SQL is built from fragments, mismatches are only logged and the statement is prepared scroll-insensitive and read-only", async ({ request }) => {
    const r = await run(request, "sql.build", { fragments: [frag("select a from t where", 0), frag("n like ? or", 1, true)], values: ["x", "y", "z"] });
    expect(r.error).toBeUndefined();
    expect(r.result.sql.split("n like ?").length - 1).toBe(3);
    expect(r.result.prepared).toMatchObject({ scrollInsensitive: true, readOnly: true });
    expect(r.result.prepared.bound).toEqual(["x", "y", "z"]);
    const miss = await run(request, "sql.build", { fragments: [frag("a = ?", 1)], values: ["x", "y"] });
    expect(miss.error).toBeUndefined();
    expect((miss.stderr ?? []).join("\n")).toContain("Number of values doesn't match number of parameters: 1/2");
    expect(miss.result.prepared).toBeDefined();
    const none = await res(request, "sql.build", { fragments: [frag("select 1")], values: null });
    expect(none.prepared.bound).toEqual([]);
    const neg = await run(request, "sql.build", { fragments: [frag("a", 5), frag("b = ?", 1, true)], values: ["x"] });
    expect(neg.result.sql).not.toContain("b = ?");
    expect((await failure(request, "sql.build", { fragments: [frag("a = ?", 1)], values: ["x"], inject: { fail: "sql", message: "bad" } })).error).toContain("bad");
  });

  // case: SWHJ9-C-1487@v1
  test("[SWHJ9-C-1487] the search SQL is fragments 0, 1, (2 x k-1), 3, (4 x k-1), 5, (6 x k-1), 7, executed scroll-insensitive and read-only", async ({ request }) => {
    const one = await res(request, "catalog.searchSql", { keywords: 1 });
    expect(one.fragments).toEqual([0, 1, 3, 5, 7]);
    const three = await res(request, "catalog.searchSql", { keywords: 3 });
    expect(three.fragments).toEqual([0, 1, 2, 2, 3, 4, 4, 5, 6, 6, 7]);
    expect(three.prepared).toMatchObject({ scrollInsensitive: true, readOnly: true });
  });

  // case: SWHJ9-C-1492@v1
  test("[SWHJ9-C-1492] search words are split on whitespace into a set, none gives the empty page, parameter 0 is the locale and each keyword is bound three times unlowered", async ({ request }) => {
    const r = await res(request, "catalog.searchParams", { locale: "en_US", query: "Bulldog  Bulldog" });
    expect(r.keywords).toEqual(["Bulldog"]);
    expect(r.params).toEqual(["en_US", "%Bulldog%", "%Bulldog%", "%Bulldog%"]);
    const two = await res(request, "catalog.searchParams", { locale: "en_US", query: "k1 k2" });
    expect(two.params).toEqual(["en_US", "%k1%", "%k1%", "%k1%", "%k2%", "%k2%", "%k2%"]);
    expect(await res(request, "catalog.searchItems", { locale: "en_US", query: "   ", start: 0, count: 2 })).toMatchObject({ list: [], start: 0, hasNext: false });
  });

  // case: SWHJ9-C-1673@v1
  test("[SWHJ9-C-1673] search keywords collapse duplicates, no keywords means no query, and the Cloudscape variant binds the lower-cased list three times", async ({ request }) => {
    const ensureSeed = ensure;
    await ensureSeed(request);
    const r = await res(request, "catalog.searchParams", { locale: "en_US", query: "dog dog cat", variant: "cloudscape" });
    expect(r.keywords.sort()).toEqual(["cat", "dog"]);
    expect(r.params[0]).toBe("en_US");
    const rest = r.params.slice(1);
    expect(rest).toHaveLength(6);
    expect(rest.slice(0, 2)).toEqual(rest.slice(2, 4));
    expect(rest.slice(2, 4)).toEqual(rest.slice(4, 6));
    expect([...rest.slice(0, 2)].sort()).toEqual(["%cat%", "%dog%"]);
    const up = await res(request, "catalog.searchParams", { locale: "en_US", query: "DOG", variant: "cloudscape" });
    expect(up.params.slice(1)).toEqual(["%dog%", "%dog%", "%dog%"]);
    const none = await run(request, "catalog.searchItems", { locale: "en_US", query: "", start: 0, count: 2, settings: { TRACE: true } });
    expect(none.result).toMatchObject({ list: [], hasNext: false });
    expect((none.stdout ?? []).join("\n").toLowerCase()).not.toContain("select");
  });

  // case: SWHJ9-C-1655@v1
  test("[SWHJ9-C-1655] a prepared statement is built when one is defined for the key, otherwise null", async ({ request }) => {
    expect((await res(request, "sql.prepare", { key: "GET_CATEGORY" })).prepared).toBe(true);
    expect(await res(request, "sql.prepare", { key: "NO_SUCH_KEY" })).toBeNull();
  });

  // case: SWHJ9-C-1543@v1
  test("[SWHJ9-C-1543] the result set, statement and connection are closed in that order and close failures are ignored", async ({ request }) => {
    const ok = await res(request, "sql.close", {});
    expect(ok.order).toEqual(["resultSet", "statement", "connection"]);
    const bad = await run(request, "sql.close", { fail: ["resultSet", "statement"] });
    expect(bad.error).toBeUndefined();
    expect(bad.result.order).toEqual(["resultSet", "statement", "connection"]);
    expect((await res(request, "sql.close", { skip: ["resultSet"] })).order).toEqual(["statement", "connection"]);
  });
});

test.describe("catalog-browsing: SQL statements file", () => {
  // case: SWHJ9-C-1463@v1
  test("[SWHJ9-C-1463] statements are read for the matching database entry and an absent database attribute fails", async ({ request }) => {
    const xml = (db: string) => `<sql-statements><database ${db}><statement method="getCategory"><sql>select 1</sql></statement></database></sql-statements>`;
    const ok = await res(request, "sql.parse", { xml: xml('name="cloudscape"'), database: "cloudscape" });
    expect(ok.entryFound).toBe(true);
    expect(ok.operation).toBe("getCategory");
    expect((await failure(request, "sql.parse", { xml: xml(""), database: "cloudscape" })).errorType).toBe("NullPointerException");
  });

  // case: SWHJ9-C-1713@v1
  test("[SWHJ9-C-1713] a SQL fragment element keeps its parameter number when valid, ignores an invalid one and is variable only for occurrence variable", async ({ request }) => {
    const xml = `<sql-statements><database name="d"><statement method="m"><sql-fragment parameters="3" occurrence="variable">a ?</sql-fragment><sql-fragment parameters="x">b</sql-fragment><sql-fragment>c</sql-fragment></statement></database></sql-statements>`;
    const r = await res(request, "sql.parse", { xml, database: "d" });
    expect(r.fragments).toHaveLength(3);
    expect(r.fragments[0]).toMatchObject({ parameterNumber: 3, variableOccurrence: true });
    expect(r.fragments[1].variableOccurrence).toBe(false);
    expect(r.fragments[2].variableOccurrence).toBe(false);
    expect(r.fragments[1].parameterNumber).toBe(r.fragments[2].parameterNumber);
  });

  // case: SWHJ9-C-1656@v1
  test("[SWHJ9-C-1656] a recoverable XML error is written to standard error with the [Error]: prefix and parsing continues", async ({ request }) => {
    const b = await run(request, "sql.parse", { xml: "<sql-statements><database name=\"d\"><statement method=\"m\"><sql-fragment parameters=\"1\" bogus=\"1\">a</sql-fragment></statement></database></sql-statements>", database: "d", validating: true });
    expect(b.error).toBeUndefined();
    expect((b.stderr ?? []).some((l) => l.startsWith("[Error]: "))).toBe(true);
  });

  // case: SWHJ9-C-1477@v1
  test("[SWHJ9-C-1477] starting the generic access looks up the SQL URL and database name and loads statements with a validating namespace-aware parser", async ({ request }) => {
    const b = await run(request, "sql.start", { settings: { TRACE: true } });
    expect(b.error).toBeUndefined();
    expect(b.result).toMatchObject({ validating: true, namespaceAware: true });
    expect(b.result.sqlUrl).toBeTruthy();
    expect(b.result.databaseName).toBeTruthy();
    expect((b.stdout ?? []).join("\n")).toContain("DAO SQL statements used: ");
    const f = await run(request, "sql.start", { inject: { fail: "io", message: "no file" } });
    expect(f.errorType).toBe("CatalogSystemException");
    expect(f.error).toContain("no file");
    expect((f.stderr ?? []).join("\n")).toContain("no file");
  });

  // case: SWHJ9-C-1716@v1
  test("[SWHJ9-C-1716] statements load from a named file for the database, a load failure prints the stack trace and raises a catalog system error", async ({ request }) => {
    const ok = await run(request, "sql.loadFile", { fileName: "CatalogDAOSQL.xml", database: "cloudscape", settings: { TRACE: true } });
    expect(ok.error).toBeUndefined();
    expect(ok.result.loaded).toBe(true);
    expect(ok.result.database).toBe("cloudscape");
    const f = await run(request, "sql.loadFile", { fileName: "missing.xml", database: "cloudscape", inject: { fail: "io", message: "cannot read" } });
    expect(f.errorType).toBe("CatalogSystemException");
    const err = (f.stderr ?? []).join("\n");
    expect(err).toContain("cannot read");
    // a printed stack trace: the exception line followed by at least one "at <frame>" line
    expect(err).toMatch(/\n\s+at\s+\S+/);
  });

  // case: SWHJ9-C-1462@v1
  test("[SWHJ9-C-1462] the DAO class is looked up and instantiated, with the stated messages on naming and other failures", async ({ request }) => {
    expect((await res(request, "catalog.dao.get", {})).className).toBeTruthy();
    const n = await failure(request, "catalog.dao.get", { inject: { fail: "naming", message: "gone" } });
    expect(n.errorType).toBe("CatalogSystemException");
    expect(n.error).toBe("CatalogDAOFactory.getDAO: NamingException while getting DAO type : \ngone");
    const o = await failure(request, "catalog.dao.get", { inject: { fail: "class", message: "bad class" } });
    expect(o.error).toBe("CatalogDAOFactory.getDAO: Exception while getting DAO type : \nbad class");
  });
});

test.describe("catalog-browsing: model classes", () => {
  // case: SWHJ9-C-1445@v1
  test("[SWHJ9-C-1445] a category holds its id, name and description, all null when constructed without arguments", async ({ request }) => {
    expect(await res(request, "Category.new", { id: "DOGS", name: "Dogs", description: "d" })).toMatchObject({ id: "DOGS", name: "Dogs", description: "d" });
    expect(await res(request, "Category.new", {})).toEqual({ id: null, name: null, description: null });
  });

  // case: SWHJ9-C-1446@v1
  test("[SWHJ9-C-1446] an item description defaults to none but the constructor always overwrites it, even with null", async ({ request }) => {
    expect((await res(request, "Item.defaults", {})).description).toBe("none");
    expect((await res(request, "Item.new", { description: "Nice" })).description).toBe("Nice");
    expect((await res(request, "Item.new", { description: null })).description).toBeNull();
  });

  // case: SWHJ9-C-1447@v1
  test("[SWHJ9-C-1447] an attribute is returned by index 1 to 5 and attribute 1 for any other index", async ({ request }) => {
    const attrs = ["a1", "a2", "a3", "a4", "a5"];
    for (let i = 1; i <= 5; i++) expect(await res(request, "Item.getAttribute", { attrs, index: i })).toBe(`a${i}`);
    expect(await res(request, "Item.getAttribute", { attrs, index: 0 })).toBe("a1");
    expect(await res(request, "Item.getAttribute", { attrs, index: 6 })).toBe("a1");
  });

  // case: SWHJ9-C-1448@v1
  test("[SWHJ9-C-1448] an attribute requested without an index is attribute 1", async ({ request }) => {
    expect(await res(request, "Item.getAttribute", { attrs: ["first", "b", "c", "d", "e"] })).toBe("first");
  });

  // case: SWHJ9-C-1710@v1
  test("[SWHJ9-C-1710] the list cost is the stored list price and prices are neither validated nor rounded", async ({ request }) => {
    const c = await res(request, "Item.costs", { listPrice: 10.005, unitCost: -3.125 });
    expect(c.listCost).toBe(10.005);
    expect(c.unitCost).toBe(-3.125);
  });

  // case: SWHJ9-C-1449@v1
  test("[SWHJ9-C-1449] a page keeps its own copy of the list and the hasNext flag, and a null list fails with a NullPointerException", async ({ request }) => {
    const p = await res(request, "Page.new", { list: ["a", "b"], hasNext: true, mutate: true });
    expect(p.list).toEqual(["a", "b"]);
    expect(p.hasNext).toBe(true);
    expect((await failure(request, "Page.new", { list: null, hasNext: false })).errorType).toBe("NullPointerException");
  });

  // case: SWHJ9-C-1450@v1
  test("[SWHJ9-C-1450] the previous start is start minus the current page's item count, never below 0", async ({ request }) => {
    expect(await res(request, "Page.previousStart", { start: 5, list: ["a", "b"] })).toBe(3);
    expect(await res(request, "Page.previousStart", { start: 1, list: ["a", "b"] })).toBe(0);
    expect(await res(request, "Page.previousStart", { start: 4, list: ["only"] })).toBe(3);
  });

  // case: SWHJ9-C-1544@v1
  test("[SWHJ9-C-1544] the shared empty page has an empty list, start 0 and no next page", async ({ request }) => {
    expect(await res(request, "Page.empty", {})).toMatchObject({ list: [], start: 0, hasNext: false });
  });

  // case: SWHJ9-C-1545@v1
  test("[SWHJ9-C-1545] a previous page is available only when start is greater than 0", async ({ request }) => {
    expect(await res(request, "Page.hasPrevious", { start: 0, list: [] })).toBe(false);
    expect(await res(request, "Page.hasPrevious", { start: 2, list: ["a"] })).toBe(true);
  });

  // case: SWHJ9-C-1546@v1
  test("[SWHJ9-C-1546] the next start is start plus the number of items on the page", async ({ request }) => {
    expect(await res(request, "Page.nextStart", { start: 2, list: ["a", "b"] })).toBe(4);
  });

  // case: SWHJ9-C-1547@v1
  test("[SWHJ9-C-1547] the page size is the number of items in the page", async ({ request }) => {
    expect(await res(request, "Page.size", { start: 0, list: ["a", "b", "c"] })).toBe(3);
    expect(await res(request, "Page.size", { start: 0, list: [] })).toBe(0);
  });
});

test.describe("catalog-browsing: web-tier helper", () => {
  // case: SWHJ9-C-1494@v1
  test("[SWHJ9-C-1494] helper locale parsing gives null, the JVM default, null without underscore, language and country, and fails on two underscores", async ({ request }) => {
    expect(await res(request, "helper.parseLocale", { value: null })).toBeNull();
    const def = await res(request, "jvm.defaultLocale", {});
    expect(await res(request, "helper.parseLocale", { value: "DEFAULT" })).toEqual(def);
    expect(await res(request, "helper.parseLocale", { value: "abc" })).toBeNull();
    expect(await res(request, "helper.parseLocale", { value: "en_US" })).toEqual({ language: "en", country: "US" });
    expect((await failure(request, "helper.parseLocale", { value: "a_b_c" })).errorType).toBe("NullPointerException");
    expect((await res(request, "helper.setLocale", { value: "abc" })).locale).toBeNull();
  });

  // case: SWHJ9-C-1495@v1
  test("[SWHJ9-C-1495] a new helper has empty query, category, product and item ids, start 0, count 2 and no locale", async ({ request }) => {
    expect(await res(request, "helper.defaults", {})).toEqual({ searchQuery: "", categoryId: "", productId: "", itemId: "", start: 0, count: 2, locale: null });
  });

  // case: SWHJ9-C-1679@v1
  test("[SWHJ9-C-1679] setting a locale string converts it with the locale parser", async ({ request }) => {
    const l = await res(request, "helper.setLocale", { value: "ja_JP" });
    expect(l.locale).toEqual({ language: "ja", country: "JP" });
  });

  // case: SWHJ9-C-1680@v1
  test("[SWHJ9-C-1680] setting the count parses an integer and a null or non-numeric string raises an unchecked exception", async ({ request }) => {
    expect((await res(request, "helper.setCount", { value: "5" })).count).toBe(5);
    for (const v of [null, "abc"]) expect((await failure(request, "helper.setCount", { value: v })).errorType, String(v)).toMatch(/Exception$/);
  });

  // case: SWHJ9-C-1681@v1
  test("[SWHJ9-C-1681] setting the start parses an integer, resets to 0 on null and fails on a non-numeric string", async ({ request }) => {
    expect((await res(request, "helper.setStart", { value: "4" })).start).toBe(4);
    expect((await res(request, "helper.setStart", { value: null })).start).toBe(0);
    expect((await failure(request, "helper.setStart", { value: "abc" })).errorType).toMatch(/Exception$/);
  });

  // case: SWHJ9-C-1682@v1
  test("[SWHJ9-C-1682] a search goes through the lazily created DAO in fast-lane mode and through the catalog bean otherwise", async ({ request }) => {
    await ensure(request);
    const fast = await res(request, "helper.search", { mode: "fast-lane", locale: "en_US", query: "bulldog", start: 0, count: 2 });
    expect(fast).toMatchObject({ path: "dao", daoCreatedLazily: true });
    expect(fast.page.list).toHaveLength(2);
    const ejb = await res(request, "helper.search", { mode: "ejb", locale: "en_US", query: "bulldog", start: 0, count: 2 });
    expect(ejb.path).toBe("ejb");
    expect(ejb.page.list).toHaveLength(2);
  });

  // case: SWHJ9-C-1683@v1
  test("[SWHJ9-C-1683] categories come from the DAO in fast-lane mode and from the bean otherwise, the no-argument form using the helper's values", async ({ request }) => {
    await ensure(request);
    expect(await res(request, "helper.categories", { mode: "fast-lane", locale: "en_US", start: 0, count: 5 })).toMatchObject({ path: "dao" });
    const ejb = await res(request, "helper.categories", { mode: "ejb", useHelperValues: true, helper: { locale: "en_US", start: 1, count: 2 } });
    expect(ejb.path).toBe("ejb");
    expect(ejb.page.list.map((c: { name: string }) => c.name)).toEqual(["Cats", "Dogs"]);
  });

  // case: SWHJ9-C-1684@v1
  test("[SWHJ9-C-1684] products come from the DAO in fast-lane mode and from the bean otherwise, the no-argument form using the helper's category", async ({ request }) => {
    await ensure(request);
    expect(await res(request, "helper.products", { mode: "fast-lane", locale: "en_US", catid: "DOGS", start: 0, count: 2 })).toMatchObject({ path: "dao" });
    const ejb = await res(request, "helper.products", { mode: "ejb", useHelperValues: true, helper: { locale: "en_US", categoryId: "DOGS", start: 0, count: 2 } });
    expect(ejb.path).toBe("ejb");
    expect(ejb.page.list.map((p: { name: string }) => p.name)).toEqual(["Bulldog", "Dalmation"]);
  });

  // case: SWHJ9-C-1685@v1
  test("[SWHJ9-C-1685] items come from the DAO in fast-lane mode and from the bean otherwise, the no-argument form using the helper's product", async ({ request }) => {
    await ensure(request);
    expect(await res(request, "helper.items", { mode: "fast-lane", locale: "en_US", productId: "K9-BD-01", start: 0, count: 2 })).toMatchObject({ path: "dao" });
    const ejb = await res(request, "helper.items", { mode: "ejb", useHelperValues: true, helper: { locale: "en_US", productId: "K9-BD-01", start: 0, count: 5 } });
    expect(ejb.path).toBe("ejb");
    expect(ejb.page.list).toHaveLength(3);
  });

  // case: SWHJ9-C-1686@v1
  test("[SWHJ9-C-1686] a single item comes from the DAO in fast-lane mode and from the bean otherwise, by helper values, a Locale or a locale string", async ({ request }) => {
    await ensure(request);
    expect(await res(request, "helper.item", { mode: "fast-lane", locale: "en_US", itemId: "EST-6" })).toMatchObject({ path: "dao" });
    for (const form of ["helper-values", "locale-object", "locale-string"]) {
      const r = await res(request, "helper.item", { mode: "ejb", form, locale: "en_US", itemId: "EST-6", helper: { locale: "en_US", itemId: "EST-6" } });
      expect(r.path, form).toBe("ejb");
      expect(r.item.name, form).toBe("Bulldog");
    }
  });
});

test.describe("catalog-browsing: catalog SQL tool and bean", () => {
  // case: SWHJ9-C-1678@v1
  test("[SWHJ9-C-1678] the catalog SQL tool builds the access from the file and database arguments, prints every statement with sample values and exits 0", async ({ request }) => {
    const r = await res(request, "tool.catalogSql", { args: ["CatalogDAOSQL.xml", "cloudscape"] });
    expect(r.exitCode).toBe(0);
    expect(r.built).toEqual({ file: "CatalogDAOSQL.xml", database: "cloudscape" });
    const out = (r.stdout as string[]).join("\n");
    for (const s of ["FR_fr", "Chien", "Caniche", "Medor", "Chat", "Poisson"]) expect(out).toContain(s);
  });

  // case: SWHJ9-C-1692@v1
  test("[SWHJ9-C-1692] the SQL tool binds each search keyword twice, exits 2 on errors or too few arguments and 1 with usage on too many", async ({ request }) => {
    const ok = await res(request, "tool.catalogSql", { args: ["f.xml", "db"] });
    expect(ok.searchParams).toEqual(["FR_fr", "Chien", "Chien", "Chat", "Chat", "Poisson", "Poisson"]);
    const many = await res(request, "tool.catalogSql", { args: ["a", "b", "c"] });
    expect(many.exitCode).toBe(1);
    expect((many.stderr as string[]).join("\n")).toContain("[file-name] [databas-type]");
    expect((many.stderr as string[]).join("\n")).toContain("Usage: ");
    for (const args of [[], ["only"]]) {
      const few = await res(request, "tool.catalogSql", { args });
      expect(few.exitCode, JSON.stringify(args)).toBe(2);
      expect((few.stderr as string[]).join("\n")).not.toContain("Usage: ");
    }
    const bad = await res(request, "tool.catalogSql", { args: ["f.xml", "db"], inject: { fail: "sql", message: "boom" } });
    expect(bad.exitCode).toBe(2);
    expect((bad.stderr as string[]).join("\n")).toContain("boom");
  });

  // case: SWHJ9-C-1711@v1
  test("[SWHJ9-C-1711] retrieving one item runs in a transaction and the other methods declare none", async ({ request }) => {
    const d = await desc(request, "catalog-methods");
    expect(TXSET).toContain(d.methods.getItem.transaction);
    const seven = ["getItem", "searchItems", "getProduct", "getProducts", "getCategory", "getItems", "getCategories"];
    for (const m of Object.keys(d.methods).filter((n) => !seven.includes(n))) expect(d.methods[m].transaction ?? null, m).toBeNull();
  });

  // case: SWHJ9-C-1549@v1
  test("[SWHJ9-C-1549] every catalog method is open to any caller without a role", async ({ request }) => {
    const d = await desc(request, "catalog-methods");
    const names = Object.keys(d.methods);
    expect(names.length).toBeGreaterThan(0);
    for (const n of names) {
      expect(d.methods[n].unchecked ?? false, `${n} unchecked`).toBe(true);
      expect(d.methods[n].roles ?? [], `${n} roles`).toEqual([]);
    }
    await ensure(request);
    const anon = await run(request, "catalog.getCategory", { locale: "en_US", catid: "DOGS" });
    expect(anon.error).toBeUndefined();
  });
});
