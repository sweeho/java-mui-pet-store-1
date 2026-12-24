import { expect, test } from "@playwright/test";
import { desc, reset } from "./harness";

test.beforeEach(async ({ request }) => reset(request));

test.describe("notifications: listeners and resources", () => {
  // case: SWHJ9-C-0725@v1
  test("[SWHJ9-C-0725] the invoice handler listens on jms/opc/InvoiceTopic via jms/TopicConnectionFactory", async ({ request }) => {
    const l = await desc(request, "listeners");
    expect(l.InvoiceMailHandler).toMatchObject({ destination: "jms/opc/InvoiceTopic", connectionFactory: "jms/TopicConnectionFactory" });
  });

  // case: SWHJ9-C-0726@v1
  test("[SWHJ9-C-0726] the approval handler listens on jms/opc/MailOrderApprovalQueue via jms/QueueConnectionFactory", async ({ request }) => {
    const l = await desc(request, "listeners");
    expect(l.OrderApprovalMailHandler).toMatchObject({ destination: "jms/opc/MailOrderApprovalQueue", connectionFactory: "jms/QueueConnectionFactory" });
  });

  // case: SWHJ9-C-0727@v1
  test("[SWHJ9-C-0727] the completed order handler listens on jms/opc/MailCompletedOrderQueue", async ({ request }) => {
    const l = await desc(request, "listeners");
    expect(l.CompletedOrderMailHandler).toMatchObject({ destination: "jms/opc/MailCompletedOrderQueue" });
  });

  // case: SWHJ9-C-0728@v1
  test("[SWHJ9-C-0728] the mailer listens on jms/opc/MailQueue", async ({ request }) => {
    const l = await desc(request, "listeners");
    expect(l.Mailer).toMatchObject({ destination: "jms/opc/MailQueue" });
  });

  // case: SWHJ9-C-0729@v1
  test("[SWHJ9-C-0729] the mail session reference is bound to mail/opc/MailSession", async ({ request }) => {
    const r = await desc(request, "resource-refs");
    expect(r.Mailer["mail/MailSession"]).toMatchObject({
      binding: "mail/opc/MailSession",
      sender: "customerservice@javapetstoredemo.com",
      host: "mymailserver",
    });
  });

  // case: SWHJ9-C-0732@v1
  test("[SWHJ9-C-0732] the three mail switches are read from java:comp/env/param/", async ({ request }) => {
    const s = await desc(request, "mail-switches");
    expect(s).toMatchObject({
      SendConfirmationMail: "java:comp/env/param/SendConfirmationMail",
      SendApprovalMail: "java:comp/env/param/SendApprovalMail",
      SendCompletedOrderMail: "java:comp/env/param/SendCompletedOrderMail",
    });
  });

  // case: SWHJ9-C-0771@v1
  test("[SWHJ9-C-0771] the purchase order bean is queue-driven with container-managed transactions and no bound name", async ({ request }) => {
    const m = await desc(request, "message-driven");
    expect(m.PurchaseOrderMDB).toMatchObject({ destinationType: "javax.jms.Queue", transactionType: "Container" });
    expect(m.PurchaseOrderMDB.destinationName ?? null).toBeNull();
  });
});

test.describe("notifications: settings", () => {
  // case: SWHJ9-C-0762@v1
  test("[SWHJ9-C-0762] param/SendConfirmationMail is a Boolean, default false", async ({ request }) => {
    const e = await desc(request, "env-entries");
    expect(e["param/SendConfirmationMail"]).toMatchObject({ type: "Boolean", default: false });
  });

  // case: SWHJ9-C-0763@v1
  test("[SWHJ9-C-0763] param/xml/validation/Invoice is a Boolean with a default", async ({ request }) => {
    const e = await desc(request, "env-entries");
    expect(e["param/xml/validation/Invoice"].type).toBe("Boolean");
    expect(typeof e["param/xml/validation/Invoice"].default).toBe("boolean");
  });

  // case: SWHJ9-C-0764@v1
  test("[SWHJ9-C-0764] param/xml/XSDValidation is a Boolean with a default", async ({ request }) => {
    const e = await desc(request, "env-entries");
    expect(e["param/xml/XSDValidation"].type).toBe("Boolean");
    expect(typeof e["param/xml/XSDValidation"].default).toBe("boolean");
  });

  // case: SWHJ9-C-0765@v1
  test("[SWHJ9-C-0765] param/SendApprovalMail is a Boolean, default false", async ({ request }) => {
    const e = await desc(request, "env-entries");
    expect(e["param/SendApprovalMail"]).toMatchObject({ type: "Boolean", default: false });
  });

  // case: SWHJ9-C-0766@v1
  test("[SWHJ9-C-0766] param/xml/validation/OrderApproval is a Boolean with a default", async ({ request }) => {
    const e = await desc(request, "env-entries");
    expect(e["param/xml/validation/OrderApproval"].type).toBe("Boolean");
    expect(typeof e["param/xml/validation/OrderApproval"].default).toBe("boolean");
  });

  // case: SWHJ9-C-0768@v1
  test("[SWHJ9-C-0768] param/SendCompletedOrderMail is a Boolean, default false", async ({ request }) => {
    const e = await desc(request, "env-entries");
    expect(e["param/SendCompletedOrderMail"]).toMatchObject({ type: "Boolean", default: false });
  });
});

test.describe("notifications: async sender descriptor", () => {
  // case: SWHJ9-C-0696@v1
  test("[SWHJ9-C-0696] the async sender is a stateless, local-only component using jms/QueueConnectionFactory", async ({ request }) => {
    const s = await desc(request, "session-beans");
    expect(s.AsyncSender).toMatchObject({
      type: "Stateless",
      local: true,
      transactionType: "Container",
      connectionFactory: "jms/QueueConnectionFactory",
      queueRef: "jms/AsyncSenderQueue",
    });
  });

  // case: SWHJ9-C-0769@v1
  test("[SWHJ9-C-0769] the async sender's methods are open to any caller", async ({ request }) => {
    const s = await desc(request, "security");
    expect(s.unchecked).toContain("AsyncSender");
    expect(s.rolesRequired?.["AsyncSender"] ?? []).toEqual([]);
    const m = s.methods?.AsyncSender ?? {};
    for (const n of ["getPrimaryKey", "getEJBLocalHome", "remove(Object)", "remove()", "isIdentical", "sendAMessage(String)", "create()"]) {
      expect(m[n], n).toBe("unchecked");
    }
    expect(m["getHandle"] ?? null).toBeNull();
  });

  // case: SWHJ9-C-0770@v1
  test("[SWHJ9-C-0770] sendAMessage(String) runs in a transaction, joining or starting one", async ({ request }) => {
    const t = await desc(request, "transactions");
    expect(t.AsyncSender["sendAMessage(String)"]).toBe("Required");
    expect(Object.keys(t.AsyncSender)).toEqual(["sendAMessage(String)"]);
  });
});
