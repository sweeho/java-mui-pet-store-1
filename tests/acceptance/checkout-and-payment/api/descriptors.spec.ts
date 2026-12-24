import { expect, test } from "@playwright/test";
import { TXSET, desc } from "./harness";

// Written from the approved cases of checkout-and-payment; each test cites its case above it.

test.describe("checkout-and-payment: transactions of credit card operations", () => {
  // case: SWHJ9-C-1088@v1
  test("[SWHJ9-C-1088] creating a credit card with no arguments runs in a transaction", async ({ request }) => {
    const tx = (await desc(request, "transactions")).CreditCard;
    expect(TXSET).toContain(tx["create()"]);
  });

  // case: SWHJ9-C-1143@v1
  test("[SWHJ9-C-1143] removing a credit card by primary key through the home runs in a transaction", async ({ request }) => {
    const tx = (await desc(request, "transactions")).CreditCard;
    expect(TXSET).toContain(tx["remove(home)"]);
  });

  // case: SWHJ9-C-1144@v1
  test("[SWHJ9-C-1144] reading the expiry date runs in a transaction", async ({ request }) => {
    const tx = (await desc(request, "transactions")).CreditCard;
    expect(TXSET).toContain(tx["getExpiryDate"]);
  });

  // case: SWHJ9-C-1145@v1
  test("[SWHJ9-C-1145] reading the expiry month runs in a transaction", async ({ request }) => {
    const tx = (await desc(request, "transactions")).CreditCard;
    expect(TXSET).toContain(tx["getExpiryMonth"]);
  });

  // case: SWHJ9-C-1146@v1
  test("[SWHJ9-C-1146] reading the expiry year runs in a transaction", async ({ request }) => {
    const tx = (await desc(request, "transactions")).CreditCard;
    expect(TXSET).toContain(tx["getExpiryYear"]);
  });

  // case: SWHJ9-C-1147@v1
  test("[SWHJ9-C-1147] setting the expiry date runs in a transaction", async ({ request }) => {
    const tx = (await desc(request, "transactions")).CreditCard;
    expect(TXSET).toContain(tx["setExpiryDate"]);
  });

  // case: SWHJ9-C-1148@v1
  test("[SWHJ9-C-1148] finding a credit card by primary key runs in a transaction", async ({ request }) => {
    const tx = (await desc(request, "transactions")).CreditCard;
    expect(TXSET).toContain(tx["findByPrimaryKey"]);
  });

  // case: SWHJ9-C-1149@v1
  test("[SWHJ9-C-1149] creating a credit card from three strings runs in a transaction", async ({ request }) => {
    const tx = (await desc(request, "transactions")).CreditCard;
    expect(TXSET).toContain(tx["create(String,String,String)"]);
  });

  // case: SWHJ9-C-1150@v1
  test("[SWHJ9-C-1150] creating a credit card from another CreditCard runs in a transaction", async ({ request }) => {
    const tx = (await desc(request, "transactions")).CreditCard;
    expect(TXSET).toContain(tx["create(CreditCard)"]);
  });

  // case: SWHJ9-C-1151@v1
  test("[SWHJ9-C-1151] setting the card type runs in a transaction", async ({ request }) => {
    const tx = (await desc(request, "transactions")).CreditCard;
    expect(TXSET).toContain(tx["setCardType"]);
  });

  // case: SWHJ9-C-1152@v1
  test("[SWHJ9-C-1152] removing a credit card instance runs in a transaction", async ({ request }) => {
    const tx = (await desc(request, "transactions")).CreditCard;
    expect(TXSET).toContain(tx["remove"]);
  });

  // case: SWHJ9-C-1153@v1
  test("[SWHJ9-C-1153] reading the card number runs in a transaction", async ({ request }) => {
    const tx = (await desc(request, "transactions")).CreditCard;
    expect(TXSET).toContain(tx["getCardNumber"]);
  });

  // case: SWHJ9-C-1154@v1
  test("[SWHJ9-C-1154] setting the card number runs in a transaction", async ({ request }) => {
    const tx = (await desc(request, "transactions")).CreditCard;
    expect(TXSET).toContain(tx["setCardNumber"]);
  });

  // case: SWHJ9-C-1155@v1
  test("[SWHJ9-C-1155] reading the card type runs in a transaction", async ({ request }) => {
    const tx = (await desc(request, "transactions")).CreditCard;
    expect(TXSET).toContain(tx["getCardType"]);
  });

  // case: SWHJ9-C-1156@v1
  test("[SWHJ9-C-1156] reading the card data runs in a transaction", async ({ request }) => {
    const tx = (await desc(request, "transactions")).CreditCard;
    expect(TXSET).toContain(tx["getData"]);
  });
});

test.describe("checkout-and-payment: transactions of contact info operations", () => {
  // case: SWHJ9-C-1157@v1
  test("[SWHJ9-C-1157] removing contact info by primary key runs in a Required transaction", async ({ request }) => {
    const tx = (await desc(request, "transactions")).ContactInfo;
    expect(tx["remove(home)"]).toBe("Required");
  });

  // case: SWHJ9-C-1158@v1
  test("[SWHJ9-C-1158] reading the telephone runs in a Required transaction", async ({ request }) => {
    const tx = (await desc(request, "transactions")).ContactInfo;
    expect(tx["getTelephone"]).toBe("Required");
  });

  // case: SWHJ9-C-1159@v1
  test("[SWHJ9-C-1159] setting the family name runs in a Required transaction", async ({ request }) => {
    const tx = (await desc(request, "transactions")).ContactInfo;
    expect(tx["setFamilyName"]).toBe("Required");
  });

  // case: SWHJ9-C-1160@v1
  test("[SWHJ9-C-1160] reading the family name runs in a Required transaction", async ({ request }) => {
    const tx = (await desc(request, "transactions")).ContactInfo;
    expect(tx["getFamilyName"]).toBe("Required");
  });

  // case: SWHJ9-C-1161@v1
  test("[SWHJ9-C-1161] setting the email runs in a Required transaction", async ({ request }) => {
    const tx = (await desc(request, "transactions")).ContactInfo;
    expect(tx["setEmail"]).toBe("Required");
  });

  // case: SWHJ9-C-1162@v1
  test("[SWHJ9-C-1162] finding contact info by primary key runs in a Required transaction", async ({ request }) => {
    const tx = (await desc(request, "transactions")).ContactInfo;
    expect(tx["findByPrimaryKey"]).toBe("Required");
  });

  // case: SWHJ9-C-1163@v1
  test("[SWHJ9-C-1163] setting the telephone runs in a Required transaction", async ({ request }) => {
    const tx = (await desc(request, "transactions")).ContactInfo;
    expect(tx["setTelephone"]).toBe("Required");
  });

  // case: SWHJ9-C-1164@v1
  test("[SWHJ9-C-1164] reading the given name runs in a Required transaction", async ({ request }) => {
    const tx = (await desc(request, "transactions")).ContactInfo;
    expect(tx["getGivenName"]).toBe("Required");
  });

  // case: SWHJ9-C-1165@v1
  test("[SWHJ9-C-1165] reading the email runs in a Required transaction", async ({ request }) => {
    const tx = (await desc(request, "transactions")).ContactInfo;
    expect(tx["getEmail"]).toBe("Required");
  });

  // case: SWHJ9-C-1168@v1
  test("[SWHJ9-C-1168] every listed contact info operation runs inside a Required transaction", async ({ request }) => {
    const tx = (await desc(request, "transactions")).ContactInfo;
    const ops = [
      "remove(home)", "remove(local)", "getTelephone", "setTelephone", "getFamilyName", "setFamilyName",
      "getGivenName", "getEmail", "setEmail", "setAddress", "findByPrimaryKey",
    ];
    for (const o of ops) expect(tx[o], o).toBe("Required");
  });
});

test.describe("checkout-and-payment: access", () => {
  // case: SWHJ9-C-1066@v1
  test("[SWHJ9-C-1066] credit card methods are open to any caller", async ({ request }) => {
    const s = await desc(request, "security");
    expect(s.unchecked).toContain("CreditCard");
    expect(s.rolesRequired?.CreditCard ?? []).toEqual([]);
  });

  // case: SWHJ9-C-1067@v1
  test("[SWHJ9-C-1067] every credit card record method is unrestricted", async ({ request }) => {
    const s = await desc(request, "security");
    const methods = [
      "remove", "setExpiryDate", "getExpiryDate", "getEJBLocalHome", "findByPrimaryKey", "setCardType",
      "getPrimaryKey", "create()", "setCardNumber", "getCardType", "getCardNumber", "isIdentical",
    ];
    expect(s.uncheckedMethods?.CreditCard).toEqual(expect.arrayContaining(methods));
    expect(s.methodRoles?.CreditCard ?? {}).toEqual({});
  });
});

test.describe("checkout-and-payment: bindings and lookups", () => {
  // case: SWHJ9-C-1112@v1
  test("[SWHJ9-C-1112] the contact info component is published as ejb/opc/po/ContactInfo", async ({ request }) => {
    expect((await desc(request, "jndi-opc")).bindings.ContactInfo).toBe("ejb/opc/po/ContactInfo");
  });

  // case: SWHJ9-C-1113@v1
  test("[SWHJ9-C-1113] the address reference of contact info and the address component map to ejb/opc/po/Address", async ({ request }) => {
    const j = await desc(request, "jndi-opc");
    expect(j.refs["ContactInfo->Address"]).toBe("ejb/opc/po/Address");
    expect(j.bindings.Address).toBe("ejb/opc/po/Address");
  });

  // case: SWHJ9-C-1140@v1
  test("[SWHJ9-C-1140] the contact info bean's address reference resolves to ejb/petstore/customer/Address", async ({ request }) => {
    expect((await desc(request, "jndi-petstore")).refs["ContactInfo->Address"]).toBe("ejb/petstore/customer/Address");
  });

  // case: SWHJ9-C-1142@v1
  test("[SWHJ9-C-1142] the Address component is looked up as java:comp/env/ejb/Address", async ({ request }) => {
    expect((await desc(request, "lookups")).Address).toBe("java:comp/env/ejb/Address");
  });

  // case: SWHJ9-C-1166@v1
  test("[SWHJ9-C-1166] the contact info component resolves as java:comp/env/ejb/ContactInfo", async ({ request }) => {
    expect((await desc(request, "lookups")).ContactInfo).toBe("java:comp/env/ejb/ContactInfo");
  });

  // case: SWHJ9-C-1167@v1
  test("[SWHJ9-C-1167] the credit card component resolves as java:comp/env/ejb/CreditCard", async ({ request }) => {
    expect((await desc(request, "lookups")).CreditCard).toBe("java:comp/env/ejb/CreditCard");
  });

  // case: SWHJ9-C-1189@v1
  test("[SWHJ9-C-1189] the credit card bean is published under ejb/petstore/customer/CreditCard with its security settings", async ({ request }) => {
    const v = await desc(request, "vendor-creditcard");
    expect(v.jndiName).toBe("ejb/petstore/customer/CreditCard");
    expect(v.ior).toMatchObject({
      transportIntegrity: "supported",
      confidentiality: "supported",
      establishTrustInTarget: "supported",
      establishTrustInClient: "supported",
    });
    expect(v.asContext).toMatchObject({ authMethod: "username_password", realm: "default", required: true });
    expect(v.sasContext).toMatchObject({ callerPropagation: "supported" });
  });

  // case: SWHJ9-C-1132@v1
  test("[SWHJ9-C-1132] a local entity bean reference to the contact info entity is exposed", async ({ request }) => {
    const refs = await desc(request, "ejb-local-refs");
    expect(refs.some((r: { name: string; type: string }) => /ContactInfo/.test(r.name) && r.type === "Entity")).toBe(true);
  });

  // case: SWHJ9-C-1133@v1
  test("[SWHJ9-C-1133] a local entity bean reference to the address entity is exposed", async ({ request }) => {
    const refs = await desc(request, "ejb-local-refs");
    expect(refs.some((r: { name: string; type: string }) => /Address/.test(r.name) && r.type === "Entity")).toBe(true);
  });
});

test.describe("checkout-and-payment: credit card entity and constants", () => {
  // case: SWHJ9-C-1178@v1
  test("[SWHJ9-C-1178] the credit card is a container-managed, non-reentrant, local-only entity", async ({ request }) => {
    const e = (await desc(request, "entities")).CreditCard;
    expect(e).toMatchObject({
      persistence: "Container",
      abstractSchema: "CreditCard",
      reentrant: false,
      securityIdentity: "caller",
      primaryKeyClass: "java.lang.Object",
      local: true,
      localHome: true,
      remote: false,
    });
    expect(e.fields).toEqual(expect.arrayContaining(["cardNumber", "cardType", "expiryDate"]));
  });

  // case: SWHJ9-C-1169@v1
  test("[SWHJ9-C-1169] the credit card DTD public id", async ({ request }) => {
    expect((await desc(request, "creditcard-xml")).publicId).toBe(
      "-//Sun Microsystems, Inc. - J2EE Blueprints Group//DTD CreditCard 1.1//EN",
    );
  });

  // case: SWHJ9-C-1170@v1
  test("[SWHJ9-C-1170] the credit card DTD system id", async ({ request }) => {
    expect((await desc(request, "creditcard-xml")).systemId).toBe(
      "/com/sun/j2ee/blueprints/creditcard/rsrc/schemas/CreditCard.dtd",
    );
  });

  // case: SWHJ9-C-1130@v1
  test("[SWHJ9-C-1130] the order response key is orderresponse", async ({ request }) => {
    expect((await desc(request, "keys")).orderResponse).toBe("orderresponse");
  });

  // case: SWHJ9-C-1131@v1
  test("[SWHJ9-C-1131] the missing form data exception key is missing_form_data_exception", async ({ request }) => {
    expect((await desc(request, "keys")).missingFormDataException).toBe("missing_form_data_exception");
  });
});

test.describe("checkout-and-payment: persistence statements", () => {
  const norm = (cols: string[]) => cols.map((c) => c.toLowerCase().replace(/_/g, ""));

  // case: SWHJ9-C-1114@v1
  test("[SWHJ9-C-1114] storing contact info updates reverse po id, address key, email, names and telephone by primary key", async ({ request }) => {
    const s = (await desc(request, "sql")).ContactInfo.store;
    expect(s.type).toBe("update");
    expect(s.columns).toHaveLength(6);
    expect(norm(s.columns)).toEqual(expect.arrayContaining(["email", "familyname", "givenname", "telephone"]));
    expect(norm(s.columns).some((c: string) => c.includes("address"))).toBe(true);
    expect(norm(s.columns).some((c: string) => c.includes("po"))).toBe(true);
    expect(norm(s.where)).toEqual(["contactid"]);
  });

  // case: SWHJ9-C-1115@v1
  test("[SWHJ9-C-1115] loading contact info selects its columns by primary key", async ({ request }) => {
    const s = (await desc(request, "sql")).ContactInfo.load;
    expect(s.type).toBe("select");
    expect(s.columns.length).toBeGreaterThan(1);
    expect(norm(s.where)).toEqual(["contactid"]);
  });

  // case: SWHJ9-C-1116@v1
  test("[SWHJ9-C-1116] removing contact info deletes it by primary key", async ({ request }) => {
    const s = (await desc(request, "sql")).ContactInfo.remove;
    expect(s.type).toBe("delete");
    expect(norm(s.where)).toEqual(["contactid"]);
  });

  // case: SWHJ9-C-1117@v1
  test("[SWHJ9-C-1117] creating contact info inserts 7 columns", async ({ request }) => {
    const s = (await desc(request, "sql")).ContactInfo.create;
    expect(s.type).toBe("insert");
    expect(s.columns).toHaveLength(7);
  });

  // case: SWHJ9-C-1118@v1
  test("[SWHJ9-C-1118] finding contact info by primary key selects the key by key", async ({ request }) => {
    const s = (await desc(request, "sql")).ContactInfo.find;
    expect(s.type).toBe("select");
    expect(norm(s.columns)).toEqual(["contactid"]);
    expect(norm(s.where)).toEqual(["contactid"]);
  });

  // case: SWHJ9-C-1119@v1
  test("[SWHJ9-C-1119] storing an address updates its seven columns by primary key", async ({ request }) => {
    const s = (await desc(request, "sql")).Address.store;
    expect(s.type).toBe("update");
    expect(s.columns).toHaveLength(7);
    expect(norm(s.columns)).toEqual(
      expect.arrayContaining(["city", "country", "state", "streetname1", "streetname2", "zipcode"]),
    );
    expect(norm(s.where)).toEqual(["addressid"]);
  });

  // case: SWHJ9-C-1120@v1
  test("[SWHJ9-C-1120] loading an address selects its columns by primary key", async ({ request }) => {
    const s = (await desc(request, "sql")).Address.load;
    expect(s.type).toBe("select");
    expect(s.columns.length).toBeGreaterThan(1);
    expect(norm(s.where)).toEqual(["addressid"]);
  });

  // case: SWHJ9-C-1121@v1
  test("[SWHJ9-C-1121] removing an address deletes it by primary key", async ({ request }) => {
    const s = (await desc(request, "sql")).Address.remove;
    expect(s.type).toBe("delete");
    expect(norm(s.where)).toEqual(["addressid"]);
  });

  // case: SWHJ9-C-1122@v1
  test("[SWHJ9-C-1122] creating an address inserts 8 columns", async ({ request }) => {
    const s = (await desc(request, "sql")).Address.create;
    expect(s.type).toBe("insert");
    expect(s.columns).toHaveLength(8);
  });

  // case: SWHJ9-C-1123@v1
  test("[SWHJ9-C-1123] finding an address by primary key selects the key by key", async ({ request }) => {
    const s = (await desc(request, "sql")).Address.find;
    expect(s.type).toBe("select");
    expect(norm(s.columns)).toEqual(["addressid"]);
    expect(norm(s.where)).toEqual(["addressid"]);
  });
});
