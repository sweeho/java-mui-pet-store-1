import { expect, type APIRequestContext } from "@playwright/test";

// The shopping-cart interface these specs are written against. The legacy cart is a stateful
// session bean, a facade, a per-session web controller, cart events and three locale pages; the
// rebuilt application exposes them through one HTTP surface of the backend (the frontend proxies
// /api to it), in the same shape as the other capabilities of the initiative:
//
//   POST /api/cart/ops/{operation}   one component operation: JSON arguments in, JSON out (always
//                                    200): { result?, error?, errorType?, stdout?, stderr?: string[] }
//                                    `error` is the failure message, `errorType` its class simple
//                                    name (NullPointerException, GeneralFailureException ...).
//                                    `inject` forces a failure ({ fail: "create" | "lookup" |
//                                    "remove" | "catalog" | "deserialize:<kind>" | "midway" }).
//   GET  /api/cart/descriptors/{n}   deployment facts as JSON: cart, cart-methods, facade, controller
//   GET  /api/cart/screens/{name}    { name, title, parts: string[] }, ?locale=en_US|ja_JP|zh_CN
//   GET  /api/cart/flow/{path}       the request mapping of a path: { screen, handler,
//                                    signInRequired }; never 401 for the cart
//   POST /api/cart/db/insert         { table, row } -> { accepted, error? }; a constraint violation
//                                    is accepted:false, never a 5xx
//   POST /api/cart/db/update         { table, key, values } -> { accepted, error? }
//   POST /api/cart/reset             empties the tables
//
// Browser pages: /cart/{locale} (locale en_US, ja_JP, zh_CN) shows the cart page of the caller's
// session; /cart/cart.do?action=&itemId=&locale= processes the cart action and then shows the page.
// A page's root element has data-testid="screen" and data-screen="<screen name>". Quantity inputs
// are named itemQuantity_<itemId>. The caller's session cart is readable at
// POST /api/cart/ops/session.cart (the same cookie).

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
  const r = await request.post(`/api/cart/ops/${name}`, { data: args });
  expect(r.status(), `POST /api/cart/ops/${name} is answered`).toBe(200);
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
  const r = await request.get(`/api/cart/descriptors/${name}`);
  expect(r.status(), `GET /api/cart/descriptors/${name} is answered`).toBe(200);
  return await r.json();
}

export async function screen(
  request: APIRequestContext,
  name: string,
  locale = "en_US",
): Promise<{ name: string; title: string; parts: string[] }> {
  const r = await request.get(`/api/cart/screens/${name}`, { params: { locale } });
  expect(r.status(), `screen ${name} (${locale}) resolves`).toBe(200);
  return await r.json();
}

/** Transaction attributes that run an operation inside a transaction. */
export const TXSET = ["Required", "RequiresNew", "Mandatory"];

export const ADD_ITEM = 1;
export const DELETE_ITEM = 2;
export const UPDATE_ITEMS = 3;
export const EMPTY = 4;
