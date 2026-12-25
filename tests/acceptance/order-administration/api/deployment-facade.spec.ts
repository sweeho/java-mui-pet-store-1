import { expect, test } from "@playwright/test";
import { descriptor, o, op, seed } from "./harness";

test.describe("order-administration: deployment descriptors", () => {



  // case: SWHJ9-C-0368@v1
  test("[SWHJ9-C-0368] the application includes a web module with context root admin", async ({
    request,
  }) => {
    const d = await descriptor(request, "application");
    expect(d.webModules).toEqual(
      expect.arrayContaining([expect.objectContaining({ contextRoot: "admin" })]),
    );
  });



  // case: SWHJ9-C-0416@v2
  test("[SWHJ9-C-0416] the admin web module's facade reference resolves to the remote name", async ({
    request,
  }) => {
    const d = await descriptor(request, "admin-web");
    expect(d.ejbRefs["ejb/OPCAdminFacadeRemote"].jndiName).toBe(
      "ejb/opc/opc/OPCAdminFacadeEJBRemote",
    );
  });




  // case: SWHJ9-C-0527@v1
  test("[SWHJ9-C-0527] the admin web application references the remote session bean", async ({
    request,
  }) => {
    const d = await descriptor(request, "admin-web");
    expect(d.ejbRefs["ejb/OPCAdminFacadeRemote"]).toMatchObject({
      type: "Session",
      interface: "Remote",
    });
  });

  // case: SWHJ9-C-0528@v1
  test("[SWHJ9-C-0528] the admin web application references the local AsyncSender linked to AsyncSenderEJB", async ({
    request,
  }) => {
    const d = await descriptor(request, "admin-web");
    expect(d.ejbLocalRefs["ejb/AsyncSender"]).toMatchObject({
      type: "Session",
      link: "AsyncSenderEJB",
    });
  });

  // case: SWHJ9-C-0529@v1
  test("[SWHJ9-C-0529] the AsyncSender is bound at its JNDI name", async ({ request }) => {
    const r = await op(request, "jndi-lookup", { name: "ejb/admin/asyncsender/AsyncSender" });
    expect(r.result.found).toBe(true);
  });

  // case: SWHJ9-C-0530@v1
  test("[SWHJ9-C-0530] the AsyncSender queue connection factory resolves to jms/admin/QueueConnectionFactory", async ({
    request,
  }) => {
    const r = await op(request, "jndi-resolve", {
      component: "AsyncSender",
      reference: "QueueConnectionFactory",
    });
    expect(r.result).toBe("jms/admin/QueueConnectionFactory");
  });
});

test.describe("order-administration: facade and business delegate", () => {
  test.beforeEach(async ({ request }) => {
    await op(request, "reset");
  });






  // case: SWHJ9-C-0541@v1
  test("[SWHJ9-C-0541] the purchase order home comes from java:comp/env/ejb/PurchaseOrder", async ({
    request,
  }) => {
    const r = await op(request, "facade/create-bean", {});
    expect(r.result.purchaseOrderHome).toBe("java:comp/env/ejb/PurchaseOrder");
  });

  // case: SWHJ9-C-0542@v1
  test("[SWHJ9-C-0542] the process manager home comes from java:comp/env/ejb/ProcessManager", async ({
    request,
  }) => {
    const r = await op(request, "facade/create-bean", {});
    expect(r.result.processManagerHome).toBe("java:comp/env/ejb/ProcessManager");
  });

  // case: SWHJ9-C-0543@v1
  test("[SWHJ9-C-0543] the delegate locates the remote facade at java:comp/env/ejb/OPCAdminFacadeRemote", async ({
    request,
  }) => {
    const r = await op(request, "delegate/construct", {});
    expect(r.result.facadeName).toBe("java:comp/env/ejb/OPCAdminFacadeRemote");
  });





});
