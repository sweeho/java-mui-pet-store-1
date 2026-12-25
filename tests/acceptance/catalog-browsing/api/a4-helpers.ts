import { expect, type APIRequestContext } from "@playwright/test";
import { run } from "./harness";

// Page-rendering operation used by the a4-* specs (framework actions of a page):
//   POST /api/catalog/ops/page.render { nodes, bundles?, params? }
//     nodes   : a page as a list; a string is page text, otherwise { action, attrs, body } where body
//               is a list of nodes. Attribute values written "${name}" are computed at render time
//               from the page variable `name`. Actions: set, remove, url, param, when, requestEncoding,
//               setLocale, timeZone, setTimeZone, formatDate, formatNumber, parseNumber, bundle,
//               setBundle, message, out ({ var, scope } or { param } prints a value).
//     bundles : { <basename>: { <key>: text } } the resource bundles that exist ("{0}" is a parameter place)
//     params  : request parameters, read with out { param }
//   -> { result?: { output: string, vars: { page|request|session|application: {name: value} }, locale?: string },
//        error?, errorType? }. A page that is refused (invalid use of an action) answers error.
export type Node = string | { action: string; attrs: Record<string, unknown>; body: Node[] };
export const n = (action: string, attrs: Record<string, unknown> = {}, body: Node[] = []): Node => ({ action, attrs, body });

type Extra = { bundles?: Record<string, Record<string, string>>; params?: Record<string, string> };

export async function ok(request: APIRequestContext, nodes: Node[], extra: Extra = {}) {
  const b = await run(request, "page.render", { nodes, ...extra });
  expect(b.error, "page is not refused").toBeUndefined();
  expect(b.result, "page is rendered").toBeDefined();
  return b.result as { output: string; vars: Record<string, Record<string, unknown>>; locale?: string };
}

export async function refused(request: APIRequestContext, nodes: Node[], extra: Extra = {}) {
  const b = await run(request, "page.render", { nodes, ...extra });
  expect(b.error ?? b.errorType, "page is refused").toBeTruthy();
}

export const BUNDLES = { app: { greeting: "Hello", hi: "Hi {0}" } };
export const time0 = (extra: Record<string, unknown> = {}) => n("formatDate", { value: 0, type: "time", pattern: "HH:mm", ...extra });
export const yen = /[¥￥]/;
