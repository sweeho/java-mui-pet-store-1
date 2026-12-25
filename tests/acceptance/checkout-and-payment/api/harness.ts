import { expect, type APIRequestContext, type PlaywrightWorkerArgs } from "@playwright/test";

// The checkout-and-payment interface these specs are written against. The legacy checkout is a
// chain of WAF screens, EJB 2 entities (credit card, contact info, address), an order event
// handler, hand-written XML documents and the ClientState / form tags; the rebuilt application
// exposes them through one HTTP surface of the backend (the frontend proxies /api to it):
//
//   POST /api/checkout/ops/{operation}   one component, document, tag or workflow operation: JSON
//                                        arguments in, JSON out (always 200):
//                                        { result?, error?, errorType?, stdout?, stderr?: string[] }
//                                        `error` is the failure message, `errorType` its class simple
//                                        name (NullPointerException, XMLDocumentException,
//                                        IllegalStateException ...). `inject` forces a failure
//                                        ({ fail: "write" | "lookup" | "xml" | "create" }).
//   GET  /api/checkout/descriptors/{n}   deployment facts as JSON: transactions, security, entities,
//                                        jndi-opc, jndi-petstore, lookups, vendor-creditcard, sql,
//                                        ejb-local-refs, creditcard-xml, keys
//   GET  /api/checkout/screens/{name}    { name, title, parts: string[] }, ?locale=en_US|ja_JP|zh_CN
//   GET  /api/checkout/flow/{path}       the request mapping of a checkout path:
//                                        401 without sign-in where sign-in is required, otherwise
//                                        { screen }; ?result=N is the handler's result
//   POST /api/checkout/session           signs the caller in (cookie) with { userId, locale, contact,
//                                        cart: [{ itemId, quantity, unitCost }] }
//   POST /api/checkout/db/insert         { table, row } -> { accepted, error? }; a constraint
//                                        violation is accepted:false, never a 5xx
//   GET  /api/checkout/db/rows/{table}   rows as a JSON array
//   POST /api/checkout/reset             empties the tables
//
//   POST /api/checkout/cards             signed in: saves a credit card owned by the caller
//                                        { cardNumber, cardType, expiryDate } -> { cardId }
//   GET|PUT /api/checkout/cards/{id}     reads / changes a card ({ expiryDate } or { cardNumber });
//                                        401 anonymous, 403 neither owner nor staff or administrator
//   GET /api/checkout/session            { cart } of the signed-in caller
//   GET|PUT /api/checkout/accounts/{userId}[/status]   an account and its { status } (administrator)
//   POST /api/checkout/flow/{path}       the form parameters of a step -> { screen }
// Session `roles` ["staff"] or ["administrator"] give a caller a staff role.
//
// Browser pages: /checkout/{locale}/order-information, /checkout/{locale}/order-error,
// /checkout/{locale}/order-complete?orderId=&email=, and /checkout/order.do?locale= (processes the
// signed-in customer's order event). A page's root element has data-testid="screen" and
// data-screen="<screen name>". Form fields are named as in the legacy form: family_name_a,
// given_name_a, address_1_a, address_2_a, city_a, state_or_province_a, postal_code_a, country_a,
// telephone_number_a, email_a (billing, suffix _a) and the same with _b (shipping).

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
  const r = await request.post(`/api/checkout/ops/${name}`, { data: args });
  expect(r.status(), `POST /api/checkout/ops/${name} is answered`).toBe(200);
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
  const r = await request.get(`/api/checkout/descriptors/${name}`);
  expect(r.status(), `GET /api/checkout/descriptors/${name} is answered`).toBe(200);
  return await r.json();
}

export async function screen(
  request: APIRequestContext,
  name: string,
  locale = "en_US",
): Promise<{ name: string; title: string; parts: string[] }> {
  const r = await request.get(`/api/checkout/screens/${name}`, { params: { locale } });
  expect(r.status(), `screen ${name} (${locale}) resolves`).toBe(200);
  return await r.json();
}

export async function insert(
  request: APIRequestContext,
  table: string,
  row: Record<string, unknown>,
): Promise<{ accepted: boolean; error?: string }> {
  const r = await request.post("/api/checkout/db/insert", { data: { table, row } });
  expect(r.status(), "an insert is answered, never a server error").toBe(200);
  return await r.json();
}

export async function rows(
  request: APIRequestContext,
  table: string,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
): Promise<any[]> {
  const r = await request.get(`/api/checkout/db/rows/${table}`);
  expect(r.status()).toBe(200);
  return await r.json();
}

export const uid = (p: string) => `${p}${Date.now().toString(36)}${Math.floor(Math.random() * 1e3)}`.slice(0, 40);

export const CONTACT = {
  familyName: "Lee",
  givenName: "Ann",
  telephone: "555-0100",
  email: "ann@example.com",
  address: {
    streetName1: "1 Main St",
    streetName2: "Apt 2",
    city: "Oslo",
    state: "California",
    zipCode: "94000",
    country: "Canada",
  },
};

export const CART = [
  { itemId: "EST-1", quantity: 2, unitCost: 10.5 },
  { itemId: "EST-2", quantity: 1, unitCost: 3.25 },
];

export async function signIn(
  request: APIRequestContext,
  extra: Record<string, unknown> = {},
): Promise<void> {
  const r = await request.post("/api/checkout/session", {
    data: { userId: "bob", locale: "en_US", contact: CONTACT, cart: CART, ...extra },
  });
  expect(r.status(), "the sign-in stand-in answers").toBe(200);
}

export const FIELDS = [
  "family_name",
  "given_name",
  "address_1",
  "address_2",
  "city",
  "state_or_province",
  "postal_code",
  "country",
  "telephone_number",
  "email",
];

/** Form parameters of one contact, with the suffix `_a` or `_b`. */
export const contactParams = (
  suffix: string,
  over: Record<string, string | undefined> = {},
): Record<string, string> => {
  const base: Record<string, string | undefined> = {
    family_name: "Lee",
    given_name: "Ann",
    address_1: "1 Main St",
    address_2: "Apt 2",
    city: "Oslo",
    state_or_province: "CA",
    postal_code: "94000",
    country: "US",
    telephone_number: "555-0100",
    email: "ann@example.com",
    ...over,
  };
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(base)) if (v !== undefined) out[`${k}${suffix}`] = v;
  return out;
};

export const CARD = { cardNumber: "4111111111111111", cardType: "Duke Express", expiryDate: "12/2030" };

/** A request context signed in as one user, with the given extra session values. */
export async function actor(
  playwright: PlaywrightWorkerArgs["playwright"],
  baseURL: string | undefined,
  userId: string,
  extra: Record<string, unknown> = {},
): Promise<APIRequestContext> {
  const ctx = await playwright.request.newContext({ baseURL });
  const r = await ctx.post("/api/checkout/session", {
    data: { userId, locale: "en_US", contact: CONTACT, cart: CART, ...extra },
  });
  expect(r.status(), "the sign-in stand-in answers").toBe(200);
  return ctx;
}

/** The hidden inputs of a form as name -> values. */
export function hiddenValues(html: string): Record<string, string[]> {
  const out: Record<string, string[]> = {};
  for (const tag of html.match(/<input\b[^>]*>/gi) ?? []) {
    if (!/type\s*=\s*["']?hidden/i.test(tag)) continue;
    const name = /name\s*=\s*"([^"]*)"/i.exec(tag)?.[1] ?? "";
    const value = /value\s*=\s*"([^"]*)"/i.exec(tag)?.[1] ?? "";
    (out[name] ??= []).push(value);
  }
  return out;
}

const CARD_LABELS = ["Credit Card Expiry Month", "Credit Card Expiry Year", "Credit Card Type", "Credit Card"];
/** Which of the four card labels an answer reports. */
export function reportedLabels(body: Body): string[] {
  let text = `${body.error ?? ""} ${JSON.stringify(body.result ?? "")}`;
  const found: string[] = [];
  for (const l of CARD_LABELS) {
    if (text.includes(l)) found.push(l);
    text = text.split(l).join("");
  }
  return found;
}
