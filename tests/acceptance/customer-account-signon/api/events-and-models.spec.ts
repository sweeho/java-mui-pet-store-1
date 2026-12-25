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
  // case: SWHJ9-C-0005@v1
  test("[SWHJ9-C-0005] a create-user event keeps the user name and password it is given", async ({ request }) => {
    const e = await res(request, "createUserEvent.create", { userName: "bob", password: "secret" });
    expect(e.userName).toBe("bob");
    expect(e.password).toBe("secret");
  });

  // case: SWHJ9-C-0006@v1
  test("[SWHJ9-C-0006] a create-user event renders its text with the password in clear", async ({ request }) => {
    const e = await res(request, "createUserEvent.create", { userName: "bob", password: "secret" });
    expect(e.text).toBe("CreateUserEvent[ userName=bob, password=secret]");
  });

  // case: SWHJ9-C-0007@v1
  test("[SWHJ9-C-0007] a customer event keeps contact info, profile info, credit card and action type", async ({ request }) => {
    const input = { contactInfo: { givenName: "Duke" }, profileInfo: { preferredLanguage: "ja_JP" }, creditCard: { cardNumber: "0100-001-0001" }, actionType: 2 };
    const e = await res(request, "customerEvent.create", input);
    expect(e.contactInfo).toEqual(input.contactInfo);
    expect(e.profileInfo).toEqual(input.profileInfo);
    expect(e.creditCard).toEqual(input.creditCard);
    expect(e.actionType).toBe(2);
  });

  // case: SWHJ9-C-0098@v1
  test("[SWHJ9-C-0098] a customer event renders CustomerEvent[ info=..., actionType=...] without profile or card", async ({ request }) => {
    const e = await res(request, "customerEvent.create", { contactInfo: { givenName: "Duke" }, profileInfo: { preferredLanguage: "ja_JP" }, creditCard: { cardNumber: "9999-8888" }, actionType: 1 });
    expect(e.text).toMatch(/^CustomerEvent\[ info=.*, actionType=1\]$/);
    expect(e.text).not.toContain("ja_JP");
    expect(e.text).not.toContain("9999-8888");
  });

  // case: SWHJ9-C-0249@v1
  test("[SWHJ9-C-0249] a customer event defaults to action type -1 with no check against UPDATE or CREATE", async ({ request }) => {
    expect((await res(request, "customerEvent.create", {})).actionType).toBe(-1);
    expect((await res(request, "customerEvent.create", { actionType: 77 })).actionType).toBe(77);
  });

  // case: SWHJ9-C-0100@v1
  test("[SWHJ9-C-0100] a sign-on event keeps the user name", async ({ request }) => {
    expect((await res(request, "signOnEvent.create", { userName: "bob" })).userName).toBe("bob");
  });

  // case: SWHJ9-C-0101@v1
  test("[SWHJ9-C-0101] a sign-on event renders SignOnEvent[ userName=bob]", async ({ request }) => {
    expect((await res(request, "signOnEvent.create", { userName: "bob" })).text).toBe("SignOnEvent[ userName=bob]");
  });

  // case: SWHJ9-C-0240@v1
  test("[SWHJ9-C-0240] a create-user event returns its password exactly as stored, with no validation", async ({ request }) => {
    const e = await res(request, "createUserEvent.create", { userName: "", password: "x" });
    expect(e.password).toBe("x");
    expect(e.userName).toBe("");
    const odd = await res(request, "createUserEvent.create", { userName: "a", password: "  spaced  " });
    expect(odd.password).toBe("  spaced  ");
  });

  // case: SWHJ9-C-0154@v1
  test("[SWHJ9-C-0154] profile information stores the language, category and both preferences as given", async ({ request }) => {
    const p = await res(request, "profileInfo.create", { preferredLanguage: "zh_CN", favoriteCategory: "FISH", myListPreference: false, bannerPreference: true });
    expect(p).toMatchObject({ preferredLanguage: "zh_CN", favoriteCategory: "FISH", myListPreference: false, bannerPreference: true });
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

  // case: SWHJ9-C-0192@v1
  test("[SWHJ9-C-0192] a protected resource stores name, pattern and roles without validation or copying the list", async ({ request }) => {
    const r = await res(request, "protectedResource.create", { name: "", urlPattern: "", roles: ["x"], mutateAfter: ["y"] });
    expect(r).toMatchObject({ name: "", urlPattern: "" });
    expect(r.rolesAfterMutation).toEqual(["x", "y"]);
  });

  // case: SWHJ9-C-0193@v1
  test("[SWHJ9-C-0193] a protected resource renders ProtectedResource [ name=..., urlPattern=..., roles=...]", async ({ request }) => {
    const r = await res(request, "protectedResource.create", { name: "cust", urlPattern: "customer.do", roles: ["user"] });
    expect(r.text).toBe("ProtectedResource [ name=cust, urlPattern=customer.do, roles=[user]]");
  });

  // case: SWHJ9-C-0282@v1
  test("[SWHJ9-C-0282] a duplicate protected resource keeps the first and logs the non-fatal message; constraint roles are shared", async ({ request }) => {
    const xml = `<signon-config><security-constraint><web-resource-collection><web-resource-name>dup</web-resource-name><url-pattern>/a.do</url-pattern></web-resource-collection><web-resource-collection><web-resource-name>dup</web-resource-name><url-pattern>/b.do</url-pattern></web-resource-collection><auth-constraint><role-name>r1</role-name><role-name>r2</role-name></auth-constraint></security-constraint><security-constraint><web-resource-collection><web-resource-name>solo</web-resource-name><url-pattern>/c.do</url-pattern></web-resource-collection></security-constraint></signon-config>`;
    const b = await run(request, "signonConfig.protectedResources", { xml });
    expect(b.error).toBeUndefined();
    const dup = b.result.filter((p: { name: string }) => p.name === "dup");
    expect(dup).toHaveLength(1);
    expect(dup[0].urlPattern).toBe("/a.do");
    expect(dup[0].roles).toEqual(["r1", "r2"]);
    expect(b.result.find((p: { name: string }) => p.name === "solo").roles).toEqual([]);
    expect([...(b.stderr ?? []), ...(b.stdout ?? [])].join("\n")).toContain("*** Non Fatal errror: Protected Resource dup defined more than once in screen definitions file");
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

  // case: SWHJ9-C-0210@v1
  test("[SWHJ9-C-0210] creating a profile sets language, category, my-list and banner and returns null", async ({ request }) => {
    const r = await run(request, "profile.create", { preferredLanguage: "ja_JP", favoriteCategory: "DOGS", myListPreference: true, bannerPreference: false });
    expect(r.error).toBeUndefined();
    expect(r.result).toBeNull();
    expect(r.state).toMatchObject({ preferredLanguage: "ja_JP", favoriteCategory: "DOGS", myListPreference: true, bannerPreference: false });
  });

  // case: SWHJ9-C-0230@v1
  test("[SWHJ9-C-0230] account post-create links the supplied contact info and credit card", async ({ request }) => {
    const r = await res(request, "account.create", { accountId: "acct-link", status: "active", contactInfo: { givenName: "A" }, creditCard: { cardNumber: "1" }, postCreate: true });
    expect(r.contactInfo).toMatchObject({ givenName: "A" });
    expect(r.creditCard).toMatchObject({ cardNumber: "1" });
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

  // case: SWHJ9-C-0016@v1
  test("[SWHJ9-C-0016] removing a customer succeeds and leaves its account and profile", async ({ request }) => {
    const c = await res(request, "customer.createFull", { userId: `rm-${Date.now()}` });
    await res(request, "customer.remove", { userId: c.userId });
    expect(await res(request, "account.exists", { accountId: c.accountId })).toBe(true);
    expect(await res(request, "profile.exists", { profileId: c.profileId })).toBe(true);
    expect(await res(request, "customer.exists", { userId: c.userId })).toBe(false);
  });

  // case: SWHJ9-C-0289@v1
  test("[SWHJ9-C-0289] creating an account with status, contact info and card sets the status and returns null", async ({ request }) => {
    const b = await run(request, "account.create", { accountId: "acct-289", status: "active", contactInfo: { givenName: "A" }, creditCard: { cardNumber: "9" }, postCreate: true });
    expect(b.error).toBeUndefined();
    expect(b.result.status).toBe("active");
    expect(b.result.contactInfo).toMatchObject({ givenName: "A" });
    expect(b.result.creditCard).toMatchObject({ cardNumber: "9" });
    // the create operation's own return value is reported as `returned`; it must be present and null
    expect(b).toHaveProperty("returned", null);
  });

  // case: SWHJ9-C-0290@v1
  test("[SWHJ9-C-0290] any account status, including null, is accepted without validation", async ({ request }) => {
    expect((await res(request, "account.setStatus", { accountId: "acct-290", status: "bogus" })).status).toBe("bogus");
    expect((await res(request, "account.setStatus", { accountId: "acct-290", status: null })).status).toBeNull();
  });

  // case: SWHJ9-C-0291@v1
  test("[SWHJ9-C-0291] the facade user id is read and written directly with no validation", async ({ request }) => {
    expect((await res(request, "facade.setUserId", { userId: null })).userId).toBeNull();
    expect((await res(request, "facade.setUserId", { userId: "" })).userId).toBe("");
    expect((await res(request, "facade.setUserId", { userId: "carol" })).userId).toBe("carol");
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

  // case: SWHJ9-C-0280@v1
  test("[SWHJ9-C-0280] creating a user with a null name or password is a null-pointer failure; empty values are accepted", async ({ request }) => {
    expect((await failure(request, "user.create", { userName: null, password: "x" })).errorType).toBe("NullPointerException");
    expect((await failure(request, "user.create", { userName: `n-${Date.now()}`, password: null })).errorType).toBe("NullPointerException");
    const b = await run(request, "user.create", { userName: "", password: "" });
    expect(b.error).toBeUndefined();
  });

  // case: SWHJ9-C-0281@v1
  test("[SWHJ9-C-0281] matching a null password is a null-pointer failure", async ({ request }) => {
    const name = `np-${Date.now()}`;
    await res(request, "user.create", { userName: name, password: "a" });
    expect((await failure(request, "user.matchPassword", { userName: name, password: null })).errorType).toBe("NullPointerException");
  });

  // case: SWHJ9-C-0286@v1
  test("[SWHJ9-C-0286] sign-on creates a user as given, with no validation and no password hashing", async ({ request }) => {
    const name = `bob-${Date.now()}`;
    await res(request, "signon.createUser", { userName: name, password: "pw" });
    expect((await res(request, "user.find", { userName: name })).password).toBe("pw");
    const dup = await failure(request, "signon.createUser", { userName: name, password: "pw" });
    expect(dup.error ?? dup.errorType).toBeTruthy();
  });

  // case: SWHJ9-C-0292@v1
  test("[SWHJ9-C-0292] a successful user creation stores the user name as the facade user id and returns no response", async ({ request }) => {
    const name = `fac-${Date.now()}`;
    const b = await run(request, "controller.createUser", { userName: name, password: "" });
    expect(b.error).toBeUndefined();
    expect(b.result ?? null).toBeNull();
    expect((await res(request, "facade.get", {})).userId).toBe(name);
  });
});
