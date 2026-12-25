import { expect, test } from "@playwright/test";
import { ORDER, XSL, approvalXml, fails, invoiceXml, mailXml, outbox, queue, res, reset } from "./harness";

const ORDER2 = { id: "43", email: "second@example.invalid", locale: "en_US" };
type Req = Parameters<typeof res>[0];

const invoice = (r: Req, on: boolean, orderId = "42") =>
  res(r, "invoiceMail.onMessage", { message: invoiceXml(orderId), orders: [ORDER, ORDER2], settings: { sendConfirmationMail: on } });
const approval = (r: Req, on: boolean, orders = [{ id: "42", status: "APPROVED" }], extra = {}) =>
  res(r, "orderApprovalMail.onMessage", {
    message: approvalXml(orders),
    orders: [ORDER, ORDER2],
    settings: { sendApprovalMail: on, validateOrderApproval: true },
    ...extra,
  });
const completed = (r: Req, on: boolean, id = "42") =>
  res(r, "completedOrderMail.onMessage", { message: id, orders: [ORDER, ORDER2], settings: { sendCompletedOrderMail: on } });

test.beforeEach(async ({ request }) => reset(request));

test.describe("notifications: switches", () => {
  // case: SWHJ9-C-0694@v1
  test("[SWHJ9-C-0694] mail is sent only when its switch is on", async ({ request }) => {
    for (const f of [invoice, approval, completed]) {
      const off = await f(request, false);
      expect(off.mails, "switch off").toEqual([]);
      expect(await queue(request, "MailQueue")).toEqual([]);
    }
    expect((await invoice(request, true)).mails).toHaveLength(1);
    expect((await approval(request, true)).mails).toHaveLength(1);
    expect((await completed(request, true)).mails).toHaveLength(1);
    expect(await queue(request, "MailQueue")).toHaveLength(3);
  });


});

test.describe("notifications: invoice mail", () => {

  // case: SWHJ9-C-0752@v1
  test("[SWHJ9-C-0752] the invoice mail subject is 'Java Pet Store Order Shipped: 42'", async ({ request }) => {
    const r = await invoice(request, true);
    expect(r.mails[0].subject).toBe("Java Pet Store Order Shipped: 42");
  });



});

test.describe("notifications: order approval mail", () => {





  // case: SWHJ9-C-0756@v1
  test("[SWHJ9-C-0756] the approval mail subject starts 'Java Pet Store Order Status: ' plus the order id", async ({ request }) => {
    const r = await approval(request, true);
    expect(r.mails[0].subject).toBe("Java Pet Store Order Status: 42");
  });


});

test.describe("notifications: completed order mail", () => {




  // case: SWHJ9-C-0760@v1
  test("[SWHJ9-C-0760] the completed order subject is 'Java Pet Store Order COMPLETED: 42'", async ({ request }) => {
    const r = await completed(request, true);
    expect(r.mails[0].subject).toBe("Java Pet Store Order COMPLETED: 42");
  });

});

test.describe("notifications: mailer", () => {


});
