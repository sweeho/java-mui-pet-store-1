import { expect, test } from "@playwright/test";
import { run, res, failure, desc, insert, put, rows, get, del, columns, roundTrip, konst, expectOp, uid } from "./harness";

// Written from the approved cases of data-model; each test cites its case above it.

test.describe("data-model: constants", () => {
  // case: SWHJ9-C-2010@v1
  test("[SWHJ9-C-2010] Address seed XML element names", async ({ request }) => {
  const k = await res(request, "constant", { name: "xml.address" });
  expect(k).toMatchObject({ Address: "Address", streetName0: "StreetName0" });
  });

  // case: SWHJ9-C-2011@v1
  test("[SWHJ9-C-2011] Address populator check always true", async ({ request }) => {
  for (const db of ["empty", "populated"]) expect(await res(request, "populate.addressCheck", { db }), db).toBe(true);
  });

  // case: SWHJ9-C-2012@v1
  test("[SWHJ9-C-2012] Category XML element names and id attribute", async ({ request }) => {
  expect(await res(request, "constant", { name: "xml.category" })).toMatchObject({ root: "Categories", element: "Category", idAttribute: "id" });
  });

  // case: SWHJ9-C-2013@v1
  test("[SWHJ9-C-2013] Credit card populator check always true", async ({ request }) => {
  expect(await res(request, "populate.creditCardCheck", {})).toBe(true);
  });

  // case: SWHJ9-C-2014@v1
  test("[SWHJ9-C-2014] ItemDetails element name", async ({ request }) => {
  await konst(request, "xml.itemDetails", "ItemDetails");
  });

  // case: SWHJ9-C-2015@v1
  test("[SWHJ9-C-2015] ListPrice element name", async ({ request }) => {
  await konst(request, "xml.listPrice", "ListPrice");
  });

  // case: SWHJ9-C-2016@v1
  test("[SWHJ9-C-2016] UnitCost element name", async ({ request }) => {
  await konst(request, "xml.unitCost", "UnitCost");
  });

  // case: SWHJ9-C-2017@v1
  test("[SWHJ9-C-2017] First attribute path", async ({ request }) => {
  await konst(request, "xml.attr0", "Attribute[0]");
  });

  // case: SWHJ9-C-2018@v1
  test("[SWHJ9-C-2018] Second attribute path", async ({ request }) => {
  await konst(request, "xml.attr1", "Attribute[1]");
  });

  // case: SWHJ9-C-2019@v1
  test("[SWHJ9-C-2019] Third attribute path", async ({ request }) => {
  await konst(request, "xml.attr2", "Attribute[2]");
  });

  // case: SWHJ9-C-2020@v1
  test("[SWHJ9-C-2020] Fourth attribute path", async ({ request }) => {
  await konst(request, "xml.attr3", "Attribute[3]");
  });

  // case: SWHJ9-C-2021@v1
  test("[SWHJ9-C-2021] Fifth attribute path", async ({ request }) => {
  await konst(request, "xml.attr4", "Attribute[4]");
  });

  // case: SWHJ9-C-2022@v1
  test("[SWHJ9-C-2022] Item Image element", async ({ request }) => {
  await konst(request, "xml.itemImage", "Image");
  });

  // case: SWHJ9-C-2023@v1
  test("[SWHJ9-C-2023] Item Description element", async ({ request }) => {
  await konst(request, "xml.itemDescription", "Description");
  });

  // case: SWHJ9-C-2024@v1
  test("[SWHJ9-C-2024] Item details locale from xml:lang", async ({ request }) => {
  await konst(request, "xml.itemLocale", "ItemDetails/@xml:lang");
  expect((await res(request, "seed.parseItemDetails", { xml: '<ItemDetails xml:lang="ja-JP"><ListPrice>1</ListPrice></ItemDetails>' })).locale).toBe("ja_JP");
  });

  // case: SWHJ9-C-2025@v1
  test("[SWHJ9-C-2025] Item details populator keeps root tag and statements", async ({ request }) => {
  expect(await res(request, "populate.construct", { populator: "itemDetails", rootTag: "Items", sql: { "item_details.insert": "x" } })).toMatchObject({ rootTag: "Items", sql: { "item_details.insert": "x" } });
  });

  // case: SWHJ9-C-2026@v1
  test("[SWHJ9-C-2026] Items root element", async ({ request }) => {
  await konst(request, "xml.items", "Items");
  });

  // case: SWHJ9-C-2027@v1
  test("[SWHJ9-C-2027] Item element", async ({ request }) => {
  await konst(request, "xml.item", "Item");
  });

  // case: SWHJ9-C-2028@v1
  test("[SWHJ9-C-2028] Item id from Item/@id", async ({ request }) => {
  expect(await res(request, "seed.parseItem", { xml: '<Item id="EST-1" product="P"/>' })).toMatchObject({ id: "EST-1" });
  });

  // case: SWHJ9-C-2029@v1
  test("[SWHJ9-C-2029] Item product from Item/@product, insert order", async ({ request }) => {
  const r = await res(request, "seed.parseItem", { xml: '<Item id="EST-1" product="FI-SW-01"/>', insert: true });
  expect(r).toMatchObject({ product: "FI-SW-01", parameters: ["EST-1", "FI-SW-01"] });
  });

  // case: SWHJ9-C-2030@v1
  test("[SWHJ9-C-2030] Populate exception keeps message and wrapped error", async ({ request }) => {
  await expectOp(request, "populateException.create", {"message":"m","wrapped":"w"}, {"message":"m","wrapped":"w"});
  });

  // case: SWHJ9-C-2031@v1
  test("[SWHJ9-C-2031] Populate exception message-only wraps nothing", async ({ request }) => {
  await expectOp(request, "populateException.create", {"message":"m"}, {"wrapped":null});
  });

  // case: SWHJ9-C-2032@v1
  test("[SWHJ9-C-2032] Populate exception exception-only has no message", async ({ request }) => {
  await expectOp(request, "populateException.create", {"wrapped":"w"}, {"message":null});
  });

  // case: SWHJ9-C-2033@v1
  test("[SWHJ9-C-2033] Populate exception root cause", async ({ request }) => {
  expect(await res(request, "populateException.rootCause", { nested: ["a", "b", "c"] })).toBe("c");
  expect(await res(request, "populateException.rootCause", { wrapped: "w" })).toBe("w");
  expect(await res(request, "populateException.rootCause", {})).toBe("self");
  });

  // case: SWHJ9-C-2034@v1
  test("[SWHJ9-C-2034] Create operation name", async ({ request }) => {
  await konst(request, "sql.op.create", "create");
  });

  // case: SWHJ9-C-2035@v1
  test("[SWHJ9-C-2035] Insert operation name", async ({ request }) => {
  await konst(request, "sql.op.insert", "insert");
  });

  // case: SWHJ9-C-2036@v1
  test("[SWHJ9-C-2036] Drop operation name", async ({ request }) => {
  await konst(request, "sql.op.drop", "drop");
  });

  // case: SWHJ9-C-2037@v1
  test("[SWHJ9-C-2037] Check operation name", async ({ request }) => {
  await konst(request, "sql.op.check", "check");
  });

  // case: SWHJ9-C-2038@v1
  test("[SWHJ9-C-2038] Populate tool database driver", async ({ request }) => {
  await konst(request, "populate.driver", "RmiJdbc.RJDriver");
  });

  // case: SWHJ9-C-2039@v1
  test("[SWHJ9-C-2039] Populate utility class not instantiable", async ({ request }) => {
  await failure(request, "populateUtil.instantiate", {});
  });

  // case: SWHJ9-C-2040@v1
  test("[SWHJ9-C-2040] ProductDetails element", async ({ request }) => {
  await konst(request, "xml.productDetails", "ProductDetails");
  });

  // case: SWHJ9-C-2041@v1
  test("[SWHJ9-C-2041] Product Name element", async ({ request }) => {
  await konst(request, "xml.productName", "Name");
  });

  // case: SWHJ9-C-2042@v1
  test("[SWHJ9-C-2042] Product Image element", async ({ request }) => {
  await konst(request, "xml.productImage", "Image");
  });

  // case: SWHJ9-C-2043@v1
  test("[SWHJ9-C-2043] Product Description element", async ({ request }) => {
  await konst(request, "xml.productDescription", "Description");
  });

  // case: SWHJ9-C-2044@v1
  test("[SWHJ9-C-2044] Product details populator keeps root tag and statements", async ({ request }) => {
  expect(await res(request, "populate.construct", { populator: "productDetails", rootTag: "Products", sql: { "k": "v" } })).toMatchObject({ rootTag: "Products", sql: { k: "v" } });
  });

  // case: SWHJ9-C-2045@v1
  test("[SWHJ9-C-2045] Products root element", async ({ request }) => {
  expect((await res(request, "seed.parseProducts", { xml: '<Products><Product id="P" category="C"/></Products>' })).root).toBe("Products");
  });

  // case: SWHJ9-C-2046@v1
  test("[SWHJ9-C-2046] Product element tag", async ({ request }) => {
  expect((await res(request, "seed.parseProducts", { xml: '<Products><Product id="P" category="C"/></Products>' })).products).toHaveLength(1);
  });

  // case: SWHJ9-C-2047@v1
  test("[SWHJ9-C-2047] Product id and category insert order", async ({ request }) => {
  expect(await res(request, "seed.parseProduct", { xml: '<Product id="FI-SW-01" category="FISH"/>', insert: true })).toMatchObject({ id: "FI-SW-01", category: "FISH", parameters: ["FI-SW-01", "FISH"] });
  });

  // case: SWHJ9-C-2048@v1
  test("[SWHJ9-C-2048] Profile home JNDI name", async ({ request }) => {
  await konst(request, "jndi.profile", "java:comp/env/ejb/Profile");
  });

  // case: SWHJ9-C-2049@v1
  test("[SWHJ9-C-2049] Profile XML element names", async ({ request }) => {
  const k = await res(request, "constant", { name: "xml.profile" });
  expect(Object.keys(k)).toHaveLength(5);
  expect(Object.values(k)).toEqual(expect.arrayContaining(["PreferredLanguage", "FavoriteCategory", "MyListPreference", "BannerPreference"]));
  });

  // case: SWHJ9-C-2050@v1
  test("[SWHJ9-C-2050] Profile loader keeps root tag", async ({ request }) => {
  expect(await res(request, "populate.construct", { populator: "profile", rootTag: "Profile" })).toMatchObject({ rootTag: "Profile" });
  });

  // case: SWHJ9-C-2051@v1
  test("[SWHJ9-C-2051] Profile populator check never blocks", async ({ request }) => {
  expect(await res(request, "populate.profileCheck", {})).toBe(true);
  });

  // case: SWHJ9-C-2052@v1
  test("[SWHJ9-C-2052] User home JNDI name", async ({ request }) => {
  await konst(request, "jndi.user", "java:comp/env/ejb/User");
  });

  // case: SWHJ9-C-2053@v1
  test("[SWHJ9-C-2053] User XML names", async ({ request }) => {
  const k = await res(request, "constant", { name: "xml.user" });
  expect(k).toMatchObject({ root: "Users", element: "User" });
  });

  // case: SWHJ9-C-2054@v1
  test("[SWHJ9-C-2054] User loader keeps root tag", async ({ request }) => {
  expect(await res(request, "populate.construct", { populator: "user", rootTag: "Users" })).toMatchObject({ rootTag: "Users" });
  });

  // case: SWHJ9-C-2055@v1
  test("[SWHJ9-C-2055] Loader state values", async ({ request }) => {
  expect(await res(request, "constant", { name: "loader.states" })).toEqual({ OFF: 0, READY: 1, PARSING: 2 });
  });

  // case: SWHJ9-C-2056@v1
  test("[SWHJ9-C-2056] Handler keeps tags and lazy flag", async ({ request }) => {
  expect(await res(request, "handler.construct", { rootTag: "R", elementTag: "E", lazy: true })).toMatchObject({ rootTag: "R", elementTag: "E", lazy: true });
  });

  // case: SWHJ9-C-2057@v1
  test("[SWHJ9-C-2057] Fatal parse error stops loading", async ({ request }) => {
  const b = await run(request, "xml.parseFatal", { handler: "loader" });
  expect(b.error ?? b.errorType).toBeTruthy();
  expect(b.stderr?.length ?? 0).toBeGreaterThan(0);
  });

  // case: SWHJ9-C-2058@v1
  test("[SWHJ9-C-2058] Non-fatal problems printed and ignored", async ({ request }) => {
  const b = await run(request, "xml.parseError", { handler: "loader" });
  expect(b.result.continued).toBe(true);
  expect(b.stderr?.length ?? 0).toBeGreaterThan(0);
  });

  // case: SWHJ9-C-2059@v1
  test("[SWHJ9-C-2059] xml:lang en-US becomes en_US", async ({ request }) => {
  expect(await res(request, "handler.attribute", { name: "xml:lang", value: "en-US" })).toBe("en_US");
  });

  // case: SWHJ9-C-2060@v1
  test("[SWHJ9-C-2060] Missing value falls back to context", async ({ request }) => {
  expect(await res(request, "handler.lookup", { name: "n", context: "C" })).toBe("C");
  });

  // case: SWHJ9-C-2061@v1
  test("[SWHJ9-C-2061] Parser warning printed and loading continues", async ({ request }) => {
  const b = await run(request, "xml.parseWarning", { handler: "loader" });
  expect(b.result.continued).toBe(true);
  expect(b.stderr?.length ?? 0).toBeGreaterThan(0);
  });

  // case: SWHJ9-C-2062@v1
  test("[SWHJ9-C-2062] Populate servlet files for Cloudscape", async ({ request }) => {
  expect((await desc(request, "web")).populate).toMatchObject({ database: "cloudscape", sqlFile: expect.stringMatching(/\.xml$/), dataFile: expect.stringMatching(/\.xml$/) });
  });

  // case: SWHJ9-C-2063@v1
  test("[SWHJ9-C-2063] Catalog database resource reference", async ({ request }) => {
  expect((await desc(request, "datasources")).petstore).toMatchObject({ name: "jdbc/petstore/PetStoreDB", user: "estoreuser" });
  });

  // case: SWHJ9-C-2064@v1
  test("[SWHJ9-C-2064] Account table created on deploy", async ({ request }) => {
  await res(request, "deploy.cycle", { phase: "deploy" });
  const c = await columns(request, "AccountEJBTable");
  expect(c.length).toBeGreaterThan(0);
  for (const name of ["status","creditCard","contactInfo"]) expect(c.map((x) => x.name.toLowerCase()), name).toContain(name.toLowerCase());
  expect(c.some((x) => x.key)).toBe(true);
  });

  // case: SWHJ9-C-2065@v1
  test("[SWHJ9-C-2065] Customer store updates links by user id", async ({ request }) => {
  const id = uid("cu");
  await put(request, "customer", { userId: id, accountId: "A1", profileId: "P1" });
  await res(request, "customer.store", { userId: id, accountId: "A2", profileId: "P2" });
  expect((await rows(request, "customer", { userId: id }))[0]).toMatchObject({ accountId: "A2", profileId: "P2" });
  });

  // case: SWHJ9-C-2066@v1
  test("[SWHJ9-C-2066] Customer load reads links", async ({ request }) => {
  const id = uid("cu");
  await put(request, "customer", { userId: id, accountId: "A1", profileId: "P1" });
  expect(await res(request, "customer.load", { userId: id })).toMatchObject({ accountId: "A1", profileId: "P1" });
  });

  // case: SWHJ9-C-2067@v1
  test("[SWHJ9-C-2067] Customer remove deletes row", async ({ request }) => {
  const id = uid("cu");
  const { id: rid } = await put(request, "customer", { userId: id });
  expect(await del(request, "customer", rid)).toBe(true);
  expect(await rows(request, "customer", { userId: id })).toEqual([]);
  });

  // case: SWHJ9-C-2068@v1
  test("[SWHJ9-C-2068] Customer create inserts links and id", async ({ request }) => {
  const id = uid("cu");
  await res(request, "customer.create", { userId: id, accountId: "A", profileId: "P" });
  expect((await rows(request, "customer", { userId: id }))[0]).toMatchObject({ userId: id, accountId: "A", profileId: "P" });
  });

  // case: SWHJ9-C-2069@v1
  test("[SWHJ9-C-2069] Customer table columns and key", async ({ request }) => {
  await res(request, "deploy.cycle", { phase: "deploy" });
  const c = await columns(request, "CustomerEJBTable");
  expect(c.length).toBeGreaterThan(0);
  for (const name of ["userId","accountId","profileId"]) expect(c.map((x) => x.name.toLowerCase()), name).toContain(name.toLowerCase());
  expect(c.some((x) => x.key)).toBe(true);
  });

  // case: SWHJ9-C-2070@v1
  test("[SWHJ9-C-2070] List all customers", async ({ request }) => {
  const ids = [uid("cu"), uid("cu")];
  for (const i of ids) await put(request, "customer", { userId: i });
  const all = await res(request, "customer.findAll", {});
  for (const i of ids) expect(all).toContain(i);
  });

  // case: SWHJ9-C-2071@v1
  test("[SWHJ9-C-2071] Profile store updates link and four preferences", async ({ request }) => {
  const { id } = await put(request, "profile", { userId: "u", language: "en_US", myList: false, favoriteCategory: "FISH", banner: false });
  await res(request, "profile.store", { id, userId: "u2", language: "ja_JP", myList: true, favoriteCategory: "DOGS", banner: true });
  expect(await get(request, "profile", id)).toMatchObject({ userId: "u2", language: "ja_JP", myList: true, favoriteCategory: "DOGS", banner: true });
  });

  // case: SWHJ9-C-2072@v1
  test("[SWHJ9-C-2072] Profile load reads five columns", async ({ request }) => {
  const p = { userId: "u", language: "en_US", myList: true, favoriteCategory: "FISH", banner: false };
  const { id } = await put(request, "profile", p);
  expect(await res(request, "profile.load", { id })).toMatchObject(p);
  });

  // case: SWHJ9-C-2073@v1
  test("[SWHJ9-C-2073] Profile remove deletes row", async ({ request }) => {
  const { id } = await put(request, "profile", { userId: "u" });
  expect(await del(request, "profile", id)).toBe(true);
  expect(await get(request, "profile", id)).toBeUndefined();
  });

  // case: SWHJ9-C-2074@v1
  test("[SWHJ9-C-2074] Profile create inserts six values", async ({ request }) => {
  const p = { userId: "u", language: "en_US", myList: true, favoriteCategory: "FISH", banner: false };
  const r = await res(request, "profile.create", p);
  expect(await get(request, "profile", r.id)).toMatchObject(p);
  });

  // case: SWHJ9-C-2075@v1
  test("[SWHJ9-C-2075] Counter bean published name", async ({ request }) => {
  expect((await desc(request, "jndi-names"))["ejb/petstore/uidgen/Counter"]).toBeTruthy();
  });

  // case: SWHJ9-C-2076@v1
  test("[SWHJ9-C-2076] Counter store updates value by name", async ({ request }) => {
  const name = uid("c");
  const { id } = await put(request, "counter", { name, counter: 1 });
  await res(request, "counter.store", { name, counter: 5 });
  expect((await get(request, "counter", id)).counter).toBe(5);
  });

  // case: SWHJ9-C-2077@v1
  test("[SWHJ9-C-2077] Counter load selects by name", async ({ request }) => {
  const name = uid("c");
  await put(request, "counter", { name, counter: 8 });
  expect(await res(request, "counter.load", { name })).toMatchObject({ counter: 8 });
  });

  // case: SWHJ9-C-2078@v1
  test("[SWHJ9-C-2078] Counter remove deletes row", async ({ request }) => {
  const name = uid("c");
  const { id } = await put(request, "counter", { name, counter: 1 });
  expect(await del(request, "counter", id)).toBe(true);
  expect(await rows(request, "counter", { name })).toEqual([]);
  });

  // case: SWHJ9-C-2079@v1
  test("[SWHJ9-C-2079] Counter create inserts value and name", async ({ request }) => {
  const name = uid("c");
  await res(request, "counter.create", { name, counter: 3 });
  expect((await rows(request, "counter", { name }))[0]).toMatchObject({ name, counter: 3 });
  });

  // case: SWHJ9-C-2080@v1
  test("[SWHJ9-C-2080] Counter table definition", async ({ request }) => {
  const c = await columns(request, "CounterEJBTable");
  expect(c.find((x) => x.name.toLowerCase() === "counter")).toMatchObject({ nullable: false, type: expect.stringMatching(/int/i) });
  expect(c.find((x) => x.name.toLowerCase() === "name")).toMatchObject({ key: true, length: 255 });
  expect(await insert(request, "CounterEJBTable", { name: uid("c"), counter: null })).toMatchObject({ accepted: false });
  });

  // case: SWHJ9-C-2081@v1
  test("[SWHJ9-C-2081] Counter table lifecycle and bean attributes", async ({ request }) => {
  await res(request, "deploy.cycle", { phase: "deploy" });
  expect((await desc(request, "tables")).names).toContain("CounterEJBTable");
  const s = await desc(request, "vendor-security");
  for (const b of ["Counter", "UniqueIdGenerator"]) expect(s[b]).toMatchObject({ transportGuarantee: "supported", authMethod: "USERNAME_PASSWORD", realm: "default" });
  expect((await desc(request, "datasources")).petstore.user).toBe("estoreuser");
  await res(request, "deploy.cycle", { phase: "undeploy" });
  expect((await desc(request, "tables")).names).not.toContain("CounterEJBTable");
  await res(request, "deploy.cycle", { phase: "deploy" });
  });

  // case: SWHJ9-C-2082@v1
  test("[SWHJ9-C-2082] Unique ID generator published name", async ({ request }) => {
  expect((await desc(request, "jndi-names"))["ejb/petstore/uidgen/UniqueIdGenerator"]).toBeTruthy();
  });

  // case: SWHJ9-C-2083@v1
  test("[SWHJ9-C-2083] Fatal parse error printed and stops", async ({ request }) => {
  const b = await run(request, "xml.parseFatal", { handler: "xml" });
  expect(b.error ?? b.errorType).toBeTruthy();
  expect(b.stderr?.length ?? 0).toBeGreaterThan(0);
  });

  // case: SWHJ9-C-2084@v1
  test("[SWHJ9-C-2084] Parser warnings printed and ignored", async ({ request }) => {
  const b = await run(request, "xml.parseWarning", { handler: "xml" });
  expect(b.result.continued).toBe(true);
  expect(b.stderr?.length ?? 0).toBeGreaterThan(0);
  });

  // case: SWHJ9-C-2085@v1
  test("[SWHJ9-C-2085] Populate servlet mapped to /Populate", async ({ request }) => {
  expect((await desc(request, "web")).servletMappings).toMatchObject({ "/Populate": expect.any(String) });
  expect(await res(request, "populateServlet.request", { dataFile: "/populate/Populate-UTF8.xml" })).toMatchObject({ dataFile: "/populate/Populate-UTF8.xml" });
  });

  // case: SWHJ9-C-2086@v1
  test("[SWHJ9-C-2086] Line items persisted in one table found by key", async ({ request }) => {
  const { id } = await put(request, "line_item", { itemId: "EST-1", quantity: 1 });
  await res(request, "lineItem.store", { id, quantity: 4 });
  expect((await get(request, "line_item", id)).quantity).toBe(4);
  expect(await res(request, "lineItem.findByPrimaryKey", { id })).toMatchObject({ id });
  expect(await del(request, "line_item", id)).toBe(true);
  });

  // case: SWHJ9-C-2087@v1
  test("[SWHJ9-C-2087] Addresses persisted in one table", async ({ request }) => {
  const { id } = await put(request, "address", { city: "A" });
  await res(request, "address.store", { id, city: "B" });
  expect((await get(request, "address", id)).city).toBe("B");
  expect(await res(request, "address.findByPrimaryKey", { id })).toMatchObject({ city: "B" });
  expect(await del(request, "address", id)).toBe(true);
  });

  // case: SWHJ9-C-2088@v1
  test("[SWHJ9-C-2088] Address table text columns lifecycle", async ({ request }) => {
  await res(request, "deploy.cycle", { phase: "deploy" });
  const c = await columns(request, "AddressEJBTable");
  expect(c.length).toBeGreaterThan(0);
  for (const name of ["zipCode","streetName1","streetName2","state","city","country"]) expect(c.map((x) => x.name.toLowerCase()), name).toContain(name.toLowerCase());
  expect(c.some((x) => x.key)).toBe(true);
  });

  // case: SWHJ9-C-2089@v1
  test("[SWHJ9-C-2089] Supplier orders table keyed by PO id", async ({ request }) => {
  const c = await columns(request, "SupplierOrderEJBTable");
  expect(c.find((x) => x.key)?.name.toLowerCase()).toMatch(/po/);
  });

  // case: SWHJ9-C-2090@v1
  test("[SWHJ9-C-2090] Contact info persisted in one table", async ({ request }) => {
  const { id } = await put(request, "contact_info", { familyName: "L" });
  await res(request, "contactInfo.store", { id, familyName: "M" });
  expect((await get(request, "contact_info", id)).familyName).toBe("M");
  expect(await res(request, "contactInfo.findByPrimaryKey", { id })).toMatchObject({ familyName: "M" });
  });

  // case: SWHJ9-C-2091@v1
  test("[SWHJ9-C-2091] Supplier contact info table created", async ({ request }) => {
  await res(request, "deploy.cycle", { phase: "deploy" });
  const c = await columns(request, "ContactInfoEJBTable");
  expect(c.length).toBeGreaterThan(0);
  for (const name of ["telephone","familyName","email","givenName"]) expect(c.map((x) => x.name.toLowerCase()), name).toContain(name.toLowerCase());
  expect(c.some((x) => x.key)).toBe(true);
  });

  // case: SWHJ9-C-2092@v1
  test("[SWHJ9-C-2092] Order/line-item join table created", async ({ request }) => {
  await res(request, "deploy.cycle", { phase: "deploy" });
  const c = await columns(request, "POLineItemEJBTable");
  expect(c.length).toBeGreaterThan(0);
  for (const name of ["lineItemId","orderId"]) expect(c.map((x) => x.name.toLowerCase()), name).toContain(name.toLowerCase());
  expect(c.some((x) => x.key)).toBe(true);
  });

  // case: SWHJ9-C-2093@v1
  test("[SWHJ9-C-2093] Address persists seven fields", async ({ request }) => {
  await roundTrip(request, "address", {"zipCode":"94000","streetName1":"1 Main","streetName2":"Apt 2","state":"CA","city":"Oslo","country":"US"});
  const c = await columns(request, "address");
  expect(new Set(c.map((x) => x.name.toLowerCase())).size, "seven stored fields: key plus six").toBe(7);
  expect(c.some((x) => x.key)).toBe(true);
  });

  // case: SWHJ9-C-2094@v1
  test("[SWHJ9-C-2094] Product table name", async ({ request }) => {
  await konst(request, "table.product", "product");
  });

  // case: SWHJ9-C-2095@v1
  test("[SWHJ9-C-2095] Category table name", async ({ request }) => {
  await konst(request, "table.category", "category");
  });

  // case: SWHJ9-C-2096@v1
  test("[SWHJ9-C-2096] Item table name", async ({ request }) => {
  await konst(request, "table.item", "item");
  });

  // case: SWHJ9-C-2156@v1
  test("[SWHJ9-C-2156] Default request encoding ASCII before setup", async ({ request }) => {
  expect(await res(request, "encodingFilter.defaultEncoding", {})).toBe("ASCII");
  });
});
