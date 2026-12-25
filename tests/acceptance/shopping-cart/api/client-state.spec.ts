import { expect, test } from "@playwright/test";
import { res, run } from "./harness";

// Client-supplied state, written from the approved cases of shopping-cart.
// `state.process` takes { referrer?: string, cacheId?: string, params?: object,
//   items?: [{ name, kind: "allowed"|"unknown", value, integrity: "valid"|"invalid", readable?: boolean }] }
// and answers { accepted: {name: value}, screen: string | null, response: string }; rejections are
// written to the application's log (stdout/stderr of the answer).

const logged = (b: { stdout?: string[]; stderr?: string[] }) => [...(b.stdout ?? []), ...(b.stderr ?? [])].join("\n");
const item = (name: string, value: string, extra: Record<string, unknown> = {}) => ({ name, kind: "allowed", value, integrity: "valid", ...extra });

test.describe("shopping-cart: client-supplied state", () => {
  // case: SWHJ9-C-3605@v1
  test("[SWHJ9-C-3605] an allowed item with valid protection is made available and the referring screen returned", async ({ request }) => {
    const r = await res(request, "state.process", { cacheId: "c1", referrer: "cart", items: [item("n", "v")] });
    expect(r.accepted).toEqual({ n: "v" });
    expect(r.screen).toBe("cart");
  });

  // case: SWHJ9-C-3606@v1
  test("[SWHJ9-C-3606] an unknown kind or invalid protection is not made available and the screen is still returned", async ({ request }) => {
    const r = await res(request, "state.process", {
      cacheId: "c1",
      referrer: "cart",
      items: [item("a", "x", { kind: "unknown" }), item("b", "y", { integrity: "invalid" })],
    });
    expect(r.accepted).toEqual({});
    expect(r.screen).toBe("cart");
  });

  // case: SWHJ9-C-3607@v1
  test("[SWHJ9-C-3607] a request without a cache identifier causes no error and accepts no item", async ({ request }) => {
    const body = await run(request, "state.process", { params: { other: "1" } });
    expect(body.error).toBeUndefined();
    expect(body.result.accepted).toEqual({});
  });

  // case: SWHJ9-C-3608@v1
  test("[SWHJ9-C-3608] a request without a referring screen returns no screen and causes no error", async ({ request }) => {
    const body = await run(request, "state.process", { cacheId: "c1", items: [item("n", "v")] });
    expect(body.error).toBeUndefined();
    expect(body.result.screen ?? null).toBeNull();
  });
});

test.describe("shopping-cart: rejected client state", () => {
  // case: SWHJ9-C-3609@v1
  test("[SWHJ9-C-3609] an unreadable item is logged and not accepted while the valid one is accepted", async ({ request }) => {
    const body = await run(request, "state.process", {
      cacheId: "c1",
      referrer: "cart",
      items: [item("bad", "x", { readable: false }), item("good", "y")],
    });
    expect(body.error).toBeUndefined();
    expect(logged(body).length).toBeGreaterThan(0);
    expect(body.result.accepted).toEqual({ good: "y" });
    expect(body.result.screen).toBe("cart");
  });

  // case: SWHJ9-C-3610@v1
  test("[SWHJ9-C-3610] a rejected item shows the user no technical error details", async ({ request }) => {
    const body = await run(request, "state.process", { cacheId: "c1", referrer: "cart", items: [item("bad", "x", { integrity: "invalid" })] });
    expect(body.error).toBeUndefined();
    expect(String(body.result.response)).not.toMatch(/exception|stack ?trace|\bat [\w.$]+\(/i);
  });

  // case: SWHJ9-C-3611@v1
  test("[SWHJ9-C-3611] of two valid items with the same name the later one is made available", async ({ request }) => {
    const r = await res(request, "state.process", { cacheId: "c1", referrer: "cart", items: [item("n", "first"), item("n", "second")] });
    expect(r.accepted).toEqual({ n: "second" });
  });
});
