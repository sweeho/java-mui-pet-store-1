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

  // case: SWHJ9-C-0707@v1
  test("[SWHJ9-C-0707] the confirmation mail is built and sent when sendConfirmationMail is true", async ({ request }) => {
    const on = await invoice(request, true);
    expect(on.mails).toEqual([expect.objectContaining({ address: ORDER.email, subject: "Java Pet Store Order Shipped: 42" })]);
    await reset(request);
    expect((await invoice(request, false)).mails).toEqual([]);
    expect(await queue(request, "MailQueue")).toEqual([]);
  });

  // case: SWHJ9-C-0709@v1
  test("[SWHJ9-C-0709] the invoice handler is created with sendConfirmationMail false", async ({ request }) => {
    const r = await res(request, "invoiceMail.create");
    expect(r.sendConfirmationMail).toBe(false);
  });
});

test.describe("notifications: invoice mail", () => {
  // case: SWHJ9-C-0708@v1
  test("[SWHJ9-C-0708] the order id is taken from the invoice and the order's email and locale are used", async ({ request }) => {
    const r = await invoice(request, true, "43");
    expect(r.mails[0].address).toBe(ORDER2.email);
    expect(r.mails[0].subject).toBe("Java Pet Store Order Shipped: 43");
    const missing = await request.post("/api/notifications/ops/invoiceMail.onMessage", {
      data: { message: invoiceXml("999"), orders: [ORDER], settings: { sendConfirmationMail: true } },
    });
    expect((await missing.json()).error).toBeTruthy();
  });

  // case: SWHJ9-C-0752@v1
  test("[SWHJ9-C-0752] the invoice mail subject is 'Java Pet Store Order Shipped: 42'", async ({ request }) => {
    const r = await invoice(request, true);
    expect(r.mails[0].subject).toBe("Java Pet Store Order Shipped: 42");
  });

  // case: SWHJ9-C-0754@v1
  test("[SWHJ9-C-0754] the invoice mail is built from PartialInvoice.xsl and sent to the mail queue", async ({ request }) => {
    const r = await invoice(request, true);
    expect(r.mails[0].content).toContain("Java Pet Store: Shipped Order 42");
    const sent = await queue(request, "MailQueue");
    expect(sent).toHaveLength(1);
    expect(sent[0]).toContain(`<Address>${ORDER.email}</Address>`);
    expect(sent[0]).toContain("Java Pet Store Order Shipped: 42");
  });

  // case: SWHJ9-C-0755@v1
  test("[SWHJ9-C-0755] the invoice mail XML is wrapped in transition info for the delegate", async ({ request }) => {
    const r = await invoice(request, true);
    expect(r.transitions).toHaveLength(1);
    expect(r.transitions[0].xml).toContain("<Mail>");
    expect(r.transitions[0].xml).toContain("Java Pet Store Order Shipped: 42");
  });

  // case: SWHJ9-C-0724@v1
  test("[SWHJ9-C-0724] an invoice published on jms/opc/InvoiceTopic is processed by the invoice mail handler", async ({ request }) => {
    const r = await res(request, "deliver", {
      destination: "jms/opc/InvoiceTopic",
      message: invoiceXml("42"),
      orders: [ORDER],
      settings: { sendConfirmationMail: true },
    });
    expect(r.handledBy).toHaveLength(1);
    expect(String(r.handledBy[0])).toMatch(/invoice/i);
    expect(await queue(request, "MailQueue")).toHaveLength(1);
  });
});

test.describe("notifications: order approval mail", () => {
  // case: SWHJ9-C-0695@v1
  test("[SWHJ9-C-0695] an approval message on the mail approval queue is processed once by the approval handler", async ({ request }) => {
    const r = await res(request, "deliver", {
      destination: "jms/opc/MailOrderApprovalQueue",
      message: approvalXml([{ id: "42", status: "APPROVED" }]),
      orders: [ORDER],
      settings: { sendApprovalMail: true },
    });
    expect(r.handledBy).toHaveLength(1);
    expect(String(r.handledBy[0])).toMatch(/approval/i);
    expect(await queue(request, "MailQueue")).toHaveLength(1);
  });

  // case: SWHJ9-C-0710@v1
  test("[SWHJ9-C-0710] a message arriving at the approval handler is read as text and mailed", async ({ request }) => {
    const r = await approval(request, true);
    expect(r.mails).toHaveLength(1);
    await fails(request, "orderApprovalMail.onMessage", { message: { notText: true }, settings: { sendApprovalMail: true } });
  });

  // case: SWHJ9-C-0711@v1
  test("[SWHJ9-C-0711] the approval XML is parsed with validation per its setting and the orders are extracted", async ({ request }) => {
    const xml = approvalXml([{ id: "42", status: "APPROVED" }, { id: "43", status: "DENIED" }]);
    const ok = await res(request, "orderApproval.parse", { xml, validation: true });
    expect(ok.orders).toEqual([
      expect.objectContaining({ orderId: "42", status: "APPROVED" }),
      expect.objectContaining({ orderId: "43", status: "DENIED" }),
    ]);
    const bad = "<OrderApproval><Surprise/></OrderApproval>";
    await fails(request, "orderApproval.parse", { xml: bad, validation: true });
    const lenient = await res(request, "orderApproval.parse", { xml: bad, validation: false });
    expect(lenient.orders).toEqual([]);
  });

  // case: SWHJ9-C-0712@v1
  test("[SWHJ9-C-0712] an approval message delivered to the handler is processed", async ({ request }) => {
    const r = await approval(request, true, [{ id: "42", status: "DENIED" }]);
    expect(r.mails[0].address).toBe(ORDER.email);
    expect(r.mails[0].content).toContain("denied unfortunately.");
  });

  // case: SWHJ9-C-0713@v1
  test("[SWHJ9-C-0713] one mail is built for each changed order", async ({ request }) => {
    const r = await approval(request, true, [{ id: "42", status: "APPROVED" }, { id: "43", status: "DENIED" }]);
    expect(r.mails.map((m: { address: string }) => m.address)).toEqual([ORDER.email, ORDER2.email]);
    expect(r.mails.map((m: { subject: string }) => m.subject)).toEqual(["Java Pet Store Order Status: 42", "Java Pet Store Order Status: 43"]);
  });

  // case: SWHJ9-C-0756@v1
  test("[SWHJ9-C-0756] the approval mail subject starts 'Java Pet Store Order Status: ' plus the order id", async ({ request }) => {
    const r = await approval(request, true);
    expect(r.mails[0].subject).toBe("Java Pet Store Order Status: 42");
  });

  // case: SWHJ9-C-0758@v1
  test("[SWHJ9-C-0758] an approval is mailed when SendApprovalMail is true", async ({ request }) => {
    const r = await approval(request, true);
    expect(r.mails[0].content).toContain("Java Pet Store: Order 42");
    expect(r.transitions).toHaveLength(1);
    expect(await queue(request, "MailQueue")).toHaveLength(1);
  });

  // case: SWHJ9-C-0759@v1
  test("[SWHJ9-C-0759] the mailing list goes to the transition after the loop; a finder error sends none", async ({ request }) => {
    const r = await approval(request, true, [{ id: "42", status: "APPROVED" }, { id: "43", status: "APPROVED" }]);
    expect(r.transitions).toHaveLength(1);
    expect(await queue(request, "MailQueue")).toHaveLength(2);
    await reset(request);
    const e = await fails(request, "orderApprovalMail.onMessage", {
      message: approvalXml([{ id: "42", status: "APPROVED" }, { id: "999", status: "APPROVED" }]),
      orders: [ORDER],
      settings: { sendApprovalMail: true },
    });
    expect(e.errorType).toBe("EJBException");
    expect(await queue(request, "MailQueue")).toEqual([]);
  });
});

test.describe("notifications: completed order mail", () => {
  // case: SWHJ9-C-0714@v1
  test("[SWHJ9-C-0714] the completed order handler is created with its switch, purchase order home and style sheet", async ({ request }) => {
    const r = await res(request, "completedOrderMail.create");
    expect(r.sendCompletedOrderMail).toBe(false);
    expect(r.styleSheet).toBe(`${XSL}CompletedOrder.xsl`);
    expect(r.purchaseOrderHome).toBeTruthy();
    expect(r.transition).toBeTruthy();
  });

  // case: SWHJ9-C-0715@v1
  test("[SWHJ9-C-0715] a completed order message is handled", async ({ request }) => {
    const r = await completed(request, true);
    expect(r.mails).toHaveLength(1);
    const off = await completed(request, false);
    expect(off.mails).toEqual([]);
  });

  // case: SWHJ9-C-0716@v1
  test("[SWHJ9-C-0716] the purchase order is found and addressed; a missing order is a finder failure", async ({ request }) => {
    const r = await completed(request, true);
    expect(r.mails[0].address).toBe(ORDER.email);
    expect(r.mails[0].content).toContain("Java Pet Store: Order Completed 42");
    const e = await fails(request, "completedOrderMail.onMessage", { message: "999", orders: [ORDER], settings: { sendCompletedOrderMail: true } });
    expect(e.errorType).toBe("EJBException");
  });

  // case: SWHJ9-C-0717@v1
  test("[SWHJ9-C-0717] the completed order mail XML is wrapped in transition info and passed to the delegate", async ({ request }) => {
    const r = await completed(request, true);
    expect(r.transitions).toHaveLength(1);
    expect(r.transitions[0].xml).toContain("<Mail>");
    expect(r.transitions[0].xml).toContain(ORDER.email);
  });

  // case: SWHJ9-C-0760@v1
  test("[SWHJ9-C-0760] the completed order subject is 'Java Pet Store Order COMPLETED: 42'", async ({ request }) => {
    const r = await completed(request, true);
    expect(r.mails[0].subject).toBe("Java Pet Store Order COMPLETED: 42");
  });

  // case: SWHJ9-C-0767@v1
  test("[SWHJ9-C-0767] a message on the completed order mail queue is processed by the completed order handler", async ({ request }) => {
    const r = await res(request, "deliver", {
      destination: "jms/opc/MailCompletedOrderQueue",
      message: "42",
      orders: [ORDER],
      settings: { sendCompletedOrderMail: true },
    });
    expect(r.handledBy).toHaveLength(1);
    expect(String(r.handledBy[0])).toMatch(/completed/i);
    expect(await queue(request, "MailQueue")).toHaveLength(1);
  });
});

test.describe("notifications: mailer", () => {
  // case: SWHJ9-C-0731@v1
  test("[SWHJ9-C-0731] the mailer parses each Mail XML message and sends it through the mail session", async ({ request }) => {
    await res(request, "deliver", { destination: "jms/opc/MailQueue", message: mailXml("to@example.invalid", "Subj", "<p>Hi</p>") });
    const sent = await outbox(request);
    expect(sent).toHaveLength(1);
    expect(sent[0]).toMatchObject({ to: ["to@example.invalid"], subject: "Subj", contentType: "text/html" });
    expect(String(sent[0].body)).toContain("Hi");
  });

  // case: SWHJ9-C-0701@v1
  test("[SWHJ9-C-0701] the mail is sent from the default sender as text/html with the X-Mailer header", async ({ request }) => {
    await res(request, "mailer.createAndSend", { address: "a@example.invalid, b@example.invalid", subject: "S", body: "<b>x</b>", locale: "ja_JP" });
    const sent = await outbox(request);
    expect(sent).toHaveLength(1);
    expect(sent[0].from).toBe("customerservice@javapetstoredemo.com");
    expect(sent[0].to).toEqual(["a@example.invalid", "b@example.invalid"]);
    expect(sent[0].contentType).toBe("text/html");
    expect(sent[0].headers["X-Mailer"]).toBe("JavaMailer");
    expect(sent[0].body).toBe("<b>x</b>");
    expect(sent[0].sentDate).toBeTruthy();
  });

  // case: SWHJ9-C-0702@v1
  test("[SWHJ9-C-0702] a failing send is reported as 'Failure while sending mail' and printed to stderr", async ({ request }) => {
    const b = await fails(request, "mailer.createAndSend", { address: "a@example.invalid", subject: "S", body: "x", inject: { fail: "send" } });
    expect(b.error).toBe("Failure while sending mail");
    expect((b.stderr ?? []).join("\n")).toContain("createAndSendMail exception : ");
  });
});
