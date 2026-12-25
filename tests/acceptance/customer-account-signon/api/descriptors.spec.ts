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



  // case: SWHJ9-C-0093@v1
  test("[SWHJ9-C-0093] the application includes customer-ejb.jar", async ({ request }) => {
    expect(await desc(request, "modules")).toContain("customer-ejb.jar");
  });

  // case: SWHJ9-C-0094@v1
  test("[SWHJ9-C-0094] the application includes signon-ejb.jar", async ({ request }) => {
    expect(await desc(request, "modules")).toContain("signon-ejb.jar");
  });
});

test.describe("customer-account-signon: web descriptor", () => {



  // case: SWHJ9-C-0108@v1
  test("[SWHJ9-C-0108] a local entity bean reference ejb/Customer exists", async ({ request }) => {
    expect((await desc(request, "web")).ejbLocalRefs["ejb/Customer"]).toBe("entity");
  });

  // case: SWHJ9-C-0109@v1
  test("[SWHJ9-C-0109] a local entity bean reference ejb/Account exists", async ({ request }) => {
    expect((await desc(request, "web")).ejbLocalRefs["ejb/Account"]).toBe("entity");
  });

  // case: SWHJ9-C-0110@v1
  test("[SWHJ9-C-0110] a local entity bean reference ejb/Profile exists", async ({ request }) => {
    expect((await desc(request, "web")).ejbLocalRefs["ejb/Profile"]).toBe("entity");
  });

  // case: SWHJ9-C-0111@v1
  test("[SWHJ9-C-0111] a local entity bean reference ejb/User exists", async ({ request }) => {
    expect((await desc(request, "web")).ejbLocalRefs["ejb/User"]).toBe("entity");
  });
});

test.describe("customer-account-signon: container security", () => {













});

test.describe("customer-account-signon: EJB references and bindings", () => {
  // case: SWHJ9-C-0107@v1
  test("[SWHJ9-C-0107] the sign-on component is reached through a local session bean reference", async ({ request }) => {
    expect((await desc(request, "web")).ejbLocalRefs["ejb/SignOn"]).toBe("session");
  });

  // case: SWHJ9-C-0136@v1
  test("[SWHJ9-C-0136] the controller reaches the sign-on component through a local reference", async ({ request }) => {
    expect((await res(request, "controller.signonReference")).local).toBe(true);
  });

  // case: SWHJ9-C-0137@v1
  test("[SWHJ9-C-0137] the facade reaches the customer entity through a local reference", async ({ request }) => {
    expect((await res(request, "facade.customerReference")).local).toBe(true);
  });

  // case: SWHJ9-C-0142@v1
  test("[SWHJ9-C-0142] Account.ejb/CreditCard resolves to ejb/petstore/customer/CreditCard", async ({ request }) => {
    expect((await desc(request, "jndi"))["Account.ejb/CreditCard"]).toBe("ejb/petstore/customer/CreditCard");
  });

  // case: SWHJ9-C-0143@v1
  test("[SWHJ9-C-0143] Account.ejb/ContactInfo resolves to ejb/petstore/customer/ContactInfo", async ({ request }) => {
    expect((await desc(request, "jndi"))["Account.ejb/ContactInfo"]).toBe("ejb/petstore/customer/ContactInfo");
  });

  // case: SWHJ9-C-0144@v1
  test("[SWHJ9-C-0144] Customer resolves to ejb/petstore/customer/Customer", async ({ request }) => {
    expect((await desc(request, "jndi"))["Customer"]).toBe("ejb/petstore/customer/Customer");
  });

  // case: SWHJ9-C-0145@v1
  test("[SWHJ9-C-0145] Customer.ejb/Account resolves to ejb/petstore/customer/Account", async ({ request }) => {
    expect((await desc(request, "jndi"))["Customer.ejb/Account"]).toBe("ejb/petstore/customer/Account");
  });

  // case: SWHJ9-C-0146@v1
  test("[SWHJ9-C-0146] Profile resolves to ejb/petstore/customer/Profile", async ({ request }) => {
    expect((await desc(request, "jndi"))["Profile"]).toBe("ejb/petstore/customer/Profile");
  });

  // case: SWHJ9-C-0147@v1
  test("[SWHJ9-C-0147] ejb/SignOn resolves to ejb/petstore/signon/SignOn", async ({ request }) => {
    expect((await desc(request, "jndi"))["ejb/SignOn"]).toBe("ejb/petstore/signon/SignOn");
  });

  // case: SWHJ9-C-0148@v1
  test("[SWHJ9-C-0148] ShoppingClientFacadeEJB.ejb/Customer resolves to ejb/petstore/customer/Customer", async ({ request }) => {
    expect((await desc(request, "jndi"))["ShoppingClientFacadeEJB.ejb/Customer"]).toBe("ejb/petstore/customer/Customer");
  });


  // case: SWHJ9-C-0262@v1
  test("[SWHJ9-C-0262] the controller has a string setting for the signOn event handler", async ({ request }) => {
    const s = await desc(request, "controller-settings");
    const key = Object.keys(s).find((k) => /signOn/i.test(k));
    expect(key, "a setting for the signOn handler").toBeDefined();
    expect(s[key!]).toBe("string");
  });




  // case: SWHJ9-C-0266@v1
  test("[SWHJ9-C-0266] the user bean is bound at ejb/petstore/signon/User with username_password, realm default, required, and supported transport", async ({ request }) => {
    const u = (await desc(request, "vendor")).User;
    expect(u.jndiName).toBe("ejb/petstore/signon/User");
    expect(u.asContext).toMatchObject({ method: "username_password", realm: "default", required: true });
    expect(u.transport).toMatchObject({ integrity: "supported", confidentiality: "supported", trustInTarget: "supported", trustInClient: "supported" });
    expect(u.sasContext.callerPropagation).toBe("supported");
  });

  // case: SWHJ9-C-0267@v1
  test("[SWHJ9-C-0267] the sign-on bean is bound at ejb/petstore/signon/SignOn and requires username_password in realm default", async ({ request }) => {
    const s = (await desc(request, "vendor")).SignOn;
    expect(s.jndiName).toBe("ejb/petstore/signon/SignOn");
    expect(s.asContext).toMatchObject({ method: "username_password", realm: "default" });
  });

  // case: SWHJ9-C-0268@v1
  test("[SWHJ9-C-0268] the async sender has supported transport, realm default and required false; the sign-on bean requires authentication", async ({ request }) => {
    const v = await desc(request, "vendor");
    expect(v.AsyncSender.transport).toMatchObject({ integrity: "supported", confidentiality: "supported", trustInTarget: "supported", trustInClient: "supported" });
    expect(v.AsyncSender.asContext).toMatchObject({ realm: "default", required: false });
    expect(v.SignOn.asContext.required).toBe(true);
    expect(v.SignOn.sasContext.callerPropagation).toBe("supported");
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
