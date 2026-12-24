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

  // case: SWHJ9-C-0149@v1
  test("[SWHJ9-C-0149] supplier sessions time out after 54 minutes", async ({ request }) => {
    expect((await desc(request, "session-timeouts")).supplier).toBe(54);
  });

  // case: SWHJ9-C-0151@v1
  test("[SWHJ9-C-0151] admin sessions time out after 54 minutes", async ({ request }) => {
    expect((await desc(request, "session-timeouts")).admin).toBe(54);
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
  // case: SWHJ9-C-0020@v1
  test("[SWHJ9-C-0020] the encoding filter mapping is declared before the sign-on filter mapping", async ({ request }) => {
    const m: string[] = (await desc(request, "web")).filterMappings;
    const enc = m.findIndex((n) => /encod/i.test(n));
    const sign = m.findIndex((n) => /sign/i.test(n));
    expect(enc).toBeGreaterThanOrEqual(0);
    expect(sign).toBeGreaterThan(enc);
    const r = await res(request, "filterChain.process", { path: "customer.do", params: { name: "Jürgen Müller" } });
    const ran: string[] = r.order;
    const first = ran.findIndex((n) => /encod/i.test(n));
    const second = ran.findIndex((n) => /sign/i.test(n));
    expect(first).toBe(0);
    expect(second).toBeGreaterThan(first);
  });

  // case: SWHJ9-C-0105@v1
  test("[SWHJ9-C-0105] a sign-on filter is declared", async ({ request }) => {
    expect((await desc(request, "web")).filters.some((n: string) => /sign/i.test(n))).toBe(true);
  });

  // case: SWHJ9-C-0106@v1
  test("[SWHJ9-C-0106] a sign-on attribute listener is registered", async ({ request }) => {
    expect((await desc(request, "web")).listeners.some((n: string) => /sign/i.test(n))).toBe(true);
  });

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
  // case: SWHJ9-C-0009@v1
  test("[SWHJ9-C-0009] the supplier application declares the administrator role", async ({ request }) => {
    expect((await desc(request, "security")).applications.SupplierEAR.roles).toContain("administrator");
  });

  // case: SWHJ9-C-0011@v1
  test("[SWHJ9-C-0011] the web module declares the administrator role", async ({ request }) => {
    expect((await desc(request, "security")).modules.admin.roles).toContain("administrator");
  });

  // case: SWHJ9-C-0013@v1
  test("[SWHJ9-C-0013] the second module declares the administrator role", async ({ request }) => {
    expect((await desc(request, "security")).modules.supplier.roles).toContain("administrator");
  });

  // case: SWHJ9-C-0012@v1
  test("[SWHJ9-C-0012] FORM login uses /login.jsp, /error.jsp and realm default, and a protected URL serves the login page", async ({ request }) => {
    const s = await desc(request, "security");
    for (const m of ["admin", "supplier"]) {
      expect(s.modules[m].loginConfig).toMatchObject({ method: "FORM", loginPage: "/login.jsp", errorPage: "/error.jsp", realm: "default" });
    }
    const f = await flow(request, "AdminRequestProcessor");
    expect(f.signInRequired).toBe(true);
    expect(f.screen).toMatch(/login/i);
  });

  // case: SWHJ9-C-0272@v1
  test("[SWHJ9-C-0272] the supplier module maps administrator to principal supplier and group administrator_group, context root supplier", async ({ request }) => {
    const m = (await desc(request, "security")).modules.supplier;
    expect(m.roleMapping.administrator).toMatchObject({ principal: "supplier", group: "administrator_group" });
    expect(m.contextRoot).toBe("supplier");
    expect(m.warName).toBe("supplier.war");
  });

  // case: SWHJ9-C-0277@v1
  test("[SWHJ9-C-0277] the admin module maps administrator to jps_admin and administrator_group, context root admin, and AsyncSender needs username_password", async ({ request }) => {
    const sec = await desc(request, "security");
    expect(sec.modules.admin.roleMapping.administrator).toMatchObject({ principal: "jps_admin", group: "administrator_group" });
    expect(sec.modules.admin.contextRoot).toBe("admin");
    expect(sec.modules.admin.warName).toBe("petstoreadmin.war");
    const a = (await desc(request, "vendor")).AsyncSender;
    expect(a.asContext).toMatchObject({ method: "username_password", realm: "default", required: true });
    expect(a.transport).toMatchObject({ integrity: "supported", confidentiality: "supported", trustInTarget: "supported", trustInClient: "supported" });
    expect(a.sasContext.callerPropagation).toBe("supported");
  });

  // case: SWHJ9-C-0269@v1
  test("[SWHJ9-C-0269] /Populate is served without authentication", async ({ request }) => {
    const f = await flow(request, "Populate");
    expect(f.signInRequired).toBe(false);
  });

  // case: SWHJ9-C-0273@v1
  test("[SWHJ9-C-0273] only /AdminRequestProcessor is protected, /ApplRequestProcessor is not", async ({ request }) => {
    expect((await flow(request, "ApplRequestProcessor")).signInRequired).toBe(false);
    expect((await flow(request, "AdminRequestProcessor")).signInRequired).toBe(true);
  });

  // case: SWHJ9-C-0246@v1
  test("[SWHJ9-C-0246] setup creates realm group default with users jps_admin and supplier", async ({ request }) => {
    const r = await res(request, "setup.run");
    expect(r.groups.default).toEqual(expect.arrayContaining(["jps_admin", "supplier"]));
  });

  // case: SWHJ9-C-0247@v1
  test("[SWHJ9-C-0247] the MDB as-context requires authentication", async ({ request }) => {
    const v = await desc(request, "vendor");
    const mdbs = Object.values(v).filter((b) => (b as { kind?: string }).kind === "mdb") as Array<{ asContext: { required: boolean } }>;
    expect(mdbs.length).toBeGreaterThan(0);
    for (const b of mdbs) expect(b.asContext.required).toBe(true);
  });

  // case: SWHJ9-C-0248@v1
  test("[SWHJ9-C-0248] each MDB with a jms/QueueConnectionFactory reference, including completed-order mail, has default principal j2ee", async ({ request }) => {
    const v = await desc(request, "vendor");
    const mdbs = Object.entries(v).filter(([, b]) => (b as { kind?: string }).kind === "mdb" && (b as { resourceRefs?: Record<string, unknown> }).resourceRefs?.["jms/QueueConnectionFactory"]);
    expect(mdbs.map(([n]) => n).some((n) => /completed.*order.*mail|mail/i.test(n))).toBe(true);
    for (const [, b] of mdbs) expect((b as { resourceRefs: Record<string, { principal: string }> }).resourceRefs["jms/QueueConnectionFactory"].principal).toBe("j2ee");
  });

  // case: SWHJ9-C-0274@v1
  test("[SWHJ9-C-0274] ContactInfo methods carry no role restriction and no Address permission or roles are declared", async ({ request }) => {
    const p = await desc(request, "permissions");
    expect(p.ContactInfo["*"]).toBe("unchecked");
    expect(p.Address ?? null).toBeNull();
    expect((await desc(request, "security")).modules.admin.roles).not.toContain("Address");
    const noRole = { caller: { roles: [] as string[] } };
    const r = await res(request, "account.create", { accountId: uid("ci"), status: "active", contactInfo: { givenName: "A", city: "Town" }, creditCard: { cardNumber: "1" }, postCreate: true, ...noRole });
    expect(r.contactInfo).toMatchObject({ givenName: "A", city: "Town" });
  });

  // case: SWHJ9-C-0275@v1
  test("[SWHJ9-C-0275] all methods of Profile, Address, ContactInfo and CreditCard are unchecked", async ({ request }) => {
    const p = await desc(request, "permissions");
    for (const b of ["Profile", "Address", "ContactInfo", "CreditCard"]) expect(p[b]?.["*"] ?? p[b], b).toBe("unchecked");
    expect(p.Customer ?? null).toBeNull();
    expect(p.Account ?? null).toBeNull();
    const noRole = { caller: { roles: [] as string[] } };
    const prof = await run(request, "profile.create", { preferredLanguage: "ja_JP", favoriteCategory: "DOGS", myListPreference: true, bannerPreference: false, ...noRole });
    expect(prof.error).toBeUndefined();
    expect(prof.state).toMatchObject({ preferredLanguage: "ja_JP", favoriteCategory: "DOGS" });
    const acct = await res(request, "account.create", { accountId: uid("ac"), status: "active", contactInfo: { givenName: "B", address1: "1 A St" }, creditCard: { cardNumber: "7" }, postCreate: true, ...noRole });
    expect(acct.contactInfo).toMatchObject({ givenName: "B", address1: "1 A St" });
    expect(acct.creditCard).toMatchObject({ cardNumber: "7" });
  });

  // case: SWHJ9-C-0278@v1
  test("[SWHJ9-C-0278] User password operations need no role", async ({ request }) => {
    const p = (await desc(request, "permissions")).User;
    for (const m of ["getPassword", "setPassword", "matchPassword", "create", "remove"]) expect(p[m] ?? p["*"], m).toBe("unchecked");
    const noRole = { caller: { roles: [] as string[] } };
    const name = uid("nr");
    await res(request, "user.create", { userName: name, password: "a", ...noRole });
    expect(await res(request, "user.getPassword", { userName: name, ...noRole })).toBe("a");
    await res(request, "user.setPassword", { userName: name, password: "b", ...noRole });
    expect(await res(request, "user.matchPassword", { userName: name, password: "b", ...noRole })).toBe(true);
    await res(request, "user.remove", { userName: name, ...noRole });
  });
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

  // case: SWHJ9-C-0194@v1
  test("[SWHJ9-C-0194] the sign-on service is a stateless session bean with container-managed transactions and caller identity", async ({ request }) => {
    expect((await desc(request, "vendor")).SignOn).toMatchObject({ kind: "session", stateless: true, transactionType: "Container", runAs: "caller" });
  });

  // case: SWHJ9-C-0262@v1
  test("[SWHJ9-C-0262] the controller has a string setting for the signOn event handler", async ({ request }) => {
    const s = await desc(request, "controller-settings");
    const key = Object.keys(s).find((k) => /signOn/i.test(k));
    expect(key, "a setting for the signOn handler").toBeDefined();
    expect(s[key!]).toBe("string");
  });

  // case: SWHJ9-C-0263@v1
  test("[SWHJ9-C-0263] the controller has a string setting for the customer event handler", async ({ request }) => {
    const s = await desc(request, "controller-settings");
    const key = Object.keys(s).find((k) => /customer/i.test(k));
    expect(key, "a setting for the customer handler").toBeDefined();
    expect(s[key!]).toBe("string");
  });

  // case: SWHJ9-C-0264@v1
  test("[SWHJ9-C-0264] the controller has a string setting for the createUser event handler", async ({ request }) => {
    const s = await desc(request, "controller-settings");
    const key = Object.keys(s).find((k) => /createUser/i.test(k));
    expect(key, "a setting for the createUser handler").toBeDefined();
    expect(s[key!]).toBe("string");
  });

  // case: SWHJ9-C-0265@v1
  test("[SWHJ9-C-0265] the account bean is published at ejb/petstore/customer/Account with no IOR security", async ({ request }) => {
    const v = await desc(request, "vendor");
    expect(v.Account.jndiName).toBe("ejb/petstore/customer/Account");
    expect(v.Account.iorSecurity ?? null).toBeNull();
    for (const b of ["Customer", "Profile", "CreditCard"]) expect(v[b].iorSecurity ?? null, b).not.toBeNull();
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
  // case: SWHJ9-C-0076@v1
  test("[SWHJ9-C-0076] /updateaccount runs the account handler and shows ACCOUNT_UPDATED, missing data shows MISSING_FORM_DATA", async ({ request }) => {
    const ok = await res(request, "waf.handle", { path: "updateaccount" });
    expect(ok.handler).toMatch(/account/i);
    expect(ok.screen).toBe("ACCOUNT_UPDATED");
    expect((await res(request, "waf.handle", { path: "updateaccount", missingFormData: true })).screen).toBe("MISSING_FORM_DATA");
    expect((await flow(request, "missingformdata")).screen).toBe("MISSING_FORM_DATA");
  });

  // case: SWHJ9-C-0077@v1
  test("[SWHJ9-C-0077] a sign-in exception shows SIGN_IN_ERROR", async ({ request }) => {
    expect((await res(request, "waf.handle", { path: "verifysignin", exception: "SignInException" })).screen).toBe("SIGN_IN_ERROR");
  });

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

  // case: SWHJ9-C-0080@v1
  test("[SWHJ9-C-0080] the default screen is MAIN, the sign-in screen SIGN_IN and the sign-in error screen SIGN_IN_ERROR", async ({ request }) => {
    expect(await desc(request, "waf-flow")).toMatchObject({ defaultScreen: "MAIN", signInScreen: "SIGN_IN", signInErrorScreen: "SIGN_IN_ERROR" });
  });

  // case: SWHJ9-C-0090@v1
  test("[SWHJ9-C-0090] a sign-out request runs the sign-out handler and shows SIGN_OUT", async ({ request }) => {
    const r = await res(request, "waf.handle", { path: "signout" });
    expect(r.handler).toMatch(/sign.?out/i);
    expect(r.screen).toBe("SIGN_OUT");
  });

  // case: SWHJ9-C-0091@v1
  test("[SWHJ9-C-0091] a sign-in handler result of 1 shows SIGN_IN_SUCCESS", async ({ request }) => {
    expect((await res(request, "waf.handle", { path: "verifysignin", result: 1 })).screen).toBe("SIGN_IN_SUCCESS");
  });

  // case: SWHJ9-C-0296@v1
  test("[SWHJ9-C-0296] an account handler result of 1 or 2 at /validatenewaccount shows ACCOUNT_CREATED", async ({ request }) => {
    for (const result of [1, 2]) expect((await res(request, "waf.handle", { path: "validatenewaccount", result })).screen, `result ${result}`).toBe("ACCOUNT_CREATED");
  });
});
