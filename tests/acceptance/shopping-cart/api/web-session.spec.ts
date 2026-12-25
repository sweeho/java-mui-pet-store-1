import { expect, test } from "@playwright/test";
import { ADD_ITEM, DELETE_ITEM, EMPTY, UPDATE_ITEMS, failure, res, run } from "./harness";

// Cart requests, session and event handling, written from the approved cases of shopping-cart.
//   cart.request     { action?: string, itemId?: string, quantities?: {itemId: string[]}, cart?: {itemId: qty},
//                      hasSession?: boolean } -> { change: { type, itemId?, items? } | null,
//                      message?: string, cart: {itemId: qty}, sessionExists: boolean }
//   controller.get   { times?, inject?: { fail: "create", message? } } -> { sameInstance }
//   session.state    -> { controller: boolean, componentManager: boolean, cart: boolean }
//   webController.destroy { withManager?, withController?, inject?: { fail: "remove" } } -> { released, completed }
//   session.init     { times?, inject?: { fail: "cart" } } -> { componentManager, cartIds: string[], currentCartId }
//   session.handleEvent { withManager?, event?: { response }, inject?: { fail: "event" }, events?: number }
//                      -> { response, order?: string[] } (order lists "<n>:start" / "<n>:end" of concurrent events)
//   cart.apply       { cart?: {itemId: qty}, change: { type, itemId?, items? } } -> { items, response }

test.describe("shopping-cart: turning a request into a change", () => {
  // case: SWHJ9-C-3622@v1
  test("[SWHJ9-C-3622] a purchase request creates an add-item change for the item", async ({ request }) => {
    const r = await res(request, "cart.request", { action: "purchase", itemId: "I" });
    expect(r.change.type).toBe(ADD_ITEM);
    expect(r.change.itemId).toBe("I");
  });

  // case: SWHJ9-C-3623@v1
  test("[SWHJ9-C-3623] a remove request creates a delete-item change for the item", async ({ request }) => {
    const r = await res(request, "cart.request", { action: "remove", itemId: "I" });
    expect(r.change.type).toBe(DELETE_ITEM);
    expect(r.change.itemId).toBe("I");
  });

  // case: SWHJ9-C-3624@v1
  test("[SWHJ9-C-3624] an unknown action or no action creates no change", async ({ request }) => {
    const unknown = await res(request, "cart.request", { action: "bogus", itemId: "I" });
    expect(unknown.change).toBeNull();
    const none = await res(request, "cart.request", { itemId: "I" });
    expect(none.change).toBeNull();
  });

  // case: SWHJ9-C-3625@v1
  test("[SWHJ9-C-3625] a request without a session has one afterwards", async ({ request }) => {
    const r = await res(request, "cart.request", { action: "purchase", itemId: "I", hasSession: false });
    expect(r.sessionExists).toBe(true);
  });
});

test.describe("shopping-cart: quantity updates", () => {
  // case: SWHJ9-C-3626@v1
  test("[SWHJ9-C-3626] submitting 4 for A builds an update change holding A:4", async ({ request }) => {
    const r = await res(request, "cart.request", { action: "update", cart: { A: 1 }, quantities: { A: ["4"] } });
    expect(r.change.type).toBe(UPDATE_ITEMS);
    expect(r.change.items).toEqual({ A: 4 });
  });


  // case: SWHJ9-C-3627@v1
  test("[SWHJ9-C-3627] a non-numeric quantity shows a message and A keeps quantity 1", async ({ request }) => {
    const r = await res(request, "cart.request", { action: "update", cart: { A: 1 }, quantities: { A: ["abc"] } });
    expect(r.message).toBeTruthy();
    expect(r.cart).toEqual({ A: 1 });
  });

  // case: SWHJ9-C-3628@v1
  test("[SWHJ9-C-3628] an empty quantity shows a message and A keeps quantity 3", async ({ request }) => {
    const r = await res(request, "cart.request", { action: "update", cart: { A: 3 }, quantities: { A: [""] } });
    expect(r.message).toBeTruthy();
    expect(r.cart).toEqual({ A: 3 });
  });

  // case: SWHJ9-C-3629@v1
  test("[SWHJ9-C-3629] a negative quantity shows a message and A keeps quantity 3", async ({ request }) => {
    const r = await res(request, "cart.request", { action: "update", cart: { A: 3 }, quantities: { A: ["-1"] } });
    expect(r.message).toBeTruthy();
    expect(r.cart).toEqual({ A: 3 });
  });

  // case: SWHJ9-C-3630@v1
  test("[SWHJ9-C-3630] a purchase request without an item id creates a change with no item id", async ({ request }) => {
    const body = await run(request, "cart.request", { action: "purchase" });
    expect(body.error).toBeUndefined();
    expect(body.result.change).not.toBeNull();
    expect(body.result.change.itemId ?? null).toBeNull();
  });
});

test.describe("shopping-cart: shopping controller of the session", () => {
  // case: SWHJ9-C-3631@v1
  test("[SWHJ9-C-3631] a session that has a shopping controller uses the same one again", async ({ request }) => {
    const r = await res(request, "controller.get", { times: 2 });
    expect(r.sameInstance).toBe(true);
  });

  // case: SWHJ9-C-3632@v1
  test("[SWHJ9-C-3632] a creation failure raises a general failure with its message and keeps no controller", async ({ request }) => {
    const f = await failure(request, "controller.get", { inject: { fail: "create", message: "M-3632" } });
    expect(f.errorType).toBe("GeneralFailureException");
    expect(f.error).toContain("M-3632");
    const state = await res(request, "session.state");
    expect(state.controller).toBe(false);
  });
});

test.describe("shopping-cart: releasing the shopping controller", () => {
  // case: SWHJ9-C-3633@v1
  test("[SWHJ9-C-3633] destroying the web controller releases the shopping controller", async ({ request }) => {
    const r = await res(request, "webController.destroy", { withManager: true, withController: true });
    expect(r.released).toBe(true);
  });

  // case: SWHJ9-C-3634@v1
  test("[SWHJ9-C-3634] a failure to release is ignored and the destruction completes", async ({ request }) => {
    const body = await run(request, "webController.destroy", { withManager: true, withController: true, inject: { fail: "remove" } });
    expect(body.error).toBeUndefined();
    expect(body.result.completed).toBe(true);
  });

  // case: SWHJ9-C-3635@v1
  test("[SWHJ9-C-3635] destroying with no component manager fails with a null-pointer error", async ({ request }) => {
    const f = await failure(request, "webController.destroy", { withManager: false });
    expect(f.errorType).toBe("NullPointerException");
  });
});

test.describe("shopping-cart: cart of a new session", () => {
  // case: SWHJ9-C-3636@v1
  test("[SWHJ9-C-3636] an initialised session holds the component manager and a cart", async ({ request }) => {
    const r = await res(request, "session.init", {});
    expect(r.componentManager).toBe(true);
    expect(r.currentCartId).toBeTruthy();
    const state = await res(request, "session.state");
    expect(state.componentManager).toBe(true);
    expect(state.cart).toBe(true);
  });

  // case: SWHJ9-C-3637@v1
  test("[SWHJ9-C-3637] initialising again replaces the cart with the newly obtained one", async ({ request }) => {
    const r = await res(request, "session.init", { times: 2 });
    expect(r.cartIds).toHaveLength(2);
    expect(r.cartIds[1]).not.toBe(r.cartIds[0]);
    expect(r.currentCartId).toBe(r.cartIds[1]);
  });

  // case: SWHJ9-C-3638@v1
  test("[SWHJ9-C-3638] a failure obtaining the cart reaches the caller", async ({ request }) => {
    const body = await run(request, "session.init", { inject: { fail: "cart" } });
    expect(body.error ?? body.errorType).toBeTruthy();
  });
});

test.describe("shopping-cart: session events", () => {
  // case: SWHJ9-C-3639@v1
  test("[SWHJ9-C-3639] handling an event returns the event's response", async ({ request }) => {
    const r = await res(request, "session.handleEvent", { withManager: true, event: { response: "R-3639" } });
    expect(r.response).toBe("R-3639");
  });

  // case: SWHJ9-C-3640@v1
  test("[SWHJ9-C-3640] a failing event's failure reaches the caller", async ({ request }) => {
    const f = await failure(request, "session.handleEvent", { withManager: true, inject: { fail: "event", message: "M-3640" } });
    expect(f.error).toContain("M-3640");
  });

  // case: SWHJ9-C-3641@v1
  test("[SWHJ9-C-3641] handling an event with no component manager fails with a null-pointer error", async ({ request }) => {
    const f = await failure(request, "session.handleEvent", { withManager: false });
    expect(f.errorType).toBe("NullPointerException");
  });

  // case: SWHJ9-C-3642@v1
  test("[SWHJ9-C-3642] two events for one session at once run one after the other", async ({ request }) => {
    const r = await res(request, "session.handleEvent", { withManager: true, events: 2 });
    expect(r.order).toHaveLength(4);
    expect(r.order[0].split(":")[1]).toBe("start");
    expect(r.order[1]).toBe(`${r.order[0].split(":")[0]}:end`);
    expect(r.order[2].split(":")[1]).toBe("start");
    expect(r.order[3]).toBe(`${r.order[2].split(":")[0]}:end`);
  });
});

test.describe("shopping-cart: applying changes", () => {
  // case: SWHJ9-C-3643@v1
  test("[SWHJ9-C-3643] an add-item change puts the item in the cart", async ({ request }) => {
    const r = await res(request, "cart.apply", { cart: {}, change: { type: ADD_ITEM, itemId: "I" } });
    expect(r.items.I).toBeDefined();
  });

  // case: SWHJ9-C-3644@v1
  test("[SWHJ9-C-3644] a delete-item change takes the item out of the cart", async ({ request }) => {
    const r = await res(request, "cart.apply", { cart: { I: 1 }, change: { type: DELETE_ITEM, itemId: "I" } });
    expect(r.items.I).toBeUndefined();
  });

  // case: SWHJ9-C-3645@v1
  test("[SWHJ9-C-3645] an update change {A:3} sets A to quantity 3", async ({ request }) => {
    const r = await res(request, "cart.apply", { cart: { A: 1 }, change: { type: UPDATE_ITEMS, items: { A: 3 } } });
    expect(r.items).toEqual({ A: 3 });
  });

  // case: SWHJ9-C-3646@v1
  test("[SWHJ9-C-3646] an update change with no map leaves the cart unchanged", async ({ request }) => {
    const r = await res(request, "cart.apply", { cart: { A: 1 }, change: { type: UPDATE_ITEMS } });
    expect(r.items).toEqual({ A: 1 });
  });

  // case: SWHJ9-C-3647@v1
  test("[SWHJ9-C-3647] a change of another kind leaves the cart unchanged and returns no response content", async ({ request }) => {
    const r = await res(request, "cart.apply", { cart: { A: 1 }, change: { type: EMPTY } });
    expect(r.items).toEqual({ A: 1 });
    expect(r.response ?? null).toBeNull();
  });
});
