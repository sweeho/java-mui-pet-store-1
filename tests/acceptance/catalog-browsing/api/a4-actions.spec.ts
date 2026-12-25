import { expect, test } from "@playwright/test";
import { n, ok, refused } from "./a4-helpers";

// Written from the approved cases SWHJ9-C-3169..3198 (variable, URL, condition and encoding actions
// of a page). Operation shape: see a4-helpers.ts (page.render).

const setv = (name: string, value: unknown, scope?: string) => n("set", { var: name, value, ...(scope ? { scope } : {}) });

test.describe("catalog-browsing: remove, set, url, when, encoding actions", () => {
  // case: SWHJ9-C-3169@v1
  test("[SWHJ9-C-3169] removing cart from the session scope leaves the request scope copy", async ({ request }) => {
    const r = await ok(request, [setv("cart", "s", "session"), setv("cart", "r", "request"), n("remove", { var: "cart", scope: "session" })]);
    expect(r.vars.session?.cart).toBeUndefined();
    expect(r.vars.request.cart).toBe("r");
  });

  // case: SWHJ9-C-3170@v1
  test("[SWHJ9-C-3170] a removal without variable name is refused", async ({ request }) => {
    await ok(request, [setv("cart", "s", "session")]);
    await refused(request, [n("remove", {})]);
    const after = await ok(request, [n("out", { var: "cart", scope: "session" })]);
    expect(after.output).toContain("s");
  });

  // case: SWHJ9-C-3171@v1
  test("[SWHJ9-C-3171] removal naming the session scope is accepted and the variable is gone", async ({ request }) => {
    const r = await ok(request, [setv("cart", "s", "session"), n("remove", { var: "cart", scope: "session" })]);
    expect(r.vars.session?.cart).toBeUndefined();
  });

  // case: SWHJ9-C-3172@v1
  test("[SWHJ9-C-3172] removal naming no scope is not refused", async ({ request }) => {
    await ok(request, [n("remove", { var: "cart" })]);
  });

  // case: SWHJ9-C-3173@v1
  test("[SWHJ9-C-3173] a result stored in the request scope is read back as 5", async ({ request }) => {
    const r = await ok(request, [setv("num", 5, "request"), n("out", { var: "num", scope: "request" })]);
    expect(r.output).toContain("5");
    expect(r.vars.request.num).toBe(5);
  });

  // case: SWHJ9-C-3174@v1
  test("[SWHJ9-C-3174] set without variable name is not refused", async ({ request }) => {
    await ok(request, [n("set", { value: "x", scope: "request" })]);
  });

  // case: SWHJ9-C-3175@v1
  test("[SWHJ9-C-3175] set without value is not refused", async ({ request }) => {
    await ok(request, [n("set", { var: "a", scope: "request" })]);
  });

  // case: SWHJ9-C-3176@v1
  test("[SWHJ9-C-3176] set without target is not refused", async ({ request }) => {
    await ok(request, [n("set", { var: "a", value: "x", scope: "request" })]);
  });

  // case: SWHJ9-C-3177@v1
  test("[SWHJ9-C-3177] set without property is not refused", async ({ request }) => {
    await ok(request, [n("set", { var: "a", value: "x", target: "t" })]);
  });

  // case: SWHJ9-C-3178@v1
  test("[SWHJ9-C-3178] set without scope is not refused", async ({ request }) => {
    await ok(request, [n("set", { var: "a", value: "x" })]);
  });

  // case: SWHJ9-C-3179@v1
  test("[SWHJ9-C-3179] a URL with parameter color=red ends with a query string holding color=red", async ({ request }) => {
    const r = await ok(request, [n("url", { value: "/page" }, [n("param", { name: "color", value: "red" })])]);
    expect(r.output).toMatch(/\?.*color=red$/);
  });

  // case: SWHJ9-C-3180@v1
  test("[SWHJ9-C-3180] a URL without parameters has no query string", async ({ request }) => {
    const r = await ok(request, [n("url", { value: "/page" })]);
    expect(r.output).toContain("/page");
    expect(r.output).not.toContain("?");
  });

  // case: SWHJ9-C-3181@v1
  test("[SWHJ9-C-3181] create-URL without variable name is not refused", async ({ request }) => {
    await ok(request, [n("url", { value: "/p", scope: "request" })]);
  });

  // case: SWHJ9-C-3182@v1
  test("[SWHJ9-C-3182] create-URL without scope is not refused", async ({ request }) => {
    await ok(request, [n("url", { var: "u", value: "/p" })]);
  });

  // case: SWHJ9-C-3183@v1
  test("[SWHJ9-C-3183] create-URL without value is not refused", async ({ request }) => {
    await ok(request, [n("url", { var: "u" })]);
  });

  // case: SWHJ9-C-3184@v1
  test("[SWHJ9-C-3184] create-URL without context is not refused", async ({ request }) => {
    await ok(request, [n("url", { value: "/p" })]);
  });

  // case: SWHJ9-C-3185@v1
  test("[SWHJ9-C-3185] a branch whose computed condition is true shows its content", async ({ request }) => {
    const r = await ok(request, [setv("flag", true), n("when", { test: "${flag}" }, ["BRANCH"])]);
    expect(r.output).toContain("BRANCH");
  });

  // case: SWHJ9-C-3186@v1
  test("[SWHJ9-C-3186] a branch without condition is refused", async ({ request }) => {
    await refused(request, [n("when", {}, ["BRANCH"])]);
  });

  // case: SWHJ9-C-3187@v1
  test("[SWHJ9-C-3187] a result stored in the session scope is read as 7 by a later page of the session", async ({ request }) => {
    await ok(request, [setv("num", 7, "session")]);
    const r = await ok(request, [n("out", { var: "num", scope: "session" })]);
    expect(r.output).toContain("7");
  });

  // case: SWHJ9-C-3188@v1
  test("[SWHJ9-C-3188] set with only a value is not refused", async ({ request }) => {
    await ok(request, [n("set", { value: "x" })]);
  });

  // case: SWHJ9-C-3189@v1
  test("[SWHJ9-C-3189] set with all five inputs is not refused", async ({ request }) => {
    await ok(request, [n("set", { var: "a", value: "x", target: "t", property: "p", scope: "request" })]);
  });

  // case: SWHJ9-C-3190@v1
  test("[SWHJ9-C-3190] a URL with color=red and no variable appears in the page", async ({ request }) => {
    const r = await ok(request, [n("url", { value: "/page" }, [n("param", { name: "color", value: "red" })])]);
    expect(r.output).toMatch(/\/page\?.*color=red/);
  });

  // case: SWHJ9-C-3191@v1
  test("[SWHJ9-C-3191] a URL kept under a name is read later and not printed at the build point", async ({ request }) => {
    const r = await ok(request, [
      "A",
      n("url", { var: "u", scope: "request", value: "/page" }, [n("param", { name: "color", value: "red" })]),
      "B",
      n("out", { var: "u", scope: "request" }),
    ]);
    expect(r.output.startsWith("AB")).toBe(true);
    expect(r.output).toMatch(/\/page\?.*color=red/);
  });

  // case: SWHJ9-C-3192@v1
  test("[SWHJ9-C-3192] create-URL omitting variable, scope, value and context is not refused", async ({ request }) => {
    await ok(request, [n("url", {})]);
  });

  // case: SWHJ9-C-3193@v1
  test("[SWHJ9-C-3193] a true condition includes the branch content", async ({ request }) => {
    const r = await ok(request, [n("when", { test: true }, ["IN"])]);
    expect(r.output).toContain("IN");
  });

  // case: SWHJ9-C-3194@v1
  test("[SWHJ9-C-3194] a false condition leaves the branch content out", async ({ request }) => {
    const r = await ok(request, ["BEFORE", n("when", { test: false }, ["IN"])]);
    expect(r.output).toContain("BEFORE");
    expect(r.output).not.toContain("IN");
  });

  // case: SWHJ9-C-3195@v1
  test("[SWHJ9-C-3195] a conditional branch with no condition is refused", async ({ request }) => {
    await refused(request, [n("when", {}, ["IN"])]);
  });

  // case: SWHJ9-C-3196@v1
  test("[SWHJ9-C-3196] with request encoding UTF-8 non-ASCII text is read unchanged", async ({ request }) => {
    const r = await ok(request, [n("requestEncoding", { value: "UTF-8" }), n("out", { param: "q" })], { params: { q: "犬の名前" } });
    expect(r.output).toContain("犬の名前");
  });

  // case: SWHJ9-C-3197@v1
  test("[SWHJ9-C-3197] set-request-encoding without value is not refused", async ({ request }) => {
    await ok(request, [n("requestEncoding", {})]);
  });
});
