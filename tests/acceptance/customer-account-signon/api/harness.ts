import { expect, type APIRequestContext } from "@playwright/test";

// The customer-account-signon interface these specs are written against. The legacy capability is
// the sign-on filter and its session handling, the customer/account/profile/user entities, the
// customer events and actions, the shopping-client facade, the WAF account screens and the
// Pet Store, Japanese and Chinese customer pages; the rebuilt application exposes them through one
// HTTP surface of the backend (the frontend proxies /api), in the same shape as the other
// capabilities of the initiative:
//
//   POST /api/account/ops/{operation}   one component operation: JSON arguments in, JSON out (always
//                                       200): { result?, error?, errorType?, stdout?, stderr?: string[] }
//                                       `error` is the failure message, `errorType` its class simple
//                                       name (NullPointerException, CreateException ...). `inject`
//                                       forces a failure ({ fail: "lookup" | "create" | "remove" |
//                                       "naming" | "finder" | "load" | "midway", message? }).
//   GET  /api/account/descriptors/{n}   deployment facts as JSON (see each spec for the keys)
//   GET  /api/account/screens/{name}    { name, title, parts: string[] }, ?locale=en_US|ja_JP|zh_CN
//                                       (Pet Store screens) or ?family=waf (WAF screens, upper case)
//   GET  /api/account/flow/{path}       the request mapping of a path: { screen, handler,
//                                       signInRequired }
//   session.idle { scope: "storefront" | "application", userName?, minutes } -> { expired }   a session
//                                       idle for that many minutes (a clock the test does not wait on)
//   filterChain.process { path, params } -> { order: [filter names in the order they ran] }
//   POST /api/account/db/insert         { table, row } -> { accepted, error? }; a constraint violation
//                                       is accepted:false, never a 5xx
//   POST /api/account/db/rows           { table, where? } -> { rows: [...] }
//   POST /api/account/reset             empties the tables
//
// Browser pages: /account/{locale}/{page}, locale en_US, ja_JP, zh_CN and page one of customer
// (the account information page), edit (the update form), create (the create-customer form),
// signon, signon-error, signoff, duplicate. /account/admin/login, /account/admin/error,
// /account/admin/logout, /account/supplier/login, /account/supplier/error and
// /account/supplier/logout are the container login pages. A page's root element has
// data-testid="screen" and data-screen="<screen name>". Form fields keep the legacy names
// (j_username, j_password, j_remember_username, action, language, favorite_category, mylist_on,
// banners_on, <field>_a ...).

export type Body = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  result?: any;
  error?: string;
  errorType?: string;
  stdout?: string[];
  stderr?: string[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [k: string]: any;
};

export async function run(
  request: APIRequestContext,
  name: string,
  args: Record<string, unknown> = {},
): Promise<Body> {
  const r = await request.post(`/api/account/ops/${name}`, { data: args });
  expect(r.status(), `POST /api/account/ops/${name} is answered`).toBe(200);
  return (await r.json()) as Body;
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

/** The operation must fail; returns the whole answer. */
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
  const r = await request.get(`/api/account/descriptors/${name}`);
  expect(r.status(), `GET /api/account/descriptors/${name} is answered`).toBe(200);
  return await r.json();
}

export async function screen(
  request: APIRequestContext,
  name: string,
  locale = "en_US",
  family = "",
): Promise<{ name: string; title: string; parts: string[] }> {
  const params: Record<string, string> = family ? { family } : { locale };
  const r = await request.get(`/api/account/screens/${name}`, { params });
  expect(r.status(), `screen ${name} (${family || locale}) resolves`).toBe(200);
  return await r.json();
}

export async function flow(
  request: APIRequestContext,
  path: string,
): Promise<{ screen: string; handler?: string; signInRequired: boolean }> {
  const r = await request.get(`/api/account/flow/${path.replace(/^\//, "")}`);
  expect(r.status(), `flow ${path} is answered`).toBe(200);
  return await r.json();
}

export async function insert(
  request: APIRequestContext,
  table: string,
  row: Record<string, unknown>,
): Promise<{ accepted: boolean; error?: string }> {
  const r = await request.post("/api/account/db/insert", { data: { table, row } });
  expect(r.status(), `insert into ${table} is answered, never a 5xx`).toBe(200);
  return await r.json();
}

export async function rows(
  request: APIRequestContext,
  table: string,
  where: Record<string, unknown> = {},
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
): Promise<any[]> {
  const r = await request.post("/api/account/db/rows", { data: { table, where } });
  expect(r.status(), `rows of ${table} are answered`).toBe(200);
  return (await r.json()).rows;
}

/** Transaction attributes that run an operation inside a transaction. */
export const TXSET = ["Required", "RequiresNew", "Mandatory"];

export const pad = (n: number, c = "x") => c.repeat(n);
export const uid = (p: string) => `${p}${Date.now().toString(36)}${Math.floor(Math.random() * 1e4)}`;
