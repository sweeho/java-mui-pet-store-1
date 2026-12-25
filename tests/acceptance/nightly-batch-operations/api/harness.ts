import { expect, type APIRequestContext } from "@playwright/test";

// The batch operations interface these specs are written against. The design leaves open whether
// the jobs run inside the backend or as separate processes, so the specs reach every job through
// one HTTP surface of the backend, at /api/batch (the frontend proxies /api to it):
//
//   POST /api/batch/jobs/{JOB}/run        run one job now, in the given conditions, and report
//   POST /api/batch/jobs/{JOB}/end        the scheduler handles the end of a job (OK, NOTOK or COMPSTAT)
//   POST /api/batch/schedule/evaluate     which jobs the scheduler starts at a given time and conditions
//   POST /api/batch/mapping/{operation}   the mapping-file loader and URL mapping operations
//   POST /api/batch/support/{operation}   configuration, cutoff and SQL helpers
//
// Every body is JSON. A run takes `now` (local ISO time, in `timeZone`, default UTC), `env`
// (overrides such as PS_EXTRACT_DIR), `seed` (rows the job finds in the store database) and
// `inject` (a failure to force: { fail: "backup" | "export" | "query" | "purge" | "populate" }).

export interface Mail {
  urgency: string;
  to: string;
  subject: string;
  message: string;
}

export interface RunResult {
  exitCode: number;
  log: string[];
  stdout: string[];
  output: string[];
  files: Record<string, string>;
  paths: string[];
  folders: string[];
  deleted: Record<string, unknown[]>;
  committed: boolean;
  requests: string[];
  sql: string[];
  mails: Mail[];
}

export interface Order {
  poId: string;
  userId: string;
  poDate: number;
  locale: string;
  value: number;
  lineItems: number;
  status: string;
  hasContactInfo?: boolean;
  contactInfoId?: string;
}

export const NOW = "2026-03-15T01:30:00";
export const ms = (iso: string): number => Date.parse(`${iso}Z`);
export const HOUR = 3_600_000;
export const DAY = 24 * HOUR;
export const NOW_MS = ms(NOW);
export const MIDNIGHT_MS = ms("2026-03-15T00:00:00");

export function order(poId: string, poDate: number, extra: Partial<Order> = {}): Order {
  return {
    poId,
    userId: `user-${poId}`,
    poDate,
    locale: "en_US",
    value: 12.5,
    lineItems: 2,
    status: "COMPLETED",
    hasContactInfo: true,
    ...extra,
  };
}

export async function post<T = unknown>(
  request: APIRequestContext,
  path: string,
  body: Record<string, unknown> = {},
): Promise<T> {
  const res = await request.post(`/api/batch/${path}`, { data: body });
  expect(res.status(), `POST /api/batch/${path} is answered`).toBe(200);
  return (await res.json()) as T;
}

export function runJob(
  request: APIRequestContext,
  job: string,
  body: Record<string, unknown> = {},
): Promise<RunResult> {
  return post<RunResult>(request, `jobs/${job}/run`, { now: NOW, timeZone: "UTC", ...body });
}

export function endJob(
  request: APIRequestContext,
  job: string,
  body: Record<string, unknown>,
): Promise<{ mails: Mail[] }> {
  return post(request, `jobs/${job}/end`, body);
}

export interface Evaluation {
  started: string[];
  notStarted: string[];
  critical: string[];
  maxReruns: Record<string, number>;
  keepDays: Record<string, number>;
  conditionsAdded: string[];
  conditionsRemoved: string[];
  mails: Mail[];
}

export function evaluate(
  request: APIRequestContext,
  body: Record<string, unknown>,
): Promise<Evaluation> {
  return post(request, "schedule/evaluate", { timeZone: "UTC", ...body });
}

export const lineMatching = (lines: string[], re: RegExp): string | undefined =>
  lines.find((l) => re.test(l));

export interface MappingResult {
  result: any; // eslint-disable-line -- the operation's JSON result varies by operation
  stderr: string[];
  stdout: string[];
  error?: string;
}

export function mapping(
  request: APIRequestContext,
  operation: string,
  body: Record<string, unknown>,
): Promise<MappingResult> {
  return post<MappingResult>(request, `mapping/${operation}`, body);
}

export function support(
  request: APIRequestContext,
  operation: string,
  body: Record<string, unknown>,
): Promise<{ result: any; ok?: boolean; stdout: string[]; files: Record<string, string> }> {
  return post(request, `support/${operation}`, body);
}
