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
