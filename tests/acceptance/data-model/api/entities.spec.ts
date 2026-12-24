import { expect, test } from "@playwright/test";
import { res, failure, desc, insert, put, rows, get, columns, roundTrip, cascade, expectTx, uid } from "./harness";

// Written from the approved cases of data-model; each test cites its case above it.

test.describe("data-model: entities", () => {
  // case: SWHJ9-C-1726@v1
  test("[SWHJ9-C-1726] ContactInfo persists telephone", async ({ request }) => {
  await roundTrip(request, "contact_info", {"telephone":"555-0100"});
  });

  // case: SWHJ9-C-1727@v1
  test("[SWHJ9-C-1727] ContactInfo persists familyName", async ({ request }) => {
  await roundTrip(request, "contact_info", {"familyName":"Lee"});
  });

  // case: SWHJ9-C-1728@v1
  test("[SWHJ9-C-1728] ContactInfo persists email", async ({ request }) => {
  await roundTrip(request, "contact_info", {"email":"a@b.c"});
  });

  // case: SWHJ9-C-1729@v1
  test("[SWHJ9-C-1729] ContactInfo persists givenName", async ({ request }) => {
  await roundTrip(request, "contact_info", {"givenName":"Ann"});
  });

  // case: SWHJ9-C-1730@v1
  test("[SWHJ9-C-1730] ContactInfo links to an Address", async ({ request }) => {
  const a = await put(request, "address", { city: "Oslo" });
  const c = await put(request, "contact_info", { familyName: "Lee", addressId: a.id });
  expect((await get(request, "contact_info", c.id)).addressId).toBe(a.id);
  expect(await get(request, "address", a.id)).toMatchObject({ city: "Oslo" });
  });

  // case: SWHJ9-C-1731@v1
  test("[SWHJ9-C-1731] Address persists zipCode", async ({ request }) => {
  await roundTrip(request, "address", {"zipCode":"94000"});
  });

  // case: SWHJ9-C-1732@v1
  test("[SWHJ9-C-1732] Address persists streetName2", async ({ request }) => {
  await roundTrip(request, "address", {"streetName2":"Apt 2"});
  });

  // case: SWHJ9-C-1733@v1
  test("[SWHJ9-C-1733] Address persists state", async ({ request }) => {
  await roundTrip(request, "address", {"state":"CA"});
  });

  // case: SWHJ9-C-1734@v1
  test("[SWHJ9-C-1734] Address persists streetName1", async ({ request }) => {
  await roundTrip(request, "address", {"streetName1":"1 Main St"});
  });

  // case: SWHJ9-C-1735@v1
  test("[SWHJ9-C-1735] Address persists city", async ({ request }) => {
  await roundTrip(request, "address", {"city":"Oslo"});
  });

  // case: SWHJ9-C-1736@v1
  test("[SWHJ9-C-1736] Address persists country", async ({ request }) => {
  await roundTrip(request, "address", {"country":"US"});
  });

  // case: SWHJ9-C-1737@v1
  test("[SWHJ9-C-1737] CreditCard entity stores type, expiry and number", async ({ request }) => {
  await roundTrip(request, "credit_card", {"cardType":"VISA","expiryDate":"01/30","cardNumber":"4111111111111111"});
  });

  // case: SWHJ9-C-1738@v1
  test("[SWHJ9-C-1738] ContactInfo entity stores names, phone, email and address link", async ({ request }) => {
  const a = await put(request, "address", { city: "Oslo" });
  const row = { familyName: "Lee", givenName: "Ann", telephone: "555-0100", email: "a@b.c", addressId: a.id };
  await roundTrip(request, "contact_info", row);
  });

  // case: SWHJ9-C-1739@v1
  test("[SWHJ9-C-1739] Address entity stores six fields", async ({ request }) => {
  await roundTrip(request, "address", {"zipCode":"94000","state":"CA","streetName1":"1 Main","streetName2":"Apt 2","country":"US","city":"Oslo"});
  });

  // case: SWHJ9-C-1740@v1
  test("[SWHJ9-C-1740] Line item stores category id", async ({ request }) => {
  await roundTrip(request, "line_item", {"categoryId":"FISH"});
  });

  // case: SWHJ9-C-1741@v1
  test("[SWHJ9-C-1741] Line item stores product id", async ({ request }) => {
  await roundTrip(request, "line_item", {"productId":"FI-SW-01"});
  });

  // case: SWHJ9-C-1742@v1
  test("[SWHJ9-C-1742] Line item stores item id", async ({ request }) => {
  await roundTrip(request, "line_item", {"itemId":"EST-1"});
  });

  // case: SWHJ9-C-1743@v1
  test("[SWHJ9-C-1743] Line item stores line number", async ({ request }) => {
  await roundTrip(request, "line_item", {"lineNum":4});
  });

  // case: SWHJ9-C-1744@v1
  test("[SWHJ9-C-1744] Line item stores quantity", async ({ request }) => {
  await roundTrip(request, "line_item", {"quantity":3});
  });

  // case: SWHJ9-C-1745@v1
  test("[SWHJ9-C-1745] Line item stores unit price", async ({ request }) => {
  await roundTrip(request, "line_item", {"unitPrice":16.5});
  });

  // case: SWHJ9-C-1746@v1
  test("[SWHJ9-C-1746] Line item stores quantity shipped", async ({ request }) => {
  await roundTrip(request, "line_item", {"quantityShipped":2});
  });

  // case: SWHJ9-C-1747@v1
  test("[SWHJ9-C-1747] Credit card holds expiry date, type and number", async ({ request }) => {
  await roundTrip(request, "credit_card", {"expiryDate":"02/31","cardType":"MC","cardNumber":"5555555555554444"});
  });

  // case: SWHJ9-C-1748@v1
  test("[SWHJ9-C-1748] Line item holds all seven fields", async ({ request }) => {
  await roundTrip(request, "line_item", {"categoryId":"FISH","productId":"FI-SW-01","itemId":"EST-1","lineNum":1,"quantity":3,"unitPrice":16.5,"quantityShipped":1});
  });

  // case: SWHJ9-C-1749@v1
  test("[SWHJ9-C-1749] Credit card belongs to one order and is deleted with it", async ({ request }) => {
  await cascade(request, "purchase_order", {"poId":"PO-1749","userId":"u1"}, "creditCardId", "credit_card", {"cardType":"VISA","cardNumber":"4111","expiryDate":"01/30"});
  });

  // case: SWHJ9-C-2125@v1
  test("[SWHJ9-C-2125] Customer linked to local Profile and Account", async ({ request }) => {
  const r = (await desc(request, "relationships")).Customer;
  expect(r).toMatchObject({ profile: { local: true }, account: { local: true } });
  });

  // case: SWHJ9-C-2126@v1
  test("[SWHJ9-C-2126] findAllCustomers returns every customer", async ({ request }) => {
  const ids = [uid("cu"), uid("cu")];
  for (const i of ids) await put(request, "customer", { userId: i });
  const all = await res(request, "customer.findAll", {});
  for (const i of ids) expect(all).toContain(i);
  });

  // case: SWHJ9-C-2127@v1
  test("[SWHJ9-C-2127] Account has status and links", async ({ request }) => {
  const cc = await put(request, "credit_card", { cardNumber: "4" });
  const ci = await put(request, "contact_info", { familyName: "L" });
  await roundTrip(request, "account", { status: "Active", creditCardId: cc.id, contactInfoId: ci.id });
  });

  // case: SWHJ9-C-2128@v1
  test("[SWHJ9-C-2128] ContactInfo-Address one-to-one cascade delete", async ({ request }) => {
  await cascade(request, "contact_info", {"familyName":"L"}, "addressId", "address", {"city":"Oslo"});
  });

  // case: SWHJ9-C-2129@v1
  test("[SWHJ9-C-2129] Customer-Profile one-to-one cascade delete", async ({ request }) => {
  await cascade(request, "customer", {"userId":"cu-2129"}, "profileId", "profile", {"userId":"cu-2129"});
  });

  // case: SWHJ9-C-2130@v1
  test("[SWHJ9-C-2130] Account-ContactInfo one-to-one cascade delete", async ({ request }) => {
  await cascade(request, "account", {"status":"Active"}, "contactInfoId", "contact_info", {"familyName":"L"});
  });

  // case: SWHJ9-C-2131@v1
  test("[SWHJ9-C-2131] Account-CreditCard one-to-one cascade delete", async ({ request }) => {
  await cascade(request, "account", {"status":"Active"}, "creditCardId", "credit_card", {"cardNumber":"4"});
  });

  // case: SWHJ9-C-2157@v1
  test("[SWHJ9-C-2157] Purchase order stored with fields", async ({ request }) => {
  const p = { poId: uid("PO"), userId: "u1", emailId: "a@b.c", date: "2026-03-15", locale: "en_US", value: 99.5 };
  const { id } = await put(request, "purchase_order", p);
  expect(await get(request, "purchase_order", id)).toMatchObject(p);
  expect((await insert(request, "purchase_order", p)).accepted, "order id is the key").toBe(false);
  });

  // case: SWHJ9-C-2158@v1
  test("[SWHJ9-C-2158] Order references contact, address, card, line items", async ({ request }) => {
  const a = await put(request, "address", { city: "Oslo" });
  const c = await put(request, "contact_info", { familyName: "L", addressId: a.id });
  const k = await put(request, "credit_card", { cardNumber: "4" });
  const l = await put(request, "line_item", { itemId: "EST-1" });
  const { id } = await put(request, "purchase_order", { poId: uid("PO"), userId: "u1", contactInfoId: c.id, addressId: a.id, creditCardId: k.id, lineItemIds: [l.id] });
  expect(await get(request, "purchase_order", id)).toMatchObject({ contactInfoId: c.id, addressId: a.id, creditCardId: k.id, lineItemIds: [l.id] });
  });

  // case: SWHJ9-C-2159@v1
  test("[SWHJ9-C-2159] Find orders between two dates", async ({ request }) => {
  const mk = (d: string) => put(request, "purchase_order", { poId: uid("PO"), userId: "u1", date: d });
  const early = await mk("2026-01-01"), a = await mk("2026-02-01"), mid = await mk("2026-02-15"), b = await mk("2026-03-01"), late = await mk("2026-04-01");
  const found = await res(request, "purchaseOrder.findBetween", { from: "2026-02-01", to: "2026-03-01" });
  expect(found).toEqual(expect.arrayContaining([a.id, mid.id, b.id]));
  expect(found).not.toContain(early.id);
  expect(found).not.toContain(late.id);
  });

  // case: SWHJ9-C-2160@v1
  test("[SWHJ9-C-2160] Address holds seven fields in order entity", async ({ request }) => {
  await roundTrip(request, "address", {"zipCode":"94000","streetName1":"1 Main","streetName2":"Apt 2","state":"CA","city":"Oslo","country":"US"});
  const c = await columns(request, "address");
  expect(new Set(c.map((x) => x.name.toLowerCase())).size, "seven stored fields: key plus six").toBe(7);
  expect(c.some((x) => x.key)).toBe(true);
  });

  // case: SWHJ9-C-2161@v1
  test("[SWHJ9-C-2161] Order owns line items, one-way, cascade delete", async ({ request }) => {
  await cascade(request, "purchase_order", { poId: uid("PO"), userId: "u1" }, "lineItemIds", "line_item", { itemId: "EST-1" }, true);
  expect((await desc(request, "relationships")).LineItem?.purchaseOrder).toBeUndefined();
  });

  // case: SWHJ9-C-2204@v1
  test("[SWHJ9-C-2204] Counter is persistent entity keyed by name", async ({ request }) => {
  const name = uid("c");
  const { id } = await put(request, "counter", { name, counter: 1 });
  expect(await get(request, "counter", id)).toMatchObject({ name });
  expect((await desc(request, "beans")).Counter).toMatchObject({ persistence: "Container", reentrant: false });
  });

  // case: SWHJ9-C-2205@v1
  test("[SWHJ9-C-2205] Counter stores counter value", async ({ request }) => {
  await roundTrip(request, "counter", { name: uid("c"), counter: 5 });
  });

  // case: SWHJ9-C-2206@v1
  test("[SWHJ9-C-2206] Counter identified by name", async ({ request }) => {
  const name = uid("c");
  await put(request, "counter", { name, counter: 1 });
  await put(request, "counter", { name: uid("c"), counter: 1 });
  expect((await insert(request, "counter", { name, counter: 2 })).accepted).toBe(false);
  });

  // case: SWHJ9-C-2207@v1
  test("[SWHJ9-C-2207] ID generator stateless, container-managed transactions", async ({ request }) => {
  expect((await desc(request, "beans")).UniqueIdGenerator).toMatchObject({ sessionType: "Stateless", transactionType: "Container" });
  });

  // case: SWHJ9-C-2208@v1
  test("[SWHJ9-C-2208] ID generator references Counter locally", async ({ request }) => {
  expect((await desc(request, "ejb-local-refs")).UniqueIdGenerator).toContain("Counter");
  });

  // case: SWHJ9-C-2209@v1
  test("[SWHJ9-C-2209] Counter operations need no role", async ({ request }) => {
  const s = await desc(request, "security");
  expect(s.unchecked).toContain("Counter");
  expect(s.rolesRequired?.Counter ?? []).toEqual([]);
  expect(await res(request, "counter.nextValue", { name: uid("c"), times: 1, caller: "anonymous" })).toHaveLength(1);
  });

  // case: SWHJ9-C-2210@v1
  test("[SWHJ9-C-2210] ID generator operations need no role", async ({ request }) => {
  const s = await desc(request, "security");
  expect(s.unchecked).toContain("UniqueIdGenerator");
  expect(s.rolesRequired?.UniqueIdGenerator ?? []).toEqual([]);
  expect(await res(request, "uniqueId.get", { prefix: uid("p"), caller: "anonymous" })).toBeTruthy();
  });

  // case: SWHJ9-C-2211@v1
  test("[SWHJ9-C-2211] Counter create transactional", async ({ request }) => {
  await expectTx(request, "Counter", "create");
  });

  // case: SWHJ9-C-2212@v1
  test("[SWHJ9-C-2212] getNextValue all or nothing", async ({ request }) => {
  const name = uid("c");
  await put(request, "counter", { name, counter: 5 });
  await failure(request, "counter.nextValue", { name, times: 1, inject: { fail: "midway" } });
  expect((await rows(request, "counter", { name }))[0].counter).toBe(5);
  });

  // case: SWHJ9-C-2213@v1
  test("[SWHJ9-C-2213] getUniqueId transactional", async ({ request }) => {
  await expectTx(request, "UniqueIdGenerator", "getUniqueId");
  });
});
