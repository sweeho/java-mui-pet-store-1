import { expect, test } from "@playwright/test";
import { failure, res, run } from "./harness";

// Written from the approved cases of customer-account-signon (events, value objects, protected
// resources, entity callbacks); each test cites its case above it. Operations (POST
// /api/account/ops/{name}), each answering { result?, error?, errorType?, stdout?, stderr? }:
//   createUserEvent.create { userName, password } -> { userName, password, text, name }
//   customerEvent.create { contactInfo?, profileInfo?, creditCard?, actionType? } -> same fields + text, name
//   signOnEvent.create { userName } -> { userName, text, name }
//   profileInfo.create { preferredLanguage, favoriteCategory, myListPreference, bannerPreference } -> same + text
//   protectedResource.create { name, urlPattern, roles, mutateRoles?, mutateAfter? } -> { name, urlPattern,
//     roles, rolesSameInstance, rolesAfterMutation, text }
//   user.create/matchPassword/setStatus ..., account.*, customer.*, profile.*: see each test.
// Entity lifecycle callbacks: entity.callback { bean, callback } -> { changed: boolean, contextCleared? }.

test.describe("customer-account-signon: events", () => {



  // case: SWHJ9-C-0098@v1
  test("[SWHJ9-C-0098] a customer event renders CustomerEvent[ info=..., actionType=...] without profile or card", async ({ request }) => {
    const e = await res(request, "customerEvent.create", { contactInfo: { givenName: "Duke" }, profileInfo: { preferredLanguage: "ja_JP" }, creditCard: { cardNumber: "9999-8888" }, actionType: 1 });
    expect(e.text).toMatch(/^CustomerEvent\[ info=.*, actionType=1\]$/);
    expect(e.text).not.toContain("ja_JP");
    expect(e.text).not.toContain("9999-8888");
  });


  // case: SWHJ9-C-0100@v1
  test("[SWHJ9-C-0100] a sign-on event keeps the user name", async ({ request }) => {
    expect((await res(request, "signOnEvent.create", { userName: "bob" })).userName).toBe("bob");
  });

  // case: SWHJ9-C-0101@v1
  test("[SWHJ9-C-0101] a sign-on event renders SignOnEvent[ userName=bob]", async ({ request }) => {
    expect((await res(request, "signOnEvent.create", { userName: "bob" })).text).toBe("SignOnEvent[ userName=bob]");
  });



  // case: SWHJ9-C-0155@v1
  test("[SWHJ9-C-0155] profile information renders ProfileInfo[defaultPreferredLanguage=..., ...]", async ({ request }) => {
    const p = await res(request, "profileInfo.create", { preferredLanguage: "en_US", favoriteCategory: "CATS", myListPreference: true, bannerPreference: false });
    expect(p.text).toBe("ProfileInfo[defaultPreferredLanguage=en_US, defaultFavoriteCategory=CATS, defaultMyListPreference=true, defaultBannerPreference=false]");
  });
});

test.describe("customer-account-signon: protected resources", () => {
  // case: SWHJ9-C-0036@v1
  test("[SWHJ9-C-0036] a protected resource created with a null name returns null", async ({ request }) => {
    const r = await res(request, "protectedResource.create", { name: null, urlPattern: "a.do", roles: [] });
    expect(r.name).toBeNull();
  });

  // case: SWHJ9-C-0037@v1
  test("[SWHJ9-C-0037] a protected resource returns its URL pattern unchanged", async ({ request }) => {
    expect((await res(request, "protectedResource.create", { name: "n", urlPattern: "customer.do", roles: [] })).urlPattern).toBe("customer.do");
  });

  // case: SWHJ9-C-0038@v1
  test("[SWHJ9-C-0038] the roles list is the same instance, so a change to it is visible", async ({ request }) => {
    const r = await res(request, "protectedResource.create", { name: "n", urlPattern: "p", roles: ["a"], mutateRoles: ["b"] });
    expect(r.rolesSameInstance).toBe(true);
    expect(r.rolesAfterMutation).toEqual(["a", "b"]);
  });


  // case: SWHJ9-C-0193@v1
  test("[SWHJ9-C-0193] a protected resource renders ProtectedResource [ name=..., urlPattern=..., roles=...]", async ({ request }) => {
    const r = await res(request, "protectedResource.create", { name: "cust", urlPattern: "customer.do", roles: ["user"] });
    expect(r.text).toBe("ProtectedResource [ name=cust, urlPattern=customer.do, roles=[user]]");
  });

});

test.describe("customer-account-signon: entity callbacks", () => {
  const cb = (request: Parameters<typeof res>[0], bean: string, callback: string) => res(request, "entity.callback", { bean, callback });

  // case: SWHJ9-C-0039@v1
  test("[SWHJ9-C-0039] the user entity's lifecycle callbacks do nothing", async ({ request }) => {
    for (const c of ["postCreate", "unsetContext", "remove", "activate", "passivate", "store", "load"]) {
      const r = await cb(request, "User", c);
      expect(r.changed, c).toBe(false);
    }
  });

  // case: SWHJ9-C-0211@v1
  test("[SWHJ9-C-0211] the profile post-create, remove, activate, passivate, store and load callbacks do nothing", async ({ request }) => {
    for (const c of ["postCreate", "remove", "activate", "passivate", "store", "load"]) {
      expect((await cb(request, "Profile", c)).changed, c).toBe(false);
    }
  });

  // case: SWHJ9-C-0212@v1
  test("[SWHJ9-C-0212] unsetting the profile entity context clears it", async ({ request }) => {
    expect((await cb(request, "Profile", "unsetContext")).contextCleared).toBe(true);
  });



  // case: SWHJ9-C-0231@v1
  test("[SWHJ9-C-0231] unsetting the account entity context sets it to null", async ({ request }) => {
    expect((await cb(request, "Account", "unsetContext")).contextCleared).toBe(true);
  });

  // case: SWHJ9-C-0232@v1
  test("[SWHJ9-C-0232] account remove, activate, passivate, store and load do nothing extra and removal never fails", async ({ request }) => {
    for (const c of ["remove", "activate", "passivate", "store", "load"]) {
      const b = await run(request, "entity.callback", { bean: "Account", callback: c });
      expect(b.error, c).toBeUndefined();
      expect(b.result.changed, c).toBe(false);
    }
  });

  // case: SWHJ9-C-0233@v1
  test("[SWHJ9-C-0233] unsetting the customer entity context does nothing, the stored reference stays", async ({ request }) => {
    const r = await cb(request, "Customer", "unsetContext");
    expect(r.changed).toBe(false);
    expect(r.contextCleared).toBe(false);
  });

  // case: SWHJ9-C-0234@v1
  test("[SWHJ9-C-0234] activating a customer does nothing", async ({ request }) => {
    expect((await cb(request, "Customer", "activate")).changed).toBe(false);
  });

  // case: SWHJ9-C-0235@v1
  test("[SWHJ9-C-0235] passivating a customer does nothing", async ({ request }) => {
    expect((await cb(request, "Customer", "passivate")).changed).toBe(false);
  });

  // case: SWHJ9-C-0236@v1
  test("[SWHJ9-C-0236] storing a customer does nothing extra", async ({ request }) => {
    expect((await cb(request, "Customer", "store")).changed).toBe(false);
  });

  // case: SWHJ9-C-0237@v1
  test("[SWHJ9-C-0237] loading a customer does nothing extra", async ({ request }) => {
    expect((await cb(request, "Customer", "load")).changed).toBe(false);
  });




});

test.describe("customer-account-signon: users", () => {
  // case: SWHJ9-C-0014@v1
  test("[SWHJ9-C-0014] matching a wrong password returns false and raises no error", async ({ request }) => {
    const name = `m-${Date.now()}`;
    await res(request, "user.create", { userName: name, password: "a" });
    const b = await run(request, "user.matchPassword", { userName: name, password: "b" });
    expect(b.error).toBeUndefined();
    expect(b.result).toBe(false);
    expect(await res(request, "user.matchPassword", { userName: name, password: "a" })).toBe(true);
  });




});
