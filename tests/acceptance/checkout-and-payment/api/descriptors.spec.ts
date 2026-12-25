import { expect, test } from "@playwright/test";
import { TXSET, desc } from "./harness";

// Written from the approved cases of checkout-and-payment; each test cites its case above it.

test.describe("checkout-and-payment: transactions of credit card operations", () => {














});

test.describe("checkout-and-payment: transactions of contact info operations", () => {









});

test.describe("checkout-and-payment: access", () => {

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





  // case: SWHJ9-C-1118@v1
  test("[SWHJ9-C-1118] finding contact info by primary key selects the key by key", async ({ request }) => {
    const s = (await desc(request, "sql")).ContactInfo.find;
    expect(s.type).toBe("select");
    expect(norm(s.columns)).toEqual(["contactid"]);
    expect(norm(s.where)).toEqual(["contactid"]);
  });





  // case: SWHJ9-C-1123@v1
  test("[SWHJ9-C-1123] finding an address by primary key selects the key by key", async ({ request }) => {
    const s = (await desc(request, "sql")).Address.find;
    expect(s.type).toBe("select");
    expect(norm(s.columns)).toEqual(["addressid"]);
    expect(norm(s.where)).toEqual(["addressid"]);
  });
});
