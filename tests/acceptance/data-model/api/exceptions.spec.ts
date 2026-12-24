import { expect, test } from "@playwright/test";
import { res, expectOp } from "./harness";

// Written from the approved cases of data-model; each test cites its case above it.

test.describe("data-model: exceptions", () => {
  // case: SWHJ9-C-2199@v1
  test("[SWHJ9-C-2199] Locator error with message and cause", async ({ request }) => {
  await expectOp(request, "serviceLocatorException.create", {"message":"m","cause":"c"}, {"message":"m","cause":"c"});
  });

  // case: SWHJ9-C-2200@v1
  test("[SWHJ9-C-2200] Locator error with message only", async ({ request }) => {
  await expectOp(request, "serviceLocatorException.create", {"message":"m"}, {"cause":null});
  });

  // case: SWHJ9-C-2201@v1
  test("[SWHJ9-C-2201] Locator error with cause only", async ({ request }) => {
  await expectOp(request, "serviceLocatorException.create", {"cause":"c"}, {"message":null});
  });

  // case: SWHJ9-C-2202@v1
  test("[SWHJ9-C-2202] Locator error root cause", async ({ request }) => {
  expect(await res(request, "serviceLocatorException.rootCause", { nested: ["a", "b", "c"] })).toBe("c");
  expect(await res(request, "serviceLocatorException.rootCause", {})).toBe("self");
  });

  // case: SWHJ9-C-2203@v1
  test("[SWHJ9-C-2203] Locator error text from cause", async ({ request }) => {
  expect(await res(request, "serviceLocatorException.getMessage", { cause: "inner" })).toBe("inner");
  const none = await res(request, "serviceLocatorException.getMessage", {});
  expect(none, "without a cause the default text is returned").toBeTruthy();
  expect(none).not.toBe("inner");
  });
});
