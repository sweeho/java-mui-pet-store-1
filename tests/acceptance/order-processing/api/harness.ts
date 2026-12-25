import { expect, type APIRequestContext } from "@playwright/test";

// The order-processing interface these specs are written against. The legacy order processing is
// message-driven beans, a stateless process manager over a Manager entity, purchase order and line
// item entities, transition delegates, JMS helpers and hand-written XML documents; the rebuilt
// application exposes them through one HTTP surface of the backend (the frontend proxies /api to it):
//
//   POST /api/order-processing/ops/{operation}  one bean, document, helper or workflow operation:
//                                               JSON arguments in, JSON out (always 200):
//                                               { result?, error?, errorType?, cause?, stderr?: string[] }
//                                               `error` is the failure message, `errorType` its class
//                                               simple name (TransitionException, EJBException,
//                                               XMLDocumentException, NullPointerException,
//                                               ClassCastException ...), `cause` the wrapped failure's
//                                               { type, message }. `settings` in the arguments overrides
//                                               a configuration entry for that call only; `inject`
//                                               forces a failure ({ fail: "send" | "close" | "lookup" |
//                                               "transition" | "xml" | "jms" | "finder" | ... }).
//   GET  /api/order-processing/descriptors/{name}  deployment facts as JSON: security, transactions,
//                                               env-entries, po-env-entries, invoice-env-entries,
//                                               approval-env-entries, controller-env-entries, settings,
//                                               destinations, jms-resources, jndi-names, order-listener,
//                                               invoice-listener, invoice-processor, process-manager,
//                                               session-beans, entities, ejb-local-refs, vendor,
//                                               vendor-security, modules
//   POST /api/order-processing/db/insert        { table, row } -> { accepted, error? }; a constraint
//                                               violation is accepted:false, never a 5xx
//   GET  /api/order-processing/db/rows/{table}  rows as JSON array (optional ?orderId= / ?poId=)
//   GET  /api/order-processing/queues/{queue}   text messages sent to a queue or topic, in order:
//                                               OrderQueue, OrderApprovalQueue, InvoiceTopic,
//                                               SupplierPurchaseOrderQueue, MailQueue,
//                                               MailCompletedOrderQueue
//                                               `caller` in the arguments is { authenticated, roles } (see `as`);
//                                               a refused caller is answered { error, status: 401 | 403 }
//                                               and the refusal is a row of GET db/rows/refused_calls.
//   POST /api/order-processing/reset            empties every queue and the tables

export type Body = {
  result?: any; // eslint-disable-line @typescript-eslint/no-explicit-any
  error?: string;
  errorType?: string;
  cause?: { type?: string; message?: string };
  stderr?: string[];
  [k: string]: any; // eslint-disable-line @typescript-eslint/no-explicit-any
};

export async function run(
  request: APIRequestContext,
  name: string,
  args: Record<string, unknown> = {},
): Promise<Body> {
  const res = await request.post(`/api/order-processing/ops/${name}`, { data: args });
  expect(res.status(), `POST /api/order-processing/ops/${name} is answered`).toBe(200);
  return (await res.json()) as Body;
}

/** The operation's result; the operation must not have failed. */
export async function res(
  request: APIRequestContext,
  name: string,
  args: Record<string, unknown> = {},
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
): Promise<any> {
  const body = await run(request, name, args);
  expect(body.error, `${name} does not fail`).toBeUndefined();
  return body.result;
}

/** The operation must fail; returns the whole answer (error, errorType, cause, stderr). */
export async function failure(
  request: APIRequestContext,
  name: string,
  args: Record<string, unknown> = {},
): Promise<Body> {
  const body = await run(request, name, args);
  expect(body.error ?? body.errorType, `${name} fails`).toBeTruthy();
  return body;
}

export async function desc(
  request: APIRequestContext,
  name: string,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
): Promise<any> {
  const r = await request.get(`/api/order-processing/descriptors/${name}`);
  expect(r.status(), `GET /api/order-processing/descriptors/${name} is answered`).toBe(200);
  return await r.json();
}

export async function insert(
  request: APIRequestContext,
  table: string,
  row: Record<string, unknown>,
): Promise<{ accepted: boolean; error?: string }> {
  const r = await request.post("/api/order-processing/db/insert", { data: { table, row } });
  expect(r.status(), "an insert is answered, never a server error").toBe(200);
  return await r.json();
}

export async function rows(
  request: APIRequestContext,
  table: string,
  query: Record<string, string> = {},
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
): Promise<any[]> {
  const r = await request.get(`/api/order-processing/db/rows/${table}`, { params: query });
  expect(r.status()).toBe(200);
  return await r.json();
}

export async function queue(request: APIRequestContext, name: string): Promise<string[]> {
  const r = await request.get(`/api/order-processing/queues/${name}`);
  expect(r.status()).toBe(200);
  return await r.json();
}

export async function reset(request: APIRequestContext) {
  const r = await request.post("/api/order-processing/reset");
  expect(r.status()).toBe(200);
}

export const uid = (p: string) => `${p}-${Date.now().toString(36)}${Math.floor(Math.random() * 1e4)}`;

export const PO_PUBLIC_ID = "-//Sun Microsystems, Inc. - J2EE Blueprints Group//DTD PurchaseOrder 1.1//EN";
export const INVOICE_NS = "http://blueprints.j2ee.sun.com/TPAInvoice";
export const LI_NS = "http://blueprints.j2ee.sun.com/TPALineItem";

const addr = (tag: string) =>
  `<${tag}><FirstName>Ann</FirstName><LastName>Lee</LastName><Street>1 Main St</Street><City>Oslo</City>` +
  `<State>CA</State><Country>US</Country><ZipCode>94000</ZipCode></${tag}>`;

/** A purchase order document as the legacy purchase order XML. */
export const poXml = (
  o: { orderId?: string; locale?: string | null; total?: number; date?: string; items?: number } = {},
): string =>
  `<?xml version="1.0"?><PurchaseOrder${o.locale === null ? "" : ` locale="${o.locale ?? "en_US"}"`}>` +
  `<OrderId>${o.orderId ?? "PO-1"}</OrderId><UserId>u1</UserId><EmailId>a@b.c</EmailId>` +
  `<OrderDate>${o.date ?? "2026-03-15"}</OrderDate>${addr("ShippingInfo")}${addr("BillingInfo")}` +
  `<TotalPrice>${o.total ?? 100}</TotalPrice><CreditCard><CardNumber>4111</CardNumber>` +
  `<ExpiryDate>01/30</ExpiryDate><CardType>VISA</CardType></CreditCard>` +
  Array.from(
    { length: o.items ?? 1 },
    (_, i) =>
      `<LineItem><CategoryId>C</CategoryId><ProductId>P</ProductId><ItemId>EST-${i + 1}</ItemId>` +
      `<LineNum>${i + 1}</LineNum><Quantity>2</Quantity><UnitPrice>10.0</UnitPrice></LineItem>`,
  ).join("") +
  `</PurchaseOrder>`;

export const approvalXml = (orders: { id: string; status: string }[]): string =>
  `<?xml version="1.0"?><OrderApproval>${orders
    .map((o) => `<Order><OrderId>${o.id}</OrderId><OrderStatus>${o.status}</OrderStatus></Order>`)
    .join("")}</OrderApproval>`;

export const invoiceXml = (orderId: string, items: { itemId: string; quantity: number }[]): string =>
  `<?xml version="1.0"?><tpai:Invoice xmlns:tpai="${INVOICE_NS}" xmlns:tpali="${LI_NS}">` +
  `<tpai:OrderId>${orderId}</tpai:OrderId><tpai:UserId>u1</tpai:UserId><tpai:OrderDate>2026-03-15</tpai:OrderDate>` +
  `<tpai:ShippingDate>2026-03-16</tpai:ShippingDate><tpai:LineItems>${items
    .map(
      (l, i) =>
        `<tpali:LineItem categoryId="C" productId="P" itemId="${l.itemId}" lineNo="${i + 1}" quantity="${l.quantity}" unitPrice="10.0"/>`,
    )
    .join("")}</tpai:LineItems></tpai:Invoice>`;

export const TX = ["Required", "RequiresNew", "Mandatory"];

/** The caller of an operation: `as(["OrderStaff"])` holds a role, `as([])` is signed in with none, `as(null)` is not signed in. */
export const as = (roles: string[] | null) => ({ caller: { authenticated: roles !== null, roles: roles ?? [] } });

/** The operation must be refused for its caller; returns the HTTP-like status of the refusal. */
export async function refused(
  request: APIRequestContext,
  name: string,
  args: Record<string, unknown> = {},
): Promise<number> {
  const body = await run(request, name, args);
  expect(body.error ?? body.errorType, `${name} is refused`).toBeTruthy();
  return body.status as number;
}

export const refusals = async (request: APIRequestContext): Promise<number> => (await rows(request, "refused_calls")).length;

const orderFor = (orderId: string, o: Record<string, unknown> = {}) => ({
  orderId, userId: "u1", emailId: "a@b.c", orderDate: "2026-03-15", locale: "en_US", totalPrice: 100,
  shippingInfo: { street: "1 Main St", city: "Oslo" }, billingInfo: { street: "1 Main St", city: "Oslo" },
  creditCard: { cardNumber: "4111", expiryDate: "01/30", cardType: "VISA" }, lineItems: [], ...o,
});
export const lineItemFor = (n: number, o: Record<string, unknown> = {}) => ({
  categoryId: "C", productId: "P", itemId: `EST-${n}`, lineNumber: n, quantity: 2, unitPrice: 10, ...o,
});

/** Creates a purchase order through purchaseOrder.create with the supplied order values. */
export const createPo = (request: APIRequestContext, orderId: string, o: Record<string, unknown> = {}, extra: Record<string, unknown> = {}) =>
  run(request, "purchaseOrder.create", { order: orderFor(orderId, o), ...extra });
