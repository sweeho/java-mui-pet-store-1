import { expect, test } from "@playwright/test";
import { desc, fails, insert, poXml, res, rows, run } from "./harness";

// Generated from the approved cases of supplier-fulfilment; each test cites its case below.

const ids = (p: string) => `${p}-${Date.now().toString(36)}${Math.floor(Math.random() * 1e4)}`;

test.describe("supplier-fulfilment: XML document definitions", () => {
  // case: SWHJ9-C-0832@v1
  test("[SWHJ9-C-0832] a purchase order document has its parts in the specified order", async ({ request }) => {
    expect((await res(request, "schema/validate-structure", { document: "PurchaseOrder", children: ["OrderId","UserId","EmailId","OrderDate","ShippingInfo","BillingInfo","TotalPrice","CreditCard","LineItem"], ...{} })).valid).toBe(true);
    expect((await res(request, "schema/validate-structure", { document: "PurchaseOrder", children: ["OrderId","UserId","EmailId","OrderDate","ShippingInfo","BillingInfo","TotalPrice","CreditCard","LineItem","LineItem"], ...{} })).valid).toBe(true);
    expect((await res(request, "schema/validate-structure", { document: "PurchaseOrder", children: ["UserId","OrderId","EmailId","OrderDate","ShippingInfo","BillingInfo","TotalPrice","CreditCard","LineItem"], ...{} })).valid).toBe(false);
    expect((await res(request, "schema/validate-structure", { document: "PurchaseOrder", children: ["OrderId","UserId","EmailId","OrderDate","ShippingInfo","BillingInfo","TotalPrice","CreditCard"], ...{} })).valid).toBe(false);
    const d = await res(request, "schema/describe", { document: "PurchaseOrder" });
    expect(d.attributes.locale).toMatchObject({ default: "en_US" });
  });

  // case: SWHJ9-C-0833@v1
  test("[SWHJ9-C-0833] ShippingInfo and BillingInfo each carry exactly one ContactInfo", async ({ request }) => {
    for (const part of ["ShippingInfo", "BillingInfo"]) {
      for (const [n, ok] of [[0, false], [1, true], [2, false]] as const) {
        const r = await res(request, "schema/validate-structure", { document: "PurchaseOrder", part, children: Array(n).fill("ContactInfo") });
        expect(r.valid, part + " with " + n).toBe(ok);
      }
    }
  });

  // case: SWHJ9-C-0834@v1
  test("[SWHJ9-C-0834] the purchase order composes the shared contact, line item and credit card definitions", async ({ request }) => {
    const d = await res(request, "schema/describe", { document: "PurchaseOrder" });
    expect(d.externalDefinitions).toEqual(expect.arrayContaining([
      expect.stringContaining("DTD ContactInfo 1.1"), expect.stringContaining("DTD LineItem 1.1"), expect.stringContaining("DTD CreditCard 1.1")]));
    expect(d.textElements).toEqual(expect.arrayContaining(["OrderId", "UserId", "EmailId", "OrderDate", "TotalPrice"]));
  });

  // case: SWHJ9-C-0835@v1
  test("[SWHJ9-C-0835] a SupplierOrder document has OrderId, OrderDate, ShippingInfo and one or more LineItem in order", async ({ request }) => {
    expect((await res(request, "schema/validate-structure", { document: "SupplierOrder", children: ["OrderId","OrderDate","ShippingInfo","LineItem"], ...{} })).valid).toBe(true);
    expect((await res(request, "schema/validate-structure", { document: "SupplierOrder", children: ["OrderId","OrderDate","ShippingInfo","LineItem","LineItem"], ...{} })).valid).toBe(true);
    expect((await res(request, "schema/validate-structure", { document: "SupplierOrder", children: ["OrderId","OrderDate","ShippingInfo"], ...{} })).valid).toBe(false);
    expect((await res(request, "schema/validate-structure", { document: "SupplierOrder", children: ["OrderDate","OrderId","ShippingInfo","LineItem"], ...{} })).valid).toBe(false);
    expect((await res(request, "schema/validate-structure", { document: "SupplierOrder", part: "ShippingInfo", children: ["ContactInfo"] })).valid).toBe(true);
    expect((await res(request, "schema/validate-structure", { document: "SupplierOrder", part: "ShippingInfo", children: ["ContactInfo", "ContactInfo"] })).valid).toBe(false);
  });

  // case: SWHJ9-C-0836@v1
  test("[SWHJ9-C-0836] ContactInfo and LineItem are defined by the shared definitions", async ({ request }) => {
    const d = await res(request, "schema/describe", { document: "SupplierOrder" });
    expect(d.externalDefinitions).toEqual(expect.arrayContaining([
      "-//Sun Microsystems, Inc. - J2EE Blueprints Group//DTD ContactInfo 1.1//EN",
      "-//Sun Microsystems, Inc. - J2EE Blueprints Group//DTD LineItem 1.1//EN"]));
  });

  // case: SWHJ9-C-0843@v1
  test("[SWHJ9-C-0843] the legacy SupplierOrder document has orderid, orderdate, shipaddress and lineitem", async ({ request }) => {
    expect((await res(request, "schema/validate-structure", { document: "LegacySupplierOrder", children: ["orderid","orderdate","shipaddress","lineitem"], ...{} })).valid).toBe(true);
    expect((await res(request, "schema/validate-structure", { document: "LegacySupplierOrder", children: ["orderdate","orderid","shipaddress","lineitem"], ...{} })).valid).toBe(false);
    expect((await res(request, "schema/validate-structure", { document: "LegacySupplierOrder", children: ["orderid","orderdate","shipaddress"], ...{} })).valid).toBe(false);
    expect((await res(request, "schema/validate-structure", { document: "LegacySupplierOrder", part: "shipaddress", children: ["firstname","lastname","street","city","state","country","zip"] })).valid).toBe(true);
  });

  // case: SWHJ9-C-1046@v1
  test("[SWHJ9-C-1046] a third-party supplier order is accepted with its root, parts and unique item ids", async ({ request }) => {
    const good = await res(request, "schema/validate", { document: "TPASupplierOrder", xml: poXml("PO-1", [{ itemId: "EST-1", quantity: 1 }, { itemId: "EST-2", quantity: 1 }]) });
    expect(good.valid).toBe(true);
    const dup = await res(request, "schema/validate", { document: "TPASupplierOrder", xml: poXml("PO-1", [{ itemId: "EST-1", quantity: 1 }, { itemId: "EST-1", quantity: 1 }]) });
    expect(dup.valid).toBe(false);
    const empty = await res(request, "schema/validate", { document: "TPASupplierOrder", xml: poXml("PO-1", []) });
    expect(empty.valid).toBe(false);
  });

  // case: SWHJ9-C-1047@v1
  test("[SWHJ9-C-1047] a ShippingAddress must carry its fields in order", async ({ request }) => {
    expect((await res(request, "schema/validate-structure", { part: "ShippingAddress", document: "TPASupplierOrder", children: ["FirstName","LastName","Street","City","State","Country","ZipCode","Email","Phone"], ...{} })).valid).toBe(true);
    expect((await res(request, "schema/validate-structure", { document: "TPASupplierOrder", part: "ShippingAddress", children: [SA[1], SA[0], ...SA.slice(2)] })).valid).toBe(false);
  });

});
