import { expect, test } from "@playwright/test";
import { desc, fails, insert, poXml, res, rows, run } from "./harness";

// Generated from the approved cases of supplier-fulfilment; each test cites its case below.

test.describe("supplier-fulfilment: deployment descriptors", () => {

















  // case: SWHJ9-C-0856@v1
  test("[SWHJ9-C-0856] the facade holds a local reference to SupplierOrder", async ({ request }) => {
    const r = await desc(request, "facade-ejb-local-refs");
    expect(r["ejb/SupplierOrder"]).toMatchObject({ local: true, target: "SupplierOrder" });
  });

  // case: SWHJ9-C-0857@v1
  test("[SWHJ9-C-0857] the facade holds a local reference to Address", async ({ request }) => {
    const r = await desc(request, "facade-ejb-local-refs");
    expect(r["ejb/Address"]).toMatchObject({ local: true, target: "Address" });
  });

  // case: SWHJ9-C-0858@v1
  test("[SWHJ9-C-0858] the facade holds a local reference to ContactInfo", async ({ request }) => {
    const r = await desc(request, "facade-ejb-local-refs");
    expect(r["ejb/ContactInfo"]).toMatchObject({ local: true, target: "ContactInfo" });
  });

  // case: SWHJ9-C-0859@v1
  test("[SWHJ9-C-0859] the facade holds a local reference to LineItem", async ({ request }) => {
    const r = await desc(request, "facade-ejb-local-refs");
    expect(r["ejb/LineItem"]).toMatchObject({ local: true, target: "LineItem" });
  });

  // case: SWHJ9-C-0860@v1
  test("[SWHJ9-C-0860] the facade holds a local reference to Inventory", async ({ request }) => {
    const r = await desc(request, "facade-ejb-local-refs");
    expect(r["ejb/Inventory"]).toMatchObject({ local: true, target: "Inventory" });
  });

  // case: SWHJ9-C-0870@v1
  test("[SWHJ9-C-0870] jms/TopicConnectionFactory maps to the supplier topic connection factory", async ({ request }) => {
    const m = await desc(request, "resource-mappings");
    expect(m["jms/TopicConnectionFactory"]).toMatchObject({ target: "jms/supplier/TopicConnectionFactory" });
  });

  // case: SWHJ9-C-0871@v1
  test("[SWHJ9-C-0871] jms/opc/InvoiceTopic maps to the JNDI name specified", async ({ request }) => {
    const m = await desc(request, "resource-mappings");
    expect(m["jms/opc/InvoiceTopic"].target).toBe("jms/opc/InvoiceTopic");
  });

  // case: SWHJ9-C-0872@v1
  test("[SWHJ9-C-0872] LineItemEJB is bound at ejb/supplier/supplierpo/LineItemEJB", async ({ request }) => {
    const b = await desc(request, "bindings");
    expect(b["LineItemEJB"]).toBe("ejb/supplier/supplierpo/LineItemEJB");
  });

  // case: SWHJ9-C-0873@v1
  test("[SWHJ9-C-0873] AddressEJB is bound at ejb/supplier/supplierpo/AddressEJB", async ({ request }) => {
    const b = await desc(request, "bindings");
    expect(b["AddressEJB"]).toBe("ejb/supplier/supplierpo/AddressEJB");
  });


  // case: SWHJ9-C-0883@v1
  test("[SWHJ9-C-0883] the order bean's jms/opc/InvoiceTopic reference resolves to the invoice topic", async ({ request }) => {
    const m = await desc(request, "resource-mappings");
    expect(m["jms/opc/InvoiceTopic"]).toMatchObject({ kind: "Topic" });
    expect(m["jms/opc/InvoiceTopic"].target).toBe("jms/opc/InvoiceTopic");
  });

  // case: SWHJ9-C-0884@v1
  test("[SWHJ9-C-0884] jms/QueueConnectionFactory maps to jms/supplier/QueueConnectionFactory with the default principal", async ({ request }) => {
    const m = await desc(request, "resource-mappings");
    expect(m["jms/QueueConnectionFactory"]).toMatchObject({ target: "jms/supplier/QueueConnectionFactory", principal: "default" });
  });

  // case: SWHJ9-C-0885@v1
  test("[SWHJ9-C-0885] jms/TopicConnectionFactory maps to jms/supplier/TopicConnectionFactory with the default principal", async ({ request }) => {
    const m = await desc(request, "resource-mappings");
    expect(m["jms/TopicConnectionFactory"]).toMatchObject({ target: "jms/supplier/TopicConnectionFactory", principal: "default" });
  });

  // case: SWHJ9-C-0886@v1
  test("[SWHJ9-C-0886] ejb/OrderFulfillmentFacade resolves to the facade", async ({ request }) => {
    const m = await desc(request, "resource-mappings");
    expect(m["ejb/OrderFulfillmentFacade"].target).toBe("ejb/supplier/OrderFulfillment/OrderFulfillmentFacade");
  });


  // case: SWHJ9-C-0888@v1
  test("[SWHJ9-C-0888] facade bean references resolve to their supplierpo bindings", async ({ request }) => {
    const m = await desc(request, "resource-mappings");
    expect(m["ejb/SupplierOrder"].target).toBe("ejb/supplier/supplierpo/SupplierOrder");
    expect(m["ejb/Address"].target).toBe("ejb/supplier/supplierpo/Address");
  });

  // case: SWHJ9-C-0889@v1
  test("[SWHJ9-C-0889] the Inventory bean is bound at ejb/supplier/supplier/Inventory", async ({ request }) => {
    const b = await desc(request, "bindings");
    expect(b["Inventory"]).toBe("ejb/supplier/supplier/Inventory");
  });

  // case: SWHJ9-C-0896@v1
  test("[SWHJ9-C-0896] the OPC application includes the purchase order module", async ({ request }) => {
    const m = await desc(request, "modules");
    expect(Object.keys(m)).toContain("po-ejb.jar");
  });

  // case: SWHJ9-C-0897@v1
  test("[SWHJ9-C-0897] java:comp/env/ejb/ContactInfo resolves", async ({ request }) => {
    const l = await res(request, "jndi/lookup", { name: "java:comp/env/ejb/ContactInfo" });
    expect(l).toMatchObject({ found: true, kind: "ContactInfo" });
  });

  // case: SWHJ9-C-0898@v1
  test("[SWHJ9-C-0898] java:comp/env/ejb/Address resolves", async ({ request }) => {
    const l = await res(request, "jndi/lookup", { name: "java:comp/env/ejb/Address" });
    expect(l).toMatchObject({ found: true, kind: "Address" });
  });

  // case: SWHJ9-C-0899@v1
  test("[SWHJ9-C-0899] java:comp/env/ejb/LineItem resolves", async ({ request }) => {
    const l = await res(request, "jndi/lookup", { name: "java:comp/env/ejb/LineItem" });
    expect(l).toMatchObject({ found: true, kind: "LineItem" });
  });

  // case: SWHJ9-C-0900@v1
  test("[SWHJ9-C-0900] java:comp/env/ejb/SupplierOrder resolves", async ({ request }) => {
    const l = await res(request, "jndi/lookup", { name: "java:comp/env/ejb/SupplierOrder" });
    expect(l).toMatchObject({ found: true, kind: "SupplierOrder" });
  });


  // case: SWHJ9-C-0905@v1
  test("[SWHJ9-C-0905] the lookup-name holder cannot be instantiated", async ({ request }) => {
    const msg = await fails(request, "jndi-names/instantiate");
    expect(msg.length).toBeGreaterThan(0);
  });



  // case: SWHJ9-C-0912@v1
  test("[SWHJ9-C-0912] getting the order line items runs in a transaction (SupplierOrder.getLineItems)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["SupplierOrder.getLineItems"]).toBe("Required");
  });


  // case: SWHJ9-C-0914@v1
  test("[SWHJ9-C-0914] getting all items runs in a transaction (SupplierOrder.getAllItems)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["SupplierOrder.getAllItems"]).toBe("Required");
  });


  // case: SWHJ9-C-0916@v1
  test("[SWHJ9-C-0916] looking up an order by key runs in a transaction (SupplierOrder.findByPrimaryKey)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["SupplierOrder.findByPrimaryKey"]).toBe("Required");
  });

  // case: SWHJ9-C-0917@v1
  test("[SWHJ9-C-0917] looking up orders by status runs in a transaction (SupplierOrder.findByStatus)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["SupplierOrder.findByStatus"]).toBe("Required");
  });


  // case: SWHJ9-C-0919@v1
  test("[SWHJ9-C-0919] reading the contact telephone runs in a transaction (ContactInfo.getTelephone)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["ContactInfo.getTelephone"]).toBe("Required");
  });


  // case: SWHJ9-C-0921@v1
  test("[SWHJ9-C-0921] reading the contact family name runs in a transaction (ContactInfo.getFamilyName)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["ContactInfo.getFamilyName"]).toBe("Required");
  });


  // case: SWHJ9-C-0923@v1
  test("[SWHJ9-C-0923] looking up a contact by key runs in a transaction (ContactInfoHome.findByPrimaryKey)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["ContactInfoHome.findByPrimaryKey"]).toBe("Required");
  });


  // case: SWHJ9-C-0925@v1
  test("[SWHJ9-C-0925] reading the contact given name runs in a transaction (ContactInfo.getGivenName)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["ContactInfo.getGivenName"]).toBe("Required");
  });

  // case: SWHJ9-C-0926@v1
  test("[SWHJ9-C-0926] reading the contact email runs in a transaction (ContactInfo.getEmail)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["ContactInfo.getEmail"]).toBe("Required");
  });



  // case: SWHJ9-C-0929@v1
  test("[SWHJ9-C-0929] reading the contact address runs in a transaction (ContactInfo.getAddress)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["ContactInfo.getAddress"]).toBe("Required");
  });





































});
