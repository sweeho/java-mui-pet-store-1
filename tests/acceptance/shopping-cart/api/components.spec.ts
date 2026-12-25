import { expect, test } from "@playwright/test";
import { TXSET, desc, failure, res, screen } from "./harness";

// Written from the approved cases of shopping-cart; each test cites its case above it.
// descriptors/cart: { stateful, transactionType: "Container", propagatesCallerIdentity,
//   methods: { <name>: { transaction, roles?: string[], unchecked?: boolean } } }
// Method names: addItem, deleteItem, updateQuantity, setLocale, getSubtotal, empty, getCart ...

const methodTx = async (request: Parameters<typeof desc>[0], m: string) => {
  const d = await desc(request, "cart");
  expect(d.methods[m], `descriptor of ${m}`).toBeDefined();
  return d.methods[m].transaction as string;
};

test.describe("shopping-cart: descriptors", () => {




});

async function run(request: Parameters<typeof desc>[0], name: string, args: Record<string, unknown>) {
  const r = await request.post(`/api/cart/ops/${name}`, { data: args });
  expect(r.status()).toBe(200);
  return (await r.json()) as { error?: string; errorType?: string };
}

test.describe("shopping-cart: web session and controller", () => {





  // case: SWHJ9-C-0693@v1
  test("[SWHJ9-C-0693] creating the shopping controller creates the state machine and stores the shopping client facade as an attribute", async ({ request }) => {
    const r = await res(request, "controller.create", {});
    expect(r.stateMachineCreated).toBe(true);
    expect(r.attributes.shoppingClientFacade).toBeDefined();
  });

  // case: SWHJ9-C-0687@v2
  test("[SWHJ9-C-0687] the controller creates the facade once and caches it; create and lookup failures are general failures with the stated message", async ({ request }) => {
    const r = await res(request, "controller.getFacade", { times: 2 });
    expect(r.homeLookups).toBe(1);
    expect(r.created).toBe(1);
    expect(r.sameInstance).toBe(true);
    for (const fail of ["create", "lookup"]) {
      const f = await failure(request, "controller.getFacade", { inject: { fail } });
      expect(f.errorType, fail).toBe("GeneralFailureException");
      expect(f.error, fail).toMatch(/^ShoppingControllerEJB: Failed to Create ShoppingClientFacade: caught .+/);
    }
  });
});

test.describe("shopping-cart: screens and routes", () => {

});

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
