import { expect, test } from "@playwright/test";
import { run, res, failure, desc, put, rows, get, del, roundTrip, expectAttr, uid } from "./harness";

// Written from the approved cases of data-model; each test cites its case above it.

test.describe("data-model: descriptors", () => {
  // case: SWHJ9-C-1793@v1
  test("[SWHJ9-C-1793] Address is container-managed, local-only, not reentrant", async ({ request }) => {
  const b = (await desc(request, "beans")).Address;
  expect(b).toMatchObject({ persistence: "Container", reentrant: false, localOnly: true, runAs: "caller" });
  });

  // case: SWHJ9-C-1794@v1
  test("[SWHJ9-C-1794] No role needed for address operations", async ({ request }) => {
  const s = await desc(request, "security");
  expect(s.unchecked).toContain("Address");
  expect(s.rolesRequired?.Address ?? []).toEqual([]);
  const a6 = { streetName1: "1", streetName2: "2", city: "c", state: "s", zipCode: "z", country: "us" };
  expect(await res(request, "address.create", {})).toBeTruthy();
  expect(await res(request, "address.create", a6)).toMatchObject(a6);
  expect(await res(request, "address.createFromData", a6)).toMatchObject(a6);
  const a = await put(request, "address", a6);
  expect(await res(request, "address.findByPrimaryKey", { id: a.id })).toMatchObject(a6);
  });

  // case: SWHJ9-C-1795@v1
  test("[SWHJ9-C-1795] Fourteen Address operations are transactional", async ({ request }) => {
  const t = (await desc(request, "transactions")).Address ?? {};
  const declared = Object.keys(t);
  expect(declared).toHaveLength(14);
  for (const m of declared) expect(["Required", "RequiresNew", "Mandatory"], m).toContain(t[m]);
  });

  // case: SWHJ9-C-1796@v1
  test("[SWHJ9-C-1796] ContactInfo removal is transactional, others undeclared", async ({ request }) => {
  const t = await desc(request, "transactions");
  expect(["Required", "RequiresNew", "Mandatory"]).toContain(t.ContactInfo?.remove);
  expect(Object.keys(t.ContactInfo ?? {}).filter((m) => m !== "remove"), "no other ContactInfo operation declares a transaction").toEqual([]);
  });

  // case: SWHJ9-C-1797@v1
  test("[SWHJ9-C-1797] Customer keyed by user id, runs as caller", async ({ request }) => {
  const b = (await desc(request, "beans")).Customer;
  expect(b).toMatchObject({ persistence: "Container", primaryKey: "userId" });
  for (const n of ["Customer", "Profile", "Account", "ContactInfo", "Address", "CreditCard"]) expect((await desc(request, "beans"))[n].runAs, n).toBe("caller");
  });

  // case: SWHJ9-C-1798@v1
  test("[SWHJ9-C-1798] Profile stores preferences", async ({ request }) => {
  await roundTrip(request, "profile", {"language":"en_US","myList":true,"favoriteCategory":"REPTILES","banner":false});
  });

  // case: SWHJ9-C-1799@v1
  test("[SWHJ9-C-1799] Encoding filter without setting gets empty encoding", async ({ request }) => {
  expect(await res(request, "encodingFilter.init", {})).toMatchObject({ encoding: "" });
  });

  // case: SWHJ9-C-1800@v1
  test("[SWHJ9-C-1800] ContactInfo holds five fields", async ({ request }) => {
  const a = await put(request, "address", { city: "Oslo" });
  await roundTrip(request, "contact_info", { telephone: "555", familyName: "Lee", email: "a@b.c", givenName: "Ann", addressId: a.id });
  });

  // case: SWHJ9-C-1801@v1
  test("[SWHJ9-C-1801] Order owns one contact; delete cascades to address", async ({ request }) => {
  const a = await put(request, "address", { city: "Oslo" });
  const c = await put(request, "contact_info", { familyName: "L", addressId: a.id });
  const o = await put(request, "purchase_order", { poId: uid("PO"), userId: "u1", contactInfoId: c.id });
  expect(await del(request, "purchase_order", o.id)).toBe(true);
  expect(await get(request, "contact_info", c.id)).toBeUndefined();
  expect(await get(request, "address", a.id)).toBeUndefined();
  });

  // case: SWHJ9-C-1802@v1
  test("[SWHJ9-C-1802] Contact owns one address; delete cascades", async ({ request }) => {
  const a = await put(request, "address", { city: "Oslo" });
  const c = await put(request, "contact_info", { familyName: "L", addressId: a.id });
  expect(await del(request, "contact_info", c.id)).toBe(true);
  expect(await get(request, "address", a.id)).toBeUndefined();
  const rel = (await desc(request, "relationships")).ContactInfo?.address;
  expect(rel).toMatchObject({ cardinality: "one", reachableOnlyFrom: "ContactInfo" });
  });

  // case: SWHJ9-C-1803@v1
  test("[SWHJ9-C-1803] Service exception cause is direct cause only", async ({ request }) => {
  const r = await res(request, "serviceException.getCause", { chain: ["outer", "middle", "inner"] });
  expect(r).toBe("middle");
  expect(await res(request, "serviceException.getCause", { chain: ["only"] })).toBeNull();
  });

  // case: SWHJ9-C-1804@v1
  test("[SWHJ9-C-1804] Debug error report output streams", async ({ request }) => {
  const r = await res(request, "debug.reportError", { debug: true, message: "boom" });
  expect(r.stdout).toContain("boom");
  expect(r.stdout.length).toBeGreaterThan("boom".length);
  expect(r.stderr).toMatch(/at |Exception|Error/);
  });

  // case: SWHJ9-C-1805@v1
  test("[SWHJ9-C-1805] Default catalog loaded, errors to stderr", async ({ request }) => {
  expect(await res(request, "resolver.create", { defaultCatalog: "present" })).toMatchObject({ entries: expect.any(Number) });
  expect((await res(request, "resolver.create", { defaultCatalog: "present" })).entries).toBeGreaterThan(0);
  expect(await res(request, "resolver.create", { defaultCatalog: "missing" })).toMatchObject({ entries: 0 });
  const b = await run(request, "resolver.create", { defaultCatalog: "broken" });
  expect(b.error).toBeUndefined();
  expect(b.stderr?.length ?? 0).toBeGreaterThan(0);
  });

  // case: SWHJ9-C-1806@v1
  test("[SWHJ9-C-1806] Catalog URL adds entries over default", async ({ request }) => {
  const base = (await res(request, "resolver.create", { defaultCatalog: "present" })).entries;
  const withUrl = await res(request, "resolver.create", { defaultCatalog: "present", catalogUrl: "valid" });
  expect(withUrl.entries).toBeGreaterThan(base);
  const bad = await run(request, "resolver.create", { defaultCatalog: "present", catalogUrl: "invalid" });
  expect(bad.error).toBeUndefined();
  expect(bad.stderr?.length ?? 0).toBeGreaterThan(0);
  });

  // case: SWHJ9-C-1807@v1
  test("[SWHJ9-C-1807] Supplied entries override defaults, null causes error", async ({ request }) => {
  expect(await res(request, "resolver.resolve", { supplied: { "pub-1": "mine" }, publicId: "pub-1", defaults: { "pub-1": "theirs" } })).toBe("mine");
  await failure(request, "resolver.create", { supplied: null });
  });

  // case: SWHJ9-C-1808@v1
  test("[SWHJ9-C-1808] Entity resolution order", async ({ request }) => {
  expect(await res(request, "resolver.order", { foundBy: "parent" })).toEqual(["parent"]);
  expect(await res(request, "resolver.order", { foundBy: "catalog" })).toEqual(["parent", "catalog"]);
  expect(await res(request, "resolver.order", { foundBy: "url" })).toEqual(["parent", "catalog", "url"]);
  expect(await res(request, "resolver.order", { foundBy: "none" })).toMatchObject({ source: null });
  });

  // case: SWHJ9-C-1809@v1
  test("[SWHJ9-C-1809] Resolver getters return stored settings", async ({ request }) => {
  expect(await res(request, "resolver.getters", {})).toMatchObject({ validating: false, catalogUrl: null, supportingXsd: false });
  expect(await res(request, "resolver.getters", { validating: true, catalogUrl: "u", supportingXsd: true })).toMatchObject({ validating: true, catalogUrl: "u", supportingXsd: true });
  });

  // case: SWHJ9-C-1810@v1
  test("[SWHJ9-C-1810] Catch var optional, no scriptlet expressions", async ({ request }) => {
  const d = await desc(request, "tld");
  expect(d.tags["c:catch"].attributes.var.required).toBe(false);
  for (const [name, t] of Object.entries(d.tags as Record<string, { attributes: Record<string, { rtexprvalue: boolean }> }>)) {
    if (!name.startsWith("c:") && !name.startsWith("x:")) continue;
    for (const [a, v] of Object.entries(t.attributes)) expect(v.rtexprvalue, `${name}/${a}`).toBe(false);
  }
  });

  // case: SWHJ9-C-1811@v1
  test("[SWHJ9-C-1811] Library validator syntax-checks expression attributes", async ({ request }) => {
  const d = await desc(request, "tld");
  expect(d.libraries.c).toMatchObject({ name: "core", shortName: "c", version: "1.0", jspVersion: "1.2" });
  expect((await res(request, "tld.validate", { page: '<c:out value="${a +}"/>' })).valid).toBe(false);
  expect((await res(request, "tld.validate", { page: '<c:out value="${a}"/>' })).valid).toBe(true);
  });

  // case: SWHJ9-C-1812@v1
  test("[SWHJ9-C-1812] update tag runs SQL update, attributes optional", async ({ request }) => {
  await put(request, "counter", { name: "upd-1812", counter: 1 });
  await res(request, "sql.update", { sql: "update counter set counter = 2 where name = 'upd-1812'" });
  expect((await rows(request, "counter", { name: "upd-1812" }))[0].counter).toBe(2);
  for (const a of ["var", "scope", "sql", "dataSource"]) await expectAttr(request, "sql:update", a, false);
  });

  // case: SWHJ9-C-1813@v1
  test("[SWHJ9-C-1813] dateParam sets date parameter", async ({ request }) => {
  expect(await res(request, "sql.dateParam", { value: "2026-03-15", type: "date" })).toMatchObject({ parameterType: "date", value: "2026-03-15" });
  });

  // case: SWHJ9-C-1814@v1
  test("[SWHJ9-C-1814] setDataSource creates prototype data source", async ({ request }) => {
  expect(await res(request, "sql.setDataSource", { driver: "org.apache.derby.jdbc.ClientDriver", url: "jdbc:derby://localhost:1527/PetStoreDB" })).toMatchObject({ created: true, prototypeOnly: true });
  });

  // case: SWHJ9-C-1815@v1
  test("[SWHJ9-C-1815] query tag runs SQL from body or attribute", async ({ request }) => {
  await put(request, "counter", { name: "q-1815", counter: 5 });
  const sql = "select counter from counter where name = 'q-1815'";
  expect((await res(request, "sql.query", { sql })).rows).toEqual([{ counter: 5 }]);
  expect((await res(request, "sql.query", { body: sql })).rows).toEqual([{ counter: 5 }]);
  for (const a of ["var", "scope", "sql", "dataSource", "startRow", "maxRows"]) {
    expect((await desc(request, "tld")).tags["sql:query"].attributes[a].rtexprvalue, a).toBe(false);
  }
  });

  // case: SWHJ9-C-1816@v1
  test("[SWHJ9-C-1816] Validator checks expression syntax on listed attributes", async ({ request }) => {
  const r = await res(request, "tld.validate", { page: '<c:if test="${1 +}"/>' });
  expect(r.valid).toBe(false);
  expect(r.errors.length).toBeGreaterThan(0);
  });

  // case: SWHJ9-C-1817@v1
  test("[SWHJ9-C-1817] Service locator construction opens context and cache", async ({ request }) => {
  expect(await res(request, "locator.create", {})).toMatchObject({ context: true, cache: { size: 0, threadSafe: true } });
  const f = await failure(request, "locator.create", { inject: { fail: "context" } });
  expect(f.errorType).toBe("ServiceLocatorException");
  expect(f.cause).toBeTruthy();
  });

  // case: SWHJ9-C-1818@v1
  test("[SWHJ9-C-1818] Remote home cached by name only", async ({ request }) => {
  const a = await res(request, "locator.getRemoteHome", { name: "ejb/A", type: "TypeA" });
  expect(await res(request, "locator.getRemoteHome", { name: "ejb/A", type: "TypeA" })).toEqual(a);
  const f = await failure(request, "locator.getRemoteHome", { name: "ejb/A", type: "TypeB" });
  expect(f.errorType).toBe("ServiceLocatorException");
  expect(f.cause?.type).toBe("ClassCastException");
  });

  // case: SWHJ9-C-1819@v1
  test("[SWHJ9-C-1819] Boolean env entry looked up each time", async ({ request }) => {
  const first = await res(request, "locator.getBoolean", { name: "b", value: true });
  const second = await res(request, "locator.getBoolean", { name: "b", value: false });
  expect([first, second]).toEqual([true, false]);
  expect((await failure(request, "locator.getBoolean", { name: "b", inject: { fail: "lookup" } })).errorType).toBe("ServiceLocatorException");
  expect((await failure(request, "locator.getBoolean", { name: "b", value: null })).errorType).toBe("NullPointerException");
  });

  // case: SWHJ9-C-1820@v1
  test("[SWHJ9-C-1820] Shared locator instance", async ({ request }) => {
  const a = await res(request, "locator.getInstance", {});
  expect(await res(request, "locator.getInstance", {})).toEqual(a);
  expect(await res(request, "locator.getInstance", { inject: { fail: "startup" } })).toBeNull();
  });

  // case: SWHJ9-C-1821@v1
  test("[SWHJ9-C-1821] New counter starts at 0", async ({ request }) => {
  for (const name of ["x", "", null]) expect(await res(request, "counter.create", { name }), String(name)).toMatchObject({ value: 0, name });
  });

  // case: SWHJ9-C-1822@v1
  test("[SWHJ9-C-1822] Next value increments and prefixes name", async ({ request }) => {
  expect(await res(request, "counter.nextValue", { name: "ab", times: 2 })).toEqual(["ab1", "ab2"]);
  });

  // case: SWHJ9-C-1823@v1
  test("[SWHJ9-C-1823] Required attribute null raises error", async ({ request }) => {
  await failure(request, "xml.getAttribute", { required: true, value: null });
  expect(await res(request, "xml.getAttribute", { required: true, value: "" })).toBe("");
  });

  // case: SWHJ9-C-1824@v1
  test("[SWHJ9-C-1824] Non-integer attribute raises format error", async ({ request }) => {
  expect((await failure(request, "xml.getIntAttribute", { value: "abc" })).errorType).toBe("NumberFormatException");
  });

  // case: SWHJ9-C-1825@v1
  test("[SWHJ9-C-1825] Next element sibling checked only if immediate", async ({ request }) => {
  expect(await res(request, "xml.getNextSibling", { xml: "<r><a/><b/><a/></r>", from: 0, tag: "a", immediateOnly: true })).toBeNull();
  expect(await res(request, "xml.getNextSibling", { xml: "<r><a/><a/></r>", from: 0, tag: "a", immediateOnly: true })).not.toBeNull();
  });

  // case: SWHJ9-C-1826@v1
  test("[SWHJ9-C-1826] Element text concatenates text and CDATA", async ({ request }) => {
  expect(await res(request, "xml.getText", { xml: "<a>one<![CDATA[two]]></a>" })).toBe("onetwo");
  await failure(request, "xml.getText", { xml: "<a/>", required: true });
  });

  // case: SWHJ9-C-1827@v1
  test("[SWHJ9-C-1827] Invalid integer element content", async ({ request }) => {
  for (const xml of ["<a>x</a>", "<a/>"]) expect((await failure(request, "xml.getInt", { xml })).errorType, xml).toBe("NumberFormatException");
  });

  // case: SWHJ9-C-1828@v1
  test("[SWHJ9-C-1828] Null required namespaced attribute errors", async ({ request }) => {
  const f = await failure(request, "xml.getAttributeNS", { required: true, name: "q", ns: "urn:x", value: null });
  expect(f.error).toMatch(/^Attribute q of/);
  });

  // case: SWHJ9-C-1829@v1
  test("[SWHJ9-C-1829] Namespace-aware first child check", async ({ request }) => {
  const xml = '<r xmlns:p="urn:p"><p:a/></r>';
  expect(await res(request, "xml.firstChildNS", { xml, name: "a", ns: "urn:p" })).not.toBeNull();
  expect(await res(request, "xml.firstChildNS", { xml, name: "a", ns: "urn:other" })).toBeNull();
  expect(await res(request, "xml.firstChildNS", { xml, name: "b", ns: "urn:p" })).toBeNull();
  });

  // case: SWHJ9-C-1830@v1
  test("[SWHJ9-C-1830] Sibling lookup defaults to own tag name", async ({ request }) => {
  expect(await res(request, "xml.getNextSibling", { xml: "<r><a id='1'/><a id='2'/></r>", from: 0 })).toMatchObject({ attributes: { id: "2" } });
  });

  // case: SWHJ9-C-1831@v1
  test("[SWHJ9-C-1831] XML parse resolves relative to schemas directory", async ({ request }) => {
  expect(await res(request, "xml.parse", { xml: '<a xsi:noNamespaceSchemaLocation="x.xsd" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"/>', baseDir: "schemas" })).toMatchObject({ resolvedAgainst: expect.stringMatching(/schemas/) });
  expect((await failure(request, "xml.parse", { xml: "<a><b></a>" })).errorType).toBe("XMLDocumentException");
  const w = await failure(request, "xml.parse", { xml: "<other/>", validate: true, expectedPublicId: "-//X//DTD Y 1.0//EN" });
  expect(w.error).toContain("Document not of type: ");
  });

  // case: SWHJ9-C-1832@v1
  test("[SWHJ9-C-1832] Parser configured for XSD when requested", async ({ request }) => {
  const p = await res(request, "xml.createParser", { xsd: true });
  expect(p).toMatchObject({ schemaValidation: true, namespaceAware: true });
  expect(await res(request, "xml.createParser", { xsd: true, unsupportedSetting: true })).toMatchObject({ schemaValidation: true });
  });

  // case: SWHJ9-C-1833@v1
  test("[SWHJ9-C-1833] Parse warnings and errors logged, parsing continues", async ({ request }) => {
  const w = await run(request, "xml.parseWarning", { handler: "xml" });
  expect(w.result.continued).toBe(true);
  expect(w.stderr?.some((l) => /Warning:/.test(l))).toBe(true);
  const e = await run(request, "xml.parseError", { handler: "xml" });
  expect(e.result.continued).toBe(true);
  expect(e.stderr?.some((l) => /Error/.test(l))).toBe(true);
  });

  // case: SWHJ9-C-1834@v1
  test("[SWHJ9-C-1834] Input tag optional class and maxlength", async ({ request }) => {
  const withOpts = await res(request, "tag.input", { type: "text", cssClass: "c", maxlength: 5 });
  expect(withOpts.html).toContain('class="c"');
  expect(withOpts.html).toContain('maxlength="5"');
  const without = await res(request, "tag.input", { type: "text" });
  expect(without.html).not.toContain("class=");
  expect(without.html).not.toContain("maxlength");
  expect((await res(request, "tag.inputTwice", { type: "text", first: { cssClass: "c" } })).second.html).not.toContain('class="c"');
  await failure(request, "tag.input", { inject: { fail: "write" } });
  await failure(request, "tag.input", {});
  });

  // case: SWHJ9-C-1835@v1
  test("[SWHJ9-C-1835] Input end tag continues page, fixed attribute order", async ({ request }) => {
  const r = await res(request, "tag.input", { type: "text", name: "n", size: 5, maxlength: 7, cssClass: "c", value: "v" });
  expect(r.continuePage).toBe(true);
  expect(r.html).toMatch(/^<input /);
  const second = await res(request, "tag.input", { type: "text", name: "n", size: 5, maxlength: 7, cssClass: "c", value: "v" });
  expect(second.attributeOrder).toEqual(r.attributeOrder);
  });

  // case: SWHJ9-C-1836@v1
  test("[SWHJ9-C-1836] Option adds choice to select", async ({ request }) => {
  expect((await res(request, "tag.option", { value: "a", inSelect: true })).choices).toEqual(["a"]);
  expect((await res(request, "tag.option", { value: " ", inSelect: true })).choices).toEqual([]);
  await failure(request, "tag.option", { value: "a", inSelect: false });
  });

  // case: SWHJ9-C-1837@v1
  test("[SWHJ9-C-1837] Selected tag sets chosen value", async ({ request }) => {
  expect(await res(request, "tag.selected", { body: "b" })).toMatchObject({ selected: "b" });
  });

  // case: SWHJ9-C-1838@v1
  test("[SWHJ9-C-1838] Contact populator check returns address check", async ({ request }) => {
  for (const a of [true, false]) expect(await res(request, "populate.contactInfoCheck", { addressCheck: a })).toBe(a);
  });

  // case: SWHJ9-C-1839@v1
  test("[SWHJ9-C-1839] Seed SQL binds values in order and reports rows", async ({ request }) => {
  const sql = "update counter set counter = ? where name = ?";
  await put(request, "counter", { name: "b-1839", counter: 1 });
  expect(await res(request, "populate.runSql", { sql, params: [9, "b-1839"] })).toBe(true);
  expect((await rows(request, "counter", { name: "b-1839" }))[0].counter).toBe(9);
  expect(await res(request, "populate.runSql", { sql, params: [9, "no-such"] })).toBe(false);
  const f = await failure(request, "populate.runSql", { sql: "bogus sql", params: [] });
  expect(f.error).toContain("bogus sql");
  });

  // case: SWHJ9-C-1840@v1
  test("[SWHJ9-C-1840] Printed SQL substitutes values and ends with semicolon", async ({ request }) => {
  expect(await res(request, "populate.printSql", { sql: "insert into t values (?, ?)", params: ["a", 2] })).toMatch(/\ba\b.*\b2\b.*;$/);
  await failure(request, "populate.printSql", { sql: "insert into t values (?, ?)", params: ["a"] });
  });

  // case: SWHJ9-C-1841@v1
  test("[SWHJ9-C-1841] Naming context failure gives lookup error with cause", async ({ request }) => {
  const f = await failure(request, "locator.create", { inject: { fail: "context" } });
  expect(f.errorType).toBe("ServiceLocatorException");
  expect(f.cause?.type).toBeTruthy();
  expect(f.error === undefined || f.error === null || f.error === '').toBeTruthy();
  });

  // case: SWHJ9-C-1842@v1
  test("[SWHJ9-C-1842] Successful lookups cast to expected type, uncached", async ({ request }) => {
  for (const kind of ["queue", "topic", "dataSource", "url", "string"]) {
    const r = await res(request, "locator.lookup", { kind, name: "n" });
    expect(r.type, kind).toBe(kind);
    expect(r.cached, kind).toBe(false);
  }
  // url and string settings are never cached: a repeat lookup still reports uncached.
  // queue, topic and dataSource are cached from the second lookup on (C-2295, C-2297, C-2298), so only their first lookup is uncached.
  for (const kind of ["url", "string"]) {
    const name = uid(kind);
    await res(request, "locator.lookup", { kind, name });
    expect((await res(request, "locator.lookup", { kind, name })).cached, `${kind} repeat`).toBe(false);
  }
  });

  // case: SWHJ9-C-1843@v1
  test("[SWHJ9-C-1843] Boolean setting returned; missing gives NPE", async ({ request }) => {
  expect(await res(request, "locator.getBoolean", { name: "b", value: true })).toBe(true);
  expect(await res(request, "locator.getBoolean", { name: "b", value: false })).toBe(false);
  expect((await failure(request, "locator.getBoolean", { name: "b", value: null })).errorType).toBe("NullPointerException");
  expect((await failure(request, "locator.getBoolean", { name: "b", inject: { fail: "lookup" } })).errorType).toBe("ServiceLocatorException");
  });
});
