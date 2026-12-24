import { expect, test } from "@playwright/test";
import { run, res, failure, desc, insert, put, rows, get, del, columns, roundTrip, cascade, seedCatalog, seedOrder, uid } from "./harness";

// Written from the approved cases of data-model; each test cites its case above it.

test.describe("data-model: schema", () => {
  // case: SWHJ9-C-1721@v1
  test("[SWHJ9-C-1721] Lookup indexes exist on product, item, purchase order and order status", async ({ request }) => {
  const ix = await desc(request, "indexes");
  const want = [
    ["ix_product_catid", "product", ["catid"]],
    ["ix_item_productid", "item", ["productid"]],
    ["ix_po_user", "purchase_order", ["po_user_id"]],
    ["ix_po_date", "purchase_order", ["po_date"]],
    ["ix_order_manager_status", "order_manager", ["status"]],
  ];
  for (const [name, table, cols] of want) {
    expect(ix.find((i: { name: string }) => i.name === name), name).toMatchObject({ table, columns: cols, unique: false });
  }
  expect(await res(request, "db.explain", { lookup: "product-by-category" })).toMatchObject({ index: "ix_product_catid" });
  expect(await res(request, "db.explain", { lookup: "item-by-product" })).toMatchObject({ index: "ix_item_productid" });
  expect(await res(request, "db.explain", { lookup: "order-by-status" })).toMatchObject({ index: "ix_order_manager_status" });
  expect(await res(request, "db.explain", { lookup: "order-by-user" })).toMatchObject({ index: "ix_po_user" });
  expect(await res(request, "db.explain", { lookup: "order-by-date" })).toMatchObject({ index: "ix_po_date" });
  });

  // case: SWHJ9-C-1722@v1
  test("[SWHJ9-C-1722] Named counter stores an integer by name", async ({ request }) => {
  await roundTrip(request, "counter", {"name":"c-1722","counter":7});
  });

  // case: SWHJ9-C-1723@v1
  test("[SWHJ9-C-1723] Item requires an existing product", async ({ request }) => {
  const { productid } = await seedCatalog(request);
  expect((await insert(request, "item", { itemid: uid("EST"), productid })).accepted).toBe(true);
  expect((await insert(request, "item", { itemid: uid("EST"), productid: "NO-SUCH-PRODUCT" })).accepted).toBe(false);
  });

  // case: SWHJ9-C-1724@v1
  test("[SWHJ9-C-1724] po_line_item quantity must be at least one", async ({ request }) => {
  const { orderId } = await seedOrder(request);
  const li = (n: number, q: number) => ({ poId: orderId, lineNum: n, itemId: "EST-1", quantity: q, unitPrice: 1 });
  expect((await insert(request, "po_line_item", li(1, 1))).accepted).toBe(true);
  expect((await insert(request, "po_line_item", li(2, 0))).accepted).toBe(false);
  expect((await insert(request, "po_line_item", li(3, -1))).accepted).toBe(false);
  });

  // case: SWHJ9-C-1725@v1
  test("[SWHJ9-C-1725] v_order_status shows id, customer, date, value and status", async ({ request }) => {
  const withStatus = await seedOrder(request);
  const without = await seedOrder(request);
  await put(request, "order_manager", { orderId: withStatus.orderId, status: "PENDING" });
  const view = await rows(request, "v_order_status");
  const hit = view.find((r: { orderId: string }) => r.orderId === withStatus.orderId);
  expect(hit).toMatchObject({ orderId: withStatus.orderId, userId: "u1", status: "PENDING" });
  expect(hit.date).toBeTruthy();
  expect(hit.value).toBeDefined();
  expect(view.find((r: { orderId: string }) => r.orderId === without.orderId)).toBeUndefined();
  });

  // case: SWHJ9-C-1759@v1
  test("[SWHJ9-C-1759] item and item_details schema", async ({ request }) => {
  const cols = await columns(request, "item");
  expect(cols.find((c) => c.name === "itemid")).toMatchObject({ nullable: false, key: true });
  expect(cols.find((c) => c.name === "productid")).toMatchObject({ nullable: false });
  const d = await columns(request, "item_details");
  for (const c of ["listprice", "unitcost"]) expect(d.find((x) => x.name === c), c).toMatchObject({ type: "decimal(10,2)", nullable: false });
  for (const c of ["image", "descn"]) expect(d.find((x) => x.name === c), c).toMatchObject({ nullable: false });
  for (const c of ["attr1", "attr2", "attr3", "attr4", "attr5"]) expect(d.find((x) => x.name === c), c).toMatchObject({ length: 80, nullable: true });
  const { productid } = await seedCatalog(request);
  const itemid = uid("EST");
  await put(request, "item", { itemid, productid });
  const base = { itemid, locale: "en-US", listprice: 1, unitcost: 1, image: "i.gif", descn: "d" };
  expect((await insert(request, "item_details", { ...base, attr1: "x".repeat(80) })).accepted).toBe(true);
  expect((await insert(request, "item_details", { ...base, locale: "ja-JP", attr1: "x".repeat(81) })).accepted).toBe(false);
  expect((await insert(request, "item_details", { ...base, locale: "zh-CN", image: null })).accepted).toBe(false);
  expect((await insert(request, "item", { itemid: uid("EST"), productid: "NO-SUCH-PRODUCT" })).accepted, "item.productid is a foreign key to product").toBe(false);
  expect((await insert(request, "item_details", { ...base, attr1: "dup" })).accepted, "duplicate (itemid, locale)").toBe(false);
  expect((await insert(request, "item_details", { ...base, locale: "fr-FR" })).accepted, "same item, other locale").toBe(true);
  });

  // case: SWHJ9-C-1760@v1
  test("[SWHJ9-C-1760] Seed document requires contact, address and card fields", async ({ request }) => {
  const v = async (xml: string) => (await res(request, "seed.validate", { xml })).valid as boolean;
  const addr = (extra = "") => `<Address><StreetName>1 Main</StreetName>${extra}<City>Oslo</City><State>CA</State><ZipCode>94000</ZipCode></Address>`;
  const contact = (parts: string) => `<ContactInfo>${parts}</ContactInfo>`;
  const full = contact(`<FamilyName>L</FamilyName><GivenName>A</GivenName>${addr()}<Email>a@b.c</Email><Phone>555</Phone>`);
  const doc = (inner: string) => `<Populate><Users/><Customers><Customer id="c"><Account>${inner}<CreditCard><CardNumber>4</CardNumber><CardType>V</CardType><ExpiryDate>01/30</ExpiryDate></CreditCard></Account><Profile/></Customer></Customers><Catalog><Categories/><Products/><Items/></Catalog></Populate>`;
  expect(await v(doc(full))).toBe(true);
  for (const child of ["GivenName", "Email", "Address"]) {
    const re = new RegExp(child === "Address" ? "<Address>.*</Address>" : `<${child}>[^<]*</${child}>`);
    expect(await v(doc(full.replace(re, ""))), `${child} missing`).toBe(false);
  }
  for (const child of ["City", "State", "ZipCode"]) {
    expect(await v(doc(full.replace(new RegExp(`<${child}>[^<]*</${child}>`), ""))), `${child} missing`).toBe(false);
  }
  for (const child of ["CardType", "ExpiryDate"]) {
    expect(await v(doc(full).replace(new RegExp(`<${child}>[^<]*</${child}>`), "")), `${child} missing`).toBe(false);
  }
  expect(await v(doc(contact(`<FamilyName>L</FamilyName><GivenName>A</GivenName>${addr()}<Email>a@b.c</Email>`))), "Phone missing").toBe(false);
  expect(await v(doc(contact(`<GivenName>A</GivenName>${addr()}<Email>a@b.c</Email><Phone>5</Phone>`))), "FamilyName missing").toBe(false);
  expect(await v(doc(full.replace("<StreetName>1 Main</StreetName>", "<StreetName>1</StreetName><StreetName>2</StreetName>"))), "two StreetName ok").toBe(true);
  expect(await v(doc(full.replace("<StreetName>1 Main</StreetName>", ""))), "no StreetName").toBe(false);
  expect(await v(doc(full.replace("<City>", "<Country>US</Country><City>"))), "Country optional and allowed").toBe(true);
  expect(await v(doc(full).replace("<CardNumber>4</CardNumber>", "")), "CardNumber missing").toBe(false);
  });

  // case: SWHJ9-C-2420@v1
  test("[SWHJ9-C-2420] category and category_details schema", async ({ request }) => {
  const c = await columns(request, "category");
  expect(c.find((x) => x.name === "catid")).toMatchObject({ nullable: false, key: true });
  const d = await columns(request, "category_details");
  expect(d.find((x) => x.name === "name")).toMatchObject({ length: 80, nullable: false });
  for (const n of ["image", "descn"]) expect(d.find((x) => x.name === n), n).toMatchObject({ length: 255, nullable: true });
  const catid = uid("CAT");
  await put(request, "category", { catid });
  expect((await insert(request, "category_details", { catid, locale: "en-US", name: "x".repeat(80) })).accepted).toBe(true);
  expect((await insert(request, "category_details", { catid, locale: "ja-JP", name: "x".repeat(81) })).accepted).toBe(false);
  expect((await insert(request, "category_details", { catid, locale: "zh-CN", name: null })).accepted).toBe(false);
  expect((await insert(request, "category_details", { catid: "NO-SUCH", locale: "en-US", name: "n" })).accepted).toBe(false);
  expect((await insert(request, "category_details", { catid, locale: "en-US", name: "dup" })).accepted, "duplicate (catid, locale)").toBe(false);
  expect((await insert(request, "category", { catid })).accepted, "duplicate catid").toBe(false);
  });

  // case: SWHJ9-C-2421@v1
  test("[SWHJ9-C-2421] product schema", async ({ request }) => {
  const c = await columns(request, "product");
  expect(c.find((x) => x.name === "productid")).toMatchObject({ nullable: false, key: true });
  expect(c.find((x) => x.name === "catid")).toMatchObject({ nullable: false });
  const { catid, productid } = await seedCatalog(request);
  expect((await insert(request, "product", { productid: uid("PRD") })).accepted, "no catid").toBe(false);
  expect((await insert(request, "product", { productid: uid("PRD"), catid: "NO-SUCH" })).accepted, "unknown catid").toBe(false);
  expect((await insert(request, "product_details", { productid, locale: "en-US", name: "x".repeat(80), image: "i".repeat(255), descn: "d".repeat(255) })).accepted).toBe(true);
  expect((await insert(request, "product_details", { productid, locale: "ja-JP", name: "x".repeat(81) })).accepted).toBe(false);
  expect((await insert(request, "product_details", { productid, locale: "zh-CN", name: null })).accepted).toBe(false);
  expect(catid).toBeTruthy();
  });

  // case: SWHJ9-C-2424@v1
  test("[SWHJ9-C-2424] Product table fields and parent link", async ({ request }) => {
  const c = await columns(request, "product");
  expect(c.find((x) => x.name === "productid")).toMatchObject({ nullable: false, key: true });
  expect(c.find((x) => x.name === "catid")).toMatchObject({ nullable: false });
  expect((await insert(request, "product", { productid: uid("PRD"), catid: "NO-SUCH" })).accepted).toBe(false);
  });

  // case: SWHJ9-C-2425@v1
  test("[SWHJ9-C-2425] Item table fields and parent link", async ({ request }) => {
  const c = await columns(request, "item");
  expect(c.find((x) => x.name === "itemid")).toMatchObject({ nullable: false, key: true });
  expect(c.find((x) => x.name === "productid")).toMatchObject({ nullable: false });
  expect((await insert(request, "item", { itemid: uid("EST"), productid: "NO-SUCH" })).accepted).toBe(false);
  });

  // case: SWHJ9-C-2422@v1
  test("[SWHJ9-C-2422] Seed document structure", async ({ request }) => {
  const v = async (xml: string) => (await res(request, "seed.validate", { xml })).valid as boolean;
  const ok = "<Populate><Users/><Customers/><Catalog><Categories/><Products/><Items/></Catalog></Populate>";
  expect(await v(ok)).toBe(true);
  expect(await v("<Populate><Customers/><Users/><Catalog><Categories/><Products/><Items/></Catalog></Populate>"), "wrong order").toBe(false);
  expect(await v("<Populate><Users/><Customers/><Catalog><Products/><Categories/><Items/></Catalog></Populate>"), "wrong catalog order").toBe(false);
  const cust = (acct: string) => `<Populate><Users/><Customers><Customer id="c"><Account>${acct}</Account><Profile/></Customer></Customers><Catalog><Categories/><Products/><Items/></Catalog></Populate>`;
  const ci = "<ContactInfo><FamilyName>L</FamilyName><GivenName>A</GivenName><Address><StreetName>1</StreetName><City>O</City><State>C</State><ZipCode>9</ZipCode></Address><Email>a@b.c</Email><Phone>5</Phone></ContactInfo>";
  expect(await v(cust(ci)), "CreditCard optional").toBe(true);
  expect(await v(cust("")), "ContactInfo required").toBe(false);
  });

  // case: SWHJ9-C-2423@v1
  test("[SWHJ9-C-2423] ItemDetails required fields", async ({ request }) => {
  const v = async (xml: string) => (await res(request, "seed.validate", { xml })).valid as boolean;
  const item = (inner: string, lang = ' xml:lang="en-US"') => `<Populate><Users/><Customers/><Catalog><Categories/><Products/><Items><Item id="EST-1" product="P"><ItemDetails${lang}>${inner}</ItemDetails></Item></Items></Catalog></Populate>`;
  const attrs = (n: number) => Array.from({ length: n }, (_, i) => `<Attribute>a${i}</Attribute>`).join("");
  const body = (n: number) => `<ListPrice>1</ListPrice><UnitCost>1</UnitCost>${attrs(n)}<Image>i.gif</Image><Description>d</Description>`;
  expect(await v(item(body(0)))).toBe(true);
  expect(await v(item(body(5)))).toBe(true);
  expect(await v(item(body(6))), "six Attribute").toBe(false);
  expect(await v(item(body(0).replace("<ListPrice>1</ListPrice>", ""))), "no ListPrice").toBe(false);
  expect(await v(item(body(0).replace("<UnitCost>1</UnitCost>", ""))), "no UnitCost").toBe(false);
  expect(await v(item(body(0).replace("<Image>i.gif</Image>", ""))), "no Image").toBe(false);
  expect(await v(item(body(0).replace("<Description>d</Description>", ""))), "no Description").toBe(false);
  expect(await v(item(body(0), "")), "xml:lang required").toBe(false);
  });

  // case: SWHJ9-C-2426@v1
  test("[SWHJ9-C-2426] Address XML parse requires Address element", async ({ request }) => {
  expect(await res(request, "address.fromXml", { xml: "<Address><StreetName>1</StreetName><City>c</City><State>s</State><ZipCode>z</ZipCode></Address>" })).toMatchObject({ streetName1: "1", city: "c" });
  expect((await failure(request, "address.fromXml", { xml: "<Other/>" })).error).toMatch(/Address/);
  });

  // case: SWHJ9-C-2427@v1
  test("[SWHJ9-C-2427] Purchase order table created with plain card numbers", async ({ request }) => {
  await res(request, "deploy.cycle", { phase: "deploy" });
  const c = await columns(request, "PurchaseOrderEJBTable");
  const by = (n: string) => c.find((x) => x.name === n);
  expect(by("_contactInfo___PMPrimaryKey")).toMatchObject({ type: "LONGINT" });
  expect(by("_creditCard___PMPrimaryKey")).toMatchObject({ type: "LONGINT" });
  expect(by("poDate")).toMatchObject({ type: "LONGINT", nullable: false });
  expect(by("poValue")).toMatchObject({ type: "REAL", nullable: false });
  for (const n of ["poEmailId", "poId", "poLocale", "poUserId"]) expect(by(n), n).toMatchObject({ type: "VARCHAR", length: 255 });
  expect(c.filter((x) => x.key).map((x) => x.name), "primary key is poId").toEqual(["poId"]);
  expect((await desc(request, "tables")).foreignKeys?.PurchaseOrderEJBTable ?? [], "no foreign key constraints").toEqual([]);
  const card = "4111111111111111";
  const { id } = await put(request, "purchase_order", { poId: uid("PO"), userId: "u1", cardNumber: card });
  expect((await get(request, "purchase_order", id)).cardNumber).toBe(card);
  });

  // case: SWHJ9-C-2428@v1
  test("[SWHJ9-C-2428] Credit card table plain-text number, nullable columns", async ({ request }) => {
  const c = await columns(request, "CreditCardEJBTable");
  expect(c.find((x) => x.name === "__PMPrimaryKey")).toMatchObject({ key: true, type: expect.stringMatching(/long|bigint/i) });
  for (const x of c.filter((y) => !y.key)) expect(x.nullable, x.name).toBe(true);
  expect((await insert(request, "CreditCardEJBTable", { cardNumber: null, cardType: null, expiryDate: null })).accepted).toBe(true);
  for (const n of ["__reverse_creditCard_poId", "cardNumber", "cardType", "expiryDate"]) expect(c.find((x) => x.name === n), n).toMatchObject({ type: "VARCHAR", length: 255 });
  const plain = "4111111111111111";
  const stored = await put(request, "CreditCardEJBTable", { cardNumber: plain, cardType: "VISA", expiryDate: "01/30" });
  expect((await get(request, "CreditCardEJBTable", stored.id)).cardNumber, "card number stored and read back as plain text").toBe(plain);
  });

  // case: SWHJ9-C-2429@v1
  test("[SWHJ9-C-2429] ContactInfo has one Address, one-way, cascade delete", async ({ request }) => {
  await cascade(request, "contact_info", {"familyName":"L"}, "addressId", "address", {"city":"Oslo"});
  const a = await put(request, "address", { city: "Bergen" });
  expect(Object.keys(await get(request, "address", a.id)).filter((k) => /contact/i.test(k)), "address holds no link back to contact").toEqual([]);
  expect(((await desc(request, "relationships")).Address ?? {}).contactInfo, "no relation from Address").toBeUndefined();
  });

  // case: SWHJ9-C-2430@v1
  test("[SWHJ9-C-2430] Line item descriptor", async ({ request }) => {
  expect((await desc(request, "beans")).LineItem).toMatchObject({ persistence: "Container", reentrant: false, runAs: "caller", primaryKeyClass: "java.lang.Object" });
  });

  // case: SWHJ9-C-2431@v1
  test("[SWHJ9-C-2431] Population database password hard-coded", async ({ request }) => {
  expect((await desc(request, "setup")).populateConnection).toMatchObject({ user: expect.any(String), passwordFixedInCode: true });
  });

  // case: SWHJ9-C-2432@v1
  test("[SWHJ9-C-2432] Next element sibling matched by own name and namespace", async ({ request }) => {
  expect(await res(request, "xml.getNextSiblingNS", { xml: '<r xmlns:p="urn:p"><p:a id="1"/><p:a id="2"/></r>', from: 0 })).not.toBeNull();
  expect(await res(request, "xml.getNextSiblingNS", { xml: '<r xmlns:p="urn:p" xmlns:q="urn:q"><p:a/><q:a/></r>', from: 0 })).toBeNull();
  // a later sibling with the same name and namespace exists, but is not the very next element
  expect(await res(request, "xml.getNextSiblingNS", { xml: '<r xmlns:p="urn:p" xmlns:q="urn:q"><p:a/><q:a/><p:a/></r>', from: 0 })).toBeNull();
  });

  // case: SWHJ9-C-2433@v1
  test("[SWHJ9-C-2433] Single database PetStoreDB reachable over network", async ({ request }) => {
  const d = await desc(request, "datasources");
  expect(d.petStoreDb).toMatchObject({ name: "PetStoreDB", path: "/var/petstore/db", dialect: "cloudscape", embeddedUrl: "jdbc:derby:/var/petstore/db/PetStoreDB", networkUrl: "jdbc:derby://localhost:1527//var/petstore/db/PetStoreDB" });
  expect(await res(request, "db.connect", { mode: "network" })).toMatchObject({ connected: true });
  });

  // case: SWHJ9-C-2434@v1
  test("[SWHJ9-C-2434] JstlXmlTLV expression attribute list", async ({ request }) => {
  const d = await desc(request, "tld");
  expect(d.validators["x"].expressionAttributes.length).toBeGreaterThan(0);
  for (const [name, t] of Object.entries(d.tags as Record<string, { attributes: Record<string, { rtexprvalue: boolean }> }>)) {
    if (!name.startsWith("x:")) continue;
    for (const [a, v] of Object.entries(t.attributes)) expect(v.rtexprvalue, `${name}/${a}`).toBe(false);
  }
  });

  // case: SWHJ9-C-2436@v1
  test("[SWHJ9-C-2436] Process manager datasource and lifecycle", async ({ request }) => {
  const d = await desc(request, "datasources");
  expect(d.opc).toMatchObject({ name: "jdbc/opc/OPCDB" });
  expect(d.opc.user).toBeTruthy();
  await res(request, "deploy.cycle", { phase: "undeploy" });
  expect((await desc(request, "tables")).names).not.toContain("ManagerEJBTable");
  await res(request, "deploy.cycle", { phase: "deploy" });
  expect((await desc(request, "tables")).names).toContain("ManagerEJBTable");
  expect((await desc(request, "vendor-security")).ProcessManager).toMatchObject({ authMethod: "USERNAME_PASSWORD" });
  });

  // case: SWHJ9-C-2437@v1
  test("[SWHJ9-C-2437] Contact info getter empty until populated", async ({ request }) => {
  expect(await res(request, "populate.getContactInfo", { populated: false })).toBeNull();
  });

  // case: SWHJ9-C-2438@v1
  test("[SWHJ9-C-2438] Address getter returns held address", async ({ request }) => {
  expect(await res(request, "populate.getAddress", { held: false })).toBeNull();
  expect(await res(request, "populate.getAddress", { held: true, address: { city: "Oslo" } })).toMatchObject({ city: "Oslo" });
  });

  // case: SWHJ9-C-2439@v1
  test("[SWHJ9-C-2439] Credit card getter returns held card", async ({ request }) => {
  expect(await res(request, "populate.getCreditCard", { held: false })).toBeNull();
  expect(await res(request, "populate.getCreditCard", { held: true, card: { cardNumber: "4" } })).toMatchObject({ cardNumber: "4" });
  });

  // case: SWHJ9-C-2440@v1
  test("[SWHJ9-C-2440] /Populate has no security constraint", async ({ request }) => {
  const open = await request.get("/Populate", { failOnStatusCode: false, maxRedirects: 0 });
  expect([401, 403], "/Populate is not refused to an unauthenticated caller").not.toContain(open.status());
  expect(open.headers()["location"] ?? "", "no redirect to a login page").not.toMatch(/login|sign/i);
  const r = await request.get("/api/data-model/descriptors/web");
  expect(r.status()).toBe(200);
  const web = await r.json();
  expect(web.securityConstraints ?? []).toEqual([]);
  expect(web.servletMappings).toHaveProperty("/Populate");
  });

  // case: SWHJ9-C-2441@v1
  test("[SWHJ9-C-2441] Credit card table lifecycle", async ({ request }) => {
  await res(request, "deploy.cycle", { phase: "deploy" });
  const c = await columns(request, "CreditCardEJBTable");
  expect(c.filter((x) => !x.key && /char|text/i.test(x.type))).toHaveLength(3);
  expect(c.some((x) => x.key && /long|bigint|numeric|int/i.test(x.type))).toBe(true);
  await res(request, "deploy.cycle", { phase: "undeploy" });
  expect((await desc(request, "tables")).names).not.toContain("CreditCardEJBTable");
  await res(request, "deploy.cycle", { phase: "deploy" });
  });

  // case: SWHJ9-C-2442@v1
  test("[SWHJ9-C-2442] Account bean CRUD by key", async ({ request }) => {
  const { id } = await res(request, "account.create", { status: "Active" });
  expect(await res(request, "account.findByPrimaryKey", { id })).toMatchObject({ status: "Active" });
  await res(request, "account.store", { id, status: "Closed" });
  expect(await res(request, "account.load", { id })).toMatchObject({ status: "Closed" });
  expect(await del(request, "account", id)).toBe(true);
  expect(await get(request, "account", id)).toBeUndefined();
  });

  // case: SWHJ9-C-2443@v1
  test("[SWHJ9-C-2443] User store updates password by name", async ({ request }) => {
  const name = uid("u");
  await put(request, "user", { userName: name, password: "a" });
  await res(request, "user.store", { userName: name, password: "b" });
  expect((await rows(request, "user", { userName: name }))[0].password).toBe("b");
  });

  // case: SWHJ9-C-2444@v1
  test("[SWHJ9-C-2444] User load reads password by name", async ({ request }) => {
  const name = uid("u");
  await put(request, "user", { userName: name, password: "a" });
  expect(await res(request, "user.load", { userName: name })).toMatchObject({ password: "a" });
  });

  // case: SWHJ9-C-2445@v1
  test("[SWHJ9-C-2445] User create stores password and name", async ({ request }) => {
  const name = uid("u");
  await res(request, "user.create", { userName: name, password: "pw" });
  expect((await rows(request, "user", { userName: name }))[0]).toMatchObject({ userName: name, password: "pw" });
  });

  // case: SWHJ9-C-2446@v1
  test("[SWHJ9-C-2446] Table name locale suffix", async ({ request }) => {
  expect(await res(request, "tables.name", { table: "item", locale: "ja_JP" })).toBe("item_ja");
  expect(await res(request, "tables.name", { table: "item", locale: "zh_CN" })).toBe("item_zh");
  expect(await res(request, "tables.name", { table: "item", locale: "en_US" })).toBe("item");
  await failure(request, "tables.name", { table: "item", locale: null });
  });

  // case: SWHJ9-C-2447@v1
  test("[SWHJ9-C-2447] ContactInfo and Address container-managed non-reentrant", async ({ request }) => {
  const b = await desc(request, "beans");
  for (const n of ["ContactInfo", "Address"]) expect(b[n], n).toMatchObject({ persistence: "Container", reentrant: false, primKeyClass: "java.lang.Object" });
  });

  // case: SWHJ9-C-2448@v1
  test("[SWHJ9-C-2448] Customer-Account one-to-one one-way cascade", async ({ request }) => {
  await cascade(request, "customer", {"userId":"cu-2448"}, "accountId", "account", {"status":"Active"});
  const a = await put(request, "account", { status: "Active" });
  expect(Object.keys(await get(request, "account", a.id)).filter((k) => /customer/i.test(k)), "account holds no link back to customer").toEqual([]);
  const rels = await desc(request, "relationships");
  expect(rels.Account?.customer, "no relation field on the Account side").toBeUndefined();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const all = Object.values(rels).flatMap((m: any) => Object.values(m ?? {})) as { name?: string }[];
  expect(all, "five relations").toHaveLength(5);
  for (const r of all) expect(r.name ?? "", "relation name is empty").toBe("");
  });

  // case: SWHJ9-C-2449@v1
  test("[SWHJ9-C-2449] Filter sets request encoding", async ({ request }) => {
  expect(await res(request, "encodingFilter.doFilter", { encoding: "UTF-8", web: true })).toMatchObject({ requestEncoding: "UTF-8", passedOn: true });
  await failure(request, "encodingFilter.doFilter", { encoding: "UTF-8", web: false });
  });

  // case: SWHJ9-C-2450@v1
  test("[SWHJ9-C-2450] Entity location tried as URL then classpath", async ({ request }) => {
  expect(await res(request, "resolver.locate", { location: "http://h/x.dtd" })).toMatchObject({ via: "url" });
  expect(await res(request, "resolver.locate", { location: "/rsrc/x.dtd", onClasspath: true })).toMatchObject({ via: "classpath" });
  expect(await res(request, "resolver.locate", { location: "/unknown" })).toBeNull();
  });

  // case: SWHJ9-C-2451@v1
  test("[SWHJ9-C-2451] dateParam attributes", async ({ request }) => {
  expect(await res(request, "sql.dateParam", { value: "2026-03-15", type: "date" })).toMatchObject({ parameterType: "date" });
  const t = (await desc(request, "tld")).tags as Record<string, { attributes: Record<string, { rtexprvalue: boolean }> }>;
  const rt: string[] = [];
  for (const [name, tg] of Object.entries(t)) for (const [a, v] of Object.entries(tg.attributes)) if (v.rtexprvalue && name.startsWith("sql:")) rt.push(`${name}/${a}`);
  expect(rt.sort()).toEqual(["sql:dateParam/type", "sql:dateParam/value"]);
  });

  // case: SWHJ9-C-2452@v1
  test("[SWHJ9-C-2452] Factory loads mappings from catalog URL", async ({ request }) => {
  expect((await res(request, "editorFactory.create", { catalogUrl: "valid" })).mappings).toBeGreaterThan(0);
  expect((await failure(request, "editorFactory.create", { catalogUrl: "unreadable" })).error).toContain("Can't load from resource: ");
  expect((await failure(request, "editorFactory.create", { catalogUrl: null })).errorType).toBe("NullPointerException");
  });

  // case: SWHJ9-C-2453@v1
  test("[SWHJ9-C-2453] Init loads SQL with defaults", async ({ request }) => {
  expect((await res(request, "populateServlet.init", {})).sqlStatements).toBeGreaterThan(0);
  expect((await failure(request, "populateServlet.init", { inject: { fail: "sql" } })).error).toBeTruthy();
  expect((await res(request, "populateServlet.init", { database: "absent" })).started).toBe(true);
  });

  // case: SWHJ9-C-2454@v1
  test("[SWHJ9-C-2454] Loader off state starts at root element", async ({ request }) => {
  expect(await res(request, "loader.startRoot", { state: "OFF" })).toMatchObject({ state: "READY", contextCleared: true });
  expect(await res(request, "loader.startElement", { state: "PARSING", attributes: { a: "1" } })).toMatchObject({ attributes: { a: "1" } });
  // Off state, element before the root: attributes not stored, start event still passed on.
  const off = await res(request, "loader.startElement", { state: "OFF", attributes: { a: "1" } });
  expect(off.attributes ?? {}).toEqual({});
  expect(off).toMatchObject({ startForwarded: true });
  expect(await res(request, "loader.startRecord", { lazy: false })).toMatchObject({ collecting: true, startForwarded: false });
  });

  // case: SWHJ9-C-2455@v1
  test("[SWHJ9-C-2455] Missing counter created on demand", async ({ request }) => {
  const p = uid("N");
  const id = await res(request, "uniqueId.get", { prefix: p });
  expect(String(id)).toContain(p);
  expect((await rows(request, "counter", { name: p })).length).toBe(1);
  expect((await failure(request, "uniqueId.get", { prefix: uid("F"), inject: { fail: "create" } })).error).toBeTruthy();
  const both = await Promise.all([run(request, "uniqueId.get", { prefix: uid("S"), race: true }), run(request, "uniqueId.get", { prefix: uid("S"), race: true })]);
  expect(both.length).toBe(2);
  expect(both.some((b) => b.error === undefined), "at least one request creates the counter").toBe(true);
  for (const b of both) if (b.error !== undefined) expect(b.error, "a losing request fails with the specified message").toMatch(/^Could not create counter .+\. Error: /);
  });

  // case: SWHJ9-C-2456@v1
  test("[SWHJ9-C-2456] Address XML field order and optional street 2", async ({ request }) => {
  const full = await res(request, "address.toXml", { streetName1: "1", streetName2: "2", city: "c", state: "s", zipCode: "z", country: "us" });
  const names = ["StreetName", "City", "State", "ZipCode", "Country"].map((n) => full.xml.indexOf(`<${n}>`));
  expect([...names].sort((a, b) => a - b)).toEqual(names);
  expect(full.xml.match(/<StreetName>/g)).toHaveLength(2);
  const one = await res(request, "address.toXml", { streetName1: "1", city: "c", state: "s", zipCode: "z", country: "us" });
  expect(one.xml.match(/<StreetName>/g)).toHaveLength(1);
  });

  // case: SWHJ9-C-2457@v1
  test("[SWHJ9-C-2457] User populator parses file with validation", async ({ request }) => {
  expect(await res(request, "populate.userMain", { file: "valid" })).toMatchObject({ exitCode: 0 });
  expect(await res(request, "populate.userMain", { file: "invalid" })).toMatchObject({ exitCode: 2 });
  });

  // case: SWHJ9-C-2458@v1
  test("[SWHJ9-C-2458] Element text kept by name, root end stops parsing", async ({ request }) => {
  expect(await res(request, "handler.storeText", { elements: [["a", "1"], ["a", "2"]] })).toMatchObject({ values: { a: "2" } });
  expect(await res(request, "loader.endRoot", {})).toMatchObject({ state: "OFF" });
  });

  // case: SWHJ9-C-2459@v1
  test("[SWHJ9-C-2459] Contact created with explicit details unvalidated", async ({ request }) => {
  const v = { givenName: "A", familyName: "L", telephone: "5", email: "e" };
  expect(await res(request, "contactInfo.create", v)).toMatchObject(v);
  expect(await res(request, "contactInfo.create", { givenName: null, familyName: null, telephone: null, email: null })).toMatchObject({ givenName: null, email: null });
  });

  // case: SWHJ9-C-2460@v1
  test("[SWHJ9-C-2460] Contact lifecycle callbacks no-ops", async ({ request }) => {
  const a = await put(request, "address", { city: "Oslo" });
  const c = await put(request, "contact_info", { familyName: "L", addressId: a.id });
  expect(await res(request, "contactInfo.callbacks", { id: c.id })).toMatchObject({ changed: false });
  expect(await get(request, "address", a.id)).toBeTruthy();
  });

  // case: SWHJ9-C-2461@v1
  test("[SWHJ9-C-2461] Seed item prices per locale", async ({ request }) => {
  const d = await rows(request, "item_details", { itemid: "EST-1" });
  const en = d.find((x: { locale: string }) => x.locale === "en-US");
  expect(Number(en.listprice)).toBe(16.5);
  expect(Number(en.unitcost)).toBe(10);
  for (const l of ["ja-JP", "zh-CN"]) expect(d.some((x: { locale: string }) => x.locale === l), l).toBe(true);
  });
});
