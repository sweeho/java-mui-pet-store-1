import { expect, type APIRequestContext, type Page } from "@playwright/test";

// The catalog-browsing interface these specs are written against. The legacy catalog is a stateless
// bean over a SQL data access object, model classes (Category, Product, Item, Page), a web-tier
// helper, the web application framework (template servlet, front controller, tags), the storefront
// screens in three locales and vendored JSTL descriptors. The rebuilt application exposes them
// through one HTTP surface of the backend (the frontend proxies /api to it), in the same shape as
// the other capabilities of the initiative:
//
//   POST /api/catalog/ops/{operation}   one component operation: JSON arguments in, JSON out (always
//                                       200): { result?, error?, errorType?, stdout?, stderr?: string[] }
//                                       `error` is the failure message, `errorType` its class simple
//                                       name (NullPointerException, CatalogSystemException ...).
//                                       `settings` overrides a configuration entry for that call;
//                                       `inject` forces a failure ({ fail: "sql" | "naming" | "flush"
//                                       | "io" | "tx-begin" | "forward" | ... }).
//   GET  /api/catalog/descriptors/{n}   deployment facts as JSON: web, catalog-bean, catalog-methods,
//                                       settings, mappings, sql-urls
//   GET  /api/catalog/descriptors/tld/{descriptor}/{tag}
//                                       a vendored tag descriptor: { name, description, bodyContent,
//                                       attributes: { <name>: { required, rtexprvalue } } };
//                                       descriptor is one of c, c_rt, fmt, fmt_rt, waf (the framework tags)
//   GET  /api/catalog/screens/{name}    { name, title, template, parts: string[] }, ?locale=
//   GET  /api/catalog/flow/{path}       the request mapping of a path: { screen, handler,
//                                       signInRequired }; never 401 for the catalog
//   POST /api/catalog/db/insert         { table, row } -> { accepted, error? }; a constraint violation
//                                       is accepted:false, never a 5xx
//   POST /api/catalog/db/update         { table, key, values } -> { accepted, error? }
//   POST /api/catalog/reset             empties the catalog tables, the page caches and the caller's session
//   POST /api/catalog/cache/clear       empties the page-fragment caches (sidebar, category, product)
//   GET  /api/catalog/descriptors/caches  { <cacheName>: { scope, duration } }, e.g. sidebar_en_US,
//                                       product_en_US, product_zh
//
// Browser pages: /catalog/{locale}/{screen} (locale en_US, ja_JP, zh_CN; screen main, category,
// product, item, search, error) with the legacy query parameters (category_id, product_id, item_id,
// keywords, start, count). /catalog/ is the application root; /catalog/welcome the welcome page;
// /catalog/waf/{page} the framework demo pages (actions, client-state, client-cache-link, input-tag,
// banner, body, home). A page's root element has data-testid="screen" and data-screen="<name>";
// its regions have data-testid title, banner, sidebar, body, mylist, advicebanner, footer.
// The caller's customer profile is set at POST /api/catalog/ops/session.profile
// ({ mylist, banner, favoriteCategory }), the session locale at session.locale.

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
  const r = await request.post(`/api/catalog/ops/${name}`, { data: args });
  expect(r.status(), `POST /api/catalog/ops/${name} is answered`).toBe(200);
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
  const r = await request.get(`/api/catalog/descriptors/${name}`);
  expect(r.status(), `GET /api/catalog/descriptors/${name} is answered`).toBe(200);
  return await r.json();
}

export type TagDescriptor = {
  name: string;
  description?: string;
  bodyContent?: string;
  attributes: Record<string, { required?: boolean; rtexprvalue?: boolean }>;
};

export async function tld(
  request: APIRequestContext,
  descriptor: "c" | "c_rt" | "fmt" | "fmt_rt" | "waf",
  tag: string,
): Promise<TagDescriptor> {
  const r = await request.get(`/api/catalog/descriptors/tld/${descriptor}/${tag}`);
  expect(r.status(), `tag ${descriptor}:${tag} is described`).toBe(200);
  return (await r.json()) as TagDescriptor;
}

/** Asserts an attribute's required / rtexprvalue flags (a flag left out is not checked). */
export function attr(
  d: TagDescriptor,
  name: string,
  flags: { required?: boolean; rtexprvalue?: boolean },
) {
  const a = d.attributes[name];
  expect(a, `attribute ${name} of ${d.name}`).toBeDefined();
  if (flags.required !== undefined) expect(a.required ?? false, `${name} required`).toBe(flags.required);
  if (flags.rtexprvalue !== undefined)
    expect(a.rtexprvalue ?? false, `${name} rtexprvalue`).toBe(flags.rtexprvalue);
}

export async function screen(
  request: APIRequestContext,
  name: string,
  locale = "en_US",
): Promise<{ name: string; title: string; template: string; parts: string[] }> {
  const r = await request.get(`/api/catalog/screens/${name}`, { params: { locale } });
  expect(r.status(), `screen ${name} (${locale}) resolves`).toBe(200);
  return await r.json();
}

export async function flow(
  request: APIRequestContext,
  path: string,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
): Promise<any> {
  const r = await request.get(`/api/catalog/flow/${path}`);
  expect(r.status(), `flow ${path} is answered`).toBe(200);
  return await r.json();
}

export async function insert(
  request: APIRequestContext,
  table: string,
  row: Record<string, unknown>,
): Promise<{ accepted: boolean; error?: string }> {
  const r = await request.post("/api/catalog/db/insert", { data: { table, row } });
  expect(r.status(), `insert into ${table} is answered, never a 5xx`).toBe(200);
  return await r.json();
}

export async function reset(request: APIRequestContext) {
  const r = await request.post("/api/catalog/reset");
  expect(r.status()).toBe(200);
}

export type Locale = "en_US" | "ja_JP" | "zh_CN";

/** Opens a storefront screen in a locale with legacy query parameters. */
export async function go(
  page: Page,
  locale: Locale,
  name: string,
  params: Record<string, string | number> = {},
) {
  const q = new URLSearchParams(Object.entries(params).map(([k, v]) => [k, String(v)])).toString();
  await page.goto(`/catalog/${locale}/${name}${q ? `?${q}` : ""}`);
}

export const screenOf = (page: Page) => page.getByTestId("screen");
export const region = (page: Page, name: string) => page.getByTestId(name);

/** A page of catalog results as the operations return it. */
export type PageResult<T = Record<string, unknown>> = {
  list: T[];
  start: number;
  hasNext: boolean;
  hasPrevious?: boolean;
  nextStart?: number;
  previousStart?: number;
  size?: number;
};

export async function profile(
  request: APIRequestContext,
  p: { mylist?: boolean; banner?: boolean; favoriteCategory?: string },
) {
  await res(request, "session.profile", p);
}

/** Transaction attributes that run an operation inside a transaction. */
export const TXSET = ["Required", "RequiresNew", "Mandatory"];

export async function update(
  request: APIRequestContext,
  table: string,
  key: Record<string, unknown>,
  values: Record<string, unknown>,
) {
  const r = await request.post("/api/catalog/db/update", { data: { table, key, values } });
  expect(r.status()).toBe(200);
  const b = (await r.json()) as { accepted: boolean; error?: string };
  expect(b.accepted, `update ${table}: ${b.error ?? ""}`).toBe(true);
}

export async function clearCaches(request: APIRequestContext) {
  const r = await request.post("/api/catalog/cache/clear");
  expect(r.status()).toBe(200);
}
