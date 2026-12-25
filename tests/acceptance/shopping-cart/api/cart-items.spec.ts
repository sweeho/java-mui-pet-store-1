import { expect, test } from "@playwright/test";
import { failure, res } from "./harness";

// Written from the approved cases of shopping-cart; each test cites its case above it.

const ITEM = { category: "FISH", itemId: "EST-1", productId: "FI-SW-01", name: "Large Angelfish", attribute: "Spotted", quantity: -3, unitCost: 10.333 };

test.describe("shopping-cart: cart item", () => {
  // case: SWHJ9-C-0627@v1
  test("[SWHJ9-C-0627] a cart item holds its values exactly as supplied, without validation", async ({ request }) => {
    const i = await res(request, "cartItem.create", ITEM);
    expect(i).toMatchObject(ITEM);
  });

  // case: SWHJ9-C-0628@v1
  test("[SWHJ9-C-0628] a cart item's total cost is quantity times unit cost with no rounding", async ({ request }) => {
    const i = await res(request, "cartItem.create", { ...ITEM, quantity: 3 });
    expect(i.totalCost).toBe(3 * 10.333);
    expect(i.totalCost).toBeCloseTo(30.999, 12);
  });

  // case: SWHJ9-C-0690@v1
  test("[SWHJ9-C-0690] a cart item holds an integer quantity and a double unit cost, readable but not changeable", async ({ request }) => {
    const i = await res(request, "cartItem.describe", ITEM);
    expect(i.quantityType).toBe("int");
    expect(i.unitCostType).toBe("double");
    expect(i.readable).toEqual(expect.arrayContaining(["category", "itemId", "productId", "name", "attribute", "quantity", "unitCost"]));
    expect(i.mutators).toEqual([]);
  });
});

const TWO = [
  { quantity: 2, unitCost: 1.5 },
  { quantity: 3, unitCost: 0.1 },
];

test.describe("shopping-cart: cart collection", () => {
  // case: SWHJ9-C-0631@v1
  test("[SWHJ9-C-0631] the cart total cost sums each item's total from 0 without rounding; null items fail", async ({ request }) => {
    const t = await res(request, "cartCollection.totalCost", { items: TWO });
    expect(t).toBe(0 + 2 * 1.5 + 3 * 0.1);
    const f = await failure(request, "cartCollection.totalCost", { items: null });
    expect(f.errorType).toBe("NullPointerException");
  });

  // case: SWHJ9-C-0672@v1
  test("[SWHJ9-C-0672] the count is the number of items, and 0 when items is null", async ({ request }) => {
    expect(await res(request, "cartCollection.count", { items: TWO })).toBe(2);
    expect(await res(request, "cartCollection.count", { items: null })).toBe(0);
  });

  // case: SWHJ9-C-0673@v1
  test("[SWHJ9-C-0673] the iterator runs over the items; null items fail with NullPointerException", async ({ request }) => {
    expect(await res(request, "cartCollection.iterate", { items: TWO })).toEqual(TWO);
    const f = await failure(request, "cartCollection.iterate", { items: null });
    expect(f.errorType).toBe("NullPointerException");
  });

  // case: SWHJ9-C-0643@v1
  test("[SWHJ9-C-0643] requesting the cart returns the underlying items collection itself, possibly null", async ({ request }) => {
    const r = await res(request, "cartCollection.getCart", { items: null });
    expect(r.items).toBeNull();
    const s = await res(request, "cartCollection.getCart", { items: TWO });
    expect(s.sameInstance).toBe(true);
    expect(s.items).toEqual(TWO);
  });

  // case: SWHJ9-C-0674@v1
  test("[SWHJ9-C-0674] a copied cart is a shallow copy sharing the source's items collection", async ({ request }) => {
    const r = await res(request, "cartCollection.copy", { items: TWO, add: { quantity: 1, unitCost: 9 } });
    expect(r.sharesItems).toBe(true);
    expect(r.copyItems).toHaveLength(3);
  });

  // case: SWHJ9-C-0675@v1
  test("[SWHJ9-C-0675] a cart created from a collection holds that collection as its items", async ({ request }) => {
    const r = await res(request, "cartCollection.create", { items: TWO });
    expect(r.items).toEqual(TWO);
  });

  // case: SWHJ9-C-0676@v1
  test("[SWHJ9-C-0676] a cart created without arguments has a null items collection", async ({ request }) => {
    const r = await res(request, "cartCollection.create", {});
    expect(r.items).toBeNull();
  });
});
