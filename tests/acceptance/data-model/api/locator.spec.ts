import { expect, test } from "@playwright/test";
import { run, res, failure } from "./harness";

// Written from the approved cases of data-model; each test cites its case above it.

test.describe("data-model: locator", () => {
  // case: SWHJ9-C-2292@v1
  test("[SWHJ9-C-2292] Shared locator created at start-up, failure logged", async ({ request }) => {
  expect(await res(request, "locator.getInstance", {})).toBeTruthy();
  const b = await run(request, "locator.getInstance", { inject: { fail: "startup" } });
  expect(b.result).toBeNull();
  expect(b.stderr?.length ?? 0).toBeGreaterThan(0);
  });

  // case: SWHJ9-C-2293@v1
  test("[SWHJ9-C-2293] Local home cached per name", async ({ request }) => {
  const a = await res(request, "locator.lookup", { kind: "localHome", name: "n" });
  const b = await res(request, "locator.lookup", { kind: "localHome", name: "n" });
  expect(a.cached).toBe(false);
  expect(b.cached).toBe(true);
  const f = await failure(request, "locator.lookup", { kind: "localHome", name: "missing", inject: { fail: "lookup" } });
  expect(f.errorType).toBe("ServiceLocatorException");
  });

  // case: SWHJ9-C-2294@v1
  test("[SWHJ9-C-2294] Queue connection factory cached", async ({ request }) => {
  const a = await res(request, "locator.lookup", { kind: "queueConnectionFactory", name: "n" });
  const b = await res(request, "locator.lookup", { kind: "queueConnectionFactory", name: "n" });
  expect(a.cached).toBe(false);
  expect(b.cached).toBe(true);
  const f = await failure(request, "locator.lookup", { kind: "queueConnectionFactory", name: "missing", inject: { fail: "lookup" } });
  expect(f.errorType).toBe("ServiceLocatorException");
  });

  // case: SWHJ9-C-2295@v1
  test("[SWHJ9-C-2295] Queue cached", async ({ request }) => {
  const a = await res(request, "locator.lookup", { kind: "queue", name: "n" });
  const b = await res(request, "locator.lookup", { kind: "queue", name: "n" });
  expect(a.cached).toBe(false);
  expect(b.cached).toBe(true);
  const f = await failure(request, "locator.lookup", { kind: "queue", name: "missing", inject: { fail: "lookup" } });
  expect(f.errorType).toBe("ServiceLocatorException");
  });

  // case: SWHJ9-C-2296@v1
  test("[SWHJ9-C-2296] Topic connection factory cached", async ({ request }) => {
  const a = await res(request, "locator.lookup", { kind: "topicConnectionFactory", name: "n" });
  const b = await res(request, "locator.lookup", { kind: "topicConnectionFactory", name: "n" });
  expect(a.cached).toBe(false);
  expect(b.cached).toBe(true);
  const f = await failure(request, "locator.lookup", { kind: "topicConnectionFactory", name: "missing", inject: { fail: "lookup" } });
  expect(f.errorType).toBe("ServiceLocatorException");
  });

  // case: SWHJ9-C-2297@v1
  test("[SWHJ9-C-2297] Topic cached", async ({ request }) => {
  const a = await res(request, "locator.lookup", { kind: "topic", name: "n" });
  const b = await res(request, "locator.lookup", { kind: "topic", name: "n" });
  expect(a.cached).toBe(false);
  expect(b.cached).toBe(true);
  const f = await failure(request, "locator.lookup", { kind: "topic", name: "missing", inject: { fail: "lookup" } });
  expect(f.errorType).toBe("ServiceLocatorException");
  });

  // case: SWHJ9-C-2298@v1
  test("[SWHJ9-C-2298] Data source cached", async ({ request }) => {
  const a = await res(request, "locator.lookup", { kind: "dataSource", name: "n" });
  const b = await res(request, "locator.lookup", { kind: "dataSource", name: "n" });
  expect(a.cached).toBe(false);
  expect(b.cached).toBe(true);
  const f = await failure(request, "locator.lookup", { kind: "dataSource", name: "missing", inject: { fail: "lookup" } });
  expect(f.errorType).toBe("ServiceLocatorException");
  });

  // case: SWHJ9-C-2299@v1
  test("[SWHJ9-C-2299] URL env entry fresh each time", async ({ request }) => {
  const a = await res(request, "locator.lookup", { kind: "url", name: "n" });
  const b = await res(request, "locator.lookup", { kind: "url", name: "n" });
  expect(a.cached).toBe(false);
  expect(b.cached).toBe(false);
  expect((await failure(request, "locator.lookup", { kind: "url", name: "n", inject: { fail: "lookup" } })).errorType).toBe("ServiceLocatorException");
  });

  // case: SWHJ9-C-2300@v1
  test("[SWHJ9-C-2300] String env entry fresh each time", async ({ request }) => {
  const a = await res(request, "locator.lookup", { kind: "string", name: "n" });
  const b = await res(request, "locator.lookup", { kind: "string", name: "n" });
  expect(a.cached).toBe(false);
  expect(b.cached).toBe(false);
  expect((await failure(request, "locator.lookup", { kind: "string", name: "n", inject: { fail: "lookup" } })).errorType).toBe("ServiceLocatorException");
  });
});
