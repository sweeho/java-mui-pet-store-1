import { expect, type APIRequestContext } from "@playwright/test";

// The data-model interface these specs are written against. The legacy data model is catalog DDL,
// seed documents, EJB 2 persistence mappings, populate machinery and XML document helpers. The
// rebuilt application exposes them through one HTTP surface of the backend (the frontend proxies
// /api to it):
//
//   POST /api/data-model/ops/{operation}       one entity, populator, document, locator, tag or
//                                              servlet operation: JSON arguments in, JSON out
//                                              (always 200): { result?, error?, errorType?, cause?,
//                                              stderr?: string[] }. `error` is the failure message,
//                                              `errorType` its class simple name.
//   GET  /api/data-model/descriptors/{name}    deployment facts as JSON: transactions
//                                              ({bean:{method:attribute}}), tld ({tags:{tag:{
//                                              attributes:{attr:{required,rtexprvalue}}}}}), security,
//                                              beans, relationships, web, application, indexes,
//                                              datasources, setup, sql-statements
//   POST /api/data-model/db/insert             { table, row } -> { accepted, id?, error? }; a constraint
//                                              violation is accepted:false, never a 5xx
//   GET  /api/data-model/db/rows/{table}       rows as JSON array (optional ?id= and other filters)
//   POST /api/data-model/db/delete             { table, id } -> { deleted: boolean }
//   GET  /api/data-model/db/columns/{table}    [{ name, type, length?, nullable, key? }]
//   POST /api/data-model/reset                 empties the tables and reloads nothing

export type Body = {
  result?: any; // eslint-disable-line @typescript-eslint/no-explicit-any
  error?: string;
  errorType?: string;
  cause?: { type?: string; message?: string };
  stderr?: string[];
  [k: string]: any; // eslint-disable-line @typescript-eslint/no-explicit-any
};

export const uid = (p: string) => `${p}-${Date.now().toString(36)}${Math.floor(Math.random() * 1e4)}`;

export async function run(request: APIRequestContext, name: string, args: Record<string, unknown> = {}): Promise<Body> {
  const r = await request.post(`/api/data-model/ops/${name}`, { data: args });
  expect(r.status(), `POST /api/data-model/ops/${name} is answered`).toBe(200);
  return (await r.json()) as Body;
}

/** The operation's result; the operation must not have failed. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function res(request: APIRequestContext, name: string, args: Record<string, unknown> = {}): Promise<any> {
  const b = await run(request, name, args);
  expect(b.error, `${name} does not fail`).toBeUndefined();
  return b.result;
}

/** The operation must fail; returns the whole answer. */
export async function failure(request: APIRequestContext, name: string, args: Record<string, unknown> = {}): Promise<Body> {
  const b = await run(request, name, args);
  expect(b.error ?? b.errorType, `${name} fails`).toBeTruthy();
  return b;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function desc(request: APIRequestContext, name: string): Promise<any> {
  const r = await request.get(`/api/data-model/descriptors/${name}`);
  expect(r.status(), `GET /api/data-model/descriptors/${name} is answered`).toBe(200);
  return await r.json();
}

export async function insert(request: APIRequestContext, table: string, row: Record<string, unknown>): Promise<{ accepted: boolean; id?: string; error?: string }> {
  const r = await request.post("/api/data-model/db/insert", { data: { table, row } });
  expect(r.status(), "an insert is answered, never a server error").toBe(200);
  return await r.json();
}

/** Insert a row that must be accepted. */
export async function put(request: APIRequestContext, table: string, row: Record<string, unknown>): Promise<{ id: string }> {
  const r = await insert(request, table, row);
  expect(r.accepted, `${table} insert accepted: ${r.error ?? ""}`).toBe(true);
  return { id: (r.id ?? "") as string };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function rows(request: APIRequestContext, table: string, query: Record<string, string> = {}): Promise<any[]> {
  const r = await request.get(`/api/data-model/db/rows/${table}`, { params: query });
  expect(r.status()).toBe(200);
  return await r.json();
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function get(request: APIRequestContext, table: string, id: string): Promise<any> {
  return (await rows(request, table, { id }))[0];
}

export async function del(request: APIRequestContext, table: string, id: string): Promise<boolean> {
  const r = await request.post("/api/data-model/db/delete", { data: { table, id } });
  expect(r.status()).toBe(200);
  return (await r.json()).deleted as boolean;
}

export async function columns(request: APIRequestContext, table: string) {
  const r = await request.get(`/api/data-model/db/columns/${table}`);
  expect(r.status(), `columns of ${table} are answered`).toBe(200);
  return (await r.json()) as { name: string; type: string; length?: number; nullable: boolean; key?: boolean }[];
}

/** Store a row, read it back by id, and expect every given field to round-trip. */
export async function roundTrip(request: APIRequestContext, table: string, row: Record<string, unknown>) {
  const { id } = await put(request, table, row);
  expect(await get(request, table, id)).toMatchObject(row);
}

/** A child row, a parent row linking to it: deleting the parent deletes the child. */
export async function cascade(
  request: APIRequestContext,
  parentTable: string,
  parentRow: Record<string, unknown>,
  link: string,
  childTable: string,
  childRow: Record<string, unknown>,
  many = false,
) {
  const child = await put(request, childTable, childRow);
  const parent = await put(request, parentTable, { ...parentRow, [link]: many ? [child.id] : child.id });
  expect(await get(request, childTable, child.id), "child exists before").toBeTruthy();
  expect(await del(request, parentTable, parent.id)).toBe(true);
  expect(await get(request, childTable, child.id), `${childTable} deleted with ${parentTable}`).toBeUndefined();
}

export async function expectTx(request: APIRequestContext, bean: string, method: string) {
  const d = await desc(request, "transactions");
  expect(["Required", "RequiresNew", "Mandatory"], `${bean}.${method} declares a transaction`).toContain(d[bean]?.[method]);
}

export async function expectNoTx(request: APIRequestContext, bean: string, method: string) {
  const d = await desc(request, "transactions");
  expect(d[bean]?.[method], `${bean}.${method} declares none`).toBeUndefined();
}

export async function expectAttr(request: APIRequestContext, tag: string, attr: string, required: boolean, rt?: boolean) {
  const d = await desc(request, "tld");
  const a = d.tags?.[tag]?.attributes?.[attr];
  expect(a, `${tag}/${attr} is declared`).toBeTruthy();
  expect(a.required, `${tag}/${attr} required`).toBe(required);
  if (rt !== undefined) expect(a.rtexprvalue, `${tag}/${attr} rtexprvalue`).toBe(rt);
}

export async function expectTag(request: APIRequestContext, tag: string) {
  const d = await desc(request, "tld");
  expect(d.tags?.[tag], `tag ${tag} is declared`).toBeTruthy();
}

export async function konst(request: APIRequestContext, name: string, value: unknown) {
  expect(await res(request, "constant", { name }), `constant ${name}`).toEqual(value);
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function expectOp(request: APIRequestContext, name: string, args: Record<string, unknown>, expected: any) {
  const r = await res(request, name, args);
  if (expected !== null && typeof expected === "object") expect(r).toMatchObject(expected);
  else expect(r).toEqual(expected);
}

/** The operation fails; `want` may name errorType and/or a message fragment. */
export async function expectFail(request: APIRequestContext, name: string, args: Record<string, unknown>, want: { errorType?: string; error?: string } = {}) {
  const b = await failure(request, name, args);
  if (want.errorType) expect(b.errorType).toBe(want.errorType);
  if (want.error) expect(b.error).toContain(want.error);
}

export async function seedCatalog(request: APIRequestContext) {
  const catid = uid("CAT");
  const productid = uid("PRD");
  await put(request, "category", { catid });
  await put(request, "product", { productid, catid });
  return { catid, productid };
}

export async function seedOrder(request: APIRequestContext, extra: Record<string, unknown> = {}) {
  const orderId = uid("PO");
  const { id } = await put(request, "purchase_order", { poId: orderId, userId: "u1", date: "2026-03-15", value: 10, ...extra });
  return { orderId, id };
}

export async function reset(request: APIRequestContext) {
  const r = await request.post("/api/data-model/reset");
  expect(r.status()).toBe(200);
}
