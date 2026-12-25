import { expect, test } from "@playwright/test";
import { desc, flow, res, run, uid } from "./harness";

// Written from the approved cases of customer-account-signon (deployment facts, WAF flow and
// security rules); each test cites its case above it. GET /api/account/descriptors/{name}:
//   session-timeouts -> { storefront, admin, supplier, application } minutes
//   security -> { applications: { SupplierEAR: { roles } }, modules: { admin | supplier: { roles,
//     loginConfig: { method, loginPage, errorPage, realm }, roleMapping: { administrator: { principal,
//     group } }, contextRoot, warName, unprotected: [paths], protected: [paths] } } }
//   web -> { filters: [names], filterMappings: [names in declared order], listeners: [names],
//     ejbLocalRefs: { "<ref>": "session" | "entity" } }
//   modules -> [jar names]; jndi -> { "<ref>": "<target>" }; controller-settings -> { "<name>": "<type>" }
//   vendor -> { "<bean>": { jndiName, asContext: { method, realm, required }, transport: {...},
//     sasContext: { callerPropagation }, iorSecurity?, resourceRefs? } }
//   permissions -> { "<Bean>": { "<method>|*": "unchecked" | [roles] } }; flow/{path} -> { screen, signInRequired }

test.describe("customer-account-signon: timeouts and modules", () => {
  // case: SWHJ9-C-0008@v1
  test("[SWHJ9-C-0008] the storefront session timeout is 15 minutes", async ({ request }) => {
    expect((await desc(request, "session-timeouts")).storefront).toBe(15);
    const user = uid("idle");
    const on = await res(request, "signonFilter.doFilter", { path: "j_signon_check", params: { j_username: user, j_password: "pw" }, users: [{ userName: user, password: "pw" }] });
    expect(on.session.j_signon).toBe(true);
    expect((await res(request, "session.idle", { scope: "storefront", userName: user, minutes: 15 })).expired).toBe(true);
  });

  // case: SWHJ9-C-0017@v1
  test("[SWHJ9-C-0017] the sign-on session timeout is 15 and the remember-me cookie is bp_signon", async ({ request }) => {
    const s = await desc(request, "signon");
    expect(s["signon.session.timeoutMinutes"]).toBe(15);
    const user = uid("rc");
    const r = await res(request, "signonFilter.doFilter", { path: "j_signon_check", params: { j_username: user, j_password: "pw", j_remember_username: "on" }, users: [{ userName: user, password: "pw" }] });
    expect(r.cookie).toMatchObject({ name: "bp_signon", value: user });
  });

  // case: SWHJ9-C-0092@v1
  test("[SWHJ9-C-0092] the descriptor session timeout is 30 minutes", async ({ request }) => {
    expect((await desc(request, "session-timeouts")).application).toBe(30);
    expect((await res(request, "session.idle", { scope: "application", minutes: 30 })).expired).toBe(true);
  });

});

test.describe("customer-account-signon: WAF flow", () => {
  // case: SWHJ9-C-0078@v1
  test("[SWHJ9-C-0078] account screens are served without sign-in except EDIT_ACCOUNT", async ({ request }) => {
    for (const [p, s] of [["createnewaccount", "CREATE_ACCOUNT"], ["accountcreated", "ACCOUNT_CREATED"], ["accountedited", "ACCOUNT_UPDATED"]]) {
      expect(await flow(request, p), p).toMatchObject({ screen: s, signInRequired: false });
    }
    expect(await flow(request, "editaccount")).toMatchObject({ screen: "EDIT_ACCOUNT", signInRequired: true });
  });

  // case: SWHJ9-C-0079@v1
  test("[SWHJ9-C-0079] /signin requires sign-in and then shows SIGN_IN_SUCCESS", async ({ request }) => {
    const f = await flow(request, "signin");
    expect(f.signInRequired).toBe(true);
    expect(f.screen).toBe("SIGN_IN_SUCCESS");
    const before = await res(request, "waf.handle", { path: "signin", signedIn: false });
    expect(before.signInRequired).toBe(true);
    expect(before.screen).not.toBe("SIGN_IN_SUCCESS");
    const after = await res(request, "waf.handle", { path: "signin", signedIn: true });
    expect(after.screen).toBe("SIGN_IN_SUCCESS");
  });

});
