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

  // case: SWHJ9-C-1068@v1
  test("[SWHJ9-C-1068] a contact info serializes with the elements ContactInfo, FamilyName, GivenName, Address, Email, Phone", async ({ request }) => {
    const xml: string = await res(request, "contactInfo.toXml", data);
    const tags = [...xml.matchAll(/<([A-Za-z]+)[ >]/g)].map((m) => m[1]);
    expect(tags[0]).toBe("ContactInfo");
    const top = ["FamilyName", "GivenName", "Address", "Email", "Phone"];
    expect(tags.filter((t) => top.includes(t))).toEqual(top);
  });

  // case: SWHJ9-C-1069@v1
  test("[SWHJ9-C-1069] a contact info stores family name, given name, address, email and phone; the no-argument one leaves them unset", async ({ request }) => {
    const c = await res(request, "contactInfo.create", data);
    expect(c).toMatchObject(data);
    const empty = await res(request, "contactInfo.createEmpty");
    for (const k of ["familyName", "givenName", "address", "email", "phone"]) expect(empty[k] ?? null, k).toBeNull();
  });

  // case: SWHJ9-C-1070@v1
  test("[SWHJ9-C-1070] each contact info setter stores the given value", async ({ request }) => {
    for (const [field, value] of [
      ["familyName", "Park"],
      ["givenName", "Kim"],
      ["email", "k@example.com"],
      ["phone", "555-9999"],
      ["address", { ...CONTACT.address, city: "Bergen" }],
    ] as const) {
      const c = await res(request, "contactInfo.set", { field, value });
      expect(c[field], field).toEqual(value);
    }
  });

  // case: SWHJ9-C-1172@v1
  test("[SWHJ9-C-1172] the text form of a contact info lists family name, given name, address, email and phone; a null address fails", async ({ request }) => {
    const s: string = await res(request, "contactInfo.toString", data);
    expect(s).toMatch(/^ContactInfo\[familyName=Lee, givenName=Ann, address=.+, email=ann@example\.com, phone=555-0100\]$/);
    await failure(request, "contactInfo.toString", { ...data, address: null });
  });

  // case: SWHJ9-C-1192@v1
  test("[SWHJ9-C-1192] a contact info serializes FamilyName, GivenName, the address, Email and Phone; a null address is a null pointer error", async ({ request }) => {
    const xml: string = await res(request, "contactInfo.toXml", data);
    expect(xml.indexOf("<FamilyName")).toBeLessThan(xml.indexOf("<GivenName"));
    expect(xml.indexOf("<GivenName")).toBeLessThan(xml.indexOf("<Address"));
    expect(xml.indexOf("<Address")).toBeLessThan(xml.indexOf("<Email"));
    expect(xml.indexOf("<Email")).toBeLessThan(xml.indexOf("<Phone"));
    const f = await failure(request, "contactInfo.toXml", { ...data, address: null });
    expect(f.errorType).toBe("NullPointerException");
  });

  // case: SWHJ9-C-1193@v1
  test("[SWHJ9-C-1193] a ContactInfo element is parsed child by child with its Address; any other element is refused", async ({ request }) => {
    const xml: string = await res(request, "contactInfo.toXml", data);
    const parsed = await res(request, "contactInfo.parseXml", { xml });
    expect(parsed).toMatchObject({ familyName: "Lee", givenName: "Ann", email: "ann@example.com", phone: "555-0100" });
    expect(parsed.address.city).toBe("Oslo");
    const f = await failure(request, "contactInfo.parseXml", { xml: "<Other/>" });
    expect(f.errorType).toBe("XMLDocumentException");
    expect(f.error).toBe("ContactInfo element expected.");
  });

  // case: SWHJ9-C-1141@v1
  test("[SWHJ9-C-1141] the contact info name constants holder cannot be instantiated", async ({ request }) => {
    await failure(request, "contactInfoNames.instantiate");
  });
});

test.describe("checkout-and-payment: credit card", () => {
  const card = { cardNumber: "4111-1111", cardType: "Duke Express", expiryDate: "04/2005" };

  // case: SWHJ9-C-1071@v1
  test("[SWHJ9-C-1071] a credit card created from number, type and expiry stores them as given, unvalidated", async ({ request }) => {
    expect(await res(request, "creditCard.create", card)).toMatchObject(card);
    const odd = { cardNumber: "", cardType: "?", expiryDate: "never" };
    expect(await res(request, "creditCard.create", odd)).toMatchObject(odd);
  });

  // case: SWHJ9-C-1072@v1
  test("[SWHJ9-C-1072] a credit card created from a credit card data object copies number, type and expiry", async ({ request }) => {
    expect(await res(request, "creditCard.fromData", { data: card })).toMatchObject(card);
  });

  // case: SWHJ9-C-1073@v1
  test("[SWHJ9-C-1073] the expiry year is the text after the slash, 2010 without one", async ({ request }) => {
    expect(await res(request, "creditCard.expiryYear", { expiryDate: "04/04" })).toBe("04");
    expect(await res(request, "creditCard.expiryYear", { expiryDate: "04/2005" })).toBe("2005");
    expect(await res(request, "creditCard.expiryYear", { expiryDate: "0405" })).toBe("2010");
    expect(await res(request, "creditCard.expiryYear", { expiryDate: null })).toBe("2010");
  });

  // case: SWHJ9-C-1179@v1
  test("[SWHJ9-C-1179] the expiry month is the text before the slash, 01 without one, and is not validated", async ({ request }) => {
    expect(await res(request, "creditCard.expiryMonth", { expiryDate: "04/05" })).toBe("04");
    expect(await res(request, "creditCard.expiryMonth", { expiryDate: "zz/yy" })).toBe("zz");
    expect(await res(request, "creditCard.expiryMonth", { expiryDate: "/2005" })).toBe("");
    expect(await res(request, "creditCard.expiryMonth", { expiryDate: "0405" })).toBe("01");
    expect(await res(request, "creditCard.expiryMonth", { expiryDate: null })).toBe("01");
  });

  // case: SWHJ9-C-1074@v1
  test("[SWHJ9-C-1074] a blank card number lists the missing credit card fields without raising an error", async ({ request }) => {
    const r = await res(request, "order.validateCreditCard", {
      cardNumber: "",
      cardType: "Duke Express",
      expiryMonth: "04",
      expiryYear: "2005",
    });
    expect(r.missing).toEqual([
      "Credit Card",
      "Credit Card Type",
      "Credit Card Expiry Month",
      "Credit Card Expiry Month",
    ]);
    expect(r.creditCard.expiryDate).toBe("04/2005");
  });

  // case: SWHJ9-C-1173@v1
  test("[SWHJ9-C-1173] a credit card created with no arguments sets no fields", async ({ request }) => {
    const c = await res(request, "creditCard.createEmpty");
    for (const k of ["cardNumber", "cardType", "expiryDate"]) expect(c[k] ?? null, k).toBeNull();
  });

  // case: SWHJ9-C-1174@v1
  test("[SWHJ9-C-1174] credit card data holds the card number, type and expiry date", async ({ request }) => {
    expect(await res(request, "creditCard.getData", card)).toMatchObject(card);
  });

  // case: SWHJ9-C-1190@v1
  test("[SWHJ9-C-1190] credit card values are stored as is, with no validation; the no-argument card has null fields", async ({ request }) => {
    const odd = { cardNumber: "", cardType: "", expiryDate: "" };
    expect(await res(request, "creditCard.create", odd)).toMatchObject(odd);
    const s = await res(request, "creditCard.set", { field: "cardNumber", value: "abc" });
    expect(s.cardNumber).toBe("abc");
    const c = await res(request, "creditCard.createEmpty");
    expect(c.cardNumber ?? null).toBeNull();
  });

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

  // case: SWHJ9-C-1079@v1
  test("[SWHJ9-C-1079] an order event stores bill-to, ship-to and card as given, including nulls, without validation", async ({ request }) => {
    expect(await res(request, "orderEvent.create", ev)).toMatchObject(ev);
    const nul = await res(request, "orderEvent.create", { billTo: null, shipTo: null, creditCard: null });
    expect(nul.billTo ?? null).toBeNull();
    expect(nul.shipTo ?? null).toBeNull();
    expect(nul.creditCard ?? null).toBeNull();
  });

  // case: SWHJ9-C-1080@v1
  test("[SWHJ9-C-1080] the order event getters return the stored bill-to, ship-to and credit card", async ({ request }) => {
    const g = await res(request, "orderEvent.getters", ev);
    expect(g.billTo.familyName).toBe("Lee");
    expect(g.shipTo.familyName).toBe("Ship");
    expect(g.creditCard.cardNumber).toBe("1234-2334");
  });

  // case: SWHJ9-C-1081@v1
  test("[SWHJ9-C-1081] the order event response getters return the stored order id and email", async ({ request }) => {
    const g = await res(request, "orderEventResponse.getters", { email: "a@b.c", orderId: "1001" });
    expect(g).toMatchObject({ email: "a@b.c", orderId: "1001" });
  });

  // case: SWHJ9-C-1124@v1
  test("[SWHJ9-C-1124] the order event text form is OrderEvent[ billTo=..., shipTo=..., creditCard=...]", async ({ request }) => {
    const s: string = await res(request, "orderEvent.toString", { billTo: null, shipTo: null, creditCard: null });
    expect(s).toBe("OrderEvent[ billTo=null, shipTo=null, creditCard=null]");
  });

  // case: SWHJ9-C-1125@v1
  test("[SWHJ9-C-1125] the order event is named OrderEvent", async ({ request }) => {
    expect(await res(request, "orderEvent.name")).toBe("OrderEvent");
  });

  // case: SWHJ9-C-1126@v1
  test("[SWHJ9-C-1126] an order event response stores the email and order id supplied", async ({ request }) => {
    expect(await res(request, "orderEventResponse.create", { email: "a@b.c", orderId: "7" })).toMatchObject({
      email: "a@b.c",
      orderId: "7",
    });
  });

  // case: SWHJ9-C-1127@v1
  test("[SWHJ9-C-1127] the order event response text form is OrderEventResponse[ email=..., orderId=...]", async ({ request }) => {
    expect(await res(request, "orderEventResponse.toString", { email: "a@b.c", orderId: "7" })).toBe(
      "OrderEventResponse[ email=a@b.c, orderId=7]",
    );
  });

  // case: SWHJ9-C-1128@v1
  test("[SWHJ9-C-1128] the order event response is named java:comp/env/param/event/OrderEvent", async ({ request }) => {
    expect(await res(request, "orderEventResponse.name")).toBe("java:comp/env/param/event/OrderEvent");
  });

  // case: SWHJ9-C-1082@v1
  test("[SWHJ9-C-1082] the missing form data exception returns its message and the collection of missing fields", async ({ request }) => {
    const e = await res(request, "missingFormDataException.create", { message: "Missing X", missing: ["a", "b"] });
    expect(e.message).toBe("Missing X");
    expect(e.missingFields).toEqual(["a", "b"]);
  });

  // case: SWHJ9-C-1129@v1
  test("[SWHJ9-C-1129] a missing-data exception carries a message and the missing form fields for the error page", async ({ request }) => {
    const e = await res(request, "order.raiseMissingFormData", { missing: ["Last Name"] });
    expect(e.message).toBeTruthy();
    expect(e.missingFields).toEqual(["Last Name"]);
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

  // case: SWHJ9-C-1089@v1
  test("[SWHJ9-C-1089] a missing required contact field stores a Missing Address Data exception and returns null contact info", async ({ request }) => {
    const r = await extract(request, contactParams("_a", { city: "" }));
    expect(r.contactInfo ?? null).toBeNull();
    expect(r.requestAttributes[KEY].message).toBe("Missing Address Data");
    expect(r.requestAttributes[KEY].missing).toContain("City");
    const ok = await extract(request, contactParams("_a"));
    expect(ok.contactInfo.familyName).toBe("Lee");
    expect(ok.contactInfo.address.city).toBe("Oslo");
  });

  // case: SWHJ9-C-1090@v1
  test("[SWHJ9-C-1090] family name, given name, street, city, postal code and telephone are required after trimming; address 2, country and email are not", async ({ request }) => {
    for (const [field, label] of LABELS) {
      for (const blank of ["", "   "]) {
        const r = await extract(request, contactParams("_a", { [field]: blank }));
        expect(r.missing, `${field}="${blank}"`).toContain(label);
      }
    }
    const state = await extract(request, contactParams("_a", { state_or_province: " " }));
    expect(state.missing).toContain("State or Province_a");
    const optional = await extract(request, contactParams("_a", { address_2: "  ", country: "", email: "" }));
    expect(optional.missing).toEqual([]);
    expect(optional.contactInfo.address.streetName2 ?? null).toBeNull();
    const trimmed = await extract(request, contactParams("_a", { email: "  x@y.z  " }));
    expect(trimmed.contactInfo.email).toBe("x@y.z");
  });

  // case: SWHJ9-C-1175@v1
  test("[SWHJ9-C-1175] each blank required field adds its label to the missing list", async ({ request }) => {
    const blanked: Record<string, string> = {};
    for (const [f] of LABELS) blanked[f] = "  ";
    blanked.state_or_province = "";
    const r = await extract(request, contactParams("_b", blanked), "_b");
    expect(r.missing).toEqual(
      expect.arrayContaining([...LABELS.map(([, l]) => l), "State or Province_b"]),
    );
    const noEmail = await extract(request, contactParams("_a", { email: undefined as unknown as string }));
    expect(noEmail.missing).toEqual([]);
    expect(noEmail.contactInfo.email ?? null).toBeNull();
  });

  // case: SWHJ9-C-1091@v1
  test("[SWHJ9-C-1091] missing fields set a Missing Address Data request attribute without throwing; an absent parameter is a null pointer error; the receiver error overwrites the shipper's", async ({ request }) => {
    const r = await extract(request, contactParams("_a", { family_name: "" }));
    expect(r.requestAttributes[KEY]).toMatchObject({ message: "Missing Address Data" });
    const params = contactParams("_a");
    delete params.family_name_a;
    expect((await failure(request, "order.extractContactInfo", { params, suffix: "_a" })).errorType).toBe(
      "NullPointerException",
    );
    const e = await res(request, "order.buildOrderEvent", {
      params: { ...contactParams("_a", { city: "" }), ...contactParams("_b", { postal_code: "" }) },
    });
    expect(e.requestAttributes[KEY].missing).toContain("Postal Code");
    expect(e.requestAttributes[KEY].missing).not.toContain("City");
    expect(e.event.billTo ?? null).toBeNull();
    expect(e.event.shipTo ?? null).toBeNull();
  });

  // case: SWHJ9-C-1194@v1
  test("[SWHJ9-C-1194] the order form reads shipper from _a fields, receiver from _b fields, and always uses the fixed card", async ({ request }) => {
    const e = await res(request, "order.buildOrderEvent", {
      params: {
        ...contactParams("_a", { family_name: "FromA" }),
        ...contactParams("_b", { family_name: "FromB" }),
        credit_card_number: "9999-9999",
      },
    });
    expect([e.event.billTo.familyName, e.event.shipTo.familyName]).toEqual(["FromA", "FromB"]);
    expect(e.event.creditCard).toMatchObject({
      cardNumber: "1234-2334",
      cardType: "Duke Express",
      expiryDate: "10/2001",
    });
    const bad = await res(request, "order.buildOrderEvent", {
      params: { ...contactParams("_a", { city: "" }), ...contactParams("_b") },
    });
    expect(bad.event.billTo ?? null).toBeNull();
    expect(bad.event.shipTo.familyName).toBe("Lee");
    expect(bad.event.creditCard.cardNumber).toBe("1234-2334");
    expect(bad.requestAttributes[KEY]).toBeTruthy();
  });

  // case: SWHJ9-C-1089@v1
  test("[SWHJ9-C-1089] absent form parameters fail with an unhandled null pointer error", async ({ request }) => {
    const f = await failure(request, "order.buildOrderEvent", { params: {} });
    expect(f.errorType).toBe("NullPointerException");
  });
});
