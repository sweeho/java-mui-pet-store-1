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

});

const TWO = [
  { quantity: 2, unitCost: 1.5 },
  { quantity: 3, unitCost: 0.1 },
];

test.describe("shopping-cart: cart collection", () => {






});
