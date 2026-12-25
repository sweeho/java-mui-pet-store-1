import { expect, test } from "@playwright/test";
import { res, run } from "./harness";

// Written from the approved cases of customer-account-signon (constants and defaults); each test
// cites its case above it. Operations answer { result } on POST /api/account/ops/{name}.

test.describe("customer-account-signon: constants and defaults", () => {
  // case: SWHJ9-C-0152@v1
  test("[SWHJ9-C-0152] the Active account status is 'active'", async ({ request }) => {
    const r = await res(request, "accountStatus.values", {});
    expect(r.ACTIVE).toBe('active');
  });

  // case: SWHJ9-C-0153@v1
  test("[SWHJ9-C-0153] the Disabled account status is 'disabled'", async ({ request }) => {
    const r = await res(request, "accountStatus.values", {});
    expect(r.DISABLED).toBe('disabled');
  });

  // case: SWHJ9-C-0156@v1
  test("[SWHJ9-C-0156] the default preferred language is en_US", async ({ request }) => {
    const r = await res(request, "profileInfo.defaults", {});
    expect(r.preferredLanguage).toBe('en_US');
  });

  // case: SWHJ9-C-0157@v1
  test("[SWHJ9-C-0157] the default my-list preference is true", async ({ request }) => {
    const r = await res(request, "profileInfo.defaults", {});
    expect(r.myListPreference).toBe(true);
  });

  // case: SWHJ9-C-0158@v1
  test("[SWHJ9-C-0158] the default banner preference is true", async ({ request }) => {
    const r = await res(request, "profileInfo.defaults", {});
    expect(r.bannerPreference).toBe(true);
  });

  // case: SWHJ9-C-0190@v1
  test("[SWHJ9-C-0190] the user id maximum length is 25", async ({ request }) => {
    const r = await res(request, "limits", {});
    expect(r.userIdMaxLength).toBe(25);
  });

  // case: SWHJ9-C-0191@v1
  test("[SWHJ9-C-0191] the password maximum length is 25", async ({ request }) => {
    const r = await res(request, "limits", {});
    expect(r.passwordMaxLength).toBe(25);
  });

  // case: SWHJ9-C-0190@v1
  test("[SWHJ9-C-0190] a 26-character user id is refused", async ({ request }) => {
    const b = await run(request, "validate.userId", { value: "u".repeat(26) });
    expect(b.result?.accepted ?? false).toBe(false);
    expect((await res(request, "validate.userId", { value: "u".repeat(25) })).accepted).toBe(true);
  });

  // case: SWHJ9-C-0191@v1
  test("[SWHJ9-C-0191] a 26-character password is refused", async ({ request }) => {
    const b = await run(request, "validate.password", { value: "p".repeat(26) });
    expect(b.result?.accepted ?? false).toBe(false);
    expect((await res(request, "validate.password", { value: "p".repeat(25) })).accepted).toBe(true);
  });
});
