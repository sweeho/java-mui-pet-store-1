import { readFileSync } from "node:fs";
import { expect } from "@playwright/test";
import { ORDER, approvalXml, invoiceXml, res, type Body } from "./harness";

export type Req = Parameters<typeof res>[0];

export const ORDER2 = { id: "43", email: "second@example.invalid", locale: "en_US" };
export const JA = { id: "1001", email: "a@b.com", locale: "ja_JP" };
export const US = { id: "1001", email: "a@b.com", locale: "en_US" };

// Raw call: the failure, when there is one, is in the body, never in the HTTP status.
export async function call(request: Req, name: string, args: Record<string, unknown> = {}): Promise<Body> {
  const r = await request.post(`/api/notifications/ops/${name}`, { data: args });
  expect(r.status(), `${name} is answered`).toBe(200);
  return (await r.json()) as Body;
}

export function backendLog(): string {
  const f = process.env.ACCEPTANCE_BACKEND_LOG;
  expect(f, "ACCEPTANCE_BACKEND_LOG names the backend log").toBeTruthy();
  return readFileSync(f as string, "utf8");
}

export const deliver = (request: Req, destination: string, message: unknown, extra: Record<string, unknown> = {}) =>
  call(request, "deliver", { destination, message, ...extra });

export const invoiceOn = (r: Req, orderId = "42", extra: Record<string, unknown> = {}) =>
  call(r, "invoiceMail.onMessage", { message: invoiceXml(orderId), orders: [ORDER, ORDER2], settings: { sendConfirmationMail: true }, ...extra });
export const approvalOn = (r: Req, orders = [{ id: "42", status: "APPROVED" }], extra: Record<string, unknown> = {}) =>
  call(r, "orderApprovalMail.onMessage", {
    message: approvalXml(orders),
    orders: [ORDER, ORDER2],
    settings: { sendApprovalMail: true, validateOrderApproval: true },
    ...extra,
  });
export const completedOn = (r: Req, id = "42", extra: Record<string, unknown> = {}) =>
  call(r, "completedOrderMail.onMessage", { message: id, orders: [ORDER, ORDER2], settings: { sendCompletedOrderMail: true }, ...extra });
