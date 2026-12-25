import { expect, test } from "@playwright/test";
import { CARD, actor, reportedLabels, failure, insert, res, rows, run, uid } from "./harness";

// Written from the approved cases of checkout-and-payment; each test cites its case above it.

const addr = (o: Record<string, unknown> = {}) => ({
  address_id: uid("A"),
  street_name1: "1 Main St",
  street_name2: null,
  city: "Oslo",
  state: "CA",
  zip_code: "94000",
  country: "US",
  ...o,
});
const contact = (addressId: string, o: Record<string, unknown> = {}) => ({
  contact_id: uid("C"),
  family_name: "Lee",
  given_name: "Ann",
  telephone: "555-0100",
  email: "ann@example.com",
  address_id: addressId,
  ...o,
});
const card = (o: Record<string, unknown> = {}) => ({
  card_id: uid("K"),
  card_number: "1234-2334",
  card_type: "Duke Express",
  expiry_date: "10/2001",
  ...o,
});

async function validAddress(request: Parameters<typeof insert>[0]) {
  const a = addr();
  expect((await insert(request, "address", a)).accepted).toBe(true);
  return a.address_id as string;
}

test.describe("checkout-and-payment: tables", () => {



  // case: SWHJ9-C-1062@v1
  test("[SWHJ9-C-1062] purchase order refuses duplicates, nulls and unknown contact or card; valid stored", async ({ request }) => {
    const a = await validAddress(request);
    const c = contact(a);
    const k = card();
    expect((await insert(request, "contact_info", c)).accepted).toBe(true);
    expect((await insert(request, "credit_card", k)).accepted).toBe(true);
    const po = (o: Record<string, unknown> = {}) => ({
      po_id: uid("PO"),
      po_user_id: "bob",
      po_email_id: "bob@example.com",
      po_date: "2026-03-15",
      po_locale: "en_US",
      po_value: 42.5,
      contact_id: c.contact_id,
      card_id: k.card_id,
      ...o,
    });
    const good = po();
    expect((await insert(request, "purchase_order", good)).accepted).toBe(true);
    expect((await insert(request, "purchase_order", po({ po_id: good.po_id }))).accepted, "duplicate po_id").toBe(false);
    for (const col of ["po_id", "po_user_id", "po_email_id", "po_date", "po_locale", "po_value"]) {
      expect((await insert(request, "purchase_order", po({ [col]: null }))).accepted, col).toBe(false);
    }
    expect((await insert(request, "purchase_order", po({ contact_id: "nope" }))).accepted).toBe(false);
    expect((await insert(request, "purchase_order", po({ card_id: "nope" }))).accepted).toBe(false);
    expect((await rows(request, "purchase_order")).map((r) => r.po_id)).toContain(good.po_id);
  });
});

const FULL = CARD.cardNumber;
const saveCard = (request: Parameters<typeof res>[0], over: Record<string, unknown> = {}) =>
  res(request, "creditCard.persist", { ...CARD, ...over });
const cardRows = async (request: Parameters<typeof res>[0]) => await rows(request, "credit_card");
const unreadable = (rs: unknown[]) => {
  const text = JSON.stringify(rs);
  expect(text).not.toContain(FULL);
  expect(text).not.toContain(FULL.replace(/(.{4})(?=.)/g, "$1-"));
};

test.describe("checkout-and-payment: address storage", () => {
  const stored = async (request: Parameters<typeof res>[0], id: string) =>
    (await rows(request, "address")).find((r) => r.address_id === id);

  // case: SWHJ9-C-3427@v1
  test("[SWHJ9-C-3427] a complete address is stored and read back with the same values", async ({ request }) => {
    const a = addr({ street_name2: "Apt 2" });
    expect((await insert(request, "address", a)).accepted).toBe(true);
    expect(await stored(request, a.address_id)).toMatchObject(a);
  });

  // case: SWHJ9-C-3428@v1
  test("[SWHJ9-C-3428] an address without city is refused and nothing is stored", async ({ request }) => {
    const a = addr({ city: null });
    expect((await insert(request, "address", a)).accepted).toBe(false);
    expect(await stored(request, a.address_id)).toBeUndefined();
  });

  // case: SWHJ9-C-3429@v1
  test("[SWHJ9-C-3429] an address without street line 2 is stored with it empty", async ({ request }) => {
    const a = addr({ street_name2: null });
    expect((await insert(request, "address", a)).accepted).toBe(true);
    expect((await stored(request, a.address_id))?.street_name2 ?? "").toBe("");
  });

  // case: SWHJ9-C-3430@v1
  test("[SWHJ9-C-3430] an address with a 21-character postal code is refused and nothing is stored", async ({ request }) => {
    const a = addr({ zip_code: "1".repeat(21) });
    expect((await insert(request, "address", a)).accepted).toBe(false);
    expect(await stored(request, a.address_id)).toBeUndefined();
  });
});

test.describe("checkout-and-payment: contact information storage", () => {
  const stored = async (request: Parameters<typeof res>[0], id: string) =>
    (await rows(request, "contact_info")).find((r) => r.contact_id === id);

  // case: SWHJ9-C-3431@v1
  test("[SWHJ9-C-3431] a complete contact with an existing address is stored and read back", async ({ request }) => {
    const c = contact(await validAddress(request));
    expect((await insert(request, "contact_info", c)).accepted).toBe(true);
    expect(await stored(request, c.contact_id)).toMatchObject(c);
  });

  // case: SWHJ9-C-3432@v1
  test("[SWHJ9-C-3432] a contact without email is refused and nothing is stored", async ({ request }) => {
    const c = contact(await validAddress(request), { email: null });
    expect((await insert(request, "contact_info", c)).accepted).toBe(false);
    expect(await stored(request, c.contact_id)).toBeUndefined();
  });

  // case: SWHJ9-C-3433@v1
  test("[SWHJ9-C-3433] a contact pointing to a missing address is refused and nothing is stored", async ({ request }) => {
    const c = contact("no-such-address");
    expect((await insert(request, "contact_info", c)).accepted).toBe(false);
    expect(await stored(request, c.contact_id)).toBeUndefined();
  });
});

test.describe("checkout-and-payment: credit card validation and protection", () => {
  // case: SWHJ9-C-3434@v1
  test("[SWHJ9-C-3434] a valid card is accepted and only a protected token and the last four digits are stored", async ({ request }) => {
    const before = (await cardRows(request)).length;
    await saveCard(request);
    const after = await cardRows(request);
    expect(after.length).toBe(before + 1);
    unreadable(after);
    expect(JSON.stringify(after)).toContain(FULL.slice(-4));
  });

  // case: SWHJ9-C-3435@v1
  test("[SWHJ9-C-3435] a card with a malformed number is refused and nothing is stored", async ({ request }) => {
    const before = (await cardRows(request)).length;
    await failure(request, "creditCard.persist", { ...CARD, cardNumber: "12ab-xyz" });
    expect((await cardRows(request)).length).toBe(before);
  });

  // case: SWHJ9-C-3436@v1
  test("[SWHJ9-C-3436] a card whose expiry is not a valid month and year is refused and nothing is stored", async ({ request }) => {
    const before = (await cardRows(request)).length;
    await failure(request, "creditCard.persist", { ...CARD, expiryDate: "13/2030" });
    expect((await cardRows(request)).length).toBe(before);
  });

  // case: SWHJ9-C-3437@v1
  // case: SWHJ9-C-3557@v1
  test("[SWHJ9-C-3437][SWHJ9-C-3557] the full card number is in no stored column in readable form", async ({ request }) => {
    await saveCard(request);
    unreadable(await cardRows(request));
  });

  // case: SWHJ9-C-3560@v1
  test("[SWHJ9-C-3560] a card with an invalid expiry date, and one with an unknown type, are each refused and nothing is saved", async ({ request }) => {
    const before = (await cardRows(request)).length;
    await failure(request, "creditCard.persist", { ...CARD, expiryDate: "00/0000" });
    await failure(request, "creditCard.persist", { ...CARD, cardType: "No Such Card" });
    expect((await cardRows(request)).length).toBe(before);
  });
});

test.describe("checkout-and-payment: credit card values kept", () => {
  const reload = async (request: Parameters<typeof res>[0], over: Record<string, unknown> = {}) => {
    const { cardId } = await saveCard(request, over);
    return { cardId, card: await res(request, "creditCard.reload", { cardId }) };
  };

  // case: SWHJ9-C-3438@v1
  test("[SWHJ9-C-3438] a card saved with expiry 12/2030 reads back with expiry 12/2030", async ({ request }) => {
    expect((await reload(request, { expiryDate: "12/2030" })).card.expiryDate).toBe("12/2030");
  });

  // case: SWHJ9-C-3439@v1
  test("[SWHJ9-C-3439] a card saved with type Duke Express reads back with type Duke Express", async ({ request }) => {
    expect((await reload(request, { cardType: "Duke Express" })).card.cardType).toBe("Duke Express");
  });

  // case: SWHJ9-C-3440@v1
  test("[SWHJ9-C-3440] a saved card shows only the last four digits and is still the same card", async ({ request }) => {
    const { cardId, card } = await reload(request);
    const text = JSON.stringify(card);
    expect(text).toContain(FULL.slice(-4));
    expect(text).not.toContain(FULL);
    expect(await res(request, "creditCard.reload", { cardId })).toEqual(card);
  });

  // case: SWHJ9-C-3551@v1
  test("[SWHJ9-C-3551] the data of a saved card holds its number, type and expiry date", async ({ request }) => {
    const { card } = await reload(request, { cardType: "Java(TM) Card", expiryDate: "04/2031" });
    expect(card.cardNumber).toBeTruthy();
    expect(card.cardType).toBe("Java(TM) Card");
    expect(card.expiryDate).toBe("04/2031");
  });
});

test.describe("checkout-and-payment: credit card creation checks", () => {
  const refused = async (request: Parameters<typeof res>[0], over: Record<string, unknown>, field: RegExp) => {
    const before = (await cardRows(request)).length;
    const body = await failure(request, "creditCard.persist", { ...CARD, ...over });
    expect(body.error ?? "").toMatch(field);
    expect((await cardRows(request)).length).toBe(before);
  };

  // case: SWHJ9-C-3448@v1
  test("[SWHJ9-C-3448] a card with a well formed number, an offered type and a future expiry is stored with those values", async ({ request }) => {
    const { cardId } = await saveCard(request, { cardType: "Duke Express", expiryDate: "12/2099" });
    const card = await res(request, "creditCard.reload", { cardId });
    expect(card.cardType).toBe("Duke Express");
    expect(card.expiryDate).toBe("12/2099");
    expect(JSON.stringify(card)).toContain(FULL.slice(-4));
  });

  // case: SWHJ9-C-3449@v1
  test("[SWHJ9-C-3449] a blank card number creates no card and names the card number", async ({ request }) => {
    await refused(request, { cardNumber: "" }, /number/i);
  });

  // case: SWHJ9-C-3450@v1
  test("[SWHJ9-C-3450] a card type that is not offered creates no card and names the card type", async ({ request }) => {
    await refused(request, { cardType: "No Such Card" }, /type/i);
  });

  // case: SWHJ9-C-3451@v1
  test("[SWHJ9-C-3451] a past expiry date creates no card and names the expiry date", async ({ request }) => {
    await refused(request, { expiryDate: "01/2000" }, /expir/i);
  });

  // case: SWHJ9-C-3452@v1
  test("[SWHJ9-C-3452] an expiry date not in month/year form creates no card and names the expiry date", async ({ request }) => {
    await refused(request, { expiryDate: "December 2099" }, /expir/i);
  });
});

test.describe("checkout-and-payment: credit card form fields", () => {
  const submit = (request: Parameters<typeof run>[0], over: Record<string, string>) =>
    run(request, "creditCard.submitForm", { number: FULL, type: "Duke Express", month: "07", year: "2029", ...over });
  const labels = async (request: Parameters<typeof run>[0], over: Record<string, string>) => {
    const body = await submit(request, over);
    return { body, found: reportedLabels(body) };
  };

  // case: SWHJ9-C-3457@v1
  test("[SWHJ9-C-3457] a card with all four values is created with expiry date 07/2029", async ({ request }) => {
    const body = await submit(request, {});
    expect(body.error).toBeUndefined();
    expect(body.result.expiryDate).toBe("07/2029");
  });

  // case: SWHJ9-C-3458@v1
  test("[SWHJ9-C-3458] a blank year alone is reported as Credit Card Expiry Year and the card is not accepted", async ({ request }) => {
    const { body, found } = await labels(request, { year: "" });
    expect(found).toEqual(["Credit Card Expiry Year"]);
    expect(body.result?.expiryDate).toBeUndefined();
  });

  // case: SWHJ9-C-3459@v1
  test("[SWHJ9-C-3459] a blank type alone is reported as Credit Card Type and the card is not accepted", async ({ request }) => {
    const { body, found } = await labels(request, { type: "" });
    expect(found).toEqual(["Credit Card Type"]);
    expect(body.result?.expiryDate).toBeUndefined();
  });

  // case: SWHJ9-C-3460@v1
  test("[SWHJ9-C-3460] four blank values are all reported by their labels", async ({ request }) => {
    const { found } = await labels(request, { number: "", type: "", month: "", year: "" });
    expect([...found].sort()).toEqual(
      ["Credit Card", "Credit Card Expiry Month", "Credit Card Expiry Year", "Credit Card Type"].sort(),
    );
  });
});

test.describe("checkout-and-payment: all or nothing", () => {
  // case: SWHJ9-C-3490@v1
  test("[SWHJ9-C-3490] a card creation that fails part way leaves no card", async ({ request }) => {
    const before = (await cardRows(request)).length;
    await failure(request, "creditCard.persist", { ...CARD, inject: { fail: "write" } });
    expect((await cardRows(request)).length).toBe(before);
  });

  // case: SWHJ9-C-3491@v1
  test("[SWHJ9-C-3491] a telephone change that fails part way leaves the old telephone", async ({ request }) => {
    const c = contact(await validAddress(request), { telephone: "111" });
    expect((await insert(request, "contact_info", c)).accepted).toBe(true);
    await failure(request, "contactInfo.update", { contactId: c.contact_id, telephone: "222", inject: { fail: "write" } });
    expect((await rows(request, "contact_info")).find((r) => r.contact_id === c.contact_id)?.telephone).toBe("111");
  });

  // case: SWHJ9-C-3492@v1
  test("[SWHJ9-C-3492] a card removal that fails part way leaves the card with its original values", async ({ request }) => {
    const { cardId } = await saveCard(request, { expiryDate: "12/2030" });
    await failure(request, "creditCard.remove", { cardId, inject: { fail: "write" } });
    const card = await res(request, "creditCard.reload", { cardId });
    expect(card.expiryDate).toBe("12/2030");
    expect(card.cardType).toBe(CARD.cardType);
  });
});

test.describe("checkout-and-payment: contact info and address operations", () => {
  const address = () => ({
    addressId: uid("A"),
    reverseKey: "rk1",
    city: "Paris",
    country: "France",
    state: "IDF",
    streetName1: "1 Rue A",
    streetName2: "Bat 2",
    zipCode: "75001",
  });
  const contactOf = (addressId: string) => ({
    contactId: uid("C"),
    poId: "po-1",
    addressId,
    email: "a@b.c",
    familyName: "Lee",
    givenName: "Ann",
    telephone: "111",
  });
  const load = async (request: Parameters<typeof res>[0], op: string, args: Record<string, unknown>) =>
    (await run(request, op, args)).result ?? null;

  // case: SWHJ9-C-3532@v1
  test("[SWHJ9-C-3532] a contact telephone changed to 222 reads back as 222 with the other values unchanged", async ({ request }) => {
    const a = address();
    await res(request, "address.create", a);
    const c = contactOf(a.addressId);
    await res(request, "contactInfo.create", c);
    await res(request, "contactInfo.update", { ...c, telephone: "222" });
    expect(await res(request, "contactInfo.load", { contactId: c.contactId })).toMatchObject({ ...c, telephone: "222" });
  });

  // case: SWHJ9-C-3533@v1
  // case: SWHJ9-C-3535@v1
  test("[SWHJ9-C-3533][SWHJ9-C-3535] a created contact is returned by its id with all seven values", async ({ request }) => {
    const a = address();
    await res(request, "address.create", a);
    const c = contactOf(a.addressId);
    await res(request, "contactInfo.create", c);
    expect(await res(request, "contactInfo.load", { contactId: c.contactId })).toMatchObject(c);
  });

  // case: SWHJ9-C-3534@v1
  test("[SWHJ9-C-3534] a removed contact is no longer found", async ({ request }) => {
    const a = address();
    await res(request, "address.create", a);
    const c = contactOf(a.addressId);
    await res(request, "contactInfo.create", c);
    await res(request, "contactInfo.remove", { contactId: c.contactId });
    expect(await load(request, "contactInfo.load", { contactId: c.contactId })).toBeNull();
  });

  // case: SWHJ9-C-3536@v1
  test("[SWHJ9-C-3536] an address city changed from Paris to Lyon reads back as Lyon with the other values unchanged", async ({ request }) => {
    const a = address();
    await res(request, "address.create", a);
    await res(request, "address.update", { ...a, city: "Lyon" });
    expect(await res(request, "address.load", { addressId: a.addressId })).toMatchObject({ ...a, city: "Lyon" });
  });

  // case: SWHJ9-C-3537@v1
  // case: SWHJ9-C-3539@v1
  test("[SWHJ9-C-3537][SWHJ9-C-3539] a created address is returned by its id with all eight values", async ({ request }) => {
    const a = address();
    await res(request, "address.create", a);
    expect(await res(request, "address.load", { addressId: a.addressId })).toMatchObject(a);
  });

  // case: SWHJ9-C-3538@v1
  test("[SWHJ9-C-3538] a removed address is no longer found", async ({ request }) => {
    const a = address();
    await res(request, "address.create", a);
    await res(request, "address.remove", { addressId: a.addressId });
    expect(await load(request, "address.load", { addressId: a.addressId })).toBeNull();
  });
});

test.describe("checkout-and-payment: access to credit card data", () => {
  const mk = async (owner: Awaited<ReturnType<typeof actor>>) => {
    const r = await owner.post("/api/checkout/cards", { data: CARD });
    expect(r.status()).toBe(200);
    return ((await r.json()) as { cardId: string }).cardId;
  };

  // case: SWHJ9-C-3441@v1
  test("[SWHJ9-C-3441] the owner reads own card", async ({ playwright, baseURL }) => {
    const owner = await actor(playwright, baseURL, uid("own"));
    const id = await mk(owner);
    expect((await owner.get(`/api/checkout/cards/${id}`)).status()).toBe(200);
  });

  // case: SWHJ9-C-3442@v1
  test("[SWHJ9-C-3442] another customer reading or changing a card is refused with 403", async ({ playwright, baseURL }) => {
    const id = await mk(await actor(playwright, baseURL, uid("own")));
    const other = await actor(playwright, baseURL, uid("oth"));
    expect((await other.get(`/api/checkout/cards/${id}`)).status()).toBe(403);
    expect((await other.put(`/api/checkout/cards/${id}`, { data: { expiryDate: "01/2032" } })).status()).toBe(403);
  });

  // case: SWHJ9-C-3443@v1
  test("[SWHJ9-C-3443] an anonymous caller reading or changing a card is refused with 401", async ({ playwright, baseURL }) => {
    const id = await mk(await actor(playwright, baseURL, uid("own")));
    const anon = await playwright.request.newContext({ baseURL });
    expect((await anon.get(`/api/checkout/cards/${id}`)).status()).toBe(401);
    expect((await anon.put(`/api/checkout/cards/${id}`, { data: { expiryDate: "01/2032" } })).status()).toBe(401);
  });

  // case: SWHJ9-C-3444@v1
  test("[SWHJ9-C-3444] a user with a staff role reads a customer's card", async ({ playwright, baseURL }) => {
    const id = await mk(await actor(playwright, baseURL, uid("own")));
    const staff = await actor(playwright, baseURL, uid("stf"), { roles: ["staff"] });
    expect((await staff.get(`/api/checkout/cards/${id}`)).status()).toBe(200);
  });

  // case: SWHJ9-C-3445@v1
  test("[SWHJ9-C-3445] the owner changes the expiry date of a card and the change is saved", async ({ playwright, baseURL }) => {
    const owner = await actor(playwright, baseURL, uid("own"));
    const id = await mk(owner);
    expect((await owner.put(`/api/checkout/cards/${id}`, { data: { expiryDate: "01/2032" } })).status()).toBe(200);
    expect((await (await owner.get(`/api/checkout/cards/${id}`)).json()).expiryDate).toBe("01/2032");
  });

  // case: SWHJ9-C-3446@v1
  test("[SWHJ9-C-3446] an administrator changes a customer's account status and the change is saved", async ({ playwright, baseURL }) => {
    const user = uid("cus");
    await actor(playwright, baseURL, user);
    const admin = await actor(playwright, baseURL, uid("adm"), { roles: ["administrator"] });
    expect((await admin.put(`/api/checkout/accounts/${user}/status`, { data: { status: "inactive" } })).status()).toBe(200);
    expect((await (await admin.get(`/api/checkout/accounts/${user}`)).json()).status).toBe("inactive");
  });

  // case: SWHJ9-C-3447@v1
  test("[SWHJ9-C-3447] a customer who does not own the card cannot change its number and the card is unchanged", async ({ playwright, baseURL }) => {
    const owner = await actor(playwright, baseURL, uid("own"));
    const id = await mk(owner);
    const before = await (await owner.get(`/api/checkout/cards/${id}`)).json();
    const other = await actor(playwright, baseURL, uid("oth"));
    expect((await other.put(`/api/checkout/cards/${id}`, { data: { cardNumber: "5555555555554444" } })).status()).toBe(403);
    expect(await (await owner.get(`/api/checkout/cards/${id}`)).json()).toEqual(before);
  });

  // case: SWHJ9-C-3559@v1
  test("[SWHJ9-C-3559] a caller outside the system asking for card data directly is refused", async ({ playwright, baseURL }) => {
    const id = await mk(await actor(playwright, baseURL, uid("own")));
    const outside = await playwright.request.newContext({ baseURL });
    const r = await outside.get(`/api/checkout/cards/${id}`);
    expect(r.status()).toBeGreaterThanOrEqual(401);
    expect(r.status()).toBeLessThan(500);
    expect(await r.text()).not.toContain(FULL);
  });
});
