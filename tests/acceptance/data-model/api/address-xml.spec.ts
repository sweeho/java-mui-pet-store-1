import { expect, test } from "@playwright/test";
import { res, expectOp } from "./harness";

// Written from the approved cases of data-model; each test cites its case above it.

test.describe("data-model: address-xml", () => {
  // case: SWHJ9-C-1750@v1
  test("[SWHJ9-C-1750] Address XML uses fixed DTD id and element names", async ({ request }) => {
  const x = await res(request, "address.toXml", {"streetName1":"1 Main","streetName2":"Apt 2","city":"Oslo","state":"CA","zipCode":"94000","country":"US"});
  expect(x.publicId).toBe("-//Sun Microsystems, Inc. - J2EE Blueprints Group//DTD Address 1.1//EN");
  expect(x.systemId).toBe("/com/sun/j2ee/blueprints/address/rsrc/schemas/Address.dtd");
  for (const el of ["Address", "StreetName", "City", "State", "ZipCode", "Country"]) expect(x.xml, el).toContain(`<${el}>`);
  });

  // case: SWHJ9-C-1751@v1
  test("[SWHJ9-C-1751] Address can be created blank or with six fields", async ({ request }) => {
  const blank = await res(request, "address.create", {});
  expect(blank).toMatchObject({ streetName1: null, streetName2: null, city: null, state: null, zipCode: null, country: null });
  expect(await res(request, "address.create", {"streetName1":"1 Main","streetName2":"Apt 2","city":"Oslo","state":"CA","zipCode":"94000","country":"US"})).toMatchObject({"streetName1":"1 Main","streetName2":"Apt 2","city":"Oslo","state":"CA","zipCode":"94000","country":"US"});
  });

  // case: SWHJ9-C-1752@v1
  test("[SWHJ9-C-1752] Address setters store values unchecked", async ({ request }) => {
  for (const v of [null, "", "  ", "x".repeat(5000)]) {
    const r = await res(request, "address.setAll", { value: v });
    expect(r).toMatchObject({ streetName1: v, streetName2: v, city: v, state: v, zipCode: v, country: v });
  }
  });

  // case: SWHJ9-C-1753@v1
  test("[SWHJ9-C-1753] Address created with six values keeps them unvalidated", async ({ request }) => {
  expect(await res(request, "address.create", { streetName1: "", streetName2: null, city: "", state: null, zipCode: "", country: null })).toMatchObject({ streetName1: "", streetName2: null, city: "", state: null, zipCode: "", country: null });
  });

  // case: SWHJ9-C-1754@v1
  test("[SWHJ9-C-1754] Address copy constructor copies all fields", async ({ request }) => {
  await expectOp(request, "address.copy", {"streetName1":"1 Main","streetName2":"Apt 2","city":"Oslo","state":"CA","zipCode":"94000","country":"US"}, {"streetName1":"1 Main","streetName2":"Apt 2","city":"Oslo","state":"CA","zipCode":"94000","country":"US"});
  });

  // case: SWHJ9-C-1755@v1
  test("[SWHJ9-C-1755] Empty Address can be created", async ({ request }) => {
  const r = await res(request, "address.create", {});
  expect(r).toBeTruthy();
  expect(r.city ?? null).toBeNull();
  });

  // case: SWHJ9-C-1756@v1
  test("[SWHJ9-C-1756] Address getters return all six fields", async ({ request }) => {
  const v = { streetName1: "s1", streetName2: "s2", city: "c", state: "st", zipCode: "z", country: "co" };
  expect(await res(request, "address.get", v)).toEqual(v);
  });

  // case: SWHJ9-C-1757@v1
  test("[SWHJ9-C-1757] ContactInfo post-create sets the passed address", async ({ request }) => {
  await expectOp(request, "contactInfo.postCreate", {"address":{"streetName1":"1 Main","streetName2":"Apt 2","city":"Oslo","state":"CA","zipCode":"94000","country":"US"}}, {"address":{"streetName1":"1 Main","streetName2":"Apt 2","city":"Oslo","state":"CA","zipCode":"94000","country":"US"}});
  });

  // case: SWHJ9-C-1758@v1
  test("[SWHJ9-C-1758] ContactInfo created from data object copies fields", async ({ request }) => {
  await expectOp(request, "contactInfo.createFromData", {"givenName":"Ann","familyName":"Lee","telephone":"555","email":"a@b.c"}, {"givenName":"Ann","familyName":"Lee","telephone":"555","email":"a@b.c"});
  });
});
