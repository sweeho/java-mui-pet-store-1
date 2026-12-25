import { expect, test } from "@playwright/test";
import { failure, res } from "./harness";

// Written from the approved cases of shopping-cart; each test cites its case above it.
// `cart.run` takes { locale?, steps: [{ op: "add"|"delete"|"update"|"empty", itemId?, quantity? }] }
// and answers { items: {itemId: quantity}, count, locale, subtotal }.

const cart = (steps: Array<Record<string, unknown>>, extra: Record<string, unknown> = {}) => ({ steps, ...extra });

test.describe("shopping-cart: cart state", () => {


  // case: SWHJ9-C-0680@v1
  test("[SWHJ9-C-0680] adding an item without a quantity sets its quantity to 1, replacing an existing one", async ({ request }) => {
    const c = await res(request, "cart.run", cart([{ op: "add", itemId: "A", quantity: 5 }, { op: "add", itemId: "A" }]));
    expect(c.items).toEqual({ A: 1 });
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


});

async function run2(request: import("@playwright/test").APIRequestContext, args: Record<string, unknown>, fail: string) {
  const r = await request.post("/api/cart/ops/cart.items", { data: { ...args, inject: { fail } } });
  expect(r.status()).toBe(200);
  return (await r.json()) as { result: { items: unknown[] }; stdout: string[] };
}

test.describe("shopping-cart: cart facade", () => {

});
