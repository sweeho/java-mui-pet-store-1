import { expect, test } from "@playwright/test";
import { failure, res } from "./harness";

// Written from the approved cases of shopping-cart; each test cites its case above it.
// `cart.run` takes { locale?, steps: [{ op: "add"|"delete"|"update"|"empty", itemId?, quantity? }] }
// and answers { items: {itemId: quantity}, count, locale, subtotal }.

const cart = (steps: Array<Record<string, unknown>>, extra: Record<string, unknown> = {}) => ({ steps, ...extra });

test.describe("shopping-cart: cart state", () => {
  // case: SWHJ9-C-0678@v1
  test("[SWHJ9-C-0678] a newly created cart has no items", async ({ request }) => {
    const c = await res(request, "cart.run", cart([]));
    expect(c.items).toEqual({});
    expect(c.count).toBe(0);
  });

  // case: SWHJ9-C-0679@v1
  test("[SWHJ9-C-0679] a cart uses Locale.US until a locale is set, then the set locale", async ({ request }) => {
    expect((await res(request, "cart.run", cart([]))).locale).toBe("en_US");
    expect((await res(request, "cart.run", cart([{ op: "setLocale", locale: "ja_JP" }]))).locale).toBe("ja_JP");
  });

  // case: SWHJ9-C-0680@v1
  test("[SWHJ9-C-0680] adding an item without a quantity sets its quantity to 1, replacing an existing one", async ({ request }) => {
    const c = await res(request, "cart.run", cart([{ op: "add", itemId: "A", quantity: 5 }, { op: "add", itemId: "A" }]));
    expect(c.items).toEqual({ A: 1 });
  });

  // case: SWHJ9-C-0681@v1
  test("[SWHJ9-C-0681] adding with a quantity replaces the existing quantity and is not validated", async ({ request }) => {
    const c = await res(request, "cart.run", cart([{ op: "add", itemId: "A", quantity: 2 }, { op: "add", itemId: "A", quantity: 3 }]));
    expect(c.items).toEqual({ A: 3 });
    const n = await res(request, "cart.run", cart([{ op: "add", itemId: "A", quantity: -1 }]));
    expect(n.items).toEqual({ A: -1 });
  });

  // case: SWHJ9-C-0682@v1
  test("[SWHJ9-C-0682] deleting an item removes it from the cart", async ({ request }) => {
    const c = await res(request, "cart.run", cart([{ op: "add", itemId: "A" }, { op: "delete", itemId: "A" }]));
    expect(c.items).toEqual({});
  });

  // case: SWHJ9-C-0683@v1
  test("[SWHJ9-C-0683] updating a quantity sets it above 0 and removes the item at 0 or less", async ({ request }) => {
    const up = await res(request, "cart.run", cart([{ op: "add", itemId: "A" }, { op: "update", itemId: "A", quantity: 4 }]));
    expect(up.items).toEqual({ A: 4 });
    const zero = await res(request, "cart.run", cart([{ op: "add", itemId: "A" }, { op: "update", itemId: "A", quantity: 0 }]));
    expect(zero.items).toEqual({});
    const neg = await res(request, "cart.run", cart([{ op: "add", itemId: "A" }, { op: "add", itemId: "B" }, { op: "update", itemId: "B", quantity: -2 }]));
    expect(neg.items).toEqual({ A: 1 });
  });

  // case: SWHJ9-C-0684@v1
  test("[SWHJ9-C-0684] the cart count is the number of distinct items, not the total quantity", async ({ request }) => {
    const c = await res(request, "cart.run", cart([{ op: "add", itemId: "A", quantity: 3 }, { op: "add", itemId: "B", quantity: 2 }]));
    expect(c.count).toBe(2);
  });

  // case: SWHJ9-C-0685@v1
  test("[SWHJ9-C-0685] emptying the cart removes all items", async ({ request }) => {
    const c = await res(request, "cart.run", cart([{ op: "add", itemId: "A" }, { op: "add", itemId: "B" }, { op: "empty" }]));
    expect(c.items).toEqual({});
    expect(c.count).toBe(0);
  });

  // case: SWHJ9-C-0691@v1
  test("[SWHJ9-C-0691] cart items are built from catalog lookups in the cart locale; failed lookups are skipped", async ({ request }) => {
    const c = await res(request, "cart.items", cart([{ op: "setLocale", locale: "ja_JP" }, { op: "add", itemId: "EST-1", quantity: 2 }, { op: "add", itemId: "EST-2", quantity: 3 }]));
    expect(c.lookupLocale).toBe("ja_JP");
    expect(c.items).toHaveLength(2);
    const byId = Object.fromEntries(c.items.map((i: { itemId: string }) => [i.itemId, i]));
    for (const [id, qty] of [["EST-1", 2], ["EST-2", 3]] as const) {
      const i = byId[id];
      expect(i.quantity).toBe(qty);
      for (const k of ["productId", "category", "name", "attribute", "unitCost"]) expect(i[k], `${id}.${k}`).toBeDefined();
    }
    const skipped = await run2(request, cart([{ op: "add", itemId: "EST-1" }, { op: "add", itemId: "EST-2" }]), "catalog");
    expect(skipped.result.items).toHaveLength(1);
    expect(skipped.stdout.join("\n")).toContain("ShoppingCartEJB caught: ");
  });

  // case: SWHJ9-C-0692@v1
  test("[SWHJ9-C-0692] the subtotal is the unrounded sum of unit cost times quantity from 0.0, as a Double", async ({ request }) => {
    const c = await res(request, "cart.subtotal", {
      steps: [{ op: "add", itemId: "A", quantity: 2 }, { op: "add", itemId: "B", quantity: 3 }],
      catalog: { A: { unitCost: 1.1 }, B: { unitCost: 2.2 } },
    });
    expect(c.subtotal).toBeCloseTo(1.1 * 2 + 2.2 * 3, 12);
    expect(c.subtotal).toBe(1.1 * 2 + 2.2 * 3);
    expect(c.type).toBe("Double");
    const empty = await res(request, "cart.subtotal", { steps: [], catalog: {} });
    expect(empty.subtotal).toBe(0);
  });
});

async function run2(request: import("@playwright/test").APIRequestContext, args: Record<string, unknown>, fail: string) {
  const r = await request.post("/api/cart/ops/cart.items", { data: { ...args, inject: { fail } } });
  expect(r.status()).toBe(200);
  return (await r.json()) as { result: { items: unknown[] }; stdout: string[] };
}

test.describe("shopping-cart: cart facade", () => {
  // case: SWHJ9-C-0686@v1
  test("[SWHJ9-C-0686] the facade creates the cart once, caches it, and reports create and lookup failures", async ({ request }) => {
    const r = await res(request, "facade.getCart", { times: 2 });
    expect(r.created).toBe(1);
    expect(r.sameInstance).toBe(true);
    const c = await failure(request, "facade.getCart", { inject: { fail: "create" } });
    expect(c.error).toMatch(/^ShoppingClientFacade: failed to create cart: caught .+/);
    const l = await failure(request, "facade.getCart", { inject: { fail: "lookup" } });
    expect(l.error).toMatch(/^ShoppingClientFacade: failed to look up name of cart: caught .+/);
  });

  // case: SWHJ9-C-0677@v1
  test("[SWHJ9-C-0677] the session controller returns the cart from the facade and propagates an exception unchanged", async ({ request }) => {
    const ok = await res(request, "webController.getCart", {});
    expect(ok.fromFacade).toBe(true);
    const f = await failure(request, "webController.getCart", { inject: { fail: "create" } });
    expect(f.errorType).toBeTruthy();
    expect(f.error).toMatch(/ShoppingClientFacade: failed to create cart: caught /);
  });
});
