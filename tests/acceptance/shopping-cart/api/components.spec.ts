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
  // case: SWHJ9-C-0666@v1
  test("[SWHJ9-C-0666] the cart is stateful per customer, container-managed, caller identity propagated", async ({ request }) => {
    const d = await desc(request, "cart");
    expect(d.stateful).toBe(true);
    expect(d.transactionType).toBe("Container");
    expect(d.propagatesCallerIdentity).toBe(true);
  });

  // case: SWHJ9-C-0629@v1
  test("[SWHJ9-C-0629] every cart method is open to any caller without a role", async ({ request }) => {
    const d = await desc(request, "cart");
    const names = Object.keys(d.methods);
    expect(names.length).toBeGreaterThan(0);
    for (const n of names) {
      expect(d.methods[n].unchecked ?? false, `${n} unchecked`).toBe(true);
      expect(d.methods[n].roles ?? [], `${n} roles`).toEqual([]);
    }
    const anon = await request.post("/api/cart/ops/cart.run", { data: { steps: [{ op: "add", itemId: "A" }] } });
    expect(anon.status()).toBe(200);
    expect((await anon.json()).error).toBeUndefined();
  });

  // case: SWHJ9-C-0630@v1
  test("[SWHJ9-C-0630] retrieving the subtotal runs in a transaction", async ({ request }) => {
    expect(TXSET).toContain(await methodTx(request, "getSubtotal"));
  });
  // case: SWHJ9-C-0667@v1
  test("[SWHJ9-C-0667] adding an item runs in a transaction, all or nothing", async ({ request }) => {
    expect(TXSET).toContain(await methodTx(request, "addItem"));
    const f = await run(request, "cart.addItem", { itemId: "A", quantity: 2, inject: { fail: "midway" } });
    expect(f.error ?? f.errorType).toBeTruthy();
    const after = await res(request, "cart.run", { steps: [] });
    expect(after.items.A).toBeUndefined();
  });
  // case: SWHJ9-C-0668@v1
  test("[SWHJ9-C-0668] deleting a cart item runs in a transaction", async ({ request }) => {
    expect(TXSET).toContain(await methodTx(request, "deleteItem"));
  });
  // case: SWHJ9-C-0669@v1
  test("[SWHJ9-C-0669] updating an item quantity runs in a transaction", async ({ request }) => {
    expect(TXSET).toContain(await methodTx(request, "updateQuantity"));
  });
  // case: SWHJ9-C-0670@v1
  test("[SWHJ9-C-0670] setting the cart locale runs in a transaction", async ({ request }) => {
    expect(TXSET).toContain(await methodTx(request, "setLocale"));
  });
  // case: SWHJ9-C-0671@v1
  test("[SWHJ9-C-0671] emptying the cart runs in a transaction", async ({ request }) => {
    expect(TXSET).toContain(await methodTx(request, "empty"));
  });

  // case: SWHJ9-C-0665@v1
  test("[SWHJ9-C-0665] each controller event is processed in a transaction, all or nothing", async ({ request }) => {
    const d = await desc(request, "controller");
    expect(TXSET).toContain(d.methods.processEvent.transaction);
    const f = await failure(request, "webController.processEvent", {
      event: { actionType: 3, items: { A: 2, B: 3 } },
      inject: { fail: "midway" },
    });
    expect(f.error ?? f.errorType).toBeTruthy();
    const after = await res(request, "cart.run", { steps: [] });
    expect(after.items).toEqual({});
  });

  // case: SWHJ9-C-0638@v1
  test("[SWHJ9-C-0638] the cart scope key is the name cart", async ({ request }) => {
    expect((await desc(request, "keys")).cart).toBe("cart");
  });
});

async function run(request: Parameters<typeof desc>[0], name: string, args: Record<string, unknown>) {
  const r = await request.post(`/api/cart/ops/${name}`, { data: args });
  expect(r.status()).toBe(200);
  return (await r.json()) as { error?: string; errorType?: string };
}

test.describe("shopping-cart: web session and controller", () => {
  // case: SWHJ9-C-0644@v1
  test("[SWHJ9-C-0644] the shopping controller is created once per session and stored; a creation failure is a general failure", async ({ request }) => {
    const r = await res(request, "webController.get", { times: 2 });
    expect(r.created).toBe(1);
    expect(r.sameInstance).toBe(true);
    expect(r.storedInSession).toBe(true);
    const f = await failure(request, "webController.get", { inject: { fail: "create" } });
    expect(f.errorType).toBe("GeneralFailureException");
    expect(f.error).toBeTruthy();
    const s = await res(request, "webController.get", { inject: { fail: "create" }, probe: true });
    expect(s.storedInSession).toBe(false);
  });

  // case: SWHJ9-C-0645@v1
  test("[SWHJ9-C-0645] destroying the web controller removes the shopping controller; a missing manager is an unhandled null pointer, a remove error is ignored", async ({ request }) => {
    const ok = await res(request, "webController.destroy", {});
    expect(ok.managerObtained).toBe(true);
    expect(ok.controllerRemoved).toBe(true);
    const npe = await failure(request, "webController.destroy", { noManager: true });
    expect(npe.errorType).toBe("NullPointerException");
    const re = await res(request, "webController.destroy", { inject: { fail: "remove" } });
    expect(re.completed).toBe(true);
    const other = await failure(request, "webController.destroy", { inject: { fail: "other" } });
    expect(other.errorType).toBeTruthy();
  });

  // case: SWHJ9-C-0646@v1
  test("[SWHJ9-C-0646] initialising a web session stores the component manager and a fresh shopping cart; a lookup failure propagates", async ({ request }) => {
    const r = await res(request, "webSession.init", {});
    expect(r.componentManagerStored).toBe(true);
    expect(r.attributes.cart).toBeDefined();
    const again = await res(request, "webSession.init", { previousCart: "old" });
    expect(again.attributes.cart).not.toBe("old");
    const f = await failure(request, "webSession.init", { inject: { fail: "lookup" } });
    expect(f.error ?? f.errorType).toBeTruthy();
  });

  // case: SWHJ9-C-0647@v1
  test("[SWHJ9-C-0647] creating an HTTP session runs the parent behaviour and stores the cart under the cart key; a lookup failure propagates", async ({ request }) => {
    const r = await res(request, "webSession.created", {});
    expect(r.parentInvoked).toBe(true);
    expect(r.attributes.cart).toBeDefined();
    const f = await failure(request, "webSession.created", { inject: { fail: "lookup" } });
    expect(f.error ?? f.errorType).toBeTruthy();
  });

  // case: SWHJ9-C-0648@v1
  test("[SWHJ9-C-0648] events for one session are handled one at a time with the session's manager and controller; no manager is a null pointer", async ({ request }) => {
    const r = await res(request, "eventHandler.handleConcurrently", { events: 2 });
    expect(r.maxConcurrent).toBe(1);
    expect(r.responses).toHaveLength(2);
    expect(r.usedSessionManager).toBe(true);
    expect(r.usedSessionController).toBe(true);
    const f = await failure(request, "eventHandler.handle", { noManager: true });
    expect(f.errorType).toBe("NullPointerException");
    const p = await failure(request, "eventHandler.handle", { inject: { fail: "midway" } });
    expect(p.error ?? p.errorType).toBeTruthy();
  });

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
  // case: SWHJ9-C-0653@v1
  test("[SWHJ9-C-0653] the CART screen has title Cart and its template parts", async ({ request }) => {
    const s = await screen(request, "CART");
    expect(s.title).toBe("Cart");
    expect(s.parts).toEqual(expect.arrayContaining(["banner", "top index", "body", "pet footer", "footer", "annotation panel"]));
    expect(s.parts).toHaveLength(6);
  });

  // case: SWHJ9-C-0652@v1
  test("[SWHJ9-C-0652] a request at /cart runs a cart handler and shows the CART screen without sign-in", async ({ request }) => {
    const r = await request.get("/api/cart/flow/cart");
    expect(r.status()).toBe(200);
    const b = await r.json();
    expect(b.screen).toBe("CART");
    expect(b.handler).toBeTruthy();
    expect(b.signInRequired ?? false).toBe(false);
  });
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
