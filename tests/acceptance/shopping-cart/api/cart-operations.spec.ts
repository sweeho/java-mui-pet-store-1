import { expect, test } from "@playwright/test";
import { failure, res, run } from "./harness";

// Cart operations, written from the approved cases of shopping-cart. Operations are POSTed to
// /api/cart/ops/{name} as described in harness.ts. This file uses, besides `cart.run`:
//   cart.run       also takes { session?: true, callerRoles?: string[], inject? }: `session` runs the
//                  steps on the caller's session cart (same cookie) instead of a fresh cart; a
//                  `midway` injected failure is raised after the first step; answer { items, count, subtotal }
//   cart.subtotal  { items?: [{ itemId, quantity, unitCost }], session?, unitCosts?, callerRoles? } -> { subtotal }
//   cart.items     { steps?, catalog?: [{ itemId, productId, category, name, attribute, listCost }],
//                    inject?: { fail: "catalog", itemId } } -> { items: [...], totalCost }
//   cartItems.total { items: [{ quantity, unitCost }] } -> { items: [...], totalCost }
//   facade.getCart { times?, seed?, inject?: { fail: "create"|"lookup"|"cart", message? } }
//                  -> { items, sameInstance, created }
//   session.cart   the caller's session cart: { items: {itemId: quantity} }

const cart = (steps: Array<Record<string, unknown>>, extra: Record<string, unknown> = {}) => ({ steps, ...extra });
const add = (itemId: string, quantity?: number) => ({ op: "add", itemId, quantity });

test.describe("shopping-cart: open to every caller", () => {
  // case: SWHJ9-C-3599@v1
  test("[SWHJ9-C-3599] a caller without a role adds an item with no authorization refusal", async ({ request }) => {
    const body = await run(request, "cart.run", cart([add("A")], { callerRoles: [] }));
    expect(body.error).toBeUndefined();
    expect(body.result.items).toEqual({ A: 1 });
  });

  // case: SWHJ9-C-3600@v1
  test("[SWHJ9-C-3600] a caller with a role reads the subtotal", async ({ request }) => {
    const r = await res(request, "cart.subtotal", { callerRoles: ["Customer"], items: [{ itemId: "A", quantity: 2, unitCost: 2.5 }] });
    expect(r.subtotal).toBe(5);
  });
});

test.describe("shopping-cart: every operation is one transaction", () => {
  const prior = [add("A", 2), add("B", 1)];
  const costs = { A: 2.5, B: 1.25 };

  // case: SWHJ9-C-3601@v1
  test("[SWHJ9-C-3601] a change that fails part-way leaves the cart exactly as it was", async ({ request }) => {
    await res(request, "cart.run", cart(prior, { session: true }));
    await failure(request, "cart.run", cart([add("C", 3), { op: "delete", itemId: "A" }], { session: true, inject: { fail: "midway" } }));
    const after = await res(request, "session.cart");
    expect(after.items).toEqual({ A: 2, B: 1 });
  });

  // case: SWHJ9-C-3602@v1
  test("[SWHJ9-C-3602] a subtotal read reflects only fully completed changes", async ({ request }) => {
    await res(request, "cart.run", cart(prior, { session: true }));
    const before = await res(request, "cart.subtotal", { session: true, unitCosts: costs });
    expect(before.subtotal).toBe(6.25);
    await failure(request, "cart.run", cart([add("C", 4), { op: "delete", itemId: "A" }], { session: true, inject: { fail: "midway" } }));
    const after = await res(request, "cart.subtotal", { session: true, unitCosts: { ...costs, C: 100 } });
    expect(after.subtotal).toBe(6.25);
  });
});

test.describe("shopping-cart: cart total cost", () => {
  // case: SWHJ9-C-3603@v1
  test("[SWHJ9-C-3603] the total of items with totals 2.5 and 1.25 is 3.75", async ({ request }) => {
    const r = await res(request, "cartItems.total", { items: [{ quantity: 1, unitCost: 2.5 }, { quantity: 5, unitCost: 0.25 }] });
    expect(r.totalCost).toBe(3.75);
  });

  // case: SWHJ9-C-3604@v1
  test("[SWHJ9-C-3604] an empty cart has total 0 and an empty item list without failing", async ({ request }) => {
    const body = await run(request, "cartItems.total", { items: [] });
    expect(body.error).toBeUndefined();
    expect(body.result.totalCost).toBe(0);
    expect(body.result.items).toEqual([]);
  });
});

test.describe("shopping-cart: a cart per customer", () => {
  // case: SWHJ9-C-3667@v1
  test("[SWHJ9-C-3667] two customers each see only their own item", async ({ playwright, baseURL }) => {
    const a = await playwright.request.newContext({ baseURL });
    const b = await playwright.request.newContext({ baseURL });
    try {
      await res(a, "cart.run", cart([add("A")], { session: true }));
      await res(b, "cart.run", cart([add("B")], { session: true }));
      expect((await res(a, "session.cart")).items).toEqual({ A: 1 });
      expect((await res(b, "session.cart")).items).toEqual({ B: 1 });
    } finally {
      await a.dispose();
      await b.dispose();
    }
  });

  // case: SWHJ9-C-3668@v1
  test("[SWHJ9-C-3668] an added item is still in the cart on a later request", async ({ request }) => {
    await res(request, "cart.run", cart([add("A", 2)], { session: true }));
    const later = await res(request, "session.cart");
    expect(later.items).toEqual({ A: 2 });
  });
});

test.describe("shopping-cart: item count and listing", () => {
  // case: SWHJ9-C-3669@v1
  test("[SWHJ9-C-3669] a cart with three different items counts 3", async ({ request }) => {
    const c = await res(request, "cart.run", cart([add("A"), add("B"), add("C")]));
    expect(c.count).toBe(3);
  });

  // case: SWHJ9-C-3670@v1
  test("[SWHJ9-C-3670] a cart with no items counts 0", async ({ request }) => {
    const c = await res(request, "cart.run", cart([]));
    expect(c.count).toBe(0);
  });

  // case: SWHJ9-C-3671@v1
  test("[SWHJ9-C-3671] listing a cart with two items returns both", async ({ request }) => {
    const r = await res(request, "cart.items", { ...cart([add("EST-1"), add("EST-2")]), catalog: CATALOG });
    expect(r.items).toHaveLength(2);
  });

  // case: SWHJ9-C-3672@v1
  test("[SWHJ9-C-3672] listing an empty cart gives an empty list and total 0 without failing", async ({ request }) => {
    const body = await run(request, "cart.items", cart([]));
    expect(body.error).toBeUndefined();
    expect(body.result.items).toEqual([]);
    expect(body.result.totalCost).toBe(0);
  });
});

const CATALOG = [
  { itemId: "EST-1", productId: "FI-SW-01", category: "FISH", name: "Large Angelfish", attribute: "Spotted", listCost: 16.5 },
  { itemId: "EST-2", productId: "FI-SW-02", category: "FISH", name: "Small Tiger Shark", attribute: "Striped", listCost: 18.5 },
];

test.describe("shopping-cart: cart of the session", () => {
  // case: SWHJ9-C-3677@v1
  test("[SWHJ9-C-3677] the session's cart is returned", async ({ request }) => {
    const r = await res(request, "facade.getCart", { seed: { A: 1 } });
    expect(r.items).toEqual({ A: 1 });
  });

  // case: SWHJ9-C-3678@v1
  test("[SWHJ9-C-3678] a failure obtaining the cart is passed on with its own error", async ({ request }) => {
    const f = await failure(request, "facade.getCart", { inject: { fail: "cart", message: "M-3678" } });
    expect(f.error).toContain("M-3678");
  });

  // case: SWHJ9-C-3679@v1
  test("[SWHJ9-C-3679] a newly created cart has no items", async ({ request }) => {
    const c = await res(request, "cart.run", cart([]));
    expect(c.items).toEqual({});
  });

  // case: SWHJ9-C-3685@v1
  test("[SWHJ9-C-3685] the cart is created once and the same cart is returned on later requests", async ({ request }) => {
    const r = await res(request, "facade.getCart", { times: 2 });
    expect(r.sameInstance).toBe(true);
    expect(r.created).toBe(1);
  });

  // case: SWHJ9-C-3686@v1
  test("[SWHJ9-C-3686] a failing cart creation fails with the stated message and the cause", async ({ request }) => {
    const f = await failure(request, "facade.getCart", { inject: { fail: "create" } });
    expect(f.error).toMatch(/^ShoppingClientFacade: failed to create cart: caught .+/);
  });

  // case: SWHJ9-C-3687@v1
  test("[SWHJ9-C-3687] a cart service that cannot be found fails with the stated message and the cause", async ({ request }) => {
    const f = await failure(request, "facade.getCart", { inject: { fail: "lookup" } });
    expect(f.error).toMatch(/^ShoppingClientFacade: failed to look up name of cart: caught .+/);
  });
});

test.describe("shopping-cart: adding with a quantity", () => {
  // case: SWHJ9-C-3682@v1
  test("[SWHJ9-C-3682] adding A with quantity 5 replaces the existing quantity 2", async ({ request }) => {
    const c = await res(request, "cart.run", cart([add("A", 2), add("A", 5)]));
    expect(c.items).toEqual({ A: 5 });
  });

  // case: SWHJ9-C-3683@v1
  test("[SWHJ9-C-3683] adding A with quantity 0 is rejected and the cart holds no A", async ({ request }) => {
    await failure(request, "cart.run", cart([add("A", 0)], { session: true }));
    const after = await res(request, "session.cart");
    expect(after.items.A).toBeUndefined();
  });

  // case: SWHJ9-C-3684@v1
  test("[SWHJ9-C-3684] adding A with quantity -3 is rejected and the cart holds no A", async ({ request }) => {
    await failure(request, "cart.run", cart([add("A", -3)], { session: true }));
    const after = await res(request, "session.cart");
    expect(after.items.A).toBeUndefined();
  });
});

test.describe("shopping-cart: items from the catalog", () => {
  // case: SWHJ9-C-3697@v1
  test("[SWHJ9-C-3697] listed cart items carry their catalog values and cart quantity", async ({ request }) => {
    const r = await res(request, "cart.items", { ...cart([add("EST-1", 2), add("EST-2", 3)]), catalog: CATALOG });
    expect(r.items).toHaveLength(2);
    const first = r.items.find((i: Record<string, unknown>) => Object.values(i).includes("EST-1"));
    expect(Object.values(first)).toEqual(expect.arrayContaining(["EST-1", "FI-SW-01", "FISH", "Large Angelfish", "Spotted", 2, 16.5]));
    const second = r.items.find((i: Record<string, unknown>) => Object.values(i).includes("EST-2"));
    expect(Object.values(second)).toEqual(expect.arrayContaining(["EST-2", "FI-SW-02", "FISH", "Small Tiger Shark", "Striped", 3, 18.5]));
  });

  // case: SWHJ9-C-3698@v1
  test("[SWHJ9-C-3698] a failed lookup of one item is reported to the caller, not omitted silently", async ({ request }) => {
    const body = await run(request, "cart.items", { ...cart([add("EST-1"), add("EST-2")]), catalog: CATALOG, inject: { fail: "catalog", itemId: "EST-2" } });
    // The caller is told in one of two ways: the listing fails and names the item, or the listing
    // still carries an entry for the item that is visibly not a looked-up item (no catalog values).
    const failed = body.error ?? body.errorType;
    if (failed) {
      const text = JSON.stringify(body);
      expect(text, "the failure names the item that could not be looked up").toContain("EST-2");
      expect(text, "the failure says the item could not be looked up").toMatch(/look(ed)?\s?up|lookup|catalog|not found|could not|unable|fail/i);
    } else {
      const items: Array<Record<string, unknown>> = body.result?.items ?? [];
      const entry = items.find((i) => Object.values(i).includes("EST-2"));
      expect(entry, "the item is not silently omitted from the result").toBeDefined();
      const values = Object.values(entry as Record<string, unknown>);
      expect(values, "the item is not presented as a successful lookup").not.toContain("Small Tiger Shark");
      expect(values).not.toContain("FI-SW-02");
      expect(JSON.stringify(entry), "the entry itself says the lookup failed").toMatch(/look(ed)?\s?up|lookup|not found|could not|unable|unavailable|fail|error|missing/i);
    }
  });
});

test.describe("shopping-cart: subtotal", () => {
  // case: SWHJ9-C-3699@v1
  test("[SWHJ9-C-3699] the subtotal of 2.5 x 2 and 1.25 x 1 is 6.25", async ({ request }) => {
    const r = await res(request, "cart.subtotal", { items: [{ itemId: "A", quantity: 2, unitCost: 2.5 }, { itemId: "B", quantity: 1, unitCost: 1.25 }] });
    expect(r.subtotal).toBe(6.25);
  });

  // case: SWHJ9-C-3700@v1
  test("[SWHJ9-C-3700] the subtotal of an empty cart is 0", async ({ request }) => {
    const r = await res(request, "cart.subtotal", { items: [] });
    expect(r.subtotal).toBe(0);
  });
});
