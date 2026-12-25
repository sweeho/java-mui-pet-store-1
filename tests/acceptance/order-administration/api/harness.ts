import { existsSync, readFileSync } from "node:fs";
import { expect, request as pwRequest, test, type APIRequestContext } from "@playwright/test";

// The order-administration interface these specs are written against. The legacy admin is a Swing
// client, an XML request endpoint and EJB descriptors; the rebuilt application exposes them
// through one HTTP surface of the backend (the frontend proxies /api to it):
//
//   GET|POST /api/admin/request-processor   AdminRequestProcessor: GET forwards to the index page,
//                                           POST form field currentScreen = logout | manageorders
//   POST     /api/admin/appl-request        ApplRequestProcessor: the rich-client XML endpoint
//   GET      /api/admin/descriptors/{name}  deployment facts (web.xml, ejb refs, jndi, tx) as JSON
//   POST     /api/admin/ops/{operation}     one client, model, facade or protocol operation: JSON
//                                           arguments in, JSON `{ result: ... }` out (200)
//
// Browser specs use the admin pages: /admin (landing) and /admin/client (the client window).
export const XML_HEADER = '<?xml version="1.0" encoding="ISO-8859-1" standalone="yes"?>';
export const REPLY_HEADER = '<?xml version="1.0" standalone="yes"?>';

export interface Order {
  id: number | string;
  userId: string;
  date: string; // MM/dd/yyyy
  amount: number;
  status: "PENDING" | "APPROVED" | "DENIED" | "COMPLETED";
}

export async function op<T = any>( // eslint-disable-line @typescript-eslint/no-explicit-any
  request: APIRequestContext,
  name: string,
  args: Record<string, unknown> = {},
): Promise<{ result: T } & Record<string, any>> {
  // eslint-disable-line @typescript-eslint/no-explicit-any
  const res = await request.post(`/api/admin/ops/${name}`, { data: args });
  expect(res.status(), `POST /api/admin/ops/${name} is answered`).toBe(200);
  return await res.json();
}

export async function descriptor(request: APIRequestContext, name: string) {
  const res = await request.get(`/api/admin/descriptors/${name}`);
  expect(res.status(), `GET /api/admin/descriptors/${name} is answered`).toBe(200);
  return await res.json();
}

export const wrap = (body: string): string => `${XML_HEADER}<Request>\n${body}</Request>\n`;

/** Starts an administrator session (the JNLP launch creates one) on this request context. */
export async function startSession(request: APIRequestContext): Promise<string> {
  const res = await request.post("/api/admin/request-processor", {
    form: { currentScreen: "manageorders" },
  });
  expect(res.status()).toBe(200);
  return await res.text();
}

export async function appl(
  request: APIRequestContext,
  body: string,
  method: "POST" | "GET" = "POST",
) {
  const url = "/api/admin/appl-request";
  const res =
    method === "POST"
      ? await request.post(url, {
          data: wrap(body),
          headers: { "content-type": "application/x-www-form-urlencoded" },
        })
      : await request.get(url, { params: { request: wrap(body) } });
  return { status: res.status(), text: await res.text(), headers: res.headers() };
}

/** A request context with no cookies, so no session. */
export async function fresh(): Promise<APIRequestContext> {
  return pwRequest.newContext({ baseURL: test.info().project.use.baseURL });
}

export const seed = (request: APIRequestContext, orders: Order[]) =>
  op(request, "seed-orders", { orders });
export const o = (id: number, status: Order["status"], extra: Partial<Order> = {}): Order => ({
  id,
  userId: `u${id}`,
  date: "01/15/2002",
  amount: 10 * id,
  status,
  ...extra,
});

/** The backend's console log, for a spec that checks a log line. */
export const backendLog = (): string =>
  process.env.ACCEPTANCE_BACKEND_LOG && existsSync(process.env.ACCEPTANCE_BACKEND_LOG)
    ? readFileSync(process.env.ACCEPTANCE_BACKEND_LOG, "utf8")
    : "";
