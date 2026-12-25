import { expect, test } from "@playwright/test";
import { ITEMS, ORDER, XSL, approvalXml, invoiceXml, mailXml, outbox, queue, res, reset } from "./harness";
import { JA, ORDER2, US, approvalOn, backendLog, call, completedOn, deliver, invoiceOn } from "./cases-helpers";

test.beforeEach(async ({ request }) => reset(request));

const doc = { orderId: "42", status: "APPROVED", lineItems: ITEMS };
const fmt = (request: Parameters<typeof res>[0], sheet: string, locale: string | null, d = doc, extra = {}) =>
  call(request, "format", { stylesheet: `${XSL}${sheet}.xsl`, locale, document: d, ...extra });

test.describe("notifications: mail content formatter", () => {
  // case: SWHJ9-C-3898@v1
  test("[SWHJ9-C-3898] a formatter is created and ready to format when the transformation facility is available", async ({ request }) => {
    const c = await call(request, "formatter.create", { stylesheet: `${XSL}OrderApproval.xsl` });
    expect(c.error).toBeUndefined();
    const f = await fmt(request, "OrderApproval", "en_US");
    expect(f.error).toBeUndefined();
    expect(String(f.result)).toContain("Java Pet Store: Order 42");
  });

  // case: SWHJ9-C-3899@v1
  test("[SWHJ9-C-3899] creating a formatter fails when the transformation facility cannot be initialised", async ({ request }) => {
    const c = await call(request, "formatter.create", { stylesheet: `${XSL}OrderApproval.xsl`, inject: { fail: "transformer" } });
    expect(c.errorType).toBeTruthy();
    expect(c.error ?? "").toBe("");
  });

  // case: SWHJ9-C-3900@v1
  test("[SWHJ9-C-3900] content for ja_JP is formatted with the ja_JP style sheet", async ({ request }) => {
    const f = await fmt(request, "OrderApproval", "ja_JP");
    expect(f.error).toBeUndefined();
    expect(String(f.result)).toContain("Java ペット屋さん: 注文確認");
  });

  // case: SWHJ9-C-3901@v1
  test("[SWHJ9-C-3901] with no locale the style sheet for no locale is used", async ({ request }) => {
    const f = await fmt(request, "OrderApproval", null);
    expect(f.error).toBeUndefined();
    expect(String(f.result)).toContain("Java Pet Store: Order 42");
    expect(String(f.result)).not.toContain("Java ペット屋さん");
  });

  // case: SWHJ9-C-3902@v1
  test("[SWHJ9-C-3902] a missing style sheet fails with 'No style sheet found for locale: ' plus the locale", async ({ request }) => {
    const f = await call(request, "format", { stylesheet: "/no/such/sheet.xsl", locale: "en_US", document: doc });
    expect(f.error).toContain("No style sheet found for locale: en_US");
  });

  // case: SWHJ9-C-3903@v1
  test("[SWHJ9-C-3903] a style sheet that does not compile fails the formatting", async ({ request }) => {
    const f = await call(request, "format", { stylesheet: `${XSL}OrderApproval.xsl`, locale: "en_US", document: doc, inject: { fail: "compile" } });
    expect(f.error).toBeTruthy();
    expect(f.error).not.toContain("No style sheet found for locale");
  });
});

test.describe("notifications: the mailer", () => {
  // case: SWHJ9-C-3904@v1
  test("[SWHJ9-C-3904] a mail is sent from the default sender with its subject, HTML body, X-Mailer header and date", async ({ request }) => {
    const r = await call(request, "mailer.createAndSend", { address: "a@example.invalid", subject: "Hello", body: "<b>x</b>" });
    expect(r.error).toBeUndefined();
    const sent = await outbox(request);
    expect(sent).toHaveLength(1);
    expect(sent[0].from).toBe("customerservice@javapetstoredemo.com");
    expect(sent[0].to).toEqual(["a@example.invalid"]);
    expect(sent[0].subject).toBe("Hello");
    expect(sent[0].contentType).toContain("text/html");
    expect(sent[0].headers["X-Mailer"]).toBe("JavaMailer");
    expect(sent[0].sentDate).toBeTruthy();
  });

  // case: SWHJ9-C-3905@v1
  test("[SWHJ9-C-3905] a locale does not change the body", async ({ request }) => {
    await call(request, "mailer.createAndSend", { address: "a@example.invalid", subject: "S", body: "<b>x</b>", locale: "ja_JP" });
    const sent = await outbox(request);
    expect(sent[0].body).toBe("<b>x</b>");
  });

  // case: SWHJ9-C-3906@v1
  test("[SWHJ9-C-3906] a failing mail send fails with 'Failure while sending mail' and logs the cause", async ({ request }) => {
    const r = await call(request, "mailer.createAndSend", {
      address: "a@example.invalid",
      subject: "S",
      body: "x",
      inject: { fail: "send", message: "mail server unreachable 3906" },
    });
    expect(r.error).toBe("Failure while sending mail");
    expect(r.cause?.message).toContain("mail server unreachable 3906");
    expect(backendLog()).toContain("mail server unreachable 3906");
  });

  // case: SWHJ9-C-3923@v1
  test("[SWHJ9-C-3923] a text message holding a valid XML mail is sent to its address with its subject and content", async ({ request }) => {
    const r = await deliver(request, "jms/opc/MailQueue", mailXml("to@example.invalid", "Subj", "<p>Hi</p>"));
    expect(r.error).toBeUndefined();
    const sent = await outbox(request);
    expect(sent).toHaveLength(1);
    expect(sent[0].to).toEqual(["to@example.invalid"]);
    expect(sent[0].subject).toBe("Subj");
    expect(String(sent[0].body)).toContain("Hi");
  });

  // case: SWHJ9-C-3924@v1
  test("[SWHJ9-C-3924] when sending fails the recipient and reason are logged and the message is consumed without error", async ({ request }) => {
    const r = await deliver(request, "jms/opc/MailQueue", mailXml("lost@example.invalid", "Subj", "c"), {
      inject: { fail: "send", message: "mail server not set up 3924" },
    });
    expect(r.error).toBeUndefined();
    const log = backendLog();
    expect(log).toContain("lost@example.invalid");
    expect(log).toContain("mail server not set up 3924");
  });

  // case: SWHJ9-C-3925@v1
  test("[SWHJ9-C-3925] text that is not valid mail XML fails with an error identifying the mailer message handling", async ({ request }) => {
    const r = await deliver(request, "jms/opc/MailQueue", "this is not xml");
    expect(r.error).toBeTruthy();
    expect(String(r.error)).toMatch(/mailer/i);
  });

  // case: SWHJ9-C-3926@v1
  test("[SWHJ9-C-3926] a messaging error while reading fails with an error identifying the mailer message handling", async ({ request }) => {
    const r = await deliver(request, "jms/opc/MailQueue", mailXml("a@example.invalid", "S", "c"), { inject: { fail: "read" } });
    expect(r.error).toBeTruthy();
    expect(String(r.error)).toMatch(/mailer/i);
  });

  // case: SWHJ9-C-3927@v1
  test("[SWHJ9-C-3927] a mailer message that is not text fails with the resulting error, unwrapped", async ({ request }) => {
    const r = await deliver(request, "jms/opc/MailQueue", { notText: true });
    expect(r.error).toBeTruthy();
    expect(String(r.error)).not.toMatch(/mailer message/i);
  });

  // case: SWHJ9-C-3955@v1
  test("[SWHJ9-C-3955] mail comes from customerservice@javapetstoredemo.com", async ({ request }) => {
    await call(request, "mailer.createAndSend", { address: "a@example.invalid", subject: "S", body: "x" });
    expect((await outbox(request))[0].from).toBe("customerservice@javapetstoredemo.com");
  });

  // case: SWHJ9-C-3956@v1
  test("[SWHJ9-C-3956] with the host setting unchanged mail is handed to the mail server mymailserver", async ({ request }) => {
    await call(request, "mailer.createAndSend", { address: "a@example.invalid", subject: "S", body: "x" });
    const sent = await outbox(request);
    expect(sent).toHaveLength(1);
    expect(JSON.stringify(sent[0])).toContain("mymailserver");
  });
});

test.describe("notifications: invoice mail", () => {
  // case: SWHJ9-C-3915@v1
  test("[SWHJ9-C-3915] with confirmation mail on an invoice message for an existing order sends a confirmation mail", async ({ request }) => {
    const r = await invoiceOn(request);
    expect(r.error).toBeUndefined();
    expect(r.result.mails).toHaveLength(1);
    expect(await queue(request, "MailQueue")).toHaveLength(1);
  });

  // case: SWHJ9-C-3916@v1
  test("[SWHJ9-C-3916] with confirmation mail off an invoice message is consumed and no mail is sent", async ({ request }) => {
    const r = await call(request, "invoiceMail.onMessage", { message: invoiceXml("42"), orders: [ORDER], settings: { sendConfirmationMail: false } });
    expect(r.error).toBeUndefined();
    expect(r.result.mails).toEqual([]);
    expect(await queue(request, "MailQueue")).toEqual([]);
  });

  // case: SWHJ9-C-3917@v1
  test("[SWHJ9-C-3917] an invoice for a missing order is logged on each failure and moved aside after limited attempts", async ({ request }) => {
    const r = await deliver(request, "jms/opc/InvoiceTopic", invoiceXml("999"), {
      orders: [ORDER],
      settings: { sendConfirmationMail: true },
      redeliveries: 20,
    });
    expect(r.result?.movedAside ?? r.movedAside).toBe(true);
    expect(backendLog()).toContain("999");
    expect(await queue(request, "MailQueue")).toEqual([]);
  });

  // case: SWHJ9-C-3918@v1
  test("[SWHJ9-C-3918] a messaging failure while sending the invoice mail fails handling", async ({ request }) => {
    const r = await invoiceOn(request, "42", { inject: { fail: "send", message: "messaging failure 3918" } });
    expect(r.error).toBeTruthy();
    expect(r.cause?.message).toContain("messaging failure 3918");
  });

  // case: SWHJ9-C-3919@v1
  test("[SWHJ9-C-3919] an invoice message that is not text fails with the resulting error", async ({ request }) => {
    const r = await call(request, "invoiceMail.onMessage", { message: { notText: true }, settings: { sendConfirmationMail: true } });
    expect(r.error).toBeTruthy();
    expect(r.cause ?? null).toBeNull();
  });

  // case: SWHJ9-C-3920@v1
  test("[SWHJ9-C-3920] the mail is addressed to the purchase order's email and formatted for its locale", async ({ request }) => {
    const r = await call(request, "invoiceMail.onMessage", { message: invoiceXml("1001"), orders: [JA], settings: { sendConfirmationMail: true } });
    expect(r.error).toBeUndefined();
    expect(r.result.mails[0].address).toBe("a@b.com");
    expect(r.result.mails[0].content).toContain("Java ペット屋さん");
  });

  // case: SWHJ9-C-3921@v1
  test("[SWHJ9-C-3921] an invoice for a missing order fails handling", async ({ request }) => {
    const r = await invoiceOn(request, "999");
    expect(r.error).toBeTruthy();
    expect(await queue(request, "MailQueue")).toEqual([]);
  });

  // case: SWHJ9-C-3922@v1
  test("[SWHJ9-C-3922] a fresh installation consumes an invoice message and sends no mail", async ({ request }) => {
    const r = await call(request, "invoiceMail.onMessage", { message: invoiceXml("42"), orders: [ORDER] });
    expect(r.error).toBeUndefined();
    expect(r.result.mails).toEqual([]);
    expect(await queue(request, "MailQueue")).toEqual([]);
  });

  // case: SWHJ9-C-3961@v1
  test("[SWHJ9-C-3961] switching approval mail on sends approval mail and not the other two kinds", async ({ request }) => {
    const settings = { sendConfirmationMail: false, sendApprovalMail: true, sendCompletedOrderMail: false };
    const a = await call(request, "orderApprovalMail.onMessage", { message: approvalXml([{ id: "42", status: "APPROVED" }]), orders: [ORDER], settings });
    const i = await call(request, "invoiceMail.onMessage", { message: invoiceXml("42"), orders: [ORDER], settings });
    const c = await call(request, "completedOrderMail.onMessage", { message: "42", orders: [ORDER], settings });
    expect(a.result.mails).toHaveLength(1);
    expect(i.result.mails).toEqual([]);
    expect(c.result.mails).toEqual([]);
  });

  // case: SWHJ9-C-3998@v1
  test("[SWHJ9-C-3998] with invoice validation on, an invoice that breaks its definition fails to read", async ({ request }) => {
    const r = await invoiceOn(request, "42", { message: "<Invoice><Surprise/></Invoice>", settings: { sendConfirmationMail: true, validateInvoice: true } });
    expect(r.error).toBeTruthy();
    expect(String(r.errorType)).toMatch(/xml.?document/i);
  });

  // case: SWHJ9-C-3999@v1
  test("[SWHJ9-C-3999] with invoice validation off, the same invoice is read without a validation error", async ({ request }) => {
    const bad = "<Invoice><OrderId>42</OrderId><Surprise/></Invoice>";
    const r = await invoiceOn(request, "42", { message: bad, settings: { sendConfirmationMail: true, validateInvoice: false } });
    expect(r.error ?? "").not.toMatch(/valid/i);
  });

  // case: SWHJ9-C-3990@v1
  test("[SWHJ9-C-3990] invoice mail handling starts when all resources and settings are available", async ({ request }) => {
    const r = await call(request, "invoiceMail.create");
    expect(r.error).toBeUndefined();
    expect(r.result).toBeTruthy();
  });

  // case: SWHJ9-C-3991@v1
  test("[SWHJ9-C-3991] invoice mail handling does not start when the purchase orders cannot be found", async ({ request }) => {
    const r = await call(request, "invoiceMail.create", { inject: { fail: "lookup" } });
    expect(r.error).toBeTruthy();
  });

  // case: SWHJ9-C-3992@v1
  test("[SWHJ9-C-3992] invoice mail handling does not start when the formatter cannot be prepared", async ({ request }) => {
    const r = await call(request, "invoiceMail.create", { inject: { fail: "formatter" } });
    expect(r.error).toBeTruthy();
  });
});

test.describe("notifications: order approval mail", () => {
  // case: SWHJ9-C-3928@v1
  test("[SWHJ9-C-3928] with the switch on a text message has its mail built and sent", async ({ request }) => {
    const r = await approvalOn(request);
    expect(r.error).toBeUndefined();
    expect(r.result.mails).toHaveLength(1);
    expect(await queue(request, "MailQueue")).toHaveLength(1);
  });

  // case: SWHJ9-C-3929@v1
  test("[SWHJ9-C-3929] with the switch off a message is consumed, no mail is sent and no order is updated", async ({ request }) => {
    const r = await call(request, "orderApprovalMail.onMessage", {
      message: approvalXml([{ id: "42", status: "APPROVED" }]),
      orders: [ORDER],
      settings: { sendApprovalMail: false },
    });
    expect(r.error).toBeUndefined();
    expect(r.result.mails).toEqual([]);
    expect(await queue(request, "MailQueue")).toEqual([]);
  });

  // case: SWHJ9-C-3930@v1
  test("[SWHJ9-C-3930] an approval message that is not text fails with the resulting error", async ({ request }) => {
    const r = await call(request, "orderApprovalMail.onMessage", { message: { notText: true }, settings: { sendApprovalMail: true } });
    expect(r.error).toBeTruthy();
    expect(r.cause ?? null).toBeNull();
  });

  // case: SWHJ9-C-3931@v1
  test("[SWHJ9-C-3931] an approval whose style sheet cannot be applied fails handling", async ({ request }) => {
    const r = await approvalOn(request, [{ id: "42", status: "APPROVED" }], { inject: { fail: "compile" } });
    expect(r.error).toBeTruthy();
  });

  // case: SWHJ9-C-3932@v1
  test("[SWHJ9-C-3932] three existing changed orders produce three mails with the status subject", async ({ request }) => {
    const r = await call(request, "orderApprovalMail.onMessage", {
      message: approvalXml([{ id: "42", status: "APPROVED" }, { id: "43", status: "DENIED" }, { id: "44", status: "APPROVED" }]),
      orders: [ORDER, ORDER2, { id: "44", email: "third@example.invalid", locale: "en_US" }],
      settings: { sendApprovalMail: true, validateOrderApproval: true },
    });
    expect(r.error).toBeUndefined();
    expect(r.result.mails.map((m: { subject: string }) => m.subject)).toEqual([
      "Java Pet Store Order Status: 42",
      "Java Pet Store Order Status: 43",
      "Java Pet Store Order Status: 44",
    ]);
    expect(r.result.mails.map((m: { address: string }) => m.address)).toEqual([ORDER.email, ORDER2.email, "third@example.invalid"]);
  });

  // case: SWHJ9-C-3933@v1
  test("[SWHJ9-C-3933] one missing order is logged and skipped and the other mails are still sent", async ({ request }) => {
    const r = await call(request, "orderApprovalMail.onMessage", {
      message: approvalXml([{ id: "42", status: "APPROVED" }, { id: "999", status: "APPROVED" }, { id: "43", status: "DENIED" }]),
      orders: [ORDER, ORDER2],
      settings: { sendApprovalMail: true, validateOrderApproval: true },
    });
    expect(r.error).toBeUndefined();
    expect(r.result.mails).toHaveLength(2);
    expect(await queue(request, "MailQueue")).toHaveLength(2);
    expect(backendLog()).toContain("999");
  });

  // case: SWHJ9-C-3934@v1
  test("[SWHJ9-C-3934] a document that fails validation fails processing and sends no mails", async ({ request }) => {
    const r = await approvalOn(request, [], { message: "<OrderApproval><Surprise/></OrderApproval>" });
    expect(r.error).toBeTruthy();
    expect(await queue(request, "MailQueue")).toEqual([]);
  });

  // case: SWHJ9-C-3993@v1
  test("[SWHJ9-C-3993] approval mail content is the order approval notice for that order", async ({ request }) => {
    const r = await approvalOn(request);
    expect(r.result.mails[0].content).toContain("Java Pet Store: Order 42");
  });

  // case: SWHJ9-C-3994@v1
  test("[SWHJ9-C-3994] approval mail content for a ja_JP order is the Japanese notice", async ({ request }) => {
    const r = await call(request, "orderApprovalMail.onMessage", {
      message: approvalXml([{ id: "1001", status: "APPROVED" }]),
      orders: [JA],
      settings: { sendApprovalMail: true, validateOrderApproval: true },
    });
    expect(r.result.mails[0].content).toContain("Java ペット屋さん: 注文確認");
  });

  // case: SWHJ9-C-3995@v1
  test("[SWHJ9-C-3995] order approval mail handling starts when all resources and settings are available", async ({ request }) => {
    const r = await call(request, "orderApprovalMail.create");
    expect(r.error).toBeUndefined();
    expect(r.result).toBeTruthy();
  });

  // case: SWHJ9-C-3996@v1
  test("[SWHJ9-C-3996] order approval mail handling does not start when the purchase orders cannot be found", async ({ request }) => {
    const r = await call(request, "orderApprovalMail.create", { inject: { fail: "lookup" } });
    expect(r.error).toBeTruthy();
  });

  // case: SWHJ9-C-3997@v1
  test("[SWHJ9-C-3997] order approval mail handling does not start when mail sending setup fails", async ({ request }) => {
    const r = await call(request, "orderApprovalMail.create", { inject: { fail: "mailSetup" } });
    expect(r.error).toBeTruthy();
  });
});

test.describe("notifications: completed order mail", () => {
  // case: SWHJ9-C-3935@v1
  test("[SWHJ9-C-3935] the completed order handler starts and is ready to handle messages", async ({ request }) => {
    const r = await call(request, "completedOrderMail.create");
    expect(r.error).toBeUndefined();
    expect(r.result).toBeTruthy();
  });

  // case: SWHJ9-C-3936@v1
  test("[SWHJ9-C-3936] a style sheet that cannot be prepared fails starting and is written to the error output", async ({ request }) => {
    const r = await call(request, "completedOrderMail.create", { inject: { fail: "formatter" } });
    expect(r.error).toBeTruthy();
    expect((r.stderr ?? []).length).toBeGreaterThan(0);
  });

  // case: SWHJ9-C-3937@v1
  test("[SWHJ9-C-3937] a resource that cannot be found fails starting and nothing is written to the error output", async ({ request }) => {
    const r = await call(request, "completedOrderMail.create", { inject: { fail: "lookup" } });
    expect(r.error).toBeTruthy();
    expect(r.stderr ?? []).toEqual([]);
  });

  // case: SWHJ9-C-3938@v1
  test("[SWHJ9-C-3938] with the switch on, a message with an order id has its completed mail built and sent", async ({ request }) => {
    const r = await call(request, "completedOrderMail.onMessage", { message: "1001", orders: [US], settings: { sendCompletedOrderMail: true } });
    expect(r.error).toBeUndefined();
    expect(r.result.mails).toHaveLength(1);
    expect(r.result.mails[0].subject).toContain("1001");
    expect(await queue(request, "MailQueue")).toHaveLength(1);
  });

  // case: SWHJ9-C-3939@v1
  test("[SWHJ9-C-3939] with the switch off a message is consumed, no mail is sent and no error is raised", async ({ request }) => {
    const r = await call(request, "completedOrderMail.onMessage", { message: "42", orders: [ORDER], settings: { sendCompletedOrderMail: false } });
    expect(r.error).toBeUndefined();
    expect(r.result.mails).toEqual([]);
    expect(await queue(request, "MailQueue")).toEqual([]);
  });

  // case: SWHJ9-C-3940@v1
  test("[SWHJ9-C-3940] a style sheet that cannot be applied fails handling and is written to the error output", async ({ request }) => {
    const r = await completedOn(request, "42", { inject: { fail: "compile" } });
    expect(r.error).toBeTruthy();
    expect((r.stderr ?? []).length).toBeGreaterThan(0);
  });

  // case: SWHJ9-C-3941@v1
  test("[SWHJ9-C-3941] a completed order message that is not text fails with the resulting error", async ({ request }) => {
    const r = await call(request, "completedOrderMail.onMessage", { message: { notText: true }, settings: { sendCompletedOrderMail: true } });
    expect(r.error).toBeTruthy();
    expect(r.cause ?? null).toBeNull();
  });

  // case: SWHJ9-C-3942@v1
  test("[SWHJ9-C-3942] the completed mail is addressed to the order's email with the COMPLETED subject and a body for its locale", async ({ request }) => {
    const r = await call(request, "completedOrderMail.onMessage", { message: "1001", orders: [US], settings: { sendCompletedOrderMail: true } });
    const m = r.result.mails[0];
    expect(m.address).toBe("a@b.com");
    expect(m.subject).toBe("Java Pet Store Order COMPLETED: 1001");
    expect(m.content).toContain("Java Pet Store: Order Completed 1001");
  });

  // case: SWHJ9-C-3943@v1
  test("[SWHJ9-C-3943] building the completed mail for a missing order fails", async ({ request }) => {
    const r = await completedOn(request, "999");
    expect(r.error).toBeTruthy();
    expect(`${r.errorType} ${r.error}`).toMatch(/not.?found/i);
    expect(await queue(request, "MailQueue")).toEqual([]);
  });

  // case: SWHJ9-C-3944@v1
  test("[SWHJ9-C-3944] a built mail document handed over for sending reaches the mailer", async ({ request }) => {
    await completedOn(request, "42");
    const sent = await queue(request, "MailQueue");
    expect(sent).toHaveLength(1);
    await deliver(request, "jms/opc/MailQueue", sent[0]);
    expect(await outbox(request)).toHaveLength(1);
  });
});


