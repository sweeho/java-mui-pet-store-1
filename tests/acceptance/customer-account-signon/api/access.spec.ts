import { expect, test } from "@playwright/test";
import { desc, failure, res, rows, run, uid } from "./harness";

// Written from the approved cases of customer-account-signon (roles, encrypted access, message
// components, protected data and credentials); each test cites its case above it. Operations
// (POST /api/account/ops/{name}):
//   access.check { resource, user?, roles?, signedIn?, transport?: "https" | "http" }
//     -> { status, served, redirectedTo?, credentialsAccepted? }
//     resources: "reserved-page", "admin-request-processing", "data-population", "login-form", "login-submit"
//   messageComponents.list -> [names] (the seven message-driven components, mailer included)
//   messageComponent.send { component, credentials?: { userName, password, realm } } -> { accepted, callerIdentity? }
//   messageComponent.security { component } -> { realm, authentication, transport: {...}, callerPropagation }
//   queue.connect { component } -> { identity }
//   service.call { service: "account" | "customer", credentials?: { userName, password, roles } } -> { accepted, status }
//   data.access { resource: "contact-info" | "address" | "profile" | "credit-card" | "account",
//     action: "read" | "change", caller: { signedIn?, roles?, owner? } } -> { status, data?, saved? }
//   contactInfo.changeWithAddress { userId, contactInfo, address, inject? } -> {}; contactInfo.get { userId }
//   credentials.access { action: "read" | "set" | "check" | "create" | "remove", caller: "signon-service" |
//     "administrator" | "other", userName } -> { status, password? }
//   logout.request { signedIn: boolean } -> { sessionEnded, loginAsked, redirected, content }
//   setup.run { installation? } -> { groups: { default: [user names] }, passwords: { <user>: string },
//     mustChangePassword: { <user>: boolean } }
//   user.create { userName, password } / user.matchPassword { userName, password }
// POST /api/account/users { userName, password } creates an account over HTTP.

const ADMIN = { signedIn: true, roles: ["administrator"], transport: "https" };
const OTHER = { signedIn: true, roles: ["customer"], transport: "https" };
const is400 = (n: number) => expect(n).toBe(400);

test.describe("customer-account-signon: administrator role and encrypted access", () => {
  // case: SWHJ9-C-2486@v1
  test("[SWHJ9-C-2486] a user with the administrator role opens an administrator page", async ({ request }) => {
    const r = await res(request, "access.check", { resource: "reserved-page", ...ADMIN });
    expect(r.status).toBe(200);
    expect(r.served).toBe(true);
  });

  // case: SWHJ9-C-2487@v1
  test("[SWHJ9-C-2487] a signed-in user without the administrator role is refused an administrator page", async ({ request }) => {
    const r = await res(request, "access.check", { resource: "reserved-page", ...OTHER });
    expect(r.status).toBe(403);
    expect(r.served).toBe(false);
  });

  // case: SWHJ9-C-2495@v1
  test("[SWHJ9-C-2495] an administrator reaches the reserved page", async ({ request }) => {
    const r = await res(request, "access.check", { resource: "reserved-page", ...ADMIN });
    expect(r.served).toBe(true);
  });

  // case: SWHJ9-C-2496@v1
  test("[SWHJ9-C-2496] a signed-in user without the administrator role is refused the reserved page", async ({ request }) => {
    const r = await res(request, "access.check", { resource: "reserved-page", ...OTHER });
    expect(r.served).toBe(false);
  });

  // case: SWHJ9-C-2490@v1
  test("[SWHJ9-C-2490] the login page and the credentials submission are redirected to https or refused over plain http", async ({ request }) => {
    const page = await res(request, "access.check", { resource: "login-form", transport: "http" });
    expect(page.served === false || /^https:/.test(page.redirectedTo ?? ""), "login page").toBe(true);
    const post = await res(request, "access.check", { resource: "login-submit", transport: "http" });
    expect(post.credentialsAccepted ?? false).toBe(false);
    expect(post.served === false || /^https:/.test(post.redirectedTo ?? ""), "credentials submission").toBe(true);
  });

  // case: SWHJ9-C-2684@v1
  test("[SWHJ9-C-2684] a supplier session has ended after 54 minutes and a new sign-in is needed", async ({ request }) => {
    expect((await res(request, "session.idle", { scope: "supplier", userName: "supplier", minutes: 54 })).expired).toBe(true);
    expect((await res(request, "session.idle", { scope: "supplier", userName: "supplier", minutes: 53 })).expired).toBe(false);
  });

  // case: SWHJ9-C-2685@v1
  test("[SWHJ9-C-2685] an administrator session has ended after 54 minutes and a new sign-in is needed", async ({ request }) => {
    expect((await res(request, "session.idle", { scope: "admin", userName: "jps_admin", minutes: 54 })).expired).toBe(true);
    expect((await res(request, "session.idle", { scope: "admin", userName: "jps_admin", minutes: 53 })).expired).toBe(false);
  });

  // case: SWHJ9-C-2772@v1
  test("[SWHJ9-C-2772] the data population page is not served to a visitor who has not signed in", async ({ request }) => {
    const r = await res(request, "access.check", { resource: "data-population", signedIn: false, transport: "https" });
    expect(r.served).toBe(false);
    expect(r.status === 401 || /login|sign/i.test(r.redirectedTo ?? ""), "asked to sign in").toBe(true);
  });

  // case: SWHJ9-C-2773@v1
  test("[SWHJ9-C-2773] an administrator page is refused to a signed-in user without the administrator role", async ({ request }) => {
    const r = await res(request, "access.check", { resource: "admin-request-processing", ...OTHER });
    expect(r.served).toBe(false);
  });

  // case: SWHJ9-C-2774@v1
  test("[SWHJ9-C-2774] an administrator page is served to an administrator over an encrypted connection", async ({ request }) => {
    const r = await res(request, "access.check", { resource: "data-population", ...ADMIN });
    expect(r.served).toBe(true);
  });

  // case: SWHJ9-C-2775@v1
  test("[SWHJ9-C-2775] an administrator page is not served over an unencrypted connection", async ({ request }) => {
    const r = await res(request, "access.check", { resource: "data-population", ...ADMIN, transport: "http" });
    expect(r.served).toBe(false);
  });

  // case: SWHJ9-C-2780@v1
  test("[SWHJ9-C-2780] the supplier module answers under the path supplier", async ({ request }) => {
    const s = await desc(request, "security");
    expect(s.modules.supplier.contextRoot).toBe("supplier");
  });

  // case: SWHJ9-C-2781@v1
  test("[SWHJ9-C-2781] the user supplier holds the administrator role and is served a reserved page", async ({ request }) => {
    const r = await res(request, "access.check", { resource: "reserved-page", user: "supplier", signedIn: true, transport: "https" });
    expect(r.served).toBe(true);
  });

  // case: SWHJ9-C-2782@v1
  test("[SWHJ9-C-2782] the administrator login form is redirected to https or refused over plain http", async ({ request }) => {
    const r = await res(request, "access.check", { resource: "login-form", transport: "http" });
    expect(r.served === false || /^https:/.test(r.redirectedTo ?? "")).toBe(true);
  });

  // case: SWHJ9-C-2783@v1
  test("[SWHJ9-C-2783] an administrator on an encrypted connection is served the request processing page", async ({ request }) => {
    const r = await res(request, "access.check", { resource: "admin-request-processing", ...ADMIN });
    expect(r.served).toBe(true);
  });

  // case: SWHJ9-C-2784@v1
  test("[SWHJ9-C-2784] a non-administrator on an encrypted connection is refused the request processing page", async ({ request }) => {
    const r = await res(request, "access.check", { resource: "admin-request-processing", ...OTHER });
    expect(r.served).toBe(false);
  });

  // case: SWHJ9-C-2793@v1
  test("[SWHJ9-C-2793] the administrator module answers under the path admin", async ({ request }) => {
    const s = await desc(request, "security");
    expect(s.modules.admin.contextRoot).toBe("admin");
  });

  // case: SWHJ9-C-2794@v1
  test("[SWHJ9-C-2794] the user jps_admin holds the administrator role and is served a reserved page", async ({ request }) => {
    const r = await res(request, "access.check", { resource: "reserved-page", user: "jps_admin", signedIn: true, transport: "https" });
    expect(r.served).toBe(true);
  });
});

test.describe("customer-account-signon: message components and services", () => {
  // case: SWHJ9-C-2738@v1
  test("[SWHJ9-C-2738] a message sent to any of the seven components without credentials is refused", async ({ request }) => {
    const names: string[] = await res(request, "messageComponents.list");
    expect(names).toHaveLength(7);
    for (const component of names) {
      expect((await res(request, "messageComponent.send", { component })).accepted, component).toBe(false);
    }
  });

  // case: SWHJ9-C-2739@v1
  test("[SWHJ9-C-2739] a message from a caller with valid credentials in realm default is accepted", async ({ request }) => {
    const names: string[] = await res(request, "messageComponents.list");
    const r = await res(request, "messageComponent.send", { component: names[0], credentials: { userName: "supplier", password: "x", realm: "default" } });
    expect(r.accepted).toBe(true);
  });

  // case: SWHJ9-C-2740@v1
  test("[SWHJ9-C-2740] the mailer component has the same security settings as the other six", async ({ request }) => {
    const names: string[] = await res(request, "messageComponents.list");
    const settings = await Promise.all(names.map((component) => res(request, "messageComponent.security", { component })));
    for (const s of settings) expect(s).toEqual(settings[0]);
    expect(names.some((n) => /mail/i.test(n))).toBe(true);
  });

  // case: SWHJ9-C-2741@v1
  test("[SWHJ9-C-2741] a message-driven component connects to the queue as j2ee", async ({ request }) => {
    const names: string[] = await res(request, "messageComponents.list");
    for (const component of names) expect((await res(request, "queue.connect", { component })).identity, component).toBe("j2ee");
  });

  // case: SWHJ9-C-2795@v1
  test("[SWHJ9-C-2795] the asynchronous sender refuses a caller without credentials", async ({ request }) => {
    expect((await res(request, "messageComponent.send", { component: "asyncSender" })).accepted).toBe(false);
  });

  // case: SWHJ9-C-2796@v1
  test("[SWHJ9-C-2796] the asynchronous sender accepts a caller authenticated in realm default and carries the identity on", async ({ request }) => {
    const r = await res(request, "messageComponent.send", { component: "asyncSender", credentials: { userName: "supplier", password: "x", realm: "default" } });
    expect(r.accepted).toBe(true);
    expect(r.callerIdentity).toBe("supplier");
  });

  // case: SWHJ9-C-2770@v1
  test("[SWHJ9-C-2770] the account service refuses a caller the way the customer service does", async ({ request }) => {
    const c = { userName: "nobody", password: "x", roles: [] as string[] };
    const a = await res(request, "service.call", { service: "account", credentials: c });
    const b = await res(request, "service.call", { service: "customer", credentials: c });
    expect(a.accepted).toBe(false);
    expect(a.status).toBe(b.status);
  });

  // case: SWHJ9-C-2771@v1
  test("[SWHJ9-C-2771] the account service accepts a caller that meets the customer service's settings", async ({ request }) => {
    const c = { userName: "supplier", password: "x", roles: ["administrator"] };
    expect((await res(request, "service.call", { service: "customer", credentials: c })).accepted).toBe(true);
    expect((await res(request, "service.call", { service: "account", credentials: c })).accepted).toBe(true);
  });
});

test.describe("customer-account-signon: protected customer data and credentials", () => {
  // case: SWHJ9-C-2785@v1
  test("[SWHJ9-C-2785] an anonymous request for a customer's contact information is refused with no data", async ({ request }) => {
    const r = await res(request, "data.access", { resource: "contact-info", action: "read", caller: { signedIn: false } });
    expect(r.status).toBeGreaterThanOrEqual(400);
    expect(r.data ?? null).toBeNull();
  });

  // case: SWHJ9-C-2786@v1
  test("[SWHJ9-C-2786] a signed-in user with the proper role changes an address and the change is saved", async ({ request }) => {
    const r = await res(request, "data.access", { resource: "address", action: "change", caller: { signedIn: true, roles: ["customer"], owner: true } });
    expect(r.saved).toBe(true);
  });

  // case: SWHJ9-C-2787@v1
  test("[SWHJ9-C-2787] when part of a joint contact and address change fails neither part is saved", async ({ request }) => {
    const userId = uid("ca");
    await res(request, "customer.createFull", { userId, contactInfo: { givenName: "Old", address1: "Old St" } });
    await failure(request, "contactInfo.changeWithAddress", { userId, contactInfo: { givenName: "New" }, address: { address1: "New St" }, inject: { fail: "midway" } });
    const c = await res(request, "customer.get", { userId });
    expect(c.contactInfo.givenName).toBe("Old");
    expect(c.contactInfo.address1).toBe("Old St");
  });

  // case: SWHJ9-C-2788@v1
  test("[SWHJ9-C-2788] a caller without authorisation is refused a customer's profile and credit card", async ({ request }) => {
    for (const resource of ["profile", "credit-card"]) {
      const r = await res(request, "data.access", { resource, action: "read", caller: { signedIn: true, roles: [], owner: false } });
      expect(r.status, resource).toBeGreaterThanOrEqual(400);
      expect(r.data ?? null, resource).toBeNull();
    }
  });

  // case: SWHJ9-C-2789@v1
  test("[SWHJ9-C-2789] a caller without authorisation who tries to change an account is refused and nothing changes", async ({ request }) => {
    const r = await res(request, "data.access", { resource: "account", action: "change", caller: { signedIn: true, roles: [], owner: false } });
    expect(r.status).toBeGreaterThanOrEqual(400);
    expect(r.saved ?? false).toBe(false);
  });

  // case: SWHJ9-C-2790@v1
  test("[SWHJ9-C-2790] the signed-in owner of the customer data views it", async ({ request }) => {
    const r = await res(request, "data.access", { resource: "contact-info", action: "read", caller: { signedIn: true, roles: ["customer"], owner: true } });
    expect(r.status).toBe(200);
    expect(r.data).toBeTruthy();
  });

  // case: SWHJ9-C-2797@v1
  test("[SWHJ9-C-2797] a caller that is neither the sign-on service nor an administrator is refused a password", async ({ request }) => {
    const r = await res(request, "credentials.access", { action: "read", caller: "other", userName: "supplier" });
    expect(r.status).toBeGreaterThanOrEqual(400);
    expect(r.password ?? null).toBeNull();
  });

  // case: SWHJ9-C-2798@v1
  test("[SWHJ9-C-2798] no password or readable form of it is returned when user data is read", async ({ request }) => {
    const userName = uid("up");
    await res(request, "user.create", { userName, password: "Visible-pw-1" });
    for (const caller of ["signon-service", "administrator"]) {
      const r = await run(request, "credentials.access", { action: "read", caller, userName });
      expect(JSON.stringify(r), caller).not.toContain("Visible-pw-1");
    }
  });

  // case: SWHJ9-C-2799@v1
  test("[SWHJ9-C-2799] an administrator removes a user", async ({ request }) => {
    const userName = uid("ru");
    await res(request, "user.create", { userName, password: "pw" });
    const r = await res(request, "credentials.access", { action: "remove", caller: "administrator", userName });
    expect(r.status).toBe(200);
    expect(await rows(request, "sign_on", { user_name: userName })).toHaveLength(0);
  });

  // case: SWHJ9-C-2800@v1
  test("[SWHJ9-C-2800] a caller that is neither an administrator nor the sign-on service is refused when removing a user", async ({ request }) => {
    const userName = uid("ru");
    await res(request, "user.create", { userName, password: "pw" });
    const r = await res(request, "credentials.access", { action: "remove", caller: "other", userName });
    expect(r.status).toBeGreaterThanOrEqual(400);
    expect(await rows(request, "sign_on", { user_name: userName })).toHaveLength(1);
  });

  // case: SWHJ9-C-2791@v1
  test("[SWHJ9-C-2791] a signed-in user requesting the logout page ends the session and gets the start page content in the same response", async ({ request }) => {
    const r = await res(request, "logout.request", { signedIn: true });
    expect(r.sessionEnded).toBe(true);
    expect(r.redirected).toBe(false);
    expect(r.content).toBeTruthy();
  });

  // case: SWHJ9-C-2792@v1
  test("[SWHJ9-C-2792] a visitor without a session requesting the logout page is not asked to sign in and gets the start page content", async ({ request }) => {
    const r = await res(request, "logout.request", { signedIn: false });
    expect(r.loginAsked).toBe(false);
    expect(r.content).toBeTruthy();
  });
});

test.describe("customer-account-signon: setup and user validation", () => {
  // case: SWHJ9-C-2735@v1
  test("[SWHJ9-C-2735] the setup procedure creates the group default holding jps_admin and supplier", async ({ request }) => {
    const r = await res(request, "setup.run", {});
    expect(r.groups.default).toEqual(expect.arrayContaining(["jps_admin", "supplier"]));
  });

  // case: SWHJ9-C-2736@v1
  test("[SWHJ9-C-2736] two installations do not receive the same fixed passwords", async ({ request }) => {
    const a = await res(request, "setup.run", { installation: uid("i") });
    const b = await res(request, "setup.run", { installation: uid("i") });
    expect(a.passwords.jps_admin).toBeTruthy();
    expect(a.passwords.jps_admin).not.toBe(b.passwords.jps_admin);
    expect(a.passwords.supplier).not.toBe(b.passwords.supplier);
  });

  // case: SWHJ9-C-2801@v1
  test("[SWHJ9-C-2801] a 26-character user ID is rejected with the too-long message", async ({ request }) => {
    const b = await failure(request, "user.create", { userName: "u".repeat(26), password: "pw" });
    expect(b.error).toBe("User ID cant be more than 25 chars long");
  });

  // case: SWHJ9-C-2802@v1
  test("[SWHJ9-C-2802] a 26-character password is rejected with the too-long message", async ({ request }) => {
    const b = await failure(request, "user.create", { userName: uid("lp"), password: "p".repeat(26) });
    expect(b.error).toBe("Password cant be more than 25 chars long");
  });

  // case: SWHJ9-C-2803@v1
  test("[SWHJ9-C-2803] a user ID containing * is rejected with the forbidden-character message", async ({ request }) => {
    const b = await failure(request, "user.create", { userName: "ab*cd", password: "pw" });
    expect(b.error).toBe("User Id cannot have '%' or '*' characters");
  });

  // case: SWHJ9-C-2804@v1
  test("[SWHJ9-C-2804] an empty user ID or a missing password is rejected with a required-value message", async ({ request }) => {
    const a = await failure(request, "user.create", { userName: "", password: "pw" });
    expect(a.error).toMatch(/required/i);
    const b = await failure(request, "user.create", { userName: uid("mp") });
    expect(b.error).toMatch(/required/i);
  });

  // case: SWHJ9-C-2805@v1
  test("[SWHJ9-C-2805] a unique 25-character user ID with a 25-character password is stored", async ({ request }) => {
    const userName = uid("v").padEnd(25, "z").slice(0, 25);
    await res(request, "user.create", { userName, password: "p".repeat(25) });
    expect(await rows(request, "sign_on", { user_name: userName })).toHaveLength(1);
  });

  // case: SWHJ9-C-2806@v1
  test("[SWHJ9-C-2806] the exact password matches", async ({ request }) => {
    const userName = uid("mc");
    await res(request, "user.create", { userName, password: "Secret1" });
    expect(await res(request, "user.matchPassword", { userName, password: "Secret1" })).toBe(true);
  });

  // case: SWHJ9-C-2807@v1
  test("[SWHJ9-C-2807] the same password in another case does not match", async ({ request }) => {
    const userName = uid("mc");
    await res(request, "user.create", { userName, password: "Secret1" });
    expect(await res(request, "user.matchPassword", { userName, password: "secret1" })).toBe(false);
  });

  // case: SWHJ9-C-2808@v1
  test("[SWHJ9-C-2808] a password check without a password is refused with an error", async ({ request }) => {
    const userName = uid("mc");
    await res(request, "user.create", { userName, password: "Secret1" });
    await failure(request, "user.matchPassword", { userName });
  });

  // case: SWHJ9-C-2719@v1
  test("[SWHJ9-C-2719] creating an account with an empty user name is rejected with a 400 problem details answer", async ({ request }) => {
    const r = await request.post("/api/account/users", { data: { userName: "", password: "Str0ng-Passw0rd!" } });
    is400(r.status());
    expect(r.headers()["content-type"]).toContain("problem+json");
  });

  // case: SWHJ9-C-2720@v1
  test("[SWHJ9-C-2720] creating an account with a weak password is rejected and nothing is saved", async ({ request }) => {
    const userName = uid("wk");
    const r = await request.post("/api/account/users", { data: { userName, password: "a" } });
    is400(r.status());
    expect(await rows(request, "sign_on", { user_name: userName })).toHaveLength(0);
  });

  // case: SWHJ9-C-2721@v1
  test("[SWHJ9-C-2721] the password is not present in readable form in the API answer or in storage", async ({ request }) => {
    const userName = uid("nr");
    const password = "Str0ng-Passw0rd!x";
    const r = await request.post("/api/account/users", { data: { userName, password } });
    expect(r.ok()).toBe(true);
    expect(await r.text()).not.toContain(password);
    expect(JSON.stringify(await rows(request, "sign_on", { user_name: userName }))).not.toContain(password);
  });
});
