import { expect, test } from "@playwright/test";
import { run, res, failure, desc, put, rows, konst, expectOp, seedCatalog, uid, reset } from "./harness";

// Written from the approved cases of data-model; each test cites its case above it.

test.describe("data-model: populate", () => {
  // case: SWHJ9-C-1844@v1
  test("[SWHJ9-C-1844] Populate request resets session first", async ({ request }) => {
  const r = await res(request, "populateServlet.request", { forcefully: false });
  expect(r.steps.slice(0, 2)).toEqual(["invalidateSession", "populate"]);
  expect(r.forced).toBe(false);
  expect((await res(request, "populateServlet.request", { forcefully: true })).forced).toBe(true);
  });

  // case: SWHJ9-C-1845@v1
  test("[SWHJ9-C-1845] Populate failure and success redirects", async ({ request }) => {
  expect((await failure(request, "populateServlet.request", { inject: { fail: "populate" } })).error).toBeTruthy();
  expect(await res(request, "populateServlet.request", { inject: { fail: "populate" }, errorPage: "/err" })).toMatchObject({ redirect: "/err" });
  expect(await res(request, "populateServlet.request", { successPage: "/ok" })).toMatchObject({ redirect: "/ok" });
  expect(await res(request, "populateServlet.request", { referer: "/back" })).toMatchObject({ redirect: "/back" });
  });

  // case: SWHJ9-C-1846@v1
  test("[SWHJ9-C-1846] Populate recreates tables and loads data when needed", async ({ request }) => {
  await reset(request);
  const first = await res(request, "populate.run", { forcefully: false });
  expect(first).toMatchObject({ tablesRecreated: true, loaded: ["users", "customers", "catalog"] });
  expect(await res(request, "populate.run", { forcefully: false })).toMatchObject({ tablesRecreated: false, loaded: [] });
  });

  // case: SWHJ9-C-1847@v1
  test("[SWHJ9-C-1847] Populate wraps parse errors, closes connections", async ({ request }) => {
  const parse = await failure(request, "populate.run", { inject: { fail: "parse" } });
  expect(parse.errorType).toBe("PopulateException");
  expect(parse.cause).toBeTruthy();
  const table = await failure(request, "populate.run", { inject: { fail: "table" } });
  expect(table.cause).toBeFalsy();
  expect((await desc(request, "datasources")).openConnections).toBe(0);
  });

  // case: SWHJ9-C-1848@v1
  test("[SWHJ9-C-1848] SQL file read for selected database", async ({ request }) => {
  expect((await res(request, "populateServlet.loadSql", { database: "cloudscape" })).statements).toBeGreaterThan(0);
  await failure(request, "populateServlet.loadSql", { database: null });
  });

  // case: SWHJ9-C-1849@v1
  test("[SWHJ9-C-1849] Record end saves, creating or updating", async ({ request }) => {
  expect(await res(request, "loader.endRecord", { created: false })).toMatchObject({ action: "create", state: "READY" });
  expect(await res(request, "loader.endRecord", { created: true })).toMatchObject({ action: "update", state: "READY" });
  });

  // case: SWHJ9-C-1850@v1
  test("[SWHJ9-C-1850] Action lifecycle order", async ({ request }) => {
  expect(await res(request, "actions.handle", {})).toMatchObject({ calls: ["init", "start", "perform", "end"], result: "performed" });
  const order = ["init", "start", "perform"];
  for (const step of ["init", "start", "perform"]) {
    const g = await run(request, "actions.handle", { inject: { fail: step } });
    expect(g.error, `${step} failure propagates to the caller`).toBeTruthy();
    const calls: string[] = g.calls ?? g.result?.calls ?? [];
    expect(calls, `${step} failure: the end step is skipped`).not.toContain("end");
    expect(calls, `${step} failure: earlier steps ran in order`).toEqual(order.slice(0, order.indexOf(step) + 1));
  }
  expect((await run(request, "actions.handle", { inject: { fail: "end" } })).error, "end failure propagates").toBeTruthy();
  });

  // case: SWHJ9-C-1851@v1
  test("[SWHJ9-C-1851] Print SQL by key", async ({ request }) => {
  expect(await res(request, "sql.print", { key: "item.insert" })).toMatchObject({ printed: true });
  expect((await failure(request, "sql.print", { key: "nope.nope" })).error).toBe("No statement found for: nope.nope");
  });

  // case: SWHJ9-C-1852@v1
  test("[SWHJ9-C-1852] User creation deletes existing then creates", async ({ request }) => {
  const id = uid("u");
  await res(request, "populate.createUser", { id, password: "a" });
  await res(request, "populate.createUser", { id, password: "b" });
  const r = await rows(request, "user", { userName: id });
  expect(r).toHaveLength(1);
  expect(r[0].password).toBe("b");
  const f = await failure(request, "populate.createUser", { id, password: "c", inject: { fail: "create" } });
  expect(f.error).toContain("Could not create: ");
  });

  // case: SWHJ9-C-1853@v1
  test("[SWHJ9-C-1853] Only immediately following element can match", async ({ request }) => {
  expect(await res(request, "xml.getNextSibling", { xml: "<r><a/>text<a/></r>", from: 0, tag: "a" })).not.toBeNull();
  expect(await res(request, "xml.getNextSibling", { xml: "<r><a/><b/><a/></r>", from: 0, tag: "a" })).toBeNull();
  await failure(request, "xml.getNextSibling", { xml: "<r><a/></r>", from: 0, tag: "a", required: true });
  expect(await res(request, "xml.getNextSibling", { xml: "<r><a/></r>", from: 0, tag: "a", required: false })).toBeNull();
  });

  // case: SWHJ9-C-1854@v1
  test("[SWHJ9-C-1854] Create text element, null rejected", async ({ request }) => {
  expect(await res(request, "xml.createElement", { name: "e", value: "v" })).toMatchObject({ name: "e", text: "v" });
  expect((await failure(request, "xml.createElement", { name: "e", value: null })).error).toBeTruthy();
  });

  // case: SWHJ9-C-1855@v1
  test("[SWHJ9-C-1855] Create element with integer text", async ({ request }) => {
  await expectOp(request, "xml.createElement", {"name":"e","intValue":42}, {"text":"42"});
  });

  // case: SWHJ9-C-1856@v1
  test("[SWHJ9-C-1856] Create element with decimal text", async ({ request }) => {
  await expectOp(request, "xml.createElement", {"name":"e","floatValue":1.5}, {"text":"1.5"});
  });

  // case: SWHJ9-C-1857@v1
  test("[SWHJ9-C-1857] Wrap child in named element", async ({ request }) => {
  await expectOp(request, "xml.wrapElement", {"name":"w","child":"c"}, {"name":"w","children":["c"]});
  });

  // case: SWHJ9-C-1858@v1
  test("[SWHJ9-C-1858] Append text child, null becomes empty", async ({ request }) => {
  expect(await res(request, "xml.appendChild", { parent: "p", name: "c", value: "v" })).toMatchObject({ children: [{ name: "c", text: "v" }] });
  expect(await res(request, "xml.appendChild", { parent: "p", name: "c", value: null })).toMatchObject({ children: [{ name: "c", text: "" }] });
  });

  // case: SWHJ9-C-1859@v1
  test("[SWHJ9-C-1859] Append child with integer text", async ({ request }) => {
  await expectOp(request, "xml.appendChild", {"parent":"p","name":"c","intValue":7}, {"children":[{"name":"c","text":"7"}]});
  });

  // case: SWHJ9-C-1860@v1
  test("[SWHJ9-C-1860] Append child with decimal text", async ({ request }) => {
  await expectOp(request, "xml.appendChild", {"parent":"p","name":"c","floatValue":2.5}, {"children":[{"name":"c","text":"2.5"}]});
  });

  // case: SWHJ9-C-1861@v1
  test("[SWHJ9-C-1861] Append child using root's document", async ({ request }) => {
  await expectOp(request, "xml.appendChild", {"parent":"p","name":"c","value":"v","useRootDocument":true}, {"sameDocument":true});
  });

  // case: SWHJ9-C-1862@v1
  test("[SWHJ9-C-1862] Namespaced text element, null rejected", async ({ request }) => {
  expect(await res(request, "xml.createElementNS", { ns: "urn:x", name: "e", value: "v" })).toMatchObject({ ns: "urn:x", text: "v" });
  expect((await failure(request, "xml.createElementNS", { ns: "urn:x", name: "e", value: null })).error).toBeTruthy();
  });

  // case: SWHJ9-C-1863@v1
  test("[SWHJ9-C-1863] Namespaced element with integer", async ({ request }) => {
  await expectOp(request, "xml.createElementNS", {"ns":"urn:x","name":"e","intValue":3}, {"ns":"urn:x","text":"3"});
  });

  // case: SWHJ9-C-1864@v1
  test("[SWHJ9-C-1864] Namespaced element with decimal", async ({ request }) => {
  await expectOp(request, "xml.createElementNS", {"ns":"urn:x","name":"e","floatValue":3.5}, {"ns":"urn:x","text":"3.5"});
  });

  // case: SWHJ9-C-1865@v1
  test("[SWHJ9-C-1865] Wrapper element has no namespace", async ({ request }) => {
  const r = await res(request, "xml.wrapElement", { name: "w", child: "c", ns: "urn:x" });
  expect(r.ns ?? null).toBeNull();
  });

  // case: SWHJ9-C-1866@v1
  test("[SWHJ9-C-1866] Append namespaced element, null gives empty", async ({ request }) => {
  await expectOp(request, "xml.appendChildNS", {"parent":"p","ns":"urn:x","name":"c","value":null}, {"children":[{"ns":"urn:x","name":"c","text":""}]});
  });

  // case: SWHJ9-C-1867@v1
  test("[SWHJ9-C-1867] Append namespaced child with integer", async ({ request }) => {
  await expectOp(request, "xml.appendChildNS", {"parent":"p","ns":"urn:x","name":"c","intValue":4}, {"children":[{"text":"4"}]});
  });

  // case: SWHJ9-C-1868@v1
  test("[SWHJ9-C-1868] Append namespaced child with decimal", async ({ request }) => {
  await expectOp(request, "xml.appendChildNS", {"parent":"p","ns":"urn:x","name":"c","floatValue":4.5}, {"children":[{"text":"4.5"}]});
  });

  // case: SWHJ9-C-1869@v1
  test("[SWHJ9-C-1869] Namespaced append with root document swaps name and namespace", async ({ request }) => {
  await expectOp(request, "xml.appendChildNS", {"parent":"p","ns":"urn:x","name":"c","value":"v","useRootDocument":true}, {"passedArguments":["ns","name"]});
  });

  // case: SWHJ9-C-1870@v1
  test("[SWHJ9-C-1870] Serialize document as indented XML", async ({ request }) => {
  const a = await res(request, "xml.serialize", { xml: "<a><b/></a>", encoding: "UTF-8", dtd: false });
  expect(a.xml).toMatch(/\n\s+<b/);
  expect(a.xml).not.toContain("<!DOCTYPE");
  expect((await res(request, "xml.serialize", { xml: "<a/>", dtd: true, publicId: "-//X//DTD A 1.0//EN", systemId: "a.dtd" })).xml).toContain("<!DOCTYPE");
  const f = await run(request, "xml.serialize", { xml: "<a/>", inject: { fail: "xml" } });
  expect(f.error).toBeTruthy();
  expect(f.stderr?.length ?? 0).toBeGreaterThan(0);
  expect(f.errorType).toBe("XMLDocumentException");
  });

  // case: SWHJ9-C-1871@v1
  test("[SWHJ9-C-1871] Serialize with DTD ids uses DTD mode", async ({ request }) => {
  await expectOp(request, "xml.serialize", {"xml":"<a/>","publicId":"-//X//DTD A 1.0//EN","systemId":"a.dtd"}, {"mode":"dtd"});
  });

  // case: SWHJ9-C-1872@v1
  test("[SWHJ9-C-1872] Default encoding when none given", async ({ request }) => {
  const enc = await res(request, "constant", { name: "xml.defaultEncoding" });
  await expectOp(request, "xml.serialize", {"xml":"<a/>"}, {"encoding":enc});
  });

  // case: SWHJ9-C-1873@v1
  test("[SWHJ9-C-1873] Default encoding with catalog", async ({ request }) => {
  const enc = await res(request, "constant", { name: "xml.defaultEncoding" });
  await expectOp(request, "xml.serialize", {"xml":"<a/>","catalog":true}, {"encoding":enc});
  });

  // case: SWHJ9-C-1874@v1
  test("[SWHJ9-C-1874] DTD public id mapped via catalog", async ({ request }) => {
  const r = await res(request, "xml.serialize", { xml: "<a/>", publicId: "-//X//DTD A 1.0//EN", catalog: true });
  expect(r.resolvedThroughCatalog).toBe(true);
  const f = await run(request, "xml.serialize", { xml: "<a/>", publicId: "-//X//DTD A 1.0//EN", catalog: true, inject: { fail: "xml" } });
  expect(f.errorType).toBe("XMLDocumentException");
  expect(f.stderr?.length ?? 0).toBeGreaterThan(0);
  });

  // case: SWHJ9-C-1875@v1
  test("[SWHJ9-C-1875] Serialize with default encoding and schema mode", async ({ request }) => {
  const enc = await res(request, "constant", { name: "xml.defaultEncoding" });
  for (const dtd of [true, false]) expect(await res(request, "xml.serialize", { xml: "<a/>", dtd }), String(dtd)).toMatchObject({ encoding: enc, mode: dtd ? "dtd" : "schema" });
  });

  // case: SWHJ9-C-1876@v1
  test("[SWHJ9-C-1876] Public id via catalog and schema mode", async ({ request }) => {
  for (const dtd of [true, false]) expect(await res(request, "xml.serialize", { xml: "<a/>", dtd, publicId: "-//X//DTD A 1.0//EN", catalog: true }), String(dtd)).toMatchObject({ resolvedThroughCatalog: true, mode: dtd ? "dtd" : "schema" });
  const f = await run(request, "xml.serialize", { xml: "<a/>", catalog: true, publicId: "p", inject: { fail: "xml" } });
  expect(f.errorType).toBe("XMLDocumentException");
  });

  // case: SWHJ9-C-1877@v1
  test("[SWHJ9-C-1877] Read document from source", async ({ request }) => {
  expect(await res(request, "xml.read", { source: "domNode", xml: "<a/>" })).toMatchObject({ usedNodeDirectly: true });
  await failure(request, "xml.read", { source: "domNode", xml: "text", nonDocument: true });
  await failure(request, "xml.read", { source: "stream", xml: "<b/>", dtd: true, expectedPublicId: "-//X//DTD A 1.0//EN" });
  });

  // case: SWHJ9-C-1878@v1
  test("[SWHJ9-C-1878] Transform source to DOM result", async ({ request }) => {
  await expectOp(request, "xml.transform", {"xml":"<a/>"}, {"document":true});
  });

  // case: SWHJ9-C-1879@v1
  test("[SWHJ9-C-1879] Source prepared for parsing with base location", async ({ request }) => {
  const r = await res(request, "xml.prepareSource", { xml: "<a/>", base: "file:/schemas/" });
  expect(r).toMatchObject({ systemId: expect.stringContaining("schemas"), validatingParser: true });
  expect((await failure(request, "xml.prepareSource", { unconvertible: true })).errorType).toBe("XMLDocumentException");
  expect((await failure(request, "xml.prepareSource", { xml: "<a/>", inject: { fail: "xml" } })).errorType).toBe("XMLDocumentException");
  });

  // case: SWHJ9-C-1880@v1
  test("[SWHJ9-C-1880] Deserialize in DTD mode with type check", async ({ request }) => {
  await expectOp(request, "xml.deserialize", {"xml":"<a/>","dtd":true,"publicId":"-//X//DTD A 1.0//EN"}, {"document":true,"typeChecked":true});
  });

  // case: SWHJ9-C-1881@v1
  test("[SWHJ9-C-1881] Category details populate without connection prints", async ({ request }) => {
  expect(await res(request, "populate.categoryDetails", { connection: false })).toMatchObject({ printed: true, inserted: false });
  expect(await res(request, "populate.categoryDetails", { connection: true })).toMatchObject({ printed: false, inserted: true });
  expect(await res(request, "populate.categoryDetails", { update: true })).toMatchObject({ changed: false });
  });

  // case: SWHJ9-C-1882@v1
  test("[SWHJ9-C-1882] Category details tables dropped before category", async ({ request }) => {
  const ok = await res(request, "populate.dropCategory", { detailsMissing: true });
  expect(ok).toMatchObject({ order: ["category_details", "category"], detailsErrorsSilent: true });
  await failure(request, "populate.dropCategory", { categoryFails: true });
  });

  // case: SWHJ9-C-1883@v1
  test("[SWHJ9-C-1883] Default customers XML used", async ({ request }) => {
  await expectOp(request, "populate.loadCustomers", {}, {"file":expect.stringMatching(/customers?\.xml$/i)});
  });

  // case: SWHJ9-C-1884@v1
  test("[SWHJ9-C-1884] Too many arguments prints usage and exits 1", async ({ request }) => {
  expect(await res(request, "populate.main", { args: ["a", "b", "c"] })).toMatchObject({ exitCode: 1, stdout: expect.stringContaining("Usage:") });
  });

  // case: SWHJ9-C-1885@v1
  test("[SWHJ9-C-1885] Existing category rows never updated", async ({ request }) => {
  const { catid } = await seedCatalog(request);
  await put(request, "category_details", { catid, locale: "en-US", name: "old" });
  await res(request, "populate.category", { id: catid, name: "new", locale: "en-US" });
  await res(request, "populate.category", { id: catid, update: true, name: "new", locale: "en-US" });
  expect((await rows(request, "category_details", { catid, locale: "en-US" }))[0].name).toBe("old");
  });

  // case: SWHJ9-C-1886@v1
  test("[SWHJ9-C-1886] Populate failure handling by error page", async ({ request }) => {
  const f = await failure(request, "populateServlet.request", { inject: { fail: "populate" }, message: "m" });
  expect(f.error).toContain("m");
  expect(await res(request, "populateServlet.request", { inject: { fail: "populate" }, errorPage: "/err" })).toMatchObject({ redirect: "/err" });
  });

  // case: SWHJ9-C-1887@v1
  test("[SWHJ9-C-1887] Populate only if forced or not loaded", async ({ request }) => {
  await res(request, "populate.run", { forcefully: true });
  expect((await res(request, "populate.run", { forcefully: false })).loaded).toEqual([]);
  expect((await res(request, "populate.run", { forcefully: true })).loaded.length).toBeGreaterThan(0);
  expect((await failure(request, "populate.run", { inject: { fail: "table" } })).errorType).toBe("PopulateException");
  });

  // case: SWHJ9-C-1888@v1
  test("[SWHJ9-C-1888] Non-URL path resolved via web application", async ({ request }) => {
  expect(await res(request, "populateServlet.resolve", { path: "http://h/x.xml" })).toMatchObject({ url: "http://h/x.xml" });
  expect(await res(request, "populateServlet.resolve", { path: "/populate/Populate-UTF8.xml" })).toMatchObject({ viaWebApp: true });
  expect(await res(request, "populateServlet.resolve", { path: "/unresolvable" })).toMatchObject({ viaWebApp: false, path: "/unresolvable" });
  });

  // case: SWHJ9-C-1889@v1
  test("[SWHJ9-C-1889] Redirect targets not validated", async ({ request }) => {
  for (const target of ["//other-host/path", "http://evil.example/x"]) expect(await res(request, "populateServlet.redirect", { target }), target).toMatchObject({ location: target });
  });

  // case: SWHJ9-C-1890@v1
  test("[SWHJ9-C-1890] Data file parser tracks states", async ({ request }) => {
  await expectOp(request, "loader.element", {"state":"READY","element":"Record","attributes":{"id":"1"}}, {"state":"PARSING","attributes":{"id":"1"}});
  const bad = await failure(request, "loader.element", { state: "READY", element: "Record", attributes: { id: "1" }, inject: { fail: "create" } });
  expect(bad.errorType, "creation failure is a parse error").toBe("SAXException");
  });

  // case: SWHJ9-C-1891@v1
  test("[SWHJ9-C-1891] Line item lifecycle callbacks no-ops", async ({ request }) => {
  expect(await res(request, "lineItem.callbacks", {})).toMatchObject({ changed: false });
  expect(await res(request, "lineItem.context", { set: true, unset: true })).toMatchObject({ held: true });
  });

  // case: SWHJ9-C-1892@v1
  test("[SWHJ9-C-1892] Line item keeps context after unset", async ({ request }) => {
  await expectOp(request, "lineItem.context", {"set":true,"unset":true}, {"held":true});
  });

  // case: SWHJ9-C-1893@v1
  test("[SWHJ9-C-1893] Catalog check true only if all three pass", async ({ request }) => {
  for (const c of [[true, true, true], [false, true, true], [true, false, true], [true, true, false]] as const) expect(await res(request, "populate.catalogCheck", { checks: c }), c.join()).toBe(c.every(Boolean));
  });

  // case: SWHJ9-C-1894@v1
  test("[SWHJ9-C-1894] Contact post-create from data object links new address", async ({ request }) => {
  expect(await res(request, "contactInfo.postCreateFromData", { address: { city: "Oslo" } })).toMatchObject({ address: { city: "Oslo" }, newAddress: true });
  expect((await failure(request, "contactInfo.postCreateFromData", { address: {}, inject: { fail: "lookup" } })).error).toContain("ContactInfoEJB error: ServiceLocator exception looking up address");
  });

  // case: SWHJ9-C-1895@v1
  test("[SWHJ9-C-1895] Contact data retrieval", async ({ request }) => {
  expect(await res(request, "contactInfo.getData", { givenName: "A", address: { city: "Oslo" } })).toMatchObject({ givenName: "A", address: { city: "Oslo" } });
  expect((await failure(request, "contactInfo.getData", { givenName: "A" })).errorType).toBe("NullPointerException");
  });

  // case: SWHJ9-C-1896@v1
  test("[SWHJ9-C-1896] Address element in seed data builds address", async ({ request }) => {
  await expectOp(request, "seed.parseAddress", {"xml":"<Address><StreetName>1</StreetName><StreetName>2</StreetName><City>c</City><State>s</State><ZipCode>z</ZipCode><Country>us</Country></Address>"}, {"streetName1":"1","streetName2":"2","city":"c","state":"s","zipCode":"z","country":"us"});
  });

  // case: SWHJ9-C-1897@v1
  test("[SWHJ9-C-1897] Contact info created from seed data, failure message", async ({ request }) => {
  expect(await res(request, "populate.contactInfo", {})).toMatchObject({ created: true });
  expect((await failure(request, "populate.contactInfo", { inject: { fail: "lookup" } })).error).toMatch(/^Could not create: /);
  });

  // case: SWHJ9-C-1898@v1
  test("[SWHJ9-C-1898] Credit card element produces credit card", async ({ request }) => {
  await expectOp(request, "seed.parseCreditCard", {"xml":"<CreditCard><CardNumber>4</CardNumber><CardType>VISA</CardType><ExpiryDate>01/30</ExpiryDate></CreditCard>"}, {"cardNumber":"4","cardType":"VISA","expiryDate":"01/30"});
  });

  // case: SWHJ9-C-1899@v1
  test("[SWHJ9-C-1899] Seed customers replace existing", async ({ request }) => {
  const id = uid("cust");
  const account = { status: "Active", contactInfo: { givenName: "A", familyName: "B", email: "a@b.c", telephone: "1" }, creditCard: { cardNumber: "4", cardType: "VISA", expiryDate: "01/30" } };
  const profile = { language: "ja_JP", favoriteCategory: "REPTILES", myList: true, banner: false };
  await res(request, "populate.createCustomer", { id, account, profile: { language: "en_US" } });
  const r = await res(request, "populate.createCustomer", { id, account, profile });
  expect(r).toMatchObject({ replaced: true, account, profile });
  // The supplied source account and profile are removed once copied.
  expect(r).toMatchObject({ sourceAccountRemoved: true, sourceProfileRemoved: true });
  // Without account and profile: nothing is copied, nothing to remove, and the customer is created with defaults.
  const bare = await res(request, "populate.createCustomer", { id: uid("cust") });
  expect(bare).toMatchObject({ replaced: false, account: expect.any(Object), profile: expect.any(Object) });
  expect(bare.sourceAccountRemoved ?? false).toBe(false);
  expect(bare.sourceProfileRemoved ?? false).toBe(false);
  });

  // case: SWHJ9-C-1900@v1
  test("[SWHJ9-C-1900] Customer seed reads account and profile data", async ({ request }) => {
  const r = await res(request, "seed.parseCustomer", { xml: '<Customer id="c1"><Account><ContactInfo><FamilyName>L</FamilyName></ContactInfo><CreditCard><CardNumber>4</CardNumber></CreditCard></Account><Profile><PreferredLanguage>en-US</PreferredLanguage><FavoriteCategory>REPTILES</FavoriteCategory><MyListPreference>true</MyListPreference><BannerPreference>false</BannerPreference></Profile></Customer>' });
  expect(r.id).toBe("c1");
  // The account populator then the profile populator read their parts of the same customer element.
  expect(r.account).toMatchObject({ contactInfo: { familyName: "L" }, creditCard: { cardNumber: "4" } });
  expect(r.profile).toMatchObject({ language: expect.stringMatching(/^en.US$/), favoriteCategory: "REPTILES", myList: true, banner: false });
  });

  // case: SWHJ9-C-1901@v1
  test("[SWHJ9-C-1901] Supplier document public ids resolve to schemas", async ({ request }) => {
  for (const id of ["TPA-LineItem 1.0", "TPA-SupplierOrder", "TPA-Invoice"]) {
    const r = await res(request, "xml.resolveEntity", { id });
    expect(r.local, id).toBe(true);
    expect(r.network ?? false, id).toBe(false);
  }
  for (const [doc, dtd] of [["order", "TPASupplierOrder"], ["shipment", "TPALineItem"], ["invoice", "TPAInvoice"]]) {
    const v = await res(request, "xml.validateSample", { document: doc });
    expect(v, `${doc} sample is checked against ${dtd}`).toMatchObject({ valid: true, schema: expect.stringContaining(dtd) });
    expect((await res(request, "xml.validateSample", { document: doc, corrupt: true })).valid, `${doc} corrupted sample is rejected`).toBe(false);
  }
  });

  // case: SWHJ9-C-2334@v1
  test("[SWHJ9-C-2334] Category details populator default root tag", async ({ request }) => {
  expect(await res(request, "populate.construct", { populator: "categoryDetails" })).toMatchObject({ rootTag: (await res(request, "constant", { name: "xml.category" })).element });
  });

  // case: SWHJ9-C-2335@v1
  test("[SWHJ9-C-2335] Category populator keeps tag and SQL, prepares details loader", async ({ request }) => {
  expect(await res(request, "populate.construct", { populator: "category", rootTag: "Categories", sql: { k: "v" } })).toMatchObject({ rootTag: "Categories", sql: { k: "v" }, detailsLoader: true });
  });

  // case: SWHJ9-C-2336@v1
  test("[SWHJ9-C-2336] Contact info populator shares root tag with address loader", async ({ request }) => {
  expect(await res(request, "populate.construct", { populator: "contactInfo", rootTag: "ContactInfo" })).toMatchObject({ addressLoaderRootTag: "ContactInfo" });
  });

  // case: SWHJ9-C-2337@v1
  test("[SWHJ9-C-2337] Customer check false without customers or on error", async ({ request }) => {
  await reset(request);
  expect(await res(request, "populate.customerCheck", {})).toBe(false);
  await put(request, "customer", { userId: uid("cu") });
  expect(await res(request, "populate.customerCheck", {})).toBe(true);
  expect(await res(request, "populate.customerCheck", { inject: { fail: "table" } })).toBe(false);
  });

  // case: SWHJ9-C-2338@v1
  test("[SWHJ9-C-2338] Item details populator default root tag", async ({ request }) => {
  expect(await res(request, "populate.construct", { populator: "itemDetails" })).toMatchObject({ rootTag: await res(request, "constant", { name: "xml.item" }) });
  });

  // case: SWHJ9-C-2339@v1
  test("[SWHJ9-C-2339] Item populator keeps tag and SQL, prepares details loader", async ({ request }) => {
  expect(await res(request, "populate.construct", { populator: "item", rootTag: "Items", sql: { k: "v" } })).toMatchObject({ rootTag: "Items", sql: { k: "v" }, detailsLoader: true });
  });

  // case: SWHJ9-C-2340@v1
  test("[SWHJ9-C-2340] Product details populator default root tag", async ({ request }) => {
  expect(await res(request, "populate.construct", { populator: "productDetails" })).toMatchObject({ rootTag: rootOf(await res(request, "constant", { name: "xml.product" })) });
  });

  // case: SWHJ9-C-2341@v1
  test("[SWHJ9-C-2341] Product populator keeps tag and SQL", async ({ request }) => {
  expect(await res(request, "populate.construct", { populator: "product", rootTag: "Products", sql: { k: "v" } })).toMatchObject({ rootTag: "Products", sql: { k: "v" }, detailsLoader: true });
  });

  // case: SWHJ9-C-2342@v1
  test("[SWHJ9-C-2342] User populator default root tag", async ({ request }) => {
  expect(await res(request, "populate.construct", { populator: "user" })).toMatchObject({ rootTag: (await res(request, "constant", { name: "xml.user" })).root });
  });

  // case: SWHJ9-C-2343@v1
  test("[SWHJ9-C-2343] User check false without users or on error", async ({ request }) => {
  await reset(request);
  expect(await res(request, "populate.userCheck", {})).toBe(false);
  await put(request, "user", { userName: uid("u"), password: "p" });
  expect(await res(request, "populate.userCheck", {})).toBe(true);
  expect(await res(request, "populate.userCheck", { inject: { fail: "table" } })).toBe(false);
  });

  // case: SWHJ9-C-2344@v1
  test("[SWHJ9-C-2344] Missing text value falls back to default", async ({ request }) => {
  expect(await res(request, "handler.getString", { value: "v", default: "d" })).toBe("v");
  expect(await res(request, "handler.getString", { default: "d" })).toBe("d");
  });

  // case: SWHJ9-C-2345@v1
  test("[SWHJ9-C-2345] Missing boolean falls back to default", async ({ request }) => {
  expect(await res(request, "handler.getBoolean", { value: "true", default: false })).toBe(true);
  expect(await res(request, "handler.getBoolean", { value: "false", default: true })).toBe(false);
  expect(await res(request, "handler.getBoolean", { default: true })).toBe(true);
  });

  // case: SWHJ9-C-2346@v1
  test("[SWHJ9-C-2346] Missing or non-numeric integer falls back", async ({ request }) => {
  expect(await res(request, "handler.getInt", { value: "5", default: 9 })).toBe(5);
  expect(await res(request, "handler.getInt", { value: "x", default: 9 })).toBe(9);
  expect(await res(request, "handler.getInt", { default: 9 })).toBe(9);
  });

  // case: SWHJ9-C-2347@v1
  test("[SWHJ9-C-2347] Queue connection factory lookup failure", async ({ request }) => {
  const f = await failure(request, "locator.lookup", { kind: "queueConnectionFactory", name: "missing", inject: { fail: "lookup" } });
  expect(f.errorType).toBe("ServiceLocatorException");
  expect(f.cause).toBeTruthy();
  });

  // case: SWHJ9-C-2348@v1
  test("[SWHJ9-C-2348] Queue lookup failure", async ({ request }) => {
  const f = await failure(request, "locator.lookup", { kind: "queue", name: "missing", inject: { fail: "lookup" } });
  expect(f.errorType).toBe("ServiceLocatorException");
  expect(f.cause).toBeTruthy();
  });

  // case: SWHJ9-C-2349@v1
  test("[SWHJ9-C-2349] Topic connection factory lookup failure", async ({ request }) => {
  const f = await failure(request, "locator.lookup", { kind: "topicConnectionFactory", name: "missing", inject: { fail: "lookup" } });
  expect(f.errorType).toBe("ServiceLocatorException");
  expect(f.cause).toBeTruthy();
  });

  // case: SWHJ9-C-2350@v1
  test("[SWHJ9-C-2350] Topic lookup failure", async ({ request }) => {
  const f = await failure(request, "locator.lookup", { kind: "topic", name: "missing", inject: { fail: "lookup" } });
  expect(f.errorType).toBe("ServiceLocatorException");
  expect(f.cause).toBeTruthy();
  });

  // case: SWHJ9-C-2351@v1
  test("[SWHJ9-C-2351] Data source lookup failure", async ({ request }) => {
  const f = await failure(request, "locator.lookup", { kind: "dataSource", name: "missing", inject: { fail: "lookup" } });
  expect(f.errorType).toBe("ServiceLocatorException");
  expect(f.cause).toBeTruthy();
  });

  // case: SWHJ9-C-2352@v1
  test("[SWHJ9-C-2352] URL setting lookup failure", async ({ request }) => {
  const f = await failure(request, "locator.lookup", { kind: "url", name: "missing", inject: { fail: "lookup" } });
  expect(f.errorType).toBe("ServiceLocatorException");
  expect(f.cause).toBeTruthy();
  });

  // case: SWHJ9-C-2353@v1
  test("[SWHJ9-C-2353] String setting lookup failure", async ({ request }) => {
  const f = await failure(request, "locator.lookup", { kind: "string", name: "missing", inject: { fail: "lookup" } });
  expect(f.errorType).toBe("ServiceLocatorException");
  expect(f.cause).toBeTruthy();
  });

  // case: SWHJ9-C-2354@v1
  test("[SWHJ9-C-2354] Populate servlet reads three init params", async ({ request }) => {
  expect(await res(request, "populateServlet.init", { sqlFile: "s.xml", dataFile: "d.xml", database: "oracle" })).toMatchObject({ sqlFile: "s.xml", dataFile: "d.xml", database: "oracle" });
  });

  // case: SWHJ9-C-2355@v1
  test("[SWHJ9-C-2355] Absent init params use defaults", async ({ request }) => {
  const r = await res(request, "populateServlet.init", {});
  expect(r.sqlFile).toBe("/populate/PopulateSQL.xml");
  expect(r.dataFile).toBe("/populate/Populate-UTF8.xml");
  expect(r.database).toBe("cloudscape");
  });

  // case: SWHJ9-C-2356@v1
  test("[SWHJ9-C-2356] Populate request parameters", async ({ request }) => {
  expect(await res(request, "populateServlet.request", { successPage: "/ok", errorPage: "/err", forcefully: true, referer: "/ref" })).toMatchObject({ successPage: "/ok", errorPage: "/err", forced: true, referer: "/ref" });
  });

  // case: SWHJ9-C-2357@v1
  test("[SWHJ9-C-2357] SQL XML element names", async ({ request }) => {
  const k = await res(request, "constant", { name: "xml.sqlFile" });
  expect(Object.keys(k).length).toBeGreaterThan(2);
  expect(Object.values(k)).toEqual(expect.arrayContaining(["DatabaseStatements", "database", "TableStatements", "table", "CreateStatement", "InsertStatement", "DropStatement", "CheckStatement"]));
  });

  // case: SWHJ9-C-2358@v1
  test("[SWHJ9-C-2358] GET handled as POST", async ({ request }) => {
  const g = await res(request, "populateServlet.request", { method: "GET", successPage: "/ok" });
  const p = await res(request, "populateServlet.request", { method: "POST", successPage: "/ok" });
  expect(g).toEqual(p);
  });

  // case: SWHJ9-C-2359@v1
  test("[SWHJ9-C-2359] Datasource failure fixed message", async ({ request }) => {
  const f = await failure(request, "populate.run", { inject: { fail: "datasource" } });
  const g = await failure(request, "populate.run", { inject: { fail: "datasource", detail: "other" } });
  expect(f.error).toBe("Can't get catalog data source connection");
  expect(g.error).toBe("Can't get catalog data source connection");
  });

  // case: SWHJ9-C-2360@v1
  test("[SWHJ9-C-2360] Redirect path resolution", async ({ request }) => {
  expect(await res(request, "populateServlet.redirect", { target: "//path" })).toMatchObject({ resolvedAgainst: "requestUrl" });
  expect(await res(request, "populateServlet.redirect", { target: "/path" })).toMatchObject({ resolvedAgainst: "applicationContext" });
  });

  // case: SWHJ9-C-2361@v1
  test("[SWHJ9-C-2361] Resource path to URL with fallback", async ({ request }) => {
  expect(await res(request, "populateServlet.resolve", { path: "http://h/x.xml" })).toMatchObject({ url: "http://h/x.xml" });
  expect(await res(request, "populateServlet.resolve", { path: "/unresolvable" })).toMatchObject({ path: "/unresolvable" });
  });

  // case: SWHJ9-C-2362@v1
  test("[SWHJ9-C-2362] SQL loading stops after selected database", async ({ request }) => {
  expect(await res(request, "populateServlet.loadSql", { database: "cloudscape" })).toMatchObject({ interruptedAfterSection: true, databases: ["cloudscape"] });
  });

  // case: SWHJ9-C-2363@v1
  test("[SWHJ9-C-2363] Statement text accumulated", async ({ request }) => {
  expect(await res(request, "sqlHandler.characters", { chunks: ["sel", "ect 1"] })).toMatchObject({ text: "select 1" });
  });

  // case: SWHJ9-C-2364@v1
  test("[SWHJ9-C-2364] End of DatabaseStatements stops parsing", async ({ request }) => {
  expect(await res(request, "sqlHandler.endElement", { element: "DatabaseStatements" })).toMatchObject({ statementsFinalised: true, parsingStopped: true });
  });

  // case: SWHJ9-C-2365@v1
  test("[SWHJ9-C-2365] Loader begins record on start element", async ({ request }) => {
  expect(await res(request, "loader.startRecord", { lazy: false })).toMatchObject({ collecting: true, created: false });
  expect(await res(request, "loader.startRecord", { lazy: true })).toMatchObject({ collecting: true, created: true });
  const f = await failure(request, "loader.startRecord", { lazy: true, inject: { fail: "create", message: "m" } });
  expect(f.errorType).toBe("SAXException");
  expect(f.error).toContain("m");
  });

  // case: SWHJ9-C-2366@v1
  test("[SWHJ9-C-2366] Event without action does nothing; actions reused", async ({ request }) => {
  expect(await res(request, "actions.handle", { event: "unknown" })).toBeNull();
  const a = await res(request, "actions.handle", { event: "known" });
  const b = await res(request, "actions.handle", { event: "known" });
  expect(b.instanceId).toBe(a.instanceId);
  const f = await run(request, "actions.handle", { event: "broken", inject: { fail: "create" } });
  expect(f.error ?? f.errorType).toBeTruthy();
  expect(f.stderr?.some((l) => l.startsWith("StateMachine: error loading ")), "error is logged").toBe(true);
  expect(f.result ?? null, "null response").toBeNull();
  });

  // case: SWHJ9-C-2367@v1
  test("[SWHJ9-C-2367] Account loader creates contact and card loaders", async ({ request }) => {
  expect(await res(request, "populate.construct", { populator: "account", rootTag: "Account" })).toMatchObject({ rootTag: "Account", contactLoaderRootTag: "Account", creditCardLoaderRootTag: "Account" });
  });

  // case: SWHJ9-C-2368@v1
  test("[SWHJ9-C-2368] Category populator built with categories root", async ({ request }) => {
  expect(await res(request, "populate.construct", { populator: "category", sql: { k: "v" } })).toMatchObject({ rootTag: (await res(request, "constant", { name: "xml.category" })).root, sql: { k: "v" } });
  });

  // case: SWHJ9-C-2369@v1
  test("[SWHJ9-C-2369] Item populator built with items root", async ({ request }) => {
  expect(await res(request, "populate.construct", { populator: "item", sql: { k: "v" } })).toMatchObject({ rootTag: await res(request, "constant", { name: "xml.items" }), sql: { k: "v" } });
  });

  // case: SWHJ9-C-2370@v1
  test("[SWHJ9-C-2370] Product populator built with products root", async ({ request }) => {
  expect(await res(request, "populate.construct", { populator: "product", sql: { k: "v" } })).toMatchObject({ rootTag: rootOf(await res(request, "constant", { name: "xml.products" })), sql: { k: "v" } });
  });

  // case: SWHJ9-C-2371@v1
  test("[SWHJ9-C-2371] Execute SQL by key", async ({ request }) => {
  expect(await res(request, "sql.execute", { key: "category.check" })).toMatchObject({ executed: true, result: expect.anything() });
  expect((await failure(request, "sql.execute", { key: "nope.nope" })).error).toBe("No statement found for: nope.nope");
  });

  // case: SWHJ9-C-2372@v1
  test("[SWHJ9-C-2372] Profile loading creates profile", async ({ request }) => {
  const id = uid("pf");
  const r = await res(request, "populate.createProfile", { userId: id, language: "en_US", favoriteCategory: "REPTILES", myList: true, banner: false });
  expect(r).toMatchObject({ language: "en_US", favoriteCategory: "REPTILES", myList: true, banner: false });
  expect((await failure(request, "populate.createProfile", { userId: id, inject: { fail: "create" } })).error).toMatch(/^Could not create: /);
  });

  // case: SWHJ9-C-2373@v1
  test("[SWHJ9-C-2373] ID generator locates Counter home at creation", async ({ request }) => {
  expect(await res(request, "uniqueId.create", {})).toMatchObject({ counterHomeLocated: true });
  expect((await failure(request, "uniqueId.create", { inject: { fail: "lookup" } })).error).toMatch(/^UniqueIdGeneratorEJB Got naming exception! /);
  });

  // case: SWHJ9-C-2374@v1
  test("[SWHJ9-C-2374] Unique id per prefix counter", async ({ request }) => {
  const a = uid("A"), b = uid("B");
  const a1 = await res(request, "uniqueId.get", { prefix: a });
  const a2 = await res(request, "uniqueId.get", { prefix: a });
  const b1 = await res(request, "uniqueId.get", { prefix: b });
  expect(a1).not.toBe(a2);
  expect(String(a1)).toContain(a);
  expect(String(a2)).toContain(a);
  expect(String(b1)).toContain(b);
  const a3 = await res(request, "uniqueId.get", { prefix: a });
  const b2 = await res(request, "uniqueId.get", { prefix: b });
  expect(a3, "A advances on its own").not.toBe(a2);
  expect(b2, "B advances on its own").not.toBe(b1);
  expect(Number(String(b1).slice(String(b1).indexOf(b) + b.length)), "B is not advanced by A requests").toBe(Number(String(a1).slice(String(a1).indexOf(a) + a.length)));
  });

  // case: SWHJ9-C-2375@v1
  test("[SWHJ9-C-2375] First child element by name and namespace", async ({ request }) => {
  const xml = '<r xmlns:p="urn:p"><p:a/></r>';
  expect(await res(request, "xml.getChildNS", { xml, name: "a", ns: "urn:p" })).not.toBeNull();
  expect((await failure(request, "xml.getChildNS", { xml, name: "z", ns: "urn:p", required: true })).error).toContain("z");
  expect(await res(request, "xml.getChildNS", { xml, name: "z", ns: "urn:p", required: false })).toBeNull();
  });

  // case: SWHJ9-C-2376@v1
  test("[SWHJ9-C-2376] Later sibling with same name and namespace", async ({ request }) => {
  expect(await res(request, "xml.getNextSiblingNS", { xml: '<r xmlns:p="urn:p"><p:a id="1"/><p:a id="2"/></r>', from: 0 })).toMatchObject({ attributes: { id: "2" } });
  });

  // case: SWHJ9-C-2377@v1
  test("[SWHJ9-C-2377] First following sibling matching", async ({ request }) => {
  expect(await res(request, "xml.getNextSiblingNS", { xml: '<r><a/><b/><c id="x"/></r>', from: 0, name: "c", searchAll: true })).toMatchObject({ attributes: { id: "x" } });
  expect((await failure(request, "xml.getNextSiblingNS", { xml: "<r><a/></r>", from: 0, name: "c", searchAll: true, required: true })).error).toBeTruthy();
  expect(await res(request, "xml.getNextSiblingNS", { xml: "<r><a/></r>", from: 0, name: "c", searchAll: true, required: false })).toBeNull();
  });

  // case: SWHJ9-C-2378@v1
  test("[SWHJ9-C-2378] Category details check, drop, create", async ({ request }) => {
  expect(await res(request, "sql.cycle", { table: "category_details" })).toMatchObject({ checked: true, dropped: true, created: true });
  });

  // case: SWHJ9-C-2379@v1
  test("[SWHJ9-C-2379] Customer populator passes root tag to sub-populators", async ({ request }) => {
  expect(await res(request, "populate.construct", { populator: "customer", rootTag: "Customer" })).toMatchObject({ accountRootTag: "Customer", profileRootTag: "Customer" });
  });

  // case: SWHJ9-C-2380@v1
  test("[SWHJ9-C-2380] Item details populate without connection prints", async ({ request }) => {
  expect(await res(request, "populate.itemDetails", { connection: false })).toMatchObject({ printed: true, inserted: false });
  expect(await res(request, "populate.itemDetails", { connection: true })).toMatchObject({ printed: false, inserted: true });
  expect(await res(request, "populate.itemDetails", { update: true })).toMatchObject({ changed: false });
  });

  // case: SWHJ9-C-2381@v1
  test("[SWHJ9-C-2381] Item details check, drop, create", async ({ request }) => {
  expect(await res(request, "sql.cycle", { table: "item_details" })).toMatchObject({ checked: true, dropped: true, created: true });
  });

  // case: SWHJ9-C-2382@v1
  test("[SWHJ9-C-2382] Product details populate without connection prints", async ({ request }) => {
  expect(await res(request, "populate.productDetails", { connection: false })).toMatchObject({ printed: true, inserted: false });
  expect(await res(request, "populate.productDetails", { connection: true })).toMatchObject({ printed: false, inserted: true });
  expect(await res(request, "populate.productDetails", { update: true })).toMatchObject({ changed: false });
  });

  // case: SWHJ9-C-2383@v1
  test("[SWHJ9-C-2383] Product details check, drop, create", async ({ request }) => {
  expect(await res(request, "sql.cycle", { table: "product_details" })).toMatchObject({ checked: true, dropped: true, created: true });
  });

  // case: SWHJ9-C-2384@v1
  test("[SWHJ9-C-2384] Profile created from seed element", async ({ request }) => {
  expect(await res(request, "seed.parseProfile", { xml: "<Profile><PreferredLanguage>en-US</PreferredLanguage><FavoriteCategory>REPTILES</FavoriteCategory><MyListPreference>true</MyListPreference><BannerPreference>false</BannerPreference></Profile>" })).toMatchObject({ language: expect.stringMatching(/^en.US$/), favoriteCategory: "REPTILES", myList: true, banner: false });
  });

  // case: SWHJ9-C-2385@v1
  test("[SWHJ9-C-2385] User created from seed element", async ({ request }) => {
  expect(await res(request, "seed.parseUser", { xml: '<User id="j2ee"><Password>pw</Password></User>' })).toMatchObject({ id: "j2ee", password: "pw" });
  });

  // case: SWHJ9-C-2386@v1
  test("[SWHJ9-C-2386] Address text form", async ({ request }) => {
  const s = await res(request, "address.toString", { streetName1: "1 Main", streetName2: "Apt", city: "Oslo", state: "CA", zipCode: "94", country: "US" });
  expect(s).toBe("Address[streeName1=1 Main, streetName2=Apt, city=Oslo, state=CA, zipCode=94, country=US]");
  });

  // case: SWHJ9-C-2387@v1
  test("[SWHJ9-C-2387] Category load prints or runs insert", async ({ request }) => {
  expect(await res(request, "populate.category", { connection: false })).toMatchObject({ printed: true, executed: false });
  expect(await res(request, "populate.category", { connection: true })).toMatchObject({ printed: false, executed: true });
  });

  // case: SWHJ9-C-2388@v1
  test("[SWHJ9-C-2388] Category check true only if both pass", async ({ request }) => {
  for (const [a, b] of [[true, true], [true, false], [false, true], [false, false]] as const) expect(await res(request, "populate.categoryCheck", { checks: [a, b] })).toBe(a && b);
  });

  // case: SWHJ9-C-2389@v1
  test("[SWHJ9-C-2389] Category table created before details", async ({ request }) => {
  expect((await res(request, "populate.createTables", { populator: "category" })).order).toEqual(["category", "category_details"]);
  });

  // case: SWHJ9-C-2390@v1
  test("[SWHJ9-C-2390] Item load prints or runs insert", async ({ request }) => {
  expect(await res(request, "populate.item", { connection: false })).toMatchObject({ printed: true, executed: false });
  expect(await res(request, "populate.item", { connection: true })).toMatchObject({ printed: false, executed: true });
  expect(await res(request, "populate.item", { update: true })).toMatchObject({ changed: false });
  });

  // case: SWHJ9-C-2391@v1
  test("[SWHJ9-C-2391] Item check true only if both pass", async ({ request }) => {
  for (const [a, b] of [[true, true], [true, false], [false, true], [false, false]] as const) expect(await res(request, "populate.itemCheck", { checks: [a, b] })).toBe(a && b);
  });

  // case: SWHJ9-C-2392@v1
  test("[SWHJ9-C-2392] Item details dropped first silently", async ({ request }) => {
  expect(await res(request, "populate.dropTables", { populator: "item", detailsMissing: true })).toMatchObject({ order: ["item_details", "item"], detailsErrorsSilent: true });
  });

  // case: SWHJ9-C-2393@v1
  test("[SWHJ9-C-2393] Item table created before details", async ({ request }) => {
  expect((await res(request, "populate.createTables", { populator: "item" })).order).toEqual(["item", "item_details"]);
  });

  // case: SWHJ9-C-2394@v1
  test("[SWHJ9-C-2394] Product load prints or runs insert", async ({ request }) => {
  expect(await res(request, "populate.product", { connection: false })).toMatchObject({ printed: true, executed: false });
  expect(await res(request, "populate.product", { connection: true })).toMatchObject({ printed: false, executed: true });
  expect(await res(request, "populate.product", { update: true })).toMatchObject({ changed: false });
  });

  // case: SWHJ9-C-2395@v1
  test("[SWHJ9-C-2395] Product check true only if both pass", async ({ request }) => {
  for (const [a, b] of [[true, true], [true, false], [false, true], [false, false]] as const) expect(await res(request, "populate.productCheck", { checks: [a, b] })).toBe(a && b);
  });

  // case: SWHJ9-C-2396@v1
  test("[SWHJ9-C-2396] Product details dropped first, failures swallowed", async ({ request }) => {
  const r = await res(request, "populate.dropTables", { populator: "product", detailsFails: true });
  expect(r).toMatchObject({ order: ["product_details", "product"], detailsErrorsSilent: true, productDropped: true });
  });

  // case: SWHJ9-C-2397@v1
  test("[SWHJ9-C-2397] Product table created before details", async ({ request }) => {
  expect((await res(request, "populate.createTables", { populator: "product" })).order).toEqual(["product", "product_details"]);
  });

  // case: SWHJ9-C-2398@v1
  test("[SWHJ9-C-2398] Supplier loader data file default", async ({ request }) => {
  expect((await res(request, "populateServlet.init", { dataFile: "/x.xml", supplier: true })).dataFile).toBe("/x.xml");
  expect((await res(request, "populateServlet.init", { supplier: true })).dataFile).toBe("/populate/Populate-UTF8.xml");
  });

  // case: SWHJ9-C-2399@v1
  test("[SWHJ9-C-2399] Populate request reads parameters", async ({ request }) => {
  const r = await res(request, "populateServlet.request", { successPage: "/ok", errorPage: "/err", forcefully: "true", referer: "/ref" });
  expect(r).toMatchObject({ successPage: "/ok", errorPage: "/err", referer: "/ref", forced: true });
  expect((await res(request, "populateServlet.request", { forcefully: "false" })).forced).toBe(false);
  });

  // case: SWHJ9-C-2400@v1
  test("[SWHJ9-C-2400] GET and POST populate identically", async ({ request }) => {
  expect(await res(request, "populateServlet.request", { method: "GET" })).toEqual(await res(request, "populateServlet.request", { method: "POST" }));
  });

  // case: SWHJ9-C-2401@v1
  test("[SWHJ9-C-2401] Create or update failure surfaces as parse error", async ({ request }) => {
  expect((await failure(request, "loader.endRecord", { created: false, inject: { fail: "create" } })).errorType).toBe("SAXException");
  });

  // case: SWHJ9-C-2402@v1
  test("[SWHJ9-C-2402] Seed address created with all fields", async ({ request }) => {
  const a = { streetName1: "1", streetName2: "2", city: "c", state: "s", zipCode: "z", country: "us" };
  expect(await res(request, "populate.address", a)).toMatchObject(a);
  expect((await failure(request, "populate.address", { ...a, inject: { fail: "lookup" } })).error).toMatch(/^Could not create: /);
  });

  // case: SWHJ9-C-2403@v1
  test("[SWHJ9-C-2403] Catalog XML root Catalog", async ({ request }) => {
  await konst(request, "xml.catalogRoot", "Catalog");
  });

  // case: SWHJ9-C-2404@v1
  test("[SWHJ9-C-2404] Catalog populator creates three sub-populators", async ({ request }) => {
  expect(await res(request, "populate.construct", { populator: "catalog" })).toMatchObject({ subPopulators: ["category", "product", "item"] });
  });

  // case: SWHJ9-C-2405@v1
  test("[SWHJ9-C-2405] Catalog XML filter chain order", async ({ request }) => {
  expect((await res(request, "populate.construct", { populator: "catalog" })).filterOrder).toEqual(["category", "product", "item"]);
  });

  // case: SWHJ9-C-2406@v1
  test("[SWHJ9-C-2406] Tables dropped item, product, category", async ({ request }) => {
  expect(await res(request, "populate.dropTables", { populator: "catalog", failures: true })).toMatchObject({ order: ["item", "product", "category"], failuresIgnored: true });
  });

  // case: SWHJ9-C-2407@v1
  test("[SWHJ9-C-2407] Tables created category, product, item", async ({ request }) => {
  expect((await res(request, "populate.createTables", { populator: "catalog" })).order).toEqual(["category", "product", "item"]);
  });

  // case: SWHJ9-C-2408@v1
  test("[SWHJ9-C-2408] Seed credit card created", async ({ request }) => {
  const c = { cardNumber: "4", cardType: "VISA", expiryDate: "01/30" };
  expect(await res(request, "populate.creditCard", c)).toMatchObject(c);
  expect((await failure(request, "populate.creditCard", { ...c, inject: { fail: "lookup" } })).error).toMatch(/^Could not create: /);
  });

  // case: SWHJ9-C-2409@v1
  test("[SWHJ9-C-2409] Contact post-create attaches empty address", async ({ request }) => {
  expect(await res(request, "contactInfo.postCreateEmpty", {})).toMatchObject({ address: { city: null }, addressAttached: true });
  expect((await failure(request, "contactInfo.postCreateEmpty", { inject: { fail: "lookup" } })).error).toContain("ContactInfoEJB error: ServiceLocator exception looking up address");
  });

  // case: SWHJ9-C-2410@v1
  test("[SWHJ9-C-2410] Address populator handler for address tag", async ({ request }) => {
  expect(await res(request, "populate.construct", { populator: "address" })).toMatchObject({ handlerTag: "Address" });
  expect(await res(request, "populate.address", { update: true })).toMatchObject({ changed: false });
  });

  // case: SWHJ9-C-2411@v1
  test("[SWHJ9-C-2411] Credit card populator handler", async ({ request }) => {
  expect(await res(request, "populate.construct", { populator: "creditCard" })).toMatchObject({ handlerTag: "CreditCard" });
  expect(await res(request, "populate.creditCard", { update: true })).toMatchObject({ changed: false });
  });

  // case: SWHJ9-C-2412@v1
  test("[SWHJ9-C-2412] Account check ANDs contact and card checks", async ({ request }) => {
  for (const [a, b] of [[true, true], [true, false], [false, true], [false, false]] as const) expect(await res(request, "populate.accountCheck", { checks: [a, b] })).toBe(a && b);
  });

  // case: SWHJ9-C-2413@v1
  test("[SWHJ9-C-2413] Populated account is Active", async ({ request }) => {
  expect(await res(request, "populate.account", {})).toMatchObject({ status: "Active" });
  expect((await failure(request, "populate.account", { inject: { fail: "lookup" } })).error).toMatch(/^Could not create: /);
  });

  // case: SWHJ9-C-2414@v1
  test("[SWHJ9-C-2414] Contact info from seed XML", async ({ request }) => {
  expect(await res(request, "seed.parseContactInfo", { xml: "<ContactInfo><FamilyName>L</FamilyName><GivenName>A</GivenName><Address><StreetName>1</StreetName><City>c</City><State>s</State><ZipCode>z</ZipCode></Address><Email>a@b.c</Email><Phone>5</Phone></ContactInfo>" })).toMatchObject({ familyName: "L", givenName: "A", email: "a@b.c", telephone: "5", address: { city: "c" } });
  });

  // case: SWHJ9-C-2415@v1
  test("[SWHJ9-C-2415] Contact info update has no effect", async ({ request }) => {
  expect(await res(request, "populate.contactInfo", { update: true })).toMatchObject({ changed: false });
  });

  // case: SWHJ9-C-2416@v1
  test("[SWHJ9-C-2416] Account built from contact and card data", async ({ request }) => {
  expect(await res(request, "seed.parseAccount", { xml: "<Account><ContactInfo><FamilyName>L</FamilyName></ContactInfo><CreditCard><CardNumber>4</CardNumber></CreditCard></Account>" })).toMatchObject({ contactInfo: { familyName: "L" }, creditCard: { cardNumber: "4" } });
  });

  // case: SWHJ9-C-2417@v1
  test("[SWHJ9-C-2417] Account update ignored", async ({ request }) => {
  expect(await res(request, "populate.account", { update: true })).toMatchObject({ changed: false });
  });

  // case: SWHJ9-C-2418@v1
  test("[SWHJ9-C-2418] Customer update leaves existing unchanged", async ({ request }) => {
  const id = uid("cu");
  await put(request, "customer", { userId: id, accountId: "A1" });
  await res(request, "populate.customer", { userId: id, accountId: "A2", update: true });
  expect((await rows(request, "customer", { userId: id }))[0].accountId).toBe("A1");
  });

  // case: SWHJ9-C-2419@v1
  test("[SWHJ9-C-2419] Seed customer created from XML", async ({ request }) => {
  const r = await res(request, "seed.parseCustomer", { xml: '<Customer id="c9"><Account><ContactInfo><FamilyName>L</FamilyName></ContactInfo><CreditCard><CardNumber>4</CardNumber></CreditCard></Account><Profile><PreferredLanguage>en-US</PreferredLanguage><FavoriteCategory>REPTILES</FavoriteCategory><MyListPreference>true</MyListPreference><BannerPreference>false</BannerPreference></Profile></Customer>', create: true });
  expect(r).toMatchObject({ id: "c9", created: true });
  expect(r.account).toMatchObject({ contactInfo: { familyName: "L" }, creditCard: { cardNumber: "4" } });
  expect(r.profile).toMatchObject({ language: expect.stringMatching(/^en.US$/), favoriteCategory: "REPTILES", myList: true, banner: false });
  });
});

// a root-tag constant is a plain tag or an object carrying it as `root`
function rootOf(k: string | { root: string }): string {
  return typeof k === "string" ? k : k.root;
}
