import { expect, test } from "@playwright/test";
import { ORDER, approvalXml, desc, invoiceXml, mailXml, outbox, queue, reset } from "./harness";
import { ORDER2, call, deliver } from "./cases-helpers";

test.beforeEach(async ({ request }) => reset(request));

const APPROVAL_Q = "jms/opc/MailOrderApprovalQueue";
const INVOICE_T = "jms/opc/InvoiceTopic";
const COMPLETED_Q = "jms/opc/MailCompletedOrderQueue";
const MAIL_Q = "jms/opc/MailQueue";

test.describe("notifications: all-or-nothing handling", () => {
  // case: SWHJ9-C-3890@v1
  test("[SWHJ9-C-3890] approval handling that completes keeps its effects", async ({ request }) => {
    const r = await deliver(request, APPROVAL_Q, approvalXml([{ id: "42", status: "APPROVED" }]), { orders: [ORDER], settings: { sendApprovalMail: true } });
    expect(r.error).toBeUndefined();
    expect(await queue(request, "MailQueue")).toHaveLength(1);
  });

  // case: SWHJ9-C-3891@v1
  test("[SWHJ9-C-3891] approval handling that fails part way keeps none of its effects", async ({ request }) => {
    const r = await deliver(request, APPROVAL_Q, approvalXml([{ id: "42", status: "APPROVED" }, { id: "999", status: "APPROVED" }]), {
      orders: [ORDER],
      settings: { sendApprovalMail: true },
    });
    expect(r.error).toBeTruthy();
    expect(await queue(request, "MailQueue")).toEqual([]);
  });

  // case: SWHJ9-C-3892@v1
  test("[SWHJ9-C-3892] the approval handler is described as processing order approvals, not supplier invoices", async ({ request }) => {
    const d = await desc(request, "message-driven");
    const text = JSON.stringify(d.OrderApprovalMailHandler ?? {});
    expect(text).toMatch(/processes order approvals/i);
    expect(text).not.toMatch(/supplier invoice/i);
  });

  // case: SWHJ9-C-3949@v1
  test("[SWHJ9-C-3949] invoice handling that completes keeps its effects", async ({ request }) => {
    const r = await deliver(request, INVOICE_T, invoiceXml("42"), { orders: [ORDER], settings: { sendConfirmationMail: true } });
    expect(r.error).toBeUndefined();
    expect(await queue(request, "MailQueue")).toHaveLength(1);
  });

  // case: SWHJ9-C-3950@v1
  test("[SWHJ9-C-3950] invoice handling that fails part way keeps none of its effects", async ({ request }) => {
    const r = await deliver(request, INVOICE_T, invoiceXml("42"), {
      orders: [ORDER],
      settings: { sendConfirmationMail: true },
      inject: { fail: "send" },
    });
    expect(r.error).toBeTruthy();
    expect(await queue(request, "MailQueue")).toEqual([]);
  });

  // case: SWHJ9-C-3959@v1
  test("[SWHJ9-C-3959] a mailer message whose handling completes keeps its effects", async ({ request }) => {
    const r = await deliver(request, MAIL_Q, mailXml("to@example.invalid", "Subj", "<p>Hi</p>"));
    expect(r.error).toBeUndefined();
    expect(await outbox(request)).toHaveLength(1);
  });

  // case: SWHJ9-C-3960@v1
  test("[SWHJ9-C-3960] a mailer message whose handling fails halfway keeps none of its effects", async ({ request }) => {
    const r = await deliver(request, MAIL_Q, "<Mail><Address>to@example.invalid</Address><Subject>x");
    expect(r.error).toBeTruthy();
    expect(await outbox(request)).toEqual([]);
  });

  // case: SWHJ9-C-4000@v1
  test("[SWHJ9-C-4000] completed order handling that completes keeps its effects", async ({ request }) => {
    const r = await deliver(request, COMPLETED_Q, "42", { orders: [ORDER], settings: { sendCompletedOrderMail: true } });
    expect(r.error).toBeUndefined();
    expect(await queue(request, "MailQueue")).toHaveLength(1);
  });

  // case: SWHJ9-C-4001@v1
  test("[SWHJ9-C-4001] completed order handling that fails part way keeps none of its effects", async ({ request }) => {
    const r = await deliver(request, COMPLETED_Q, "42", {
      orders: [ORDER],
      settings: { sendCompletedOrderMail: true },
      inject: { fail: "send" },
    });
    expect(r.error).toBeTruthy();
    expect(await queue(request, "MailQueue")).toEqual([]);
  });
});

test.describe("notifications: asynchronous sender", () => {
  // case: SWHJ9-C-3893@v1
  test("[SWHJ9-C-3893] an internal caller's message is sent under that caller's identity", async ({ request }) => {
    const r = await call(request, "asyncSender.send", { message: "hello", caller: { internal: true, identity: "alice" } });
    expect(r.error).toBeUndefined();
    expect(await queue(request, "AsyncSenderQueue")).toEqual(["hello"]);
    expect(JSON.stringify(r.result)).toContain("alice");
  });

  // case: SWHJ9-C-3894@v1
  test("[SWHJ9-C-3894] a caller outside the application is refused", async ({ request }) => {
    const r = await request.post("/api/notifications/ops/asyncSender.send", { data: { message: "hello", caller: { internal: false } } });
    const body = r.status() === 200 ? await r.json() : { error: "refused" };
    expect(r.status() >= 400 || Boolean(body.error)).toBe(true);
    expect(await queue(request, "AsyncSenderQueue")).toEqual([]);
  });

  // case: SWHJ9-C-3982@v1
  test("[SWHJ9-C-3982] once the sender is available, later send requests use the sender queue", async ({ request }) => {
    const c = await call(request, "asyncSender.create");
    expect(c.error).toBeUndefined();
    const r = await call(request, "asyncSender.send", { message: "later" });
    expect(r.error).toBeUndefined();
    expect(await queue(request, "AsyncSenderQueue")).toEqual(["later"]);
  });

  // case: SWHJ9-C-3983@v1
  test("[SWHJ9-C-3983] the sender is not available when the queue or connection lookup fails", async ({ request }) => {
    const e = await call(request, "asyncSender.create", { inject: { fail: "lookup", message: "queue lookup 3983" } });
    expect(e.error).toBeTruthy();
    expect(e.cause?.message).toContain("queue lookup 3983");
    const s = await call(request, "asyncSender.send", { message: "x", inject: { fail: "lookup", message: "connection lookup 3983" } });
    expect(s.error).toBeTruthy();
    expect(s.cause?.message).toContain("connection lookup 3983");
    expect(await queue(request, "AsyncSenderQueue")).toEqual([]);
  });

  // case: SWHJ9-C-4006@v1
  test("[SWHJ9-C-4006] a text message sent in the caller's transaction is delivered once it completes", async ({ request }) => {
    const r = await call(request, "asyncSender.send", { message: "hello", transaction: "commit" });
    expect(r.error).toBeUndefined();
    expect(await queue(request, "AsyncSenderQueue")).toEqual(["hello"]);
  });

  // case: SWHJ9-C-4007@v1
  test("[SWHJ9-C-4007] a null or an empty message is accepted without validation and sent", async ({ request }) => {
    const a = await call(request, "asyncSender.send", { message: null });
    const b = await call(request, "asyncSender.send", { message: "" });
    expect(a.error).toBeUndefined();
    expect(b.error).toBeUndefined();
    expect(await queue(request, "AsyncSenderQueue")).toHaveLength(2);
  });

  // case: SWHJ9-C-4008@v1
  test("[SWHJ9-C-4008] a failed send writes its stack trace to the error output and fails with 'askMDBToSendAMessage: Error!'", async ({ request }) => {
    const e = await call(request, "asyncSender.send", { message: "x", inject: { fail: "send" } });
    expect(e.error).toContain("askMDBToSendAMessage: Error!");
    expect((e.stderr ?? []).length).toBeGreaterThan(0);
  });

  // case: SWHJ9-C-4009@v1
  test("[SWHJ9-C-4009] a message is not delivered when the caller's transaction is rolled back", async ({ request }) => {
    await call(request, "asyncSender.send", { message: "gone", transaction: "rollback" });
    expect(await queue(request, "AsyncSenderQueue")).toEqual([]);
  });

  // case: SWHJ9-C-4010@v1
  test("[SWHJ9-C-4010] a failure releasing the connection after a successful send is ignored", async ({ request }) => {
    const r = await call(request, "asyncSender.send", { message: "ok", inject: { fail: "release" } });
    expect(r.error).toBeUndefined();
    expect(await queue(request, "AsyncSenderQueue")).toEqual(["ok"]);
  });
});

test.describe("notifications: transitions to the mail queue", () => {
  const X = (n: number) => mailXml(`u${n}@example.invalid`, `S${n}`, "c");

  // case: SWHJ9-C-3907@v1
  test("[SWHJ9-C-3907] a batch of three messages is sent in batch order", async ({ request }) => {
    const r = await call(request, "mailTransition.sendBatch", { messages: [X(1), X(2), X(3)] });
    expect(r.error).toBeUndefined();
    expect(await queue(request, "MailQueue")).toEqual([X(1), X(2), X(3)]);
  });

  // case: SWHJ9-C-3908@v1
  test("[SWHJ9-C-3908] a missing batch sends nothing and raises no error", async ({ request }) => {
    const r = await call(request, "mailTransition.sendBatch", { messages: null });
    expect(r.error).toBeUndefined();
    expect(await queue(request, "MailQueue")).toEqual([]);
  });

  // case: SWHJ9-C-3909@v1
  test("[SWHJ9-C-3909] an empty entry is skipped and the others are sent in order", async ({ request }) => {
    const r = await call(request, "mailTransition.sendBatch", { messages: [X(1), "", X(3)] });
    expect(r.error).toBeUndefined();
    expect(await queue(request, "MailQueue")).toEqual([X(1), X(3)]);
  });

  // case: SWHJ9-C-3910@v1
  test("[SWHJ9-C-3910] when the second send fails the third message is not sent", async ({ request }) => {
    const r = await call(request, "mailTransition.sendBatch", { messages: [X(1), X(2), X(3)], inject: { fail: "send", at: 1, message: "second send 3910" } });
    expect(r.error).toBeTruthy();
    expect(String(r.errorType)).toMatch(/transition/i);
    expect(r.cause?.message).toContain("second send 3910");
    expect(await queue(request, "MailQueue")).not.toContain(X(3));
  });

  // case: SWHJ9-C-3911@v1
  test("[SWHJ9-C-3911] the order approval XML is placed on the mail queue as exactly one message", async ({ request }) => {
    const r = await call(request, "orderApprovalTransition.send", { xml: X(1) });
    expect(r.error).toBeUndefined();
    expect(await queue(request, "MailQueue")).toEqual([X(1)]);
  });

  // case: SWHJ9-C-3912@v1
  test("[SWHJ9-C-3912] a messaging error while sending reaches the caller unchanged", async ({ request }) => {
    const plain = await call(request, "orderApprovalTransition.send", { xml: X(1), inject: { fail: "send", message: "queue rejected" } });
    expect(plain.error).toBe("queue rejected");
    expect(plain.cause ?? null).toBeNull();
  });

  // case: SWHJ9-C-3972@v1
  test("[SWHJ9-C-3972] a completed order mail message is placed on the mailer queue", async ({ request }) => {
    const r = await call(request, "mailTransition.send", { xml: X(1), source: "completedOrder" });
    expect(r.error).toBeUndefined();
    expect(await queue(request, "MailQueue")).toEqual([X(1)]);
  });

  // case: SWHJ9-C-3973@v1
  test("[SWHJ9-C-3973] no completed order mail message sends nothing", async ({ request }) => {
    const r = await call(request, "mailTransition.send", { xml: null, source: "completedOrder" });
    expect(r.error).toBeUndefined();
    expect(await queue(request, "MailQueue")).toEqual([]);
  });

  // case: SWHJ9-C-3974@v1
  test("[SWHJ9-C-3974] a rejected completed order send fails", async ({ request }) => {
    const r = await call(request, "mailTransition.send", { xml: X(1), source: "completedOrder", inject: { fail: "send", message: "rejected 3974" } });
    expect(r.error).toBeTruthy();
    expect(String(r.errorType)).toMatch(/transition/i);
    expect(r.cause?.message).toContain("rejected 3974");
  });

  // case: SWHJ9-C-3975@v1
  test("[SWHJ9-C-3975] the invoice mail transition is ready to send once set up", async ({ request }) => {
    const s = await call(request, "mailTransition.setup", { source: "invoice" });
    expect(s.error).toBeUndefined();
    await call(request, "mailTransition.send", { xml: X(1), source: "invoice" });
    expect(await queue(request, "MailQueue")).toEqual([X(1)]);
  });

  // case: SWHJ9-C-3976@v1
  test("[SWHJ9-C-3976] invoice mail transition setup fails when the queue cannot be found", async ({ request }) => {
    const s = await call(request, "mailTransition.setup", { source: "invoice", inject: { fail: "lookup", message: "queue not found 3976" } });
    expect(s.error).toBeTruthy();
    expect(String(s.errorType)).toMatch(/transition/i);
    expect(s.cause?.message).toContain("queue not found 3976");
  });

  // case: SWHJ9-C-3977@v1
  test("[SWHJ9-C-3977] an XML mail message is placed on the mail sender queue", async ({ request }) => {
    const r = await call(request, "mailTransition.send", { xml: X(2) });
    expect(r.error).toBeUndefined();
    expect(await queue(request, "MailQueue")).toEqual([X(2)]);
  });

  // case: SWHJ9-C-3978@v1
  test("[SWHJ9-C-3978] no XML message sends nothing", async ({ request }) => {
    const r = await call(request, "mailTransition.send", { xml: null });
    expect(r.error).toBeUndefined();
    expect(await queue(request, "MailQueue")).toEqual([]);
  });

  // case: SWHJ9-C-3979@v1
  test("[SWHJ9-C-3979] a rejected send fails", async ({ request }) => {
    const r = await call(request, "mailTransition.send", { xml: X(2), inject: { fail: "send", message: "rejected 3979" } });
    expect(r.error).toBeTruthy();
    expect(String(r.errorType)).toMatch(/transition/i);
    expect(r.cause?.message).toContain("rejected 3979");
  });

  // case: SWHJ9-C-3980@v1
  test("[SWHJ9-C-3980] order approval mail sending is set up when the mail queue is available", async ({ request }) => {
    const s = await call(request, "orderApprovalTransition.setup");
    expect(s.error).toBeUndefined();
    await call(request, "orderApprovalTransition.send", { xml: X(1) });
    expect(await queue(request, "MailQueue")).toEqual([X(1)]);
  });

  // case: SWHJ9-C-3981@v1
  test("[SWHJ9-C-3981] order approval mail setup fails when the mail queue cannot be obtained", async ({ request }) => {
    const s = await call(request, "orderApprovalTransition.setup", { inject: { fail: "lookup", message: "queue unobtainable 3981" } });
    expect(s.error).toBeTruthy();
    expect(String(s.errorType)).toMatch(/transition/i);
    expect(s.cause?.message).toContain("queue unobtainable 3981");
  });
});

test.describe("notifications: queue arrival", () => {
  // case: SWHJ9-C-3951@v1
  test("[SWHJ9-C-3951] a published invoice is received and its mail queued when confirmation mail is on", async ({ request }) => {
    const r = await deliver(request, INVOICE_T, invoiceXml("42"), { orders: [ORDER], settings: { sendConfirmationMail: true } });
    expect(r.error).toBeUndefined();
    expect(await queue(request, "MailQueue")).toHaveLength(1);
  });

  // case: SWHJ9-C-3952@v1
  test("[SWHJ9-C-3952] with no invoice published nothing is built or queued", async ({ request }) => {
    // Nothing is published: the invoice topic is wired to the invoice mail handler, which queues on the mail queue, and both hold nothing.
    const wiring = JSON.stringify(await desc(request, "message-driven"));
    expect(wiring).toContain("InvoiceTopic");
    expect(wiring).toContain("MailQueue");
    expect(await queue(request, "InvoiceTopic")).toEqual([]);
    expect(await queue(request, "MailQueue")).toEqual([]);
  });

  // case: SWHJ9-C-3953@v1
  test("[SWHJ9-C-3953] an approval message is received and its mail queued on the mail queue", async ({ request }) => {
    const r = await deliver(request, APPROVAL_Q, approvalXml([{ id: "43", status: "DENIED" }]), { orders: [ORDER2], settings: { sendApprovalMail: true } });
    expect(r.error).toBeUndefined();
    const sent = await queue(request, "MailQueue");
    expect(sent).toHaveLength(1);
    expect(sent[0]).toContain(ORDER2.email);
  });

  // case: SWHJ9-C-3954@v1
  test("[SWHJ9-C-3954] with an empty approval queue nothing is built or queued", async ({ request }) => {
    // No message is on the approval queue: it is wired to the approval mail handler, which queues on the mail queue, and both hold nothing.
    const wiring = JSON.stringify(await desc(request, "message-driven"));
    expect(wiring).toContain("MailOrderApprovalQueue");
    expect(wiring).toContain("MailQueue");
    expect(await queue(request, "MailOrderApprovalQueue")).toEqual([]);
    expect(await queue(request, "MailQueue")).toEqual([]);
  });
});
