import { expect, test } from "@playwright/test";
import { desc, fails, insert, poXml, res, rows, run } from "./harness";

// Generated from the approved cases of supplier-fulfilment; each test cites its case below.

test.describe("supplier-fulfilment: deployment descriptors", () => {
  // case: SWHJ9-C-0783@v1
  test("[SWHJ9-C-0783] Inventory methods are open to any caller", async ({ request }) => {
    const s = await desc(request, "security");
    expect(s.unchecked).toContain("Inventory");
    expect(s.rolesRequired?.["Inventory"] ?? []).toEqual([]);
  });

  // case: SWHJ9-C-0784@v1
  test("[SWHJ9-C-0784] supplier order consumer methods are open", async ({ request }) => {
    const s = await desc(request, "security");
    expect(s.unchecked).toContain("SupplierOrderConsumer");
    expect(s.rolesRequired?.["SupplierOrderConsumer"] ?? []).toEqual([]);
  });

  // case: SWHJ9-C-0785@v1
  test("[SWHJ9-C-0785] order fulfilment methods are open", async ({ request }) => {
    const s = await desc(request, "security");
    expect(s.unchecked).toContain("OrderFulfillmentFacade");
    expect(s.rolesRequired?.["OrderFulfillmentFacade"] ?? []).toEqual([]);
  });

  // case: SWHJ9-C-0786@v1
  test("[SWHJ9-C-0786] entity methods are open to any caller without role restriction", async ({ request }) => {
    const s = await desc(request, "security");
    for (const b of ["SupplierOrder", "ContactInfo", "Address", "LineItem"]) {
      expect(s.unchecked, b).toContain(b);
      expect(s.rolesRequired?.[b] ?? [], b).toEqual([]);
    }
  });

  // case: SWHJ9-C-0790@v1
  test("[SWHJ9-C-0790] env entry param/transitiondelegate/SupplierOrderTD is a string entry", async ({ request }) => {
    const e = await desc(request, "env-entries");
    expect(e["param/transitiondelegate/SupplierOrderTD"]).toMatchObject({ type: "String" });
  });

  // case: SWHJ9-C-0791@v1
  test("[SWHJ9-C-0791] the consumer is given param/transitiondelegate/SupplierOrderTD as a String", async ({ request }) => {
    const e = await desc(request, "consumer-env-entries");
    expect(e["param/transitiondelegate/SupplierOrderTD"]).toMatchObject({ type: "String" });
  });

  // case: SWHJ9-C-0792@v1
  test("[SWHJ9-C-0792] param/xml/validation/SupplierOrder is a Boolean setting", async ({ request }) => {
    const e = await desc(request, "facade-env-entries");
    expect(e["param/xml/validation/SupplierOrder"]).toMatchObject({ type: "Boolean" });
  });

  // case: SWHJ9-C-0793@v1
  test("[SWHJ9-C-0793] param/xml/xsdvalidation/SupplierOrder is a Boolean setting", async ({ request }) => {
    const e = await desc(request, "facade-env-entries");
    expect(e["param/xml/xsdvalidation/SupplierOrder"]).toMatchObject({ type: "Boolean" });
  });

  // case: SWHJ9-C-0794@v1
  test("[SWHJ9-C-0794] param/xml/xsdvalidation/Invoice is a Boolean setting", async ({ request }) => {
    const e = await desc(request, "facade-env-entries");
    expect(e["param/xml/xsdvalidation/Invoice"]).toMatchObject({ type: "Boolean" });
  });

  // case: SWHJ9-C-0795@v1
  test("[SWHJ9-C-0795] param/xml/SupplierOrderSchema is a String setting", async ({ request }) => {
    const e = await desc(request, "facade-env-entries");
    expect(e["param/xml/SupplierOrderSchema"]).toMatchObject({ type: "String" });
  });

  // case: SWHJ9-C-0796@v1
  test("[SWHJ9-C-0796] the entity catalog URL is a container-authenticated java.net.URL resource", async ({ request }) => {
    const r = await desc(request, "facade-resource-refs");
    expect(r["url/EntityCatalogURL"]).toMatchObject({ type: "java.net.URL", auth: "Container" });
  });

  // case: SWHJ9-C-0844@v1
  test("[SWHJ9-C-0844] the order approval listener listens on jms/opc/OrderApprovalQueue", async ({ request }) => {
    const l = await desc(request, "listeners");
    expect(l.OrderApprovalListener).toBe("jms/opc/OrderApprovalQueue");
  });

  // case: SWHJ9-C-0845@v1
  test("[SWHJ9-C-0845] supplier.war is served at context root supplier", async ({ request }) => {
    const m = await desc(request, "modules");
    expect(m["supplier.war"]).toMatchObject({ contextRoot: "supplier" });
  });

  // case: SWHJ9-C-0846@v1
  test("[SWHJ9-C-0846] java:comp/env/jms/opc/InvoiceTopic is found as a topic", async ({ request }) => {
    const l = await res(request, "jndi/lookup", { name: "java:comp/env/jms/opc/InvoiceTopic" });
    expect(l).toMatchObject({ found: true, kind: "Topic" });
  });

  // case: SWHJ9-C-0853@v1
  test("[SWHJ9-C-0853] the consumer queue connection factory is container-authenticated and shareable", async ({ request }) => {
    const r = await desc(request, "consumer-resource-refs");
    expect(r["jms/QueueConnectionFactory"]).toMatchObject({ type: "javax.jms.QueueConnectionFactory", auth: "Container", sharing: "Shareable" });
  });

  // case: SWHJ9-C-0854@v1
  test("[SWHJ9-C-0854] the consumer topic connection factory is container-authenticated and shareable", async ({ request }) => {
    const r = await desc(request, "consumer-resource-refs");
    expect(r["jms/TopicConnectionFactory"]).toMatchObject({ type: "javax.jms.TopicConnectionFactory", auth: "Container", sharing: "Shareable" });
  });

  // case: SWHJ9-C-0855@v1
  test("[SWHJ9-C-0855] order fulfilment is stateless with container-managed transactions", async ({ request }) => {
    const s = await desc(request, "session-beans");
    expect(s.OrderFulfillmentFacade).toMatchObject({ type: "Stateless", transactionType: "Container" });
  });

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
    expect(m["jms/opc/InvoiceTopic"].target).toMatch(/InvoiceTopic$/);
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

  // case: SWHJ9-C-0882@v1
  test("[SWHJ9-C-0882] the purchase order MDB is bound to jms/supplier/PurchaseOrderQueue", async ({ request }) => {
    const l = await desc(request, "listeners");
    expect(l.PurchaseOrderMDB).toBe("jms/supplier/PurchaseOrderQueue");
  });

  // case: SWHJ9-C-0883@v1
  test("[SWHJ9-C-0883] the order bean's jms/opc/InvoiceTopic reference resolves to the invoice topic", async ({ request }) => {
    const m = await desc(request, "resource-mappings");
    expect(m["jms/opc/InvoiceTopic"]).toMatchObject({ kind: "Topic" });
    expect(String(m["jms/opc/InvoiceTopic"].target)).toContain("InvoiceTopic");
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
    expect(String(m["ejb/OrderFulfillmentFacade"].target)).toContain("OrderFulfillmentFacade");
  });

  // case: SWHJ9-C-0887@v1
  test("[SWHJ9-C-0887] url/EntityCatalogURL resolves to the catalog address", async ({ request }) => {
    const m = await desc(request, "resource-mappings");
    expect(m["url/EntityCatalogURL"]).toMatchObject({ target: "http://localhost:8000/opc/EntityCatalog.jsp" });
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
    expect(Object.keys(m).some((k) => /purchaseorder|supplierpo/i.test(k))).toBe(true);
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

  // case: SWHJ9-C-0968@v1
  test("[SWHJ9-C-0968] the purchase order queue is java:comp/env/jms/PurchaseOrderQueue", async ({ request }) => {
    const l = await res(request, "jndi/lookup", { name: "java:comp/env/jms/PurchaseOrderQueue" });
    expect(l).toMatchObject({ found: true, kind: "Queue" });
  });

  // case: SWHJ9-C-0905@v1
  test("[SWHJ9-C-0905] the lookup-name holder cannot be instantiated", async ({ request }) => {
    const msg = await fails(request, "jndi-names/instantiate");
    expect(msg.length).toBeGreaterThan(0);
  });

  // case: SWHJ9-C-0802@v1
  test("[SWHJ9-C-0802] retrieving supplier order data runs in a transaction (SupplierOrder.getData)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["SupplierOrder.getData"]).toBe("Required");
  });

  // case: SWHJ9-C-0911@v1
  test("[SWHJ9-C-0911] setting the order contact info runs in a transaction (SupplierOrder.setContactInfo)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["SupplierOrder.setContactInfo"]).toBe("Required");
  });

  // case: SWHJ9-C-0912@v1
  test("[SWHJ9-C-0912] getting the order line items runs in a transaction (SupplierOrder.getLineItems)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["SupplierOrder.getLineItems"]).toBe("Required");
  });

  // case: SWHJ9-C-0913@v1
  test("[SWHJ9-C-0913] adding a line item runs in a transaction (SupplierOrder.addLineItem)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["SupplierOrder.addLineItem"]).toBe("Required");
  });

  // case: SWHJ9-C-0914@v1
  test("[SWHJ9-C-0914] getting all items runs in a transaction (SupplierOrder.getAllItems)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["SupplierOrder.getAllItems"]).toBe("Required");
  });

  // case: SWHJ9-C-0915@v1
  test("[SWHJ9-C-0915] creating an order from supplier order data runs in a transaction (SupplierOrder.create)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["SupplierOrder.create"]).toBe("Required");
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

  // case: SWHJ9-C-0918@v1
  test("[SWHJ9-C-0918] removing a contact info by key runs in a transaction (ContactInfoHome.remove)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["ContactInfoHome.remove"]).toBe("Required");
  });

  // case: SWHJ9-C-0919@v1
  test("[SWHJ9-C-0919] reading the contact telephone runs in a transaction (ContactInfo.getTelephone)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["ContactInfo.getTelephone"]).toBe("Required");
  });

  // case: SWHJ9-C-0920@v1
  test("[SWHJ9-C-0920] setting the contact family name runs in a transaction (ContactInfo.setFamilyName)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["ContactInfo.setFamilyName"]).toBe("Required");
  });

  // case: SWHJ9-C-0921@v1
  test("[SWHJ9-C-0921] reading the contact family name runs in a transaction (ContactInfo.getFamilyName)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["ContactInfo.getFamilyName"]).toBe("Required");
  });

  // case: SWHJ9-C-0922@v1
  test("[SWHJ9-C-0922] setting the contact email runs in a transaction (ContactInfo.setEmail)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["ContactInfo.setEmail"]).toBe("Required");
  });

  // case: SWHJ9-C-0923@v1
  test("[SWHJ9-C-0923] looking up a contact by key runs in a transaction (ContactInfoHome.findByPrimaryKey)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["ContactInfoHome.findByPrimaryKey"]).toBe("Required");
  });

  // case: SWHJ9-C-0924@v1
  test("[SWHJ9-C-0924] setting the contact telephone runs in a transaction (ContactInfo.setTelephone)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["ContactInfo.setTelephone"]).toBe("Required");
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

  // case: SWHJ9-C-0927@v1
  test("[SWHJ9-C-0927] setting the contact address runs in a transaction (ContactInfo.setAddress)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["ContactInfo.setAddress"]).toBe("Required");
  });

  // case: SWHJ9-C-0928@v1
  test("[SWHJ9-C-0928] removing a contact runs in a transaction (ContactInfo.remove)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["ContactInfo.remove"]).toBe("Required");
  });

  // case: SWHJ9-C-0929@v1
  test("[SWHJ9-C-0929] reading the contact address runs in a transaction (ContactInfo.getAddress)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["ContactInfo.getAddress"]).toBe("Required");
  });

  // case: SWHJ9-C-0930@v1
  test("[SWHJ9-C-0930] setting the contact given name runs in a transaction (ContactInfo.setGivenName)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["ContactInfo.setGivenName"]).toBe("Required");
  });

  // case: SWHJ9-C-0931@v1
  test("[SWHJ9-C-0931] creating a contact from its fields runs in a transaction (ContactInfoHome.createFromFields)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["ContactInfoHome.createFromFields"]).toBe("Required");
  });

  // case: SWHJ9-C-0932@v1
  test("[SWHJ9-C-0932] creating an empty contact runs in a transaction (ContactInfoHome.createEmpty)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["ContactInfoHome.createEmpty"]).toBe("Required");
  });

  // case: SWHJ9-C-0933@v1
  test("[SWHJ9-C-0933] creating a contact from another runs in a transaction (ContactInfoHome.createCopy)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["ContactInfoHome.createCopy"]).toBe("Required");
  });

  // case: SWHJ9-C-0934@v1
  test("[SWHJ9-C-0934] reading the contact data runs in a transaction (ContactInfo.getData)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["ContactInfo.getData"]).toBe("Required");
  });

  // case: SWHJ9-C-0935@v1
  test("[SWHJ9-C-0935] reading the address country runs in a transaction (Address.getCountry)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["Address.getCountry"]).toBe("Required");
  });

  // case: SWHJ9-C-0936@v1
  test("[SWHJ9-C-0936] setting address street 2 runs in a transaction (Address.setStreetName2)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["Address.setStreetName2"]).toBe("Required");
  });

  // case: SWHJ9-C-0937@v1
  test("[SWHJ9-C-0937] setting address street 1 runs in a transaction (Address.setStreetName1)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["Address.setStreetName1"]).toBe("Required");
  });

  // case: SWHJ9-C-0938@v1
  test("[SWHJ9-C-0938] reading the address zip runs in a transaction (Address.getZipCode)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["Address.getZipCode"]).toBe("Required");
  });

  // case: SWHJ9-C-0939@v1
  test("[SWHJ9-C-0939] setting the address state runs in a transaction (Address.setState)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["Address.setState"]).toBe("Required");
  });

  // case: SWHJ9-C-0940@v1
  test("[SWHJ9-C-0940] reading the address city runs in a transaction (Address.getCity)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["Address.getCity"]).toBe("Required");
  });

  // case: SWHJ9-C-0941@v1
  test("[SWHJ9-C-0941] removing an address runs in a transaction (Address.remove)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["Address.remove"]).toBe("Required");
  });

  // case: SWHJ9-C-0942@v1
  test("[SWHJ9-C-0942] updating the address zip runs in a transaction (Address.setZipCode)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["Address.setZipCode"]).toBe("Required");
  });

  // case: SWHJ9-C-0943@v1
  test("[SWHJ9-C-0943] reading address street 2 runs in a transaction (Address.getStreetName2)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["Address.getStreetName2"]).toBe("Required");
  });

  // case: SWHJ9-C-0944@v1
  test("[SWHJ9-C-0944] reading address street 1 runs in a transaction (Address.getStreetName1)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["Address.getStreetName1"]).toBe("Required");
  });

  // case: SWHJ9-C-0945@v1
  test("[SWHJ9-C-0945] updating the address country runs in a transaction (Address.setCountry)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["Address.setCountry"]).toBe("Required");
  });

  // case: SWHJ9-C-0946@v1
  test("[SWHJ9-C-0946] reading the address state runs in a transaction (Address.getState)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["Address.getState"]).toBe("Required");
  });

  // case: SWHJ9-C-0947@v1
  test("[SWHJ9-C-0947] updating the address city runs in a transaction (Address.setCity)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["Address.setCity"]).toBe("Required");
  });

  // case: SWHJ9-C-0948@v1
  test("[SWHJ9-C-0948] creating an address from six strings runs in a transaction (AddressHome.createFromFields)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["AddressHome.createFromFields"]).toBe("Required");
  });

  // case: SWHJ9-C-0949@v1
  test("[SWHJ9-C-0949] creating an address with no arguments runs in a transaction (AddressHome.createEmpty)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["AddressHome.createEmpty"]).toBe("Required");
  });

  // case: SWHJ9-C-0950@v1
  test("[SWHJ9-C-0950] looking up an address by key runs in a transaction (AddressHome.findByPrimaryKey)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["AddressHome.findByPrimaryKey"]).toBe("Required");
  });

  // case: SWHJ9-C-0951@v1
  test("[SWHJ9-C-0951] creating an address from another runs in a transaction (AddressHome.createCopy)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["AddressHome.createCopy"]).toBe("Required");
  });

  // case: SWHJ9-C-0952@v1
  test("[SWHJ9-C-0952] reading the address data runs in a transaction (Address.getData)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["Address.getData"]).toBe("Required");
  });

  // case: SWHJ9-C-0953@v1
  test("[SWHJ9-C-0953] reading the line item category id runs in a transaction (LineItem.getCategoryId)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["LineItem.getCategoryId"]).toBe("Required");
  });

  // case: SWHJ9-C-0954@v1
  test("[SWHJ9-C-0954] reading the line item product id runs in a transaction (LineItem.getProductId)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["LineItem.getProductId"]).toBe("Required");
  });

  // case: SWHJ9-C-0955@v1
  test("[SWHJ9-C-0955] reading the line item item id runs in a transaction (LineItem.getItemId)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["LineItem.getItemId"]).toBe("Required");
  });

  // case: SWHJ9-C-0956@v1
  test("[SWHJ9-C-0956] reading the line item line number runs in a transaction (LineItem.getLineNumber)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["LineItem.getLineNumber"]).toBe("Required");
  });

  // case: SWHJ9-C-0957@v1
  test("[SWHJ9-C-0957] reading the line item quantity runs in a transaction (LineItem.getQuantity)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["LineItem.getQuantity"]).toBe("Required");
  });

  // case: SWHJ9-C-0958@v1
  test("[SWHJ9-C-0958] reading the line item quantity shipped runs in a transaction (LineItem.getQuantityShipped)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["LineItem.getQuantityShipped"]).toBe("Required");
  });

  // case: SWHJ9-C-0959@v1
  test("[SWHJ9-C-0959] updating the line item quantity shipped runs in a transaction (LineItem.setQuantityShipped)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["LineItem.setQuantityShipped"]).toBe("Required");
  });

  // case: SWHJ9-C-0960@v1
  test("[SWHJ9-C-0960] creating a line item from another and an int runs in a transaction (LineItemHome.createCopy)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["LineItemHome.createCopy"]).toBe("Required");
  });

  // case: SWHJ9-C-0961@v1
  test("[SWHJ9-C-0961] looking up a line item by key runs in a transaction (LineItemHome.findByPrimaryKey)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["LineItemHome.findByPrimaryKey"]).toBe("Required");
  });

  // case: SWHJ9-C-0962@v1
  test("[SWHJ9-C-0962] reading the line item data runs in a transaction (LineItem.getData)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["LineItem.getData"]).toBe("Required");
  });

  // case: SWHJ9-C-0868@v1
  test("[SWHJ9-C-0868] receiving a message at the supplier order consumer runs in a transaction (SupplierOrderConsumer.onMessage)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["SupplierOrderConsumer.onMessage"]).toBe("Required");
  });

  // case: SWHJ9-C-0869@v1
  test("[SWHJ9-C-0869] processing a purchase order by identifier runs in a transaction (OrderFulfillmentFacade.processPurchaseOrder)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["OrderFulfillmentFacade.processPurchaseOrder"]).toBe("Required");
  });

  // case: SWHJ9-C-1050@v1
  test("[SWHJ9-C-1050] processing pending purchase orders runs in a transaction (OrderFulfillmentFacade.processPendingPurchaseOrders)", async ({ request }) => {
    const tx = await desc(request, "transactions");
    expect(tx["OrderFulfillmentFacade.processPendingPurchaseOrders"]).toBe("Required");
  });

});
