import { expect, test } from "@playwright/test";
import { failure, res, run, tld } from "./harness";

// Written from the approved cases of catalog-browsing (framework tags, banner helper, locale and
// number helpers); each test cites its case above it. Operations (POST /api/catalog/ops/{name}):
//   tag.cache { scope, body, duration, cached?, repeat? } -> { printed, stored, evaluations }
//   tag.checked { body, parent? } -> { checked }; tag.checkbox { name, value, checked }; tag.select
//   { options: [{ value, text }], selected, editable, name, size } -> { html }; tag.select.options;
//   tag.link { options, selected, name, size, editable } -> { state } after the end tag
//   tag.insert.start / .lookup / .sequence / .end, Banner.new / Banner.setCategory / Banner.forCategory,
//   entityCatalog.load, locale.parse / locale.parseTrace / locale.fromString, text.encode,
//   keywords.split, format.number / format.currency (locale in en_US), jvm.defaultLocale.
// A locale is { language, country } or null.

const stderr = (b: { stderr?: string[] }) => (b.stderr ?? []).join("\n");

test.describe("catalog-browsing: cache tag", () => {
  // case: SWHJ9-C-1414@v1
  test("[SWHJ9-C-1414] a new cache entry is stored for known scopes, printed always, and cached content replaces the body", async ({ request }) => {
    for (const scope of ["context", "session", "request", "page"]) {
      const r = await res(request, "tag.cache", { scope, body: "BODY", duration: 300000 });
      expect(r.printed, scope).toBe("BODY");
      expect(r.stored, scope).toMatchObject({ scope, content: "BODY", duration: 300000 });
    }
    const other = await res(request, "tag.cache", { scope: "nowhere", body: "BODY", duration: 5, repeat: 2 });
    expect(other.printed).toBe("BODY");
    expect(other.stored).toBeNull();
    expect(other.evaluations).toBe(2);
    const hit = await res(request, "tag.cache", { scope: "context", body: "BODY", duration: 5, cached: "OLD" });
    expect(hit.printed).toBe("OLD");
    expect(hit.evaluations).toBe(0);
    const w1 = await run(request, "tag.cache", { scope: "context", body: "BODY", duration: 5, inject: { fail: "io" } });
    expect(w1.error).toBeUndefined();
    expect(stderr(w1)).toContain("ChacheTag: Problems with writing...");
    const w2 = await run(request, "tag.cache", { scope: "context", body: "BODY", duration: 5, cached: "OLD", inject: { fail: "io" } });
    expect(w2.error).toBeUndefined();
    expect(stderr(w2)).toContain("CacheTag: Problems with writing...");
  });
});

test.describe("catalog-browsing: banner helper", () => {
  // case: SWHJ9-C-1415@v1
  test("[SWHJ9-C-1415] the category id is lower-cased when set, the banner matches case-insensitively and null fails", async ({ request }) => {
    for (const v of ["Dogs", "DOGS"]) {
      const r = await res(request, "Banner.setCategory", { value: v });
      expect(r.categoryId).toBe("dogs");
      expect(r.banner).toBe("banner_dogs.gif");
    }
    expect((await failure(request, "Banner.setCategory", { value: null })).errorType).toBe("NullPointerException");
  });

  // case: SWHJ9-C-1416@v1
  test("[SWHJ9-C-1416] a new banner helper has an empty category id and shows banner_dogs.gif", async ({ request }) => {
    expect(await res(request, "Banner.new", {})).toMatchObject({ categoryId: "", banner: "banner_dogs.gif" });
  });

  // case: SWHJ9-C-1519@v1
  test("[SWHJ9-C-1519] each pet category has its own banner image", async ({ request }) => {
    const want: Record<string, string> = { dogs: "banner_dogs.gif", cats: "banner_cats.gif", reptiles: "banner_reptiles.gif", birds: "banner_birds.gif", fish: "banner_fish.gif" };
    for (const [c, b] of Object.entries(want)) expect((await res(request, "Banner.forCategory", { value: c })).banner, c).toBe(b);
  });

  // case: SWHJ9-C-1520@v1
  test("[SWHJ9-C-1520] an unknown or empty category shows the dogs banner", async ({ request }) => {
    for (const c of ["unicorns", ""]) expect((await res(request, "Banner.forCategory", { value: c })).banner, c).toBe("banner_dogs.gif");
  });
});

test.describe("catalog-browsing: locale, number and text helpers", () => {
  // case: SWHJ9-C-1451@v1
  test("[SWHJ9-C-1451] the entity catalog loads once, rewrites values against the request URL, writes the Entity Catalog header and propagates load failures", async ({ request }) => {
    const props = { a: "/x", b: "//y", c: "z" };
    const first = await res(request, "entityCatalog.load", { cache: null, requestUrl: "http://shop.example:8080/petstore/entity.do", contextPath: "/petstore", properties: props });
    expect(first.header).toBe("Entity Catalog");
    expect(first.source).toBe("/schemas/EntityCatalog.properties");
    expect(first.properties.a.startsWith("http://shop.example:8080")).toBe(true);
    expect(first.properties.a.endsWith("/x")).toBe(true);
    expect(first.properties.b).toBe("http://shop.example:8080/y");
    expect(first.properties.c.startsWith("/petstore")).toBe(true);
    expect(first.properties.c.endsWith("z")).toBe(true);
    const second = await res(request, "entityCatalog.load", { cache: first.properties, requestUrl: "http://other.example/petstore/entity.do", contextPath: "/petstore", properties: props });
    expect(second.properties).toEqual(first.properties);
    expect((await failure(request, "entityCatalog.load", { cache: null, requestUrl: "http://shop.example/petstore/e.do", contextPath: "/petstore", inject: { fail: "io" } })).errorType).toBe("IOException");
  });

  // case: SWHJ9-C-1453@v1
  test("[SWHJ9-C-1453] locale strings parse as language_country, default gives the JVM locale, no underscore gives nothing, two underscores fail", async ({ request }) => {
    expect(await res(request, "locale.parse", { value: null })).toBeNull();
    expect(await res(request, "locale.parse", { value: "default" })).toEqual(await res(request, "jvm.defaultLocale", {}));
    expect(await res(request, "locale.parse", { value: "DeFaUlT" })).toEqual(await res(request, "jvm.defaultLocale", {}));
    expect(await res(request, "locale.parse", { value: "en" })).toBeNull();
    expect(await res(request, "locale.parse", { value: "en_US" })).toEqual({ language: "en", country: "US" });
    expect(await res(request, "locale.parse", { value: "en_" })).toEqual({ language: "en", country: "" });
    expect((await failure(request, "locale.parse", { value: "a_b_c" })).errorType).toBe("NullPointerException");
  });

  // case: SWHJ9-C-1454@v1
  test("[SWHJ9-C-1454] with two underscores the second one is searched into the country index and no variant is parsed", async ({ request }) => {
    const t = await run(request, "locale.parseTrace", { value: "a_b_c" });
    expect(t.errorType).toBe("NullPointerException");
    expect(t.trace).toMatchObject({ countryIndex: 3, variantIndex: -1 });
  });

  // case: SWHJ9-C-1456@v1
  test("[SWHJ9-C-1456] one underscore gives language and country, a trailing underscore an empty country and two underscores a NullPointerException", async ({ request }) => {
    expect(await res(request, "locale.parse", { value: "ja_JP" })).toEqual({ language: "ja", country: "JP" });
    expect(await res(request, "locale.parse", { value: "ja_" })).toEqual({ language: "ja", country: "" });
    const f = await failure(request, "locale.parse", { value: "x_y_z" });
    expect(f.errorType).toBe("NullPointerException");
    expect(f.result ?? null).toBeNull();
  });

  // case: SWHJ9-C-1654@v1
  test("[SWHJ9-C-1654] a locale from a string is null for null, the JVM default for default and null without underscore", async ({ request }) => {
    expect(await res(request, "locale.fromString", { value: null })).toBeNull();
    expect(await res(request, "locale.fromString", { value: "Default" })).toEqual(await res(request, "jvm.defaultLocale", {}));
    expect(await res(request, "locale.fromString", { value: "english" })).toBeNull();
    expect(await res(request, "locale.fromString", { value: "en_US" })).toEqual({ language: "en", country: "US" });
  });

  // case: SWHJ9-C-1403@v1
  test("[SWHJ9-C-1403] a currency amount shows exactly the requested number of fraction digits", async ({ request }) => {
    expect(await res(request, "format.currency", { value: 10, precision: 2, locale: "en_US" })).toMatch(/^\$10\.00$/);
    expect(await res(request, "format.currency", { value: 10, precision: 0, locale: "en_US" })).toMatch(/^\$10$/);
  });

  // case: SWHJ9-C-1651@v1
  test("[SWHJ9-C-1651] a number shows exactly the requested number of fraction digits", async ({ request }) => {
    expect(await res(request, "format.number", { value: 10, precision: 2, locale: "en_US" })).toBe("10.00");
    expect(await res(request, "format.number", { value: 10.126, precision: 1, locale: "en_US" })).toBe("10.1");
  });

  // case: SWHJ9-C-1455@v1
  test("[SWHJ9-C-1455] a number pattern overrides precision and separator settings and cast failures propagate", async ({ request }) => {
    expect(await res(request, "format.number", { value: 1234.56, pattern: "#,##0.0", precision: 3, alwaysShowSeparator: true, locale: "en_US" })).toBe("1,234.6");
    expect(await res(request, "format.number", { value: 1234.56, pattern: "#", alwaysShowSeparator: true, locale: "en_US" })).toBe("1235");
    expect((await failure(request, "format.number", { value: 1, pattern: "#", locale: "en_US", inject: { fail: "cast" } })).errorType).toBe("ClassCastException");
  });

  // case: SWHJ9-C-1712@v1
  test("[SWHJ9-C-1712] a currency pattern decides fraction digits and separator display, and a non-decimal format propagates its failure", async ({ request }) => {
    expect(await res(request, "format.currency", { value: 1234.56, pattern: "#,##0.0", precision: 3, alwaysShowSeparator: true, locale: "en_US" })).toBe("1,234.6");
    const f = await failure(request, "format.currency", { value: 1, pattern: "#", locale: "en_US", inject: { fail: "cast" } });
    expect(["ClassCastException", "IllegalArgumentException"]).toContain(f.errorType);
  });

  // case: SWHJ9-C-1650@v1
  test("[SWHJ9-C-1650] text is trimmed, its low bytes decoded as JISAutoDetect, null stays null and an unsupported encoding gives null", async ({ request }) => {
    expect(await res(request, "text.encode", { value: null })).toBeNull();
    expect(await res(request, "text.encode", { value: " abc " })).toBe("abc");
    expect(await res(request, "text.encode", { value: "\u0093ú\u0096{" })).toBe("日本");
    const u = await run(request, "text.encode", { value: "abc", inject: { fail: "encoding" } });
    expect(u.error).toBeUndefined();
    expect(u.result).toBeNull();
  });

  // case: SWHJ9-C-1652@v1
  test("[SWHJ9-C-1652] keywords are split with the default locale rules keeping only non-blank segments, null on null or failure with a log", async ({ request }) => {
    expect(await res(request, "keywords.split", { value: "big dog" })).toEqual(["big", "dog"]);
    expect(await res(request, "keywords.split", { value: null })).toBeNull();
    const f = await run(request, "keywords.split", { value: "x", inject: { fail: "parse" } });
    expect(f.result).toBeNull();
    expect([...(f.stderr ?? []), ...(f.stdout ?? [])].join("\n")).toContain("Error while parsing search string");
  });

  // case: SWHJ9-C-1653@v1
  test("[SWHJ9-C-1653] keywords are split with the given locale's word rules, null on null or failure", async ({ request }) => {
    expect(await res(request, "keywords.split", { value: "big  dog", locale: "en_US" })).toEqual(["big", "dog"]);
    const ja = await res(request, "keywords.split", { value: "犬 猫", locale: "ja_JP" });
    expect(ja).toContain("犬");
    expect(ja).toContain("猫");
    expect(ja.every((w: string) => w.trim() !== "")).toBe(true);
    expect(await res(request, "keywords.split", { value: null, locale: "ja_JP" })).toBeNull();
    const f = await run(request, "keywords.split", { value: "x", locale: "en_US", inject: { fail: "parse" } });
    expect(f.result).toBeNull();
    expect([...(f.stderr ?? []), ...(f.stdout ?? [])].join("\n")).toContain("Error while parsing search string");
  });
});

test.describe("catalog-browsing: tags", () => {
  // case: SWHJ9-C-1452@v1
  test("[SWHJ9-C-1452] the parse tag takes XML from the xml attribute (runtime expression allowed) or its body and declares no source attribute", async ({ request }) => {
    const d = await tld(request, "waf", "parse");
    expect(d.name).toBe("parse");
    expect(d.attributes.xml).toBeDefined();
    expect(d.attributes.xml.rtexprvalue).toBe(true);
    expect(d.attributes.source).toBeUndefined();
    expect((d.bodyContent ?? "").toLowerCase()).toBe("jsp");
    expect(d.description ?? "").toMatch(/source/i);
  });

  // case: SWHJ9-C-1457@v1
  test("[SWHJ9-C-1457] the checked tag marks the parent checkbox checked unless its trimmed lowercase body is true or null", async ({ request }) => {
    expect((await res(request, "tag.checked", { body: "false", parent: true })).checked).toBe(true);
    expect((await res(request, "tag.checked", { body: "anything", parent: true })).checked).toBe(true);
    expect((await res(request, "tag.checked", { body: " TRUE ", parent: true })).checked).toBe(false);
    expect((await res(request, "tag.checked", { body: "true", parent: true })).checked).toBe(false);
    expect((await res(request, "tag.checked", { body: null, parent: true })).checked).toBe(false);
    expect((await failure(request, "tag.checked", { body: "false", parent: false })).errorType).toBe("NullPointerException");
  });

  // case: SWHJ9-C-1458@v1
  test("[SWHJ9-C-1458] the insert tag flushes page output first, ignores a flush failure, skips the body and reports a screen-extraction failure", async ({ request }) => {
    const ok = await res(request, "tag.insert.start", {});
    expect(ok).toMatchObject({ flushed: true, bodySkipped: true });
    const f = await run(request, "tag.insert.start", { inject: { fail: "flush" } });
    expect(f.error).toBeUndefined();
    expect(f.result.bodySkipped).toBe(true);
    const npe = await failure(request, "tag.insert.start", { inject: { fail: "screen-npe", message: "npe!" } });
    expect(npe.error).toContain("Error extracting Screen from session: ");
    expect(npe.error).toContain("NullPointerException");
    const none = await run(request, "tag.insert.start", { screen: null });
    expect(none.error).toBeUndefined();
  });

  // case: SWHJ9-C-1459@v1
  test("[SWHJ9-C-1459] the insert tag looks up the named parameter, logs a missing screen or name and keeps stale values on a reused instance", async ({ request }) => {
    const screen = { params: { body: { direct: true, value: "hello" } } };
    const r = await res(request, "tag.insert.lookup", { screen, name: "body" });
    expect(r).toMatchObject({ found: true, direct: true });
    const miss = await res(request, "tag.insert.lookup", { screen, name: "absent" });
    expect(miss.parameter).toBeNull();
    const n = await run(request, "tag.insert.lookup", { screen: null, name: "body" });
    expect(stderr(n)).toContain("InsertTag: screenManager is null");
    const reuse = await res(request, "tag.insert.sequence", { calls: [{ screen, name: "body" }, { screen: null, name: "body" }] });
    expect(reuse.last).toMatchObject({ direct: true });
    expect(reuse.last.parameter).toMatchObject({ value: "hello" });
  });

  // case: SWHJ9-C-1460@v1
  test("[SWHJ9-C-1460] at the end of the insert tag a direct value is printed, a non-direct one is included by path and a null one prints nothing", async ({ request }) => {
    expect(await res(request, "tag.insert.end", { parameter: { direct: true, value: "<b>x</b>" } })).toMatchObject({ printed: "<b>x</b>" });
    expect(await res(request, "tag.insert.end", { parameter: { direct: false, value: "/banner.jsp" } })).toMatchObject({ included: "/banner.jsp" });
    const none = await res(request, "tag.insert.end", { parameter: { direct: false, value: null } });
    expect(none.printed ?? "").toBe("");
    expect(none.included ?? null).toBeNull();
  });

  // case: SWHJ9-C-1461@v1
  test("[SWHJ9-C-1461] a failure at the end of the insert tag is logged with its prefix and the page continues", async ({ request }) => {
    const b = await run(request, "tag.insert.end", { parameter: { direct: true, value: "x" }, inject: { fail: "io", message: "disk" } });
    expect(b.error).toBeUndefined();
    expect(stderr(b)).toContain("InsertTag:doEndTag caught: ");
    expect(b.result.continued).toBe(true);
  });

  // case: SWHJ9-C-1516@v1
  test("[SWHJ9-C-1516] the checkbox tag writes an input with optional name and value and a checked attribute only when checked is false", async ({ request }) => {
    const base = await res(request, "tag.checkbox", { name: "n", value: "v" });
    expect(base.html).toBe('<input type="checkbox" name="n" value="v">');
    expect((await res(request, "tag.checkbox", {})).html).toBe('<input type="checkbox">');
    expect((await res(request, "tag.checkbox", { name: "n", checked: false })).html).toBe('<input type="checkbox" name="n" checked>');
  });

  // case: SWHJ9-C-1517@v1
  test("[SWHJ9-C-1517] select options are stored by value in sorted order and a repeated value overwrites the earlier option", async ({ request }) => {
    const r = await res(request, "tag.select.options", { options: [{ value: "b", text: "B" }, { value: "a", text: "A" }, { value: "b", text: "B2" }] });
    expect(r.options).toEqual([{ value: "a", text: "A" }, { value: "b", text: "B2" }]);
  });

  // case: SWHJ9-C-1518@v1
  test("[SWHJ9-C-1518] an editable select renders options with the selected one marked, a read-only one shows only the selected text and a missing match fails", async ({ request }) => {
    const options = [{ value: "a", text: "A" }, { value: "b", text: "B" }];
    const e0 = await res(request, "tag.select", { options, selected: "b", editable: true, name: "s", size: 0 });
    expect(e0.html).toContain("<select ");
    expect(e0.html).toContain('name="s"');
    expect(e0.html).not.toContain(" size=");
    expect(e0.html).toContain('<option value="b" selected>B</option>');
    expect(e0.html).toContain('<option value="a">A</option>');
    expect(e0.html.endsWith("</select>")).toBe(true);
    const e4 = await res(request, "tag.select", { options, selected: "a", editable: true, name: "s", size: 4 });
    expect(e4.html).toContain(' size="4"');
    const ro = await res(request, "tag.select", { options, selected: "b", editable: false, name: "s" });
    expect(ro.html).toBe("B");
    expect((await failure(request, "tag.select", { options, selected: "zzz", editable: false, name: "s" })).errorType).toBe("NullPointerException");
  });

  // case: SWHJ9-C-1694@v1
  test("[SWHJ9-C-1694] a link tag write failure reports a LinkTag-prefixed message, resets its state and writes options unescaped", async ({ request }) => {
    const f = await failure(request, "tag.link", { options: [{ value: "v", text: "t" }], selected: "v", name: "n", inject: { fail: "io", message: "pipe" } });
    expect(f.error?.startsWith("LinkTag: ")).toBe(true);
    expect(f.error?.startsWith("SelectTag: ")).toBe(false);
    const ok = await res(request, "tag.link", { options: [{ value: "<v>", text: "<b>t</b>" }], selected: "<v>", name: "n", size: 3, editable: false });
    expect(ok.html).toContain("<b>t</b>");
    expect(ok.html).toContain("<v>");
    expect(ok.state).toEqual({ options: [], selected: null, size: 0, name: null, editable: true });
  });
});
