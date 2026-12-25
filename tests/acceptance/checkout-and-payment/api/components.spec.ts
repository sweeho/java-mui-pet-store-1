import { expect, test } from "@playwright/test";
import { CONTACT, contactParams, failure, res } from "./harness";

// Written from the approved cases of checkout-and-payment; each test cites its case above it.

const ADDRESS_XML = (order: string[] = ["StreetName", "StreetName", "City", "State", "ZipCode", "Country"]) =>
  `<Address>${order.map((t) => `<${t}>x</${t}>`).join("")}</Address>`;

test.describe("checkout-and-payment: contact info", () => {
  const data = {
    familyName: "Lee",
    givenName: "Ann",
    address: CONTACT.address,
    email: "ann@example.com",
    phone: "555-0100",
  };







});

test.describe("checkout-and-payment: credit card", () => {
  const card = { cardNumber: "4111-1111", cardType: "Duke Express", expiryDate: "04/2005" };









  // case: SWHJ9-C-1171@v1
  test("[SWHJ9-C-1171] credit card XML uses CreditCard, CardNumber, ExpiryDate and CardType", async ({ request }) => {
    const xml: string = await res(request, "creditCard.toXml", card);
    for (const t of ["CreditCard", "CardNumber", "ExpiryDate", "CardType"]) expect(xml, t).toContain(`<${t}>`);
  });

  // case: SWHJ9-C-1191@v1
  test("[SWHJ9-C-1191] a credit card converts to a CreditCard element with CardNumber, CardType, ExpiryDate in that order", async ({ request }) => {
    const xml: string = await res(request, "creditCard.toXml", card);
    expect(xml.indexOf("<CreditCard>")).toBeGreaterThanOrEqual(0);
    expect(xml.indexOf("<CardNumber>")).toBeLessThan(xml.indexOf("<CardType>"));
    expect(xml.indexOf("<CardType>")).toBeLessThan(xml.indexOf("<ExpiryDate>"));
  });

  // case: SWHJ9-C-1177@v1
  test("[SWHJ9-C-1177] a CreditCard element is read in CardNumber, CardType, ExpiryDate order; anything else is refused", async ({ request }) => {
    const xml =
      "<CreditCard><CardNumber>4111</CardNumber><CardType>VISA</CardType><ExpiryDate>01/30</ExpiryDate></CreditCard>";
    expect(await res(request, "creditCard.parseXml", { xml })).toMatchObject({
      cardNumber: "4111",
      cardType: "VISA",
      expiryDate: "01/30",
    });
    for (const bad of ["<Card/>", "plain text"]) {
      const f = await failure(request, "creditCard.parseXml", { xml: bad });
      expect(f.error).toBe("CreditCard element expected.");
    }
  });
});

test.describe("checkout-and-payment: exchanged documents", () => {
  // case: SWHJ9-C-1075@v1
  test("[SWHJ9-C-1075] an address document holds StreetName, optional StreetName, City, State, ZipCode, optional Country in order", async ({ request }) => {
    const valid = async (xml: string) => (await res(request, "document.validate", { document: "Address", xml })).valid;
    expect(await valid(ADDRESS_XML())).toBe(true);
    expect(await valid(ADDRESS_XML(["StreetName", "City", "State", "ZipCode"]))).toBe(true);
    expect(await valid(ADDRESS_XML(["City", "StreetName", "State", "ZipCode", "Country"]))).toBe(false);
    expect(await valid(ADDRESS_XML(["StreetName", "State", "City", "ZipCode"]))).toBe(false);
    expect(await valid(ADDRESS_XML(["StreetName", "City", "State"]))).toBe(false);
  });

  // case: SWHJ9-C-1076@v1
  test("[SWHJ9-C-1076] a ContactInfo document holds exactly one of FamilyName, GivenName, Address, Email, Phone in order", async ({ request }) => {
    const doc = (parts: string[]) => `<ContactInfo>${parts.join("")}</ContactInfo>`;
    const f = "<FamilyName>L</FamilyName>", g = "<GivenName>A</GivenName>", a = ADDRESS_XML();
    const e = "<Email>a@b.c</Email>", p = "<Phone>1</Phone>";
    const valid = async (xml: string) => (await res(request, "document.validate", { document: "ContactInfo", xml })).valid;
    expect(await valid(doc([f, g, a, e, p]))).toBe(true);
    expect(await valid(doc([g, f, a, e, p]))).toBe(false);
    expect(await valid(doc([f, g, a, e]))).toBe(false);
    expect(await valid(doc([f, f, g, a, e, p]))).toBe(false);
  });

  // case: SWHJ9-C-1181@v1
  test("[SWHJ9-C-1181] a CreditCard document holds exactly one CardNumber, CardType and ExpiryDate in order", async ({ request }) => {
    const doc = (parts: string[]) => `<CreditCard>${parts.map((t) => `<${t}>x</${t}>`).join("")}</CreditCard>`;
    const valid = async (xml: string) => (await res(request, "document.validate", { document: "CreditCard", xml })).valid;
    expect(await valid(doc(["CardNumber", "CardType", "ExpiryDate"]))).toBe(true);
    expect(await valid(doc(["CardType", "CardNumber", "ExpiryDate"]))).toBe(false);
    expect(await valid(doc(["CardNumber", "CardType"]))).toBe(false);
    expect(await valid(doc(["CardNumber", "CardNumber", "CardType", "ExpiryDate"]))).toBe(false);
  });
});

test.describe("checkout-and-payment: order events", () => {
  const cc = { cardNumber: "1234-2334", cardType: "Duke Express", expiryDate: "10/2001" };
  const ev = { billTo: CONTACT, shipTo: { ...CONTACT, familyName: "Ship" }, creditCard: cc };








  // case: SWHJ9-C-1128@v1
  test("[SWHJ9-C-1128] the order event response is named java:comp/env/param/event/OrderEvent", async ({ request }) => {
    expect(await res(request, "orderEventResponse.name")).toBe("java:comp/env/param/event/OrderEvent");
  });


});

test.describe("checkout-and-payment: order form contact checks", () => {
  const extract = (request: Parameters<typeof res>[0], params: Record<string, string>, suffix = "_a") =>
    res(request, "order.extractContactInfo", { params, suffix });
  const KEY = "missing_form_data_exception";

  const LABELS: [string, string][] = [
    ["family_name", "Last Name"],
    ["given_name", "First Name"],
    ["address_1", "Street Address"],
    ["city", "City"],
    ["postal_code", "Postal Code"],
    ["telephone_number", "Telephone Number"],
  ];






});
