import { expect, type APIRequestContext } from "@playwright/test";

// The supplier-fulfilment interface these specs are written against. The legacy supplier is a
// message-driven bean, a stateless facade, entity beans, XML documents and a request servlet; the
// rebuilt application exposes them through one HTTP surface of the backend (the frontend proxies
// /api to it):
//
//   POST /api/supplier/ops/{operation}     one bean, document, helper or workflow operation: JSON
//                                          arguments in, JSON out (always 200):
//                                          { result?, error?, stdout?: string[], stderr?: string[] }
//                                          `error` is the failure message; `settings` in the arguments
//                                          overrides a configuration entry for that call only.
//   GET  /api/supplier/descriptors/{name}  deployment facts as JSON: transactions, security,
//                                          env-entries, resource-refs, resource-mappings,
//                                          ejb-local-refs, bindings, listeners, modules,
//                                          session-beans, relationships
//   POST /api/supplier/db/insert           { table, row } -> { accepted, error? }; a constraint
//                                          violation is accepted:false, never a 5xx
//   GET  /api/supplier/db/rows/{table}     rows as JSON array (optional ?poId= / ?itemId=)
//   POST /api/supplier/request-processor   SupplierRequestProcessor: form field currentScreen =
//                                          logout | displayinventory | updateinventory, plus
//                                          item_<id> and qty_<id>; answers { forwardedTo?, steps }
//   GET  /api/supplier/request-processor   answers { forwardedTo: "/index.jsp" }
//   POST /api/supplier/session             { role } starts a session with that role (browser pages)
//
// Browser pages: /supplier (entry), /supplier/home, /supplier/inventory (inventory update).

export type Body = {
  result?: any; // eslint-disable-line @typescript-eslint/no-explicit-any
  error?: string;
  stdout?: string[];
  stderr?: string[];
  [k: string]: any; // eslint-disable-line @typescript-eslint/no-explicit-any
};

export async function run(
  request: APIRequestContext,
  name: string,
  args: Record<string, unknown> = {},
): Promise<Body> {
  const res = await request.post(`/api/supplier/ops/${name}`, { data: args });
  expect(res.status(), `POST /api/supplier/ops/${name} is answered`).toBe(200);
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

/** The operation must fail; returns its error message. */
export async function fails(
  request: APIRequestContext,
  name: string,
  args: Record<string, unknown> = {},
): Promise<string> {
  const body = await run(request, name, args);
  expect(body.error, `${name} fails`).toBeTruthy();
  return String(body.error);
}

export async function desc(
  request: APIRequestContext,
  name: string,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
): Promise<any> {
  const r = await request.get(`/api/supplier/descriptors/${name}`);
  expect(r.status(), `GET /api/supplier/descriptors/${name} is answered`).toBe(200);
  return await r.json();
}

export async function insert(
  request: APIRequestContext,
  table: string,
  row: Record<string, unknown>,
): Promise<{ accepted: boolean; error?: string }> {
  const r = await request.post("/api/supplier/db/insert", { data: { table, row } });
  expect(r.status(), "an insert is answered, never a server error").toBe(200);
  return await r.json();
}

export async function rows(
  request: APIRequestContext,
  table: string,
  query: Record<string, string> = {},
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
): Promise<any[]> {
  const r = await request.get(`/api/supplier/db/rows/${table}`, { params: query });
  expect(r.status()).toBe(200);
  return await r.json();
}

export const reset = (request: APIRequestContext) => res(request, "reset");

/** A supplier order in the TPA purchase order XML the consumer receives. */
export const poXml = (
  poId: string,
  lines: { itemId: string; quantity: number; lineNo?: number }[],
): string =>
  `<?xml version="1.0"?><tpaso:SupplierOrder xmlns:tpaso="http://blueprints.j2ee.sun.com/TPASupplierOrder">` +
  `<tpaso:OrderId>${poId}</tpaso:OrderId><tpaso:OrderDate>2026-03-15</tpaso:OrderDate>` +
  `<tpaso:ShippingAddress><tpaso:FirstName>Ann</tpaso:FirstName><tpaso:LastName>Lee</tpaso:LastName>` +
  `<tpaso:Street>1 Main St</tpaso:Street><tpaso:City>Oslo</tpaso:City><tpaso:State>CA</tpaso:State>` +
  `<tpaso:Country>US</tpaso:Country><tpaso:ZipCode>94000</tpaso:ZipCode>` +
  `<tpaso:Email>a@b.c</tpaso:Email><tpaso:Phone>555</tpaso:Phone></tpaso:ShippingAddress>` +
  `<tpaso:LineItems>${lines
    .map(
      (l, i) =>
        `<tpali:LineItem xmlns:tpali="http://blueprints.j2ee.sun.com/TPALineItem" categoryId="C" productId="P" itemId="${l.itemId}" lineNo="${l.lineNo ?? i + 1}" quantity="${l.quantity}" unitPrice="10.0"/>`,
    )
    .join("")}</tpaso:LineItems></tpaso:SupplierOrder>`;
