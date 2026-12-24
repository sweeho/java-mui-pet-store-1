import { expect, test } from "@playwright/test";
import { ADD_ITEM, DELETE_ITEM, EMPTY, UPDATE_ITEMS, failure, res } from "./harness";

// Written from the approved cases of shopping-cart; each test cites its case above it.
// cartEvent.create { actionType?, itemId?, quantity?, items?, mutateItems? } answers
// { actionType, itemId, quantity, items, itemsAfterMutation? }.

const create = (request: Parameters<typeof res>[0], args: Record<string, unknown>) => res(request, "cartEvent.create", args);

test.describe("shopping-cart: cart event", () => {
  // case: SWHJ9-C-0654@v1
  test("[SWHJ9-C-0654] ADD_ITEM is 1", async ({ request }) => {
    expect((await res(request, "cartAction.values")).ADD_ITEM).toBe(1);
  });
  // case: SWHJ9-C-0655@v1
  test("[SWHJ9-C-0655] DELETE_ITEM is 2", async ({ request }) => {
    expect((await res(request, "cartAction.values")).DELETE_ITEM).toBe(2);
  });
  // case: SWHJ9-C-0656@v1
  test("[SWHJ9-C-0656] UPDATE_ITEMS is 3", async ({ request }) => {
    expect((await res(request, "cartAction.values")).UPDATE_ITEMS).toBe(3);
  });
  // case: SWHJ9-C-0657@v1
  test("[SWHJ9-C-0657] EMPTY is 4", async ({ request }) => {
    expect((await res(request, "cartAction.values")).EMPTY).toBe(4);
  });

  // case: SWHJ9-C-0658@v1
  test("[SWHJ9-C-0658] an event with an action type only records it, with quantity 1 and no item id", async ({ request }) => {
    const e = await create(request, { actionType: EMPTY });
    expect(e.actionType).toBe(EMPTY);
    expect(e.quantity).toBe(1);
    expect(e.itemId ?? null).toBeNull();
  });

  // case: SWHJ9-C-0659@v1
  test("[SWHJ9-C-0659] an event with an item id records both and keeps quantity 1", async ({ request }) => {
    const e = await create(request, { actionType: ADD_ITEM, itemId: "EST-1" });
    expect(e).toMatchObject({ actionType: ADD_ITEM, itemId: "EST-1", quantity: 1 });
  });

  // case: SWHJ9-C-0660@v1
  test("[SWHJ9-C-0660] an event with action type, item id and quantity records all three", async ({ request }) => {
    const e = await create(request, { actionType: DELETE_ITEM, itemId: "EST-2", quantity: 4 });
    expect(e).toMatchObject({ actionType: DELETE_ITEM, itemId: "EST-2", quantity: 4 });
  });

  // case: SWHJ9-C-0634@v1
  test("[SWHJ9-C-0634] an event created with a map stores it as given, with no item id and quantity 1", async ({ request }) => {
    const e = await create(request, { actionType: UPDATE_ITEMS, items: { A: 0, B: 2 }, mutateItems: { C: 7 } });
    expect(e.itemId ?? null).toBeNull();
    expect(e.quantity).toBe(1);
    expect(e.itemsAfterMutation).toEqual({ A: 0, B: 2, C: 7 });
    expect(e.items).toEqual({ A: 0, B: 2 });
  });

  // case: SWHJ9-C-0661@v1
  test("[SWHJ9-C-0661] an update-items event holds a defensive copy of the supplied map", async ({ request }) => {
    const e = await res(request, "cartEvent.updateItems", { items: { A: 2 }, mutateItems: { B: 1 } });
    expect(e.actionType).toBe(UPDATE_ITEMS);
    expect(e.items).toEqual({ A: 2 });
    expect(e.itemsAfterMutation).toEqual({ A: 2 });
  });

  // case: SWHJ9-C-0635@v1
  test("[SWHJ9-C-0635] an event defaults to action type -1 and validates nothing", async ({ request }) => {
    expect((await create(request, {})).actionType).toBe(-1);
    expect(await create(request, { actionType: 99, itemId: "X", quantity: 0 })).toMatchObject({ actionType: 99, quantity: 0 });
    expect(await create(request, { actionType: ADD_ITEM, itemId: "X", quantity: -5 })).toMatchObject({ quantity: -5 });
    expect((await create(request, { actionType: ADD_ITEM, itemId: "X" })).items ?? null).toBeNull();
  });
});

test.describe("shopping-cart: empty-cart order failure", () => {
  // case: SWHJ9-C-0636@v1
  test("[SWHJ9-C-0636] an empty-cart order failure stores the message it is given, with no checks", async ({ request }) => {
    expect(await res(request, "emptyCartFailure.create", { message: "msg" })).toMatchObject({ message: "msg" });
    const n = await res(request, "emptyCartFailure.create", { message: null });
    expect(n.message ?? null).toBeNull();
  });

  // case: SWHJ9-C-0637@v1
  test("[SWHJ9-C-0637] the message accessor returns the stored message with no default text", async ({ request }) => {
    const e = await res(request, "emptyCartFailure.create", {});
    expect(e.message ?? null).toBeNull();
    expect((await res(request, "emptyCartFailure.create", { message: "stored" })).message).toBe("stored");
  });
});

test.describe("shopping-cart: request to event", () => {
  const handle = (request: Parameters<typeof res>[0], params: Record<string, string>) => res(request, "requestHandler.handle", { params });

  // case: SWHJ9-C-0641@v1
  test("[SWHJ9-C-0641] an absent or unknown action gives no event; purchase gives an add event; a session is created", async ({ request }) => {
    for (const params of [{}, { action: "foo" }]) {
      const r = await handle(request, params);
      expect(r.event ?? null, JSON.stringify(params)).toBeNull();
      expect(r.sessionCreated).toBe(true);
    }
    const p = await handle(request, { action: "purchase", itemId: "EST-1" });
    expect(p.event).toMatchObject({ actionType: ADD_ITEM, itemId: "EST-1" });
    const d = await handle(request, { action: "remove", itemId: "EST-1" });
    expect(d.event).toMatchObject({ actionType: DELETE_ITEM, itemId: "EST-1" });
    expect(p.sessionCreated).toBe(true);
  });

  // case: SWHJ9-C-0642@v1
  test("[SWHJ9-C-0642] purchase and remove without itemId give a null item id; update builds a map from itemQuantity_ parameters", async ({ request }) => {
    for (const [action, type] of [["purchase", ADD_ITEM], ["remove", DELETE_ITEM]] as const) {
      const r = await handle(request, { action });
      expect(r.event.actionType).toBe(type);
      expect(r.event.itemId ?? null).toBeNull();
    }
    const u = await handle(request, { action: "update", itemQuantity_A: "3", itemQuantity_B: "-2", itemQuantity_C: "", itemQuantity_D: "x", other: "9" });
    expect(u.event.actionType).toBe(UPDATE_ITEMS);
    expect(u.event.items).toEqual({ A: 3, B: -2, C: 0, D: 0 });
  });

  // case: SWHJ9-C-0632@v1
  test("[SWHJ9-C-0632] the referring screen is the referring_screen parameter, null if absent; cache-prefixed parameters become attributes", async ({ request }) => {
    const withScreen = await res(request, "clientCacheLinkFlowHandler.handle", { params: { referring_screen: "cart" } });
    expect(withScreen.screen).toBe("cart");
    const without = await res(request, "clientCacheLinkFlowHandler.handle", { params: {} });
    expect(without.screen ?? null).toBeNull();
    // "rO0ABXQAAmhp" is the Base64 of the Java serialization of the string "hi"
    const attr = await res(request, "clientCacheLinkFlowHandler.handle", {
      cacheId: "c1",
      params: { referring_screen: "cart", c1_attribute_greeting: "rO0ABXQAAmhp", other_attribute_x: "rO0ABXQAAmhp", unrelated: "1" },
    });
    expect(attr.attributes).toEqual({ greeting: "hi" });
    const noId = await res(request, "clientCacheLinkFlowHandler.handle", { params: { null_attribute_k: "rO0ABXQAAmhp", c1_attribute_z: "rO0ABXQAAmhp" } });
    expect(noId.attributes).toEqual({ k: "hi" });
  });

  // case: SWHJ9-C-0633@v1
  test("[SWHJ9-C-0633] a deserialization failure prints the message, skips the attribute and still returns the screen", async ({ request }) => {
    for (const kind of ["OptionalDataException", "ClassNotFoundException", "IOException"]) {
      const body = await request.post("/api/cart/ops/clientCacheLinkFlowHandler.handle", {
        data: { cacheId: "c1", params: { referring_screen: "cart", c1_attribute_bad: "rO0ABXQAAmhp", c1_attribute_good: "rO0ABXQAAmhp" }, inject: { fail: `deserialize:${kind}`, only: "bad" } },
      });
      const b = await body.json();
      expect(b.result.screen, kind).toBe("cart");
      expect(b.result.attributes, kind).toEqual({ good: "hi" });
      expect(b.stderr.join("\n"), kind).toContain("ClientCacheLinkFlowHandler caught: ");
    }
    const other = await failure(request, "clientCacheLinkFlowHandler.handle", { cacheId: "c1", params: { c1_attribute_bad: "rO0ABXQAAmhp" }, inject: { fail: "deserialize:ClassCastException" } });
    expect(other.errorType).toBe("ClassCastException");
  });

  // case: SWHJ9-C-0649@v1
  test("[SWHJ9-C-0649] the cart action handler adds, deletes, updates and empties, and always returns null", async ({ request }) => {
    const r = await res(request, "cartActionHandler.process", {
      events: [
        { actionType: ADD_ITEM, itemId: "A" },
        { actionType: ADD_ITEM, itemId: "B" },
        { actionType: DELETE_ITEM, itemId: "B" },
        { actionType: ADD_ITEM, itemId: "C" },
        { actionType: UPDATE_ITEMS, items: { A: 5, C: 0 } },
        { actionType: UPDATE_ITEMS, items: null },
        { actionType: 99 },
      ],
    });
    expect(r.responses).toEqual([null, null, null, null, null, null, null]);
    expect(r.afterEach[2]).toEqual({ A: 1 });
    expect(r.afterEach[4]).toEqual({ A: 5 });
    expect(r.afterEach[5]).toEqual({ A: 5 });
    expect(r.afterEach[6]).toEqual({ A: 5 });
    const e = await res(request, "cartActionHandler.process", { events: [{ actionType: ADD_ITEM, itemId: "A" }, { actionType: EMPTY }] });
    expect(e.afterEach[1]).toEqual({});
  });
});
