import { expect, test } from "@playwright/test";
import { fails, mailXml, queue, res, reset } from "./harness";

const X = (n: number) => mailXml(`u${n}@example.invalid`, `S${n}`, "c");

test.beforeEach(async ({ request }) => reset(request));

test.describe("notifications: transitions to the mail queue", () => {
  // case: SWHJ9-C-0703@v1
  test("[SWHJ9-C-0703] each XML message of a batch is sent in order, none after a failure", async ({ request }) => {
    await res(request, "mailTransition.sendBatch", { messages: [X(1), X(2), X(3)] });
    expect(await queue(request, "MailQueue")).toEqual([X(1), X(2), X(3)]);
    await reset(request);
    const e = await fails(request, "mailTransition.sendBatch", { messages: [X(1), X(2), X(3)], inject: { fail: "send", at: 1 } });
    expect(e.errorType).toBe("TransitionException");
    expect(await queue(request, "MailQueue")).toEqual([X(1)]);
  });

  // case: SWHJ9-C-0704@v1
  test("[SWHJ9-C-0704] the order approval XML is sent as one message to the order approval queue", async ({ request }) => {
    await res(request, "orderApprovalTransition.send", { xml: X(1) });
    expect(await queue(request, "MailOrderApprovalQueue")).toEqual([X(1)]);
  });

  // case: SWHJ9-C-0737@v1
  test("[SWHJ9-C-0737] an XML mail message arrives on the mail queue; a null message sends nothing", async ({ request }) => {
    await res(request, "mailTransition.send", { xml: X(1) });
    expect(await queue(request, "MailQueue")).toEqual([X(1)]);
    await reset(request);
    await res(request, "mailTransition.send", { xml: null });
    expect(await queue(request, "MailQueue")).toEqual([]);
    const e = await fails(request, "mailTransition.send", { xml: X(1), inject: { fail: "send" } });
    expect(e.errorType).toBe("TransitionException");
  });

  // case: SWHJ9-C-0738@v1
  test("[SWHJ9-C-0738] the mail transition delegate obtains the queue connection factory and mail queue on setup", async ({ request }) => {
    const r = await res(request, "mailTransition.setup");
    expect(r.queueConnectionFactory).toBeTruthy();
    expect(r.queue).toBe("jms/opc/MailQueue");
    const e = await fails(request, "mailTransition.setup", { inject: { fail: "lookup" } });
    expect(e.errorType).toBe("TransitionException");
  });

  // case: SWHJ9-C-0739@v1
  test("[SWHJ9-C-0739] the transition's XML message is delivered to its target queue", async ({ request }) => {
    await res(request, "mailTransition.send", { xml: X(2) });
    expect(await queue(request, "MailQueue")).toEqual([X(2)]);
    const e = await fails(request, "mailTransition.send", { xml: X(3), inject: { fail: "send" } });
    expect(e.errorType).toBe("TransitionException");
  });

  // case: SWHJ9-C-0740@v1
  test("[SWHJ9-C-0740] the order approval transition delegate obtains the factory and mail queue on setup", async ({ request }) => {
    const r = await res(request, "orderApprovalTransition.setup");
    expect(r.queueConnectionFactory).toBeTruthy();
    expect(r.queue).toBeTruthy();
    const e = await fails(request, "orderApprovalTransition.setup", { inject: { fail: "lookup" } });
    expect(e.errorType).toBe("TransitionException");
  });
});

test.describe("notifications: asynchronous sender", () => {
  // case: SWHJ9-C-0741@v1
  test("[SWHJ9-C-0741] a message is sent through jms/QueueConnectionFactory to the sender queue", async ({ request }) => {
    const r = await res(request, "asyncSender.send", { message: "hello" });
    expect(r.queueConnectionFactory).toBe("jms/QueueConnectionFactory");
    expect(r.queue).toBe("jms/AsyncSenderQueue");
    expect(await queue(request, "AsyncSenderQueue")).toEqual(["hello"]);
    const e = await fails(request, "asyncSender.create", { inject: { fail: "lookup" } });
    expect(e.error).toContain("AsyncSenderEJB.ejbCreate failed");
  });

  // case: SWHJ9-C-0773@v1
  test("[SWHJ9-C-0773] a send uses a transacted session, accepts any text and wraps failures", async ({ request }) => {
    const r = await res(request, "asyncSender.send", { message: "" });
    expect(r).toMatchObject({ transacted: true, acknowledgeMode: 0 });
    expect(await queue(request, "AsyncSenderQueue")).toEqual([""]);
    const e = await fails(request, "asyncSender.send", { message: "x", inject: { fail: "send" } });
    expect(e.error).toContain("askMDBToSendAMessage: Error!");
    expect(r.connectionClosed).toBe(true);
  });
});
