import { expect, test } from "@playwright/test";

// Written from the approved cases of shopping-cart; each test cites its case above it.

test.describe("shopping-cart: database", () => {
  // case: SWHJ9-C-0626@v1
  test("[SWHJ9-C-0626] inventory.quantity can never be below 0", async ({ request }) => {
    const post = async (path: string, data: unknown) => {
      const r = await request.post(`/api/cart/db/${path}`, { data });
      expect(r.status(), "a write is answered, never a server error").toBe(200);
      return (await r.json()) as { accepted: boolean; error?: string };
    };
    await request.post("/api/cart/reset");
    expect((await post("insert", { table: "inventory", row: { itemId: "EST-1", quantity: 5 } })).accepted).toBe(true);
    expect((await post("update", { table: "inventory", key: { itemId: "EST-1" }, values: { quantity: -1 } })).accepted).toBe(false);
    expect((await post("insert", { table: "inventory", row: { itemId: "EST-2", quantity: -1 } })).accepted).toBe(false);
    expect((await post("insert", { table: "inventory", row: { itemId: "EST-3", quantity: 0 } })).accepted).toBe(true);
  });
});
