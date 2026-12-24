import { expect, test } from "@playwright/test";
import { insert, res, rows, uid } from "./harness";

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
  // case: SWHJ9-C-1059@v1
  test("[SWHJ9-C-1059] address keys and limits: 41-char key and null mandatory columns refused, valid stored", async ({ request }) => {
    expect((await insert(request, "address", addr({ address_id: "x".repeat(41) }))).accepted).toBe(false);
    for (const col of ["street_name1", "city", "state", "zip_code", "country"]) {
      expect((await insert(request, "address", addr({ [col]: null }))).accepted, col).toBe(false);
    }
    expect((await insert(request, "address", addr({ street_name1: "s".repeat(81) }))).accepted).toBe(false);
    const ok = addr({ address_id: "k".repeat(40), street_name2: null });
    expect((await insert(request, "address", ok)).accepted).toBe(true);
    expect((await rows(request, "address")).map((r) => r.address_id)).toContain("k".repeat(40));
  });

  // case: SWHJ9-C-1060@v1
  test("[SWHJ9-C-1060] contact_info refuses null names, telephone, email and an unknown address", async ({ request }) => {
    const a = await validAddress(request);
    for (const col of ["family_name", "given_name", "telephone", "email"]) {
      expect((await insert(request, "contact_info", contact(a, { [col]: null }))).accepted, col).toBe(false);
    }
    expect((await insert(request, "contact_info", contact("no-such-address"))).accepted).toBe(false);
    const ok = contact(a);
    expect((await insert(request, "contact_info", ok)).accepted).toBe(true);
    expect((await rows(request, "contact_info")).map((r) => r.contact_id)).toContain(ok.contact_id);
  });

  // case: SWHJ9-C-1061@v1
  test("[SWHJ9-C-1061] credit_card refuses null number, type, expiry and a 41-char key; valid stored as free text", async ({ request }) => {
    for (const col of ["card_number", "card_type", "expiry_date"]) {
      expect((await insert(request, "credit_card", card({ [col]: null }))).accepted, col).toBe(false);
    }
    expect((await insert(request, "credit_card", card({ card_id: "x".repeat(41) }))).accepted).toBe(false);
    const free = card({ card_number: "not a number", expiry_date: "whenever" });
    expect((await insert(request, "credit_card", free)).accepted).toBe(true);
    expect((await rows(request, "credit_card")).find((r) => r.card_id === free.card_id)?.card_number).toBe("not a number");
  });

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

test.describe("checkout-and-payment: credit card persistence", () => {
  const persisted = async (request: Parameters<typeof res>[0]) => {
    const { cardId } = await res(request, "creditCard.persist", {
      cardNumber: "4111-1111",
      cardType: "Java(TM) Card",
      expiryDate: "04/2005",
    });
    return await res(request, "creditCard.reload", { cardId });
  };

  // case: SWHJ9-C-1063@v1
  test("[SWHJ9-C-1063] expiryDate is persisted", async ({ request }) => {
    expect((await persisted(request)).expiryDate).toBe("04/2005");
  });

  // case: SWHJ9-C-1064@v1
  test("[SWHJ9-C-1064] cardType is persisted", async ({ request }) => {
    expect((await persisted(request)).cardType).toBe("Java(TM) Card");
  });

  // case: SWHJ9-C-1065@v1
  test("[SWHJ9-C-1065] cardNumber is persisted", async ({ request }) => {
    expect((await persisted(request)).cardNumber).toBe("4111-1111");
  });
});
