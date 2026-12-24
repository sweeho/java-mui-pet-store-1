import { expect, test } from "@playwright/test";
import { failure, res, run, uid } from "./harness";

// Written from the approved cases of customer-account-signon (sign-on filter, session handling,
// customer actions and events, facade, component manager); each test cites its case above it.
// Operations (POST /api/account/ops/{name}) answer { result?, error?, errorType?, stdout?, stderr? }:
//   signonFilter.init { config: "present" | "missing" } -> { errorPage, signOnPage, protectedResources }
//   signonFilter.doFilter { path, session?, params?, signedOn?, users? } -> { passedDown, forwardedTo?,
//     redirectTo?, session, cookie?: { name, value, maxAge } }; `users` are created first.
//   signonFilter.destroy -> { configReleased }; signonFilter.createSignOn (inject fail) fails.
//   customerAction.perform { action, fields?, pendingEventType? } -> { event?, pendingEventType, session }
//   customerEventHandler.handle { actionType } -> { created, updated, result }
//   componentManager.create { init: "ok" | "failed" } -> { locator }
//   requestProcessor.screenName / process / loadAction, webController.get / create / destroy
//   signonEventHandler.handle { userName, preferredLanguage?, inject? } -> { sessionLocale, cartLocale }

const stderrOf = (b: { stderr?: string[]; stdout?: string[] }) => [...(b.stderr ?? []), ...(b.stdout ?? [])].join("\n");

test.describe("customer-account-signon: sign-on filter", () => {
  // case: SWHJ9-C-0052@v1
  test("[SWHJ9-C-0052] the filter loads error page, sign-on page and protected resources when the config exists, else leaves all three unset", async ({ request }) => {
    const present = await res(request, "signonFilter.init", { config: "present" });
    expect(present.errorPage).toBeTruthy();
    expect(present.signOnPage).toBeTruthy();
    expect(present.protectedResources.length).toBeGreaterThan(0);
    const missing = await res(request, "signonFilter.init", { config: "missing" });
    expect(missing.errorPage ?? null).toBeNull();
    expect(missing.signOnPage ?? null).toBeNull();
    expect(missing.protectedResources ?? null).toBeNull();
  });

  // case: SWHJ9-C-0053@v1
  test("[SWHJ9-C-0053] an unauthenticated request for a protected URL stores j_signon_original_url and forwards to the sign-on page", async ({ request }) => {
    const r = await res(request, "signonFilter.doFilter", { path: "customer.do", signedOn: false });
    expect(r.passedDown).toBe(false);
    expect(r.session.j_signon_original_url).toBe("customer.do");
    expect(r.forwardedTo).toMatch(/^\//);
    const open = await res(request, "signonFilter.doFilter", { path: "index.html", signedOn: false });
    expect(open.passedDown).toBe(true);
  });

  // case: SWHJ9-C-0054@v1
  test("[SWHJ9-C-0054] j_remember_username sets cookie bp_signon for 2678400 seconds whatever the authentication result", async ({ request }) => {
    const user = uid("ck");
    for (const password of ["good", "bad"]) {
      const r = await res(request, "signonFilter.doFilter", { path: "j_signon_check", params: { j_username: user, j_password: password, j_remember_username: "anything" }, users: [{ userName: user, password: "good" }] });
      expect(r.cookie).toMatchObject({ name: "bp_signon", value: user, maxAge: 2678400 });
    }
  });

  // case: SWHJ9-C-0055@v1
  test("[SWHJ9-C-0055] a successful sign-on stores j_signon_username and j_signon and redirects to the original URL, a failure to the error page", async ({ request }) => {
    const user = uid("ok");
    const ok = await res(request, "signonFilter.doFilter", { path: "j_signon_check", params: { j_username: user, j_password: "pw" }, session: { j_signon_original_url: "customer.do" }, users: [{ userName: user, password: "pw" }] });
    expect(ok.session.j_signon_username).toBe(user);
    expect(ok.session.j_signon).toBe(true);
    expect(ok.redirectTo).toBe("customer.do");
    const noUrl = await res(request, "signonFilter.doFilter", { path: "j_signon_check", params: { j_username: user, j_password: "pw" }, users: [{ userName: user, password: "pw" }] });
    expect(noUrl.redirectTo ?? null).toBeNull();
    const bad = await res(request, "signonFilter.doFilter", { path: "j_signon_check", params: { j_username: user, j_password: "nope" }, users: [{ userName: user, password: "pw" }] });
    expect(bad.session.j_signon ?? false).toBe(false);
    expect(bad.redirectTo).toMatch(/signon_error|error/);
  });

  // case: SWHJ9-C-0287@v1
  test("[SWHJ9-C-0287] a sign-on that creates a user sets the signed-on attribute and redirects to the original URL", async ({ request }) => {
    const user = uid("new");
    const r = await res(request, "signonFilter.doFilter", { path: "j_signon_check", params: { j_username: user, j_password: "pw", j_create_user: "true" }, session: { j_signon_original_url: "customer.do" } });
    expect(r.session.j_signon).toBe(true);
    expect(r.redirectTo).toBe("customer.do");
    const none = await res(request, "signonFilter.doFilter", { path: "j_signon_check", params: { j_username: uid("new"), j_password: "pw", j_create_user: "true" } });
    expect(none.session.j_signon).toBe(true);
    expect(none.redirectTo ?? null).toBeNull();
  });

  // case: SWHJ9-C-0226@v1
  test("[SWHJ9-C-0226] destroying the filter releases its configuration", async ({ request }) => {
    expect((await res(request, "signonFilter.destroy")).configReleased).toBe(true);
  });

  // case: SWHJ9-C-0223@v1
  test("[SWHJ9-C-0223] a CreateException or NamingException in the filter becomes a ServletException 'Failed to Create SignOn EJB: caught '", async ({ request }) => {
    for (const fail of ["create", "naming"]) {
      const b = await failure(request, "signonFilter.createSignOn", { inject: { fail } });
      expect(b.errorType).toBe("ServletException");
      expect(b.error).toContain("Failed to Create SignOn EJB: caught ");
    }
  });

  // case: SWHJ9-C-0227@v1
  test("[SWHJ9-C-0227] a sign-on EJB that cannot be created fails with a servlet exception carrying the cause", async ({ request }) => {
    const b = await failure(request, "signonFilter.createSignOn", { inject: { fail: "lookup", message: "boom" } });
    expect(b.errorType).toBe("ServletException");
    expect(b.error).toMatch(/^Failed to Create SignOn EJB: caught .*boom/);
  });

  // case: SWHJ9-C-0238@v1
  test("[SWHJ9-C-0238] the lookup failure error text is 'Failed to Create SignOn EJB: caught '", async ({ request }) => {
    const b = await failure(request, "signonFilter.createSignOn", { inject: { fail: "lookup" } });
    expect(b.error).toContain("Failed to Create SignOn EJB: caught ");
  });

  // case: SWHJ9-C-0103@v1
  test("[SWHJ9-C-0103] after sign-on the user is forwarded to the stored original URL customer.do", async ({ request }) => {
    const user = uid("fw");
    const r = await res(request, "signonFilter.doFilter", { path: "j_signon_check", params: { j_username: user, j_password: "pw" }, session: { j_signon_original_url: "customer.do" }, users: [{ userName: user, password: "pw" }] });
    expect(r.redirectTo ?? r.forwardedTo).toBe("customer.do");
  });

  // case: SWHJ9-C-0225@v1
  test("[SWHJ9-C-0225] the sign-on parameter, session key and cookie names are the stated constants", async ({ request }) => {
    expect(await res(request, "constants.signon")).toMatchObject({
      USERNAME_PARAM: "j_username",
      REMEMBER_PARAM: "j_remember_username",
      SESSION_USERNAME: "j_signon_username",
      SESSION_SIGNON: "j_signon",
      SESSION_ORIGINAL_URL: "j_signon_original_url",
      CREATE_USER: "j_create_user",
      COOKIE: "bp_signon",
    });
  });
});

test.describe("customer-account-signon: session and request handling", () => {
  // case: SWHJ9-C-0042@v1
  test("[SWHJ9-C-0042] signing off with no old locale stores a null locale and returns a null-locale event unvalidated", async ({ request }) => {
    const r = await res(request, "controller.signoff", { oldLocale: null });
    expect(r.newSession.locale ?? null).toBeNull();
    expect(r.event.locale ?? null).toBeNull();
  });

  // case: SWHJ9-C-0043@v1
  test("[SWHJ9-C-0043] a web controller that cannot be created is a runtime error and is not stored in the session", async ({ request }) => {
    const b = await failure(request, "webController.create", { inject: { fail: "lookup", message: "x" } });
    expect(b.error).toContain("Cannot create bean of class WebController: ");
    expect(b.errorType).toBe("RuntimeException");
    expect((await res(request, "webController.stored")).stored).toBe(false);
  });

  // case: SWHJ9-C-0044@v1
  test("[SWHJ9-C-0044] an existing session controller is returned", async ({ request }) => {
    expect((await res(request, "webController.get", { twice: true })).sameInstance).toBe(true);
  });

  // case: SWHJ9-C-0045@v1
  test("[SWHJ9-C-0045] a remove failure while destroying the session controller is ignored and only written to debug output", async ({ request }) => {
    const b = await run(request, "webController.destroy", { inject: { fail: "remove" } });
    expect(b.error).toBeUndefined();
    expect(b.debug ?? b.stdout ?? b.stderr ?? []).not.toHaveLength(0);
  });

  // case: SWHJ9-C-0213@v1
  test("[SWHJ9-C-0213] an event is handled through the session's controller from its component manager; exceptions go to the caller", async ({ request }) => {
    const ok = await res(request, "webEventHandler.handle", { event: "SignOnEvent", userName: "bob" });
    expect(ok.controllerFromComponentManager).toBe(true);
    expect(ok.response).toBeDefined();
    const bad = await failure(request, "webEventHandler.handle", { event: "SignOnEvent", inject: { fail: "event" } });
    expect(bad.errorType).toBe("EventException");
  });

  // case: SWHJ9-C-0214@v1
  test("[SWHJ9-C-0214] only the signed-on attribute with Boolean true triggers sign-on; an event error is printed and processing continues", async ({ request }) => {
    expect((await res(request, "signonNotifier.attributeAdded", { name: "j_signon", value: true, userName: "bob" })).handled).toBe(true);
    expect((await res(request, "signonNotifier.attributeAdded", { name: "other", value: true })).handled).toBe(false);
    expect((await res(request, "signonNotifier.attributeAdded", { name: "j_signon", value: false })).handled).toBe(false);
    const b = await run(request, "signonNotifier.attributeAdded", { name: "j_signon", value: true, userName: "bob", inject: { fail: "event" } });
    expect(b.error).toBeUndefined();
    expect(stderrOf(b)).toContain("SignOnNotifier Error handling event ");
  });

  // case: SWHJ9-C-0215@v1
  test("[SWHJ9-C-0215] the event mapping is returned when the servlet context has one for the event class, else null", async ({ request }) => {
    const hit = await res(request, "eventMappings.lookup", { source: "servletContext", className: "com.sun.j2ee.blueprints.petstore.controller.events.SignOnEvent" });
    expect(hit).not.toBeNull();
    expect(await res(request, "eventMappings.lookup", { source: "servletContext", className: "no.such.Event" })).toBeNull();
  });

  // case: SWHJ9-C-0216@v1
  test("[SWHJ9-C-0216] destroying a session destroys its web controller and swallows any exception silently", async ({ request }) => {
    expect((await res(request, "session.destroy", {})).controllerDestroyed).toBe(true);
    const b = await run(request, "session.destroy", { inject: { fail: "remove" } });
    expect(b.error).toBeUndefined();
    expect(stderrOf(b)).toBe("");
  });

  // case: SWHJ9-C-0217@v1
  test("[SWHJ9-C-0217] URL mappings and event mappings are loaded from servlet context attributes on init", async ({ request }) => {
    const r = await res(request, "requestProcessor.init", { urlMappings: { "a.do": { action: "A" } }, eventMappings: { E: { ejbActionClass: "X" } } });
    expect(r.urlMappingsLoaded).toBe(true);
    expect(r.eventMappingsLoaded).toBe(true);
  });

  // case: SWHJ9-C-0218@v1
  test("[SWHJ9-C-0218] a URL mapping is returned when loaded and null otherwise", async ({ request }) => {
    const args = { urlMappings: { "a.do": { action: "A" } } };
    expect(await res(request, "requestProcessor.urlMapping", { ...args, key: "a.do" })).not.toBeNull();
    expect(await res(request, "requestProcessor.urlMapping", { ...args, key: "b.do" })).toBeNull();
  });

  // case: SWHJ9-C-0219@v1
  test("[SWHJ9-C-0219] an event mapping is returned by event class name when loaded and null otherwise", async ({ request }) => {
    const args = { eventMappings: { "pkg.E": { ejbActionClass: "X" } } };
    expect(await res(request, "requestProcessor.eventMapping", { ...args, className: "pkg.E" })).not.toBeNull();
    expect(await res(request, "requestProcessor.eventMapping", { ...args, className: "pkg.F" })).toBeNull();
  });

  // case: SWHJ9-C-0220@v1
  test("[SWHJ9-C-0220] removing any attribute does nothing and removing the signed-on attribute triggers no sign-on", async ({ request }) => {
    for (const name of ["x", "j_signon"]) {
      const r = await res(request, "signonNotifier.attributeRemoved", { name });
      expect(r.handled).toBe(false);
    }
  });

  // case: SWHJ9-C-0047@v1
  test("[SWHJ9-C-0047] the screen name falls back to the whole URI when there is no mapping or it is not an action", async ({ request }) => {
    expect(await res(request, "requestProcessor.screenName", { uri: "plain", mappings: {} })).toBe("plain");
    expect(await res(request, "requestProcessor.screenName", { uri: "x.screen", mappings: { "x.screen": { screen: "x" } } })).toBe("x.screen");
  });

  // case: SWHJ9-C-0048@v1
  test("[SWHJ9-C-0048] a request runs servlet context, doStart, perform, controller handling and doEnd in order", async ({ request }) => {
    const r = await res(request, "requestProcessor.process", { url: "customer.do", actionReturnsEvent: true });
    expect(r.calls).toEqual(["setServletContext", "doStart", "perform", "handleEvent", "doEnd"]);
    expect(r.doEndResponse).not.toBeNull();
    const none = await res(request, "requestProcessor.process", { url: "customer.do", actionReturnsEvent: false });
    expect(none.calls).not.toContain("handleEvent");
    expect(none.doEndResponse ?? null).toBeNull();
    expect((await failure(request, "requestProcessor.process", { url: "customer.do", inject: { fail: "html" } })).errorType).toBe("HTMLActionException");
    expect((await failure(request, "requestProcessor.process", { url: "customer.do", noComponentManager: true })).errorType).toBe("NullPointerException");
  });

  // case: SWHJ9-C-0049@v1
  test("[SWHJ9-C-0049] an action that fails to load is printed to stderr and null is returned", async ({ request }) => {
    const b = await run(request, "requestProcessor.loadAction", { url: "bad.do", inject: { fail: "load", message: "nope" } });
    expect(b.result).toBeNull();
    expect(stderrOf(b)).toContain("RequestProcessor caught loading action: ");
  });

  // case: SWHJ9-C-0050@v1
  test("[SWHJ9-C-0050] the component manager holds the shared service locator, or null when initialisation failed", async ({ request }) => {
    expect((await res(request, "componentManager.create", { init: "ok" })).locator).not.toBeNull();
    expect((await res(request, "componentManager.create", { init: "failed" })).locator ?? null).toBeNull();
  });

  // case: SWHJ9-C-0051@v1
  test("[SWHJ9-C-0051] creating an HTTP session refreshes the service locator and stores the component manager", async ({ request }) => {
    const r = await res(request, "session.create");
    expect(r.locatorRefreshed).toBe(true);
    expect(r.componentManagerStored).toBe(true);
  });

  // case: SWHJ9-C-0285@v1
  test("[SWHJ9-C-0285] component manager lookup errors are written with their prefixes and null is returned", async ({ request }) => {
    const finder = await run(request, "componentManager.getCustomer", { inject: { fail: "finder" } });
    expect(finder.result ?? null).toBeNull();
    expect(stderrOf(finder)).toContain("PetstoreComponentManager finder error: ");
    const other = await run(request, "componentManager.getCustomer", { inject: { fail: "other" } });
    expect(other.result ?? null).toBeNull();
    expect(stderrOf(other)).toMatch(/PetstoreComponentManager error: /);
    expect(stderrOf(other)).not.toContain("finder error");
    expect(other.facadeUserIdSet ?? false).toBe(false);
  });
});

test.describe("customer-account-signon: customer actions and facade", () => {
  // case: SWHJ9-C-0015@v1
  test("[SWHJ9-C-0015] creation fails with 'could not lookup ejb. Exception is ' when the EJB lookup fails", async ({ request }) => {
    const b = await failure(request, "controller.create", { inject: { fail: "lookup", message: "gone" } });
    expect(b.errorType).toBe("CreateException");
    expect(b.error).toMatch(/^could not lookup ejb\. Exception is .*gone/);
  });

  // case: SWHJ9-C-0056@v1
  test("[SWHJ9-C-0056] an unknown or missing customer action produces no event", async ({ request }) => {
    expect((await res(request, "customerAction.perform", { action: "foo" })).event ?? null).toBeNull();
    expect((await res(request, "customerAction.perform", {})).event ?? null).toBeNull();
  });

  // case: SWHJ9-C-0057@v1
  test("[SWHJ9-C-0057] with a pending create event type the signed-on marker is replaced by true and the type resets to -1", async ({ request }) => {
    const r = await res(request, "customerAction.perform", { action: "noop", pendingEventType: "create", session: { j_signon: false } });
    expect(r.session.j_signon).toBe(true);
    expect(r.pendingEventType).toBe(-1);
    const other = await res(request, "customerAction.perform", { action: "noop", pendingEventType: -1, session: { j_signon: false } });
    expect(other.session.j_signon).toBe(false);
    expect(other.pendingEventType).toBe(-1);
  });

  // case: SWHJ9-C-0228@v1
  test("[SWHJ9-C-0228] action=create builds a CREATE customer event from the _a contact fields, card and profile, and records the pending type; update records none", async ({ request }) => {
    const fields = { given_name_a: "Duke", family_name_a: "B", city_a: "Sunville", card_number: "0100", language: "en_US", favorite_category: "DOGS" };
    const c = await res(request, "customerAction.perform", { action: "create", fields });
    expect(c.event.actionType).toBe(2);
    expect(c.event.contactInfo).toMatchObject({ givenName: "Duke", familyName: "B", city: "Sunville" });
    expect(c.event.creditCard.cardNumber).toBe("0100");
    expect(c.pendingEventType).not.toBe(-1);
    const u = await res(request, "customerAction.perform", { action: "update", fields, pendingEventType: -1 });
    expect(u.event.actionType).toBe(1);
    expect(u.pendingEventType).toBe(-1);
  });

  // case: SWHJ9-C-0229@v1
  test("[SWHJ9-C-0229] a blank language or favorite category refuses nothing; the checkbox presence sets the preferences", async ({ request }) => {
    const blank = await res(request, "customerAction.perform", { action: "create", fields: { language: "  ", favorite_category: "" } });
    expect(blank.event).not.toBeNull();
    expect(blank.missing ?? null).toBeNull();
    const on = await res(request, "customerAction.perform", { action: "create", fields: { language: "en_US", favorite_category: "CATS", mylist_on: "on", banners_on: "on" } });
    expect(on.event.profileInfo).toMatchObject({ myListPreference: true, bannerPreference: true });
    const off = await res(request, "customerAction.perform", { action: "create", fields: { language: "en_US", favorite_category: "CATS" } });
    expect(off.event.profileInfo).toMatchObject({ myListPreference: false, bannerPreference: false });
  });

  // case: SWHJ9-C-0283@v1
  test("[SWHJ9-C-0283] createuser.do with a name and password returns a create-user event carrying both", async ({ request }) => {
    const r = await res(request, "createUserAction.perform", { userName: "bob", password: "pw" });
    expect(r.event).toMatchObject({ userName: "bob", password: "pw" });
  });

  // case: SWHJ9-C-0288@v1
  test("[SWHJ9-C-0288] the pending event type is held in one instance field shared by overlapping requests", async ({ request }) => {
    const r = await res(request, "customerAction.sharedPending", { requests: 2 });
    expect(r.sharedInstanceField).toBe(true);
    expect(r.secondRequestSawPending).toBe(true);
  });

  // case: SWHJ9-C-0058@v1
  test("[SWHJ9-C-0058] a naming failure looking up contact info or the card fails account creation with a create error", async ({ request }) => {
    const b = await failure(request, "account.create", { accountId: uid("a"), status: "active", inject: { fail: "naming" } });
    expect(b.errorType).toBe("CreateException");
    expect(b.error).toContain("ContactInfoEJB error: naming exception looking up contact info or credit card");
  });

  // case: SWHJ9-C-0059@v1
  test("[SWHJ9-C-0059] requesting the customer with no user id fails with the stated message", async ({ request }) => {
    const b = await failure(request, "facade.getCustomer", { userId: null });
    expect(b.error).toContain("ShoppingClientFacade: failed to look up name of customer: userId is not set");
  });

  // case: SWHJ9-C-0060@v1
  test("[SWHJ9-C-0060] a failed customer creation reports 'failed to create customer: caught ' plus the cause", async ({ request }) => {
    const b = await failure(request, "facade.createCustomer", { userId: uid("u"), inject: { fail: "create", message: "why" } });
    expect(b.error).toMatch(/ShoppingClientFacade: failed to create customer: caught .*why/);
  });

  // case: SWHJ9-C-0061@v1
  test("[SWHJ9-C-0061] updating a customer copies contact, card and profile fields and sets the session locale; a missing customer is a null-reference failure", async ({ request }) => {
    const c = await res(request, "customer.createFull", { userId: uid("up") });
    const r = await res(request, "customer.update", { userId: c.userId, contactInfo: { givenName: "New", familyName: "Name", telephone: "1", email: "a@b.c", address1: "x", address2: "y", city: "c", state: "s", zip: "z", country: "Japan" }, creditCard: { cardNumber: "5", cardType: "Duke Express", expiryMonth: "02", expiryYear: "2003" }, profileInfo: { preferredLanguage: "ja_JP", favoriteCategory: "FISH", myListPreference: false, bannerPreference: false } });
    expect(r.customer.contactInfo).toMatchObject({ givenName: "New", familyName: "Name", telephone: "1", email: "a@b.c", city: "c", country: "Japan" });
    expect(r.customer.creditCard).toMatchObject({ cardNumber: "5", cardType: "Duke Express", expiryMonth: "02", expiryYear: "2003" });
    expect(r.customer.profile).toMatchObject({ preferredLanguage: "ja_JP", favoriteCategory: "FISH" });
    expect(r.session.locale).toBe("ja_JP");
    expect((await failure(request, "customer.update", { userId: "no-such-customer", contactInfo: {}, creditCard: {}, profileInfo: {} })).errorType).toBe("NullPointerException");
  });

  // case: SWHJ9-C-0046@v1
  test("[SWHJ9-C-0046] a missing customer or profile makes a NullPointerException propagate", async ({ request }) => {
    expect((await failure(request, "customerEventHandler.handle", { actionType: 1, userId: "missing", profile: null })).errorType).toBe("NullPointerException");
  });

  // case: SWHJ9-C-0062@v1
  test("[SWHJ9-C-0062] a duplicate-account failure shows the duplicate_account screen", async ({ request }) => {
    expect((await res(request, "failure.screen", { failure: "DuplicateAccountException" })).screen).toBe("duplicate_account");
  });

  // case: SWHJ9-C-0284@v1
  test("[SWHJ9-C-0284] a CREATE customer event creates the customer with the facade's user id then updates it; UPDATE only updates; any other does nothing", async ({ request }) => {
    const user = uid("ce");
    const create = await res(request, "customerEventHandler.handle", { actionType: 2, userId: user });
    expect(create.created).toBe(true);
    expect(create.updated).toBe(true);
    expect(create.customerUserId).toBe(user);
    const upd = await res(request, "customerEventHandler.handle", { actionType: 1, userId: user });
    expect(upd).toMatchObject({ created: false, updated: true });
    expect(upd.result ?? null).toBeNull();
    const other = await res(request, "customerEventHandler.handle", { actionType: 9, userId: user });
    expect(other).toMatchObject({ created: false, updated: false });
    expect(other.result ?? null).toBeNull();
  });

  // case: SWHJ9-C-0239@v1
  test("[SWHJ9-C-0239] sign-on sets the session locale and the shopping cart locale from the profile's preferred language", async ({ request }) => {
    const r = await res(request, "signonEventHandler.handle", { userName: uid("lc"), preferredLanguage: "ja_JP" });
    expect(r.sessionLocale).toBe("ja_JP");
    expect(r.cartLocale).toBe("ja_JP");
  });

  // case: SWHJ9-C-0293@v1
  test("[SWHJ9-C-0293] a profile not found at sign-on is ignored without logging, locales stay and the response is null", async ({ request }) => {
    const b = await run(request, "signonEventHandler.handle", { userName: uid("nf"), inject: { fail: "finder" } });
    expect(b.error).toBeUndefined();
    expect(b.result.response ?? null).toBeNull();
    expect(b.result.sessionLocale ?? null).toBeNull();
    expect(b.result.cartLocale ?? null).toBeNull();
    expect(stderrOf(b)).toBe("");
  });
});

test.describe("customer-account-signon: configuration reading", () => {
  const xml = (inner: string) => `<signon-config>${inner}</signon-config>`;

  // case: SWHJ9-C-0205@v1
  test("[SWHJ9-C-0205] the sign-on configuration reads the login page, error page and security-constraint tags", async ({ request }) => {
    const r = await res(request, "signonConfig.parse", { xml: xml("<signon-form-login-page>/signon.screen</signon-form-login-page><signon-form-error-page>/signon_error.screen</signon-form-error-page><security-constraint><web-resource-collection><web-resource-name>c</web-resource-name><url-pattern>/customer.do</url-pattern></web-resource-collection><auth-constraint><role-name>user</role-name></auth-constraint></security-constraint>") });
    expect(r.signOnPage).toBe("/signon.screen");
    expect(r.errorPage).toBe("/signon_error.screen");
    expect(r.protectedResources[0]).toMatchObject({ name: "c", urlPattern: "/customer.do", roles: ["user"] });
  });

  // case: SWHJ9-C-0206@v1
  test("[SWHJ9-C-0206] requesting protected resources with a null root is a null-pointer failure", async ({ request }) => {
    expect((await failure(request, "signonConfig.protectedResources", { xml: null })).errorType).toBe("NullPointerException");
  });

  // case: SWHJ9-C-0207@v1
  test("[SWHJ9-C-0207] the attribute value of the matching child is returned, else an empty string", async ({ request }) => {
    expect(await res(request, "signonConfig.attributeValue", { xml: '<a><b id="7"/></a>', tag: "b", attribute: "id" })).toBe("7");
    expect(await res(request, "signonConfig.attributeValue", { xml: "<a/>", tag: "b", attribute: "id" })).toBe("");
  });

  // case: SWHJ9-C-0208@v1
  test("[SWHJ9-C-0208] reading from an empty matching element fails with a null-pointer error", async ({ request }) => {
    expect((await failure(request, "signonConfig.childValue", { xml: "<a><b/></a>", tag: "b" })).errorType).toBe("NullPointerException");
  });

  // case: SWHJ9-C-0041@v1
  test("[SWHJ9-C-0041] a matching child with no first child fails with a null-pointer error", async ({ request }) => {
    expect((await failure(request, "signonConfig.childValue", { xml: "<a><b></b></a>", tag: "b" })).errorType).toBe("NullPointerException");
  });

  // case: SWHJ9-C-0209@v1
  test("[SWHJ9-C-0209] the first non-null tag value is returned, else an empty string", async ({ request }) => {
    expect(await res(request, "signonConfig.tagValue", { xml: "<a><b>v</b></a>", tag: "b" })).toBe("v");
    expect(await res(request, "signonConfig.tagValue", { xml: "<a/>", tag: "b" })).toBe("");
  });

  // case: SWHJ9-C-0040@v1
  test("[SWHJ9-C-0040] a failure while loading writes to standard error and returns null", async ({ request }) => {
    const b = await run(request, "signonConfig.load", { inject: { fail: "load" } });
    expect(b.result ?? null).toBeNull();
    expect(stderrOf(b)).not.toBe("");
  });

  // case: SWHJ9-C-0221@v1
  test("[SWHJ9-C-0221] a failed lookup of java:comp/env/ejb/User gives an EJBException 'SignOnEJB Got naming exception! '", async ({ request }) => {
    const b = await failure(request, "signon.create", { inject: { fail: "naming", message: "nm" } });
    expect(b.errorType).toBe("EJBException");
    expect(b.error).toMatch(/^SignOnEJB Got naming exception! .*nm/);
  });

  // case: SWHJ9-C-0222@v1
  test("[SWHJ9-C-0222] the sign-on bean's set-context, remove, activate and passivate do nothing", async ({ request }) => {
    for (const c of ["setSessionContext", "remove", "activate", "passivate"]) {
      expect((await res(request, "entity.callback", { bean: "SignOn", callback: c })).changed, c).toBe(false);
    }
  });

  // case: SWHJ9-C-0018@v1
  test("[SWHJ9-C-0018] constructing the exception signals nothing itself", async ({ request }) => {
    const r = await res(request, "exception.construct", { kind: "DuplicateAccountException" });
    expect(r.raised).toBe(false);
    expect(r.constructed).toBe(true);
  });

  // case: SWHJ9-C-0019@v1
  test("[SWHJ9-C-0019] the duplicate-account message is returned as stored with no default", async ({ request }) => {
    expect((await res(request, "exception.construct", { kind: "DuplicateAccountException", message: "dup" })).message).toBe("dup");
    expect((await res(request, "exception.construct", { kind: "DuplicateAccountException" })).message ?? null).toBeNull();
  });
});
