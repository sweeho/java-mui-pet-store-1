import { expect, type APIRequestContext } from "@playwright/test";

// The notifications interface these specs are written against. The legacy notifications are
// message-driven beans, a mailer bean, an asynchronous sender, XML documents and XSL style sheets;
// the rebuilt application exposes them through one HTTP surface of the backend (the frontend
// proxies /api to it):
//
//   POST /api/notifications/ops/{operation}   one bean, document or helper operation: JSON
//                                             arguments in, JSON out (always 200):
//                                             { result?, error?, errorType?, cause?: { type?, message? }, stderr?: string[] }
//                                             `error` is the failure message, `cause` the original error it carries (absent when the error is
//                                             not wrapped), `inject.message` the message of a forced failure; `settings` in the
//                                             arguments overrides a configuration entry for that
//                                             call only; `orders` is the purchase orders the call
//                                             can find ({ id, email, locale }); `inject` forces a
//                                             failure ({ fail: "send" | "serialize" | "lookup" }).
//   GET  /api/notifications/descriptors/{name} deployment facts as JSON: listeners, session-beans,
//                                             message-driven, security, transactions, env-entries,
//                                             resource-refs, mail-switches
//   GET  /api/notifications/queues/{queue}    messages (text) sent to a queue or topic, in order:
//                                             MailQueue, MailOrderApprovalQueue,
//                                             MailCompletedOrderQueue, AsyncSenderQueue,
//                                             InvoiceTopic
//   GET  /api/notifications/outbox            mails the mailer sent through the mail session
//   POST /api/notifications/reset             empties every queue and the outbox
//
// Handler operations (invoiceMail, orderApprovalMail, completedOrderMail `.create` / `.onMessage`)
// answer { mails: [{ address, subject, content }], transitions: [{ xml }] }: the mails the handler
// built, and the Mail XML it passed to the transition delegate (which sends it to MailQueue).

export type Body = {
  result?: any; // eslint-disable-line @typescript-eslint/no-explicit-any
  error?: string;
  errorType?: string;
  cause?: { type?: string; message?: string } | null;
  stderr?: string[];
  [k: string]: any; // eslint-disable-line @typescript-eslint/no-explicit-any
};

export const XSL = "/com/sun/j2ee/blueprints/opc/rsrc/xsl/";
export const PUBLIC_ID = "-//Sun Microsystems, Inc. - J2EE Blueprints Group//DTD OPC Mail 1.0//EN";
export const DTD = "/com/sun/j2ee/blueprints/mailer/rsrc/schemas/Mail.dtd";

export async function run(
  request: APIRequestContext,
  name: string,
  args: Record<string, unknown> = {},
): Promise<Body> {
  const res = await request.post(`/api/notifications/ops/${name}`, { data: args });
  expect(res.status(), `POST /api/notifications/ops/${name} is answered`).toBe(200);
  return (await res.json()) as Body;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function res(request: APIRequestContext, name: string, args: Record<string, unknown> = {}): Promise<any> {
  const body = await run(request, name, args);
  expect(body.error, `${name} does not fail`).toBeUndefined();
  return body.result;
}

export async function fails(request: APIRequestContext, name: string, args: Record<string, unknown> = {}): Promise<Body> {
  const body = await run(request, name, args);
  expect(body.error, `${name} fails`).toBeTruthy();
  return body;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function desc(request: APIRequestContext, name: string): Promise<any> {
  const r = await request.get(`/api/notifications/descriptors/${name}`);
  expect(r.status(), `GET /api/notifications/descriptors/${name} is answered`).toBe(200);
  return await r.json();
}

export async function queue(request: APIRequestContext, name: string): Promise<string[]> {
  const r = await request.get(`/api/notifications/queues/${name}`);
  expect(r.status(), `GET /api/notifications/queues/${name} is answered`).toBe(200);
  return (await r.json()) as string[];
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function outbox(request: APIRequestContext): Promise<any[]> {
  const r = await request.get("/api/notifications/outbox");
  expect(r.status(), "GET /api/notifications/outbox is answered").toBe(200);
  return await r.json();
}

export async function reset(request: APIRequestContext): Promise<void> {
  const r = await request.post("/api/notifications/reset");
  expect(r.status(), "POST /api/notifications/reset is answered").toBe(200);
}

export const ORDER = { id: "42", email: "buyer@example.invalid", locale: "en_US" };
export const ITEMS = [
  { categoryId: "DOGS", productId: "K9-BD-01", quantity: 2, unitPrice: 18.5 },
  { categoryId: "CATS", productId: "FL-DSH-01", quantity: 1, unitPrice: 1234.56 },
];

export const invoiceXml = (orderId = "42"): string =>
  `<Invoice><OrderId>${orderId}</OrderId><LineItems>` +
  ITEMS.map(
    (i, n) =>
      `<LineItem><CategoryId>${i.categoryId}</CategoryId><ProductId>${i.productId}</ProductId>` +
      `<LineNumber>${n + 1}</LineNumber><Quantity>${i.quantity}</Quantity><UnitPrice>${i.unitPrice}</UnitPrice></LineItem>`,
  ).join("") +
  `</LineItems></Invoice>`;

export const approvalXml = (orders: { id: string; status: string }[]): string =>
  `<OrderApproval>` +
  orders.map((o) => `<Order><OrderId>${o.id}</OrderId><OrderStatus>${o.status}</OrderStatus></Order>`).join("") +
  `</OrderApproval>`;

export const mailXml = (address: string, subject: string, content: string): string =>
  `<?xml version="1.0"?><!DOCTYPE Mail PUBLIC "${PUBLIC_ID}" "${DTD}">` +
  `<Mail><Address>${address}</Address><Subject>${subject}</Subject><Content>${content}</Content></Mail>`;
