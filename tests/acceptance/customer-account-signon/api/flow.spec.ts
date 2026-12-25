import { readFileSync, existsSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { failure, res, rows, run, uid } from "./harness";

// Written from the approved cases of customer-account-signon (sign-on filter, session handling,
// request dispatch, customer facade and sign-on services); each test cites its case above it.
// Operations (POST /api/account/ops/{name}) answer { result?, error?, errorType?, stdout?, stderr? }:
//   signonFilter.init { config: "present" | "missing" | "invalid" } -> { errorPage, signOnPage, protectedResources }
//   signonFilter.doFilter { path, params?, users?, session?, cookies?, signedOn? } -> { passedDown,
//     forwardedTo?, redirectTo?, session, cookie?: { name, value, maxAge } }
//   session.signOff { language?, cartItems? } -> { succeeded, oldSessionValid, newLanguage, newCartItems }
//   session.start -> { sessionId }; request.process { sessionId, inject? } -> { contextCreated, contextId, storedInSession }
//   session.destroy { sessionId?, inject?, noHolder? } -> { contextReleased, errorShownToUser, debugOutput: [string] }
//   requestProcessor.dispatch { path, mapping?: "action" | "other" | "broken" | none } ->
//     { actionRan, eventRaised, errorReported, failureLogged, errorResponse }
//   controller.handleEvent { sessionId, inject?, concurrent? } -> { response, order }
//   session.markSignedOn { userName, value?, remove?, otherName?, inject? } -> { signOnEventProcessed, userName,
//     sessionHoldsCustomer, logged }
//   session.release { holdsResources, inject? } -> { released, errorShownToUser, sessionEnded }
//   signOnService.setup { inject? } / signOnService.obtain { inject: { fail: "lookup" | "create" } } /
//   signOnService.checkCredentials { userName, password, inject? }
//   facade.customer { userId?, inject? } / facade.createCustomer { userId, inject? } / facade.rememberedUserId
//   customer.update { userId, contactInfo?, creditCard?, profileInfo?, language? } -> { sessionLanguage }
//   customerRequest.process { action, userId, data? } -> { created, updated, changed }
//   customerForm.submit { action, language?, favoriteCategory?, myList?, banners?, userId?, signedOn? } ->
//     { missing: [string], profileSaved, profile, signedOn, sessionChanged }
//   account.signUp { userName?, password?, confirmation? } -> { created, message }
//   account.createUser { userName, password, existing?, inject? } -> { created, duplicate, serviceFailure, cause }
//   session.createUser { userName } -> {}; session.shopper -> { userId }
//   signonEventHandler.handle { userName, preferredLanguage?, inject?, noShopperState? } -> { sessionLocale, cartLocale }
//   contactCard.update { userId, cardNumber?, masked: boolean } -> { storedNumber }

const prot = (request: Parameters<typeof run>[0], path: string, over: Record<string, unknown> = {}) =>
  res(request, "signonFilter.doFilter", { path, ...over });
const logOf = (b: { stderr?: string[]; stdout?: string[] }) => [...(b.stderr ?? []), ...(b.stdout ?? [])].join("\n");

test.describe("customer-account-signon: sign-on filter", () => {
  // case: SWHJ9-C-2505@v1
  test("[SWHJ9-C-2505] a Japanese user name is read as typed by the sign-on check", async ({ request }) => {
    const userName = "山田太郎" + uid("");
    const r = await prot(request, "j_signon_check", { params: { j_username: userName, j_password: "pw" }, users: [{ userName, password: "pw" }], charset: "UTF-8" });
    expect(r.session.j_signon).toBe(true);
    expect(r.session.j_signon_username).toBe(userName);
  });

  // case: SWHJ9-C-2506@v1
  test("[SWHJ9-C-2506] the sign-on check applies to every protected page requested without signing in", async ({ request }) => {
    for (const path of ["customer.do", "createcustomer.do", "editaccount"]) {
      const r = await prot(request, path, { signedOn: false });
      expect(r.passedDown, path).toBe(false);
    }
  });

  // case: SWHJ9-C-2573@v1
  test("[SWHJ9-C-2573] a valid sign-on configuration puts the sign-on page, the error page and the protected resources in effect", async ({ request }) => {
    const r = await res(request, "signonFilter.init", { config: "present" });
    expect(r.signOnPage).toBeTruthy();
    expect(r.errorPage).toBeTruthy();
    expect(r.protectedResources.length).toBeGreaterThan(0);
  });

  // case: SWHJ9-C-2574@v1
  test("[SWHJ9-C-2574] start-up fails with a logged error naming the configuration when it is missing", async ({ request }) => {
    const b = await failure(request, "signonFilter.init", { config: "missing" });
    expect(`${b.error} ${logOf(b)}`).toMatch(/signon-config/i);
    expect(`${b.error} ${logOf(b)}`).toMatch(/missing|not found|absent/i);
  });

  // case: SWHJ9-C-2575@v1
  test("[SWHJ9-C-2575] start-up fails with a logged error naming the configuration and the reason when it is invalid", async ({ request }) => {
    const b = await failure(request, "signonFilter.init", { config: "invalid" });
    expect(`${b.error} ${logOf(b)}`).toMatch(/signon-config/i);
    expect(`${b.error} ${logOf(b)}`).toMatch(/invalid|malformed|cannot be parsed|parse|address/i);
  });

  // case: SWHJ9-C-2579@v1
  test("[SWHJ9-C-2579] a request address with no slash after its first character proceeds and is not treated as protected", async ({ request }) => {
    const r = await prot(request, "/customer", { signedOn: false });
    expect(r.passedDown).toBe(true);
  });

  // case: SWHJ9-C-2580@v1
  test("[SWHJ9-C-2580] valid credentials with the remember option set the bp_signon cookie for 2678400 seconds", async ({ request }) => {
    const userName = uid("rm");
    const r = await prot(request, "j_signon_check", { params: { j_username: userName, j_password: "pw", j_remember_username: "on" }, users: [{ userName, password: "pw" }] });
    expect(r.cookie).toMatchObject({ name: "bp_signon", value: userName, maxAge: 2678400 });
  });

  // case: SWHJ9-C-2581@v1
  test("[SWHJ9-C-2581] valid credentials without the remember option expire an existing bp_signon cookie", async ({ request }) => {
    const userName = uid("fg");
    const r = await prot(request, "j_signon_check", { params: { j_username: userName, j_password: "pw" }, cookies: { bp_signon: userName }, users: [{ userName, password: "pw" }] });
    expect(r.cookie).toMatchObject({ name: "bp_signon", maxAge: 0 });
  });

  // case: SWHJ9-C-2582@v1
  test("[SWHJ9-C-2582] a failed sign-on sets, changes and expires no cookie", async ({ request }) => {
    for (const remember of [true, false]) {
      const params: Record<string, string> = { j_username: uid("nobody"), j_password: "bad" };
      if (remember) params.j_remember_username = "on";
      const r = await prot(request, "j_signon_check", { params, cookies: { bp_signon: "old" } });
      expect(r.cookie ?? null, `remember=${remember}`).toBeNull();
    }
  });
});

test.describe("customer-account-signon: session handling and request dispatch", () => {
  // case: SWHJ9-C-2556@v1
  test("[SWHJ9-C-2556] after sign off the old session is invalid and the new session keeps the language ja_JP", async ({ request }) => {
    const r = await res(request, "session.signOff", { language: "ja_JP" });
    expect(r.oldSessionValid).toBe(false);
    expect(r.newLanguage).toBe("ja_JP");
  });

  // case: SWHJ9-C-2557@v1
  test("[SWHJ9-C-2557] after sign off the new session holds no cart items from before", async ({ request }) => {
    const r = await res(request, "session.signOff", { language: "en_US", cartItems: 2 });
    expect(r.newCartItems).toBe(0);
  });

  // case: SWHJ9-C-2558@v1
  test("[SWHJ9-C-2558] sign off succeeds when the session has no language and the new session has none", async ({ request }) => {
    const r = await res(request, "session.signOff", {});
    expect(r.succeeded).toBe(true);
    expect(r.newLanguage ?? null).toBeNull();
  });

  // case: SWHJ9-C-2559@v1
  test("[SWHJ9-C-2559] a context is created and kept in the session on the first request", async ({ request }) => {
    const { sessionId } = await res(request, "session.start");
    const r = await res(request, "request.process", { sessionId });
    expect(r.contextCreated).toBe(true);
    expect(r.storedInSession).toBe(true);
  });

  // case: SWHJ9-C-2560@v1
  test("[SWHJ9-C-2560] a second request in the same session reuses the stored context", async ({ request }) => {
    const { sessionId } = await res(request, "session.start");
    const first = await res(request, "request.process", { sessionId });
    const second = await res(request, "request.process", { sessionId });
    expect(second.contextCreated).toBe(false);
    expect(second.contextId).toBe(first.contextId);
  });

  // case: SWHJ9-C-2561@v1
  test("[SWHJ9-C-2561] a request fails with the cause message when the context cannot be created", async ({ request }) => {
    const { sessionId } = await res(request, "session.start");
    const b = await failure(request, "request.process", { sessionId, inject: { fail: "create", message: "cause-create-1" } });
    expect(b.error).toContain("cause-create-1");
  });

  // case: SWHJ9-C-2562@v1
  test("[SWHJ9-C-2562] a request fails with the cause message when the service cannot be found", async ({ request }) => {
    const { sessionId } = await res(request, "session.start");
    const b = await failure(request, "request.process", { sessionId, inject: { fail: "lookup", message: "cause-lookup-1" } });
    expect(b.error).toContain("cause-lookup-1");
  });

  // case: SWHJ9-C-2563@v1
  test("[SWHJ9-C-2563] the context is released when the session is destroyed", async ({ request }) => {
    const { sessionId } = await res(request, "session.start");
    await res(request, "request.process", { sessionId });
    expect((await res(request, "session.destroy", { sessionId })).contextReleased).toBe(true);
  });

  // case: SWHJ9-C-2564@v1
  test("[SWHJ9-C-2564] a failed release is hidden from the user and written to the debug output", async ({ request }) => {
    const { sessionId } = await res(request, "session.start");
    await res(request, "request.process", { sessionId });
    const r = await res(request, "session.destroy", { sessionId, inject: { fail: "remove", message: "rel-fail-1" } });
    expect(r.errorShownToUser).toBe(false);
    expect(r.debugOutput.join("\n")).toContain("rel-fail-1");
  });

  // case: SWHJ9-C-2565@v1
  test("[SWHJ9-C-2565] destroying a session without a component holder lets an error reach the caller", async ({ request }) => {
    await failure(request, "session.destroy", { noHolder: true });
  });

  // case: SWHJ9-C-2566@v1
  test("[SWHJ9-C-2566] a request whose address ends in a mapped screen name runs the mapped action", async ({ request }) => {
    const r = await res(request, "requestProcessor.dispatch", { path: "/a/b/customer.do", mapping: "action" });
    expect(r.actionRan).toBe(true);
  });

  // case: SWHJ9-C-2567@v1
  test("[SWHJ9-C-2567] a request whose whole address is the screen name runs the mapped action", async ({ request }) => {
    const r = await res(request, "requestProcessor.dispatch", { path: "customer.do", mapping: "action" });
    expect(r.actionRan).toBe(true);
  });

  // case: SWHJ9-C-2568@v1
  test("[SWHJ9-C-2568] a request for a screen name with no mapping runs nothing, raises no event and reports no error", async ({ request }) => {
    const r = await res(request, "requestProcessor.dispatch", { path: "unmapped.do" });
    expect(r).toMatchObject({ actionRan: false, eventRaised: false, errorReported: false });
  });

  // case: SWHJ9-C-2569@v1
  test("[SWHJ9-C-2569] a request for a screen whose mapping is not an action runs nothing, raises no event and reports no error", async ({ request }) => {
    const r = await res(request, "requestProcessor.dispatch", { path: "other.do", mapping: "other" });
    expect(r).toMatchObject({ actionRan: false, eventRaised: false, errorReported: false });
  });

  // case: SWHJ9-C-2570@v1
  test("[SWHJ9-C-2570] a mapped working action is created and runs", async ({ request }) => {
    const r = await res(request, "requestProcessor.dispatch", { path: "customer.do", mapping: "action" });
    expect(r.actionRan).toBe(true);
  });

  // case: SWHJ9-C-2571@v1
  test("[SWHJ9-C-2571] an action that cannot be created is logged and the customer receives an error response", async ({ request }) => {
    const r = await res(request, "requestProcessor.dispatch", { path: "broken.do", mapping: "broken" });
    expect(r.failureLogged).toBe(true);
    expect(r.errorResponse).toBeTruthy();
  });

  // case: SWHJ9-C-2572@v1
  test("[SWHJ9-C-2572] a request for a screen without a mapping runs no action", async ({ request }) => {
    const r = await res(request, "requestProcessor.dispatch", { path: "nothing.do" });
    expect(r.actionRan).toBe(false);
  });

  // case: SWHJ9-C-2690@v1
  test("[SWHJ9-C-2690] handling an event for a session returns the response of processing it", async ({ request }) => {
    const { sessionId } = await res(request, "session.start");
    const r = await res(request, "controller.handleEvent", { sessionId });
    expect(r.response).toBeTruthy();
  });

  // case: SWHJ9-C-2691@v1
  test("[SWHJ9-C-2691] an event error reaches the caller unchanged and no response is returned", async ({ request }) => {
    const { sessionId } = await res(request, "session.start");
    const b = await failure(request, "controller.handleEvent", { sessionId, inject: { fail: "event", message: "ev-err-1" } });
    expect(b.error).toContain("ev-err-1");
    expect(b.result ?? null).toBeNull();
  });

  // case: SWHJ9-C-2692@v1
  test("[SWHJ9-C-2692] two events for the same session are processed one completely before the other starts", async ({ request }) => {
    const { sessionId } = await res(request, "session.start");
    const r = await res(request, "controller.handleEvent", { sessionId, concurrent: 2 });
    const order: string[] = r.order;
    expect(order).toHaveLength(4);
    expect(order[0].replace("start", "")).toBe(order[1].replace("end", ""));
    expect(order[2].replace("start", "")).toBe(order[3].replace("end", ""));
  });

  // case: SWHJ9-C-2693@v1
  test("[SWHJ9-C-2693] marking the session signed on with true processes a sign-on event and the session then holds the customer", async ({ request }) => {
    const userName = uid("so");
    await res(request, "customer.createFull", { userId: userName });
    const r = await res(request, "session.markSignedOn", { userName, value: true });
    expect(r.signOnEventProcessed).toBe(true);
    expect(r.userName).toBe(userName);
    expect(r.sessionHoldsCustomer).toBe(true);
  });

  // case: SWHJ9-C-2694@v1
  test("[SWHJ9-C-2694] a false marker, another marker or removing the signed-on marker processes no sign-on event", async ({ request }) => {
    for (const over of [{ value: false }, { otherName: "x", value: true }, { remove: true }]) {
      const r = await res(request, "session.markSignedOn", { userName: uid("so"), ...over });
      expect(r.signOnEventProcessed, JSON.stringify(over)).toBe(false);
    }
  });

  // case: SWHJ9-C-2695@v1
  test("[SWHJ9-C-2695] a failing sign-on event is logged with the user name and the cause and the customer is still signed on", async ({ request }) => {
    const userName = uid("so");
    const b = await run(request, "session.markSignedOn", { userName, value: true, inject: { fail: "event", message: "ev-cause-9" } });
    expect(b.error).toBeUndefined();
    expect(b.result.signedOn).toBe(true);
    const log = `${logOf(b)} ${b.result.logged ?? ""}`;
    expect(log).toContain(userName);
    expect(log).toContain("ev-cause-9");
  });

  // case: SWHJ9-C-2696@v1
  test("[SWHJ9-C-2696] resources held for a session are released when it ends", async ({ request }) => {
    const r = await res(request, "session.release", { holdsResources: true });
    expect(r.released).toBe(true);
  });

  // case: SWHJ9-C-2697@v1
  test("[SWHJ9-C-2697] a session that holds nothing ends without error", async ({ request }) => {
    const r = await res(request, "session.release", { holdsResources: false });
    expect(r.errorShownToUser).toBe(false);
    expect(r.sessionEnded).toBe(true);
  });

  // case: SWHJ9-C-2698@v1
  test("[SWHJ9-C-2698] a failed release is hidden from the user and the session still ends", async ({ request }) => {
    const r = await res(request, "session.release", { holdsResources: true, inject: { fail: "remove" } });
    expect(r.errorShownToUser).toBe(false);
    expect(r.sessionEnded).toBe(true);
  });
});

test.describe("customer-account-signon: sign-on service and customer facade", () => {
  // case: SWHJ9-C-2699@v1
  test("[SWHJ9-C-2699] the sign-on service is ready for use when the stored user data is available", async ({ request }) => {
    const b = await run(request, "signOnService.setup", {});
    expect(b.error).toBeUndefined();
  });

  // case: SWHJ9-C-2700@v1
  test("[SWHJ9-C-2700] the sign-on service fails with the naming message and the cause when user data is unreachable", async ({ request }) => {
    const b = await failure(request, "signOnService.setup", { inject: { fail: "naming", message: "no such name" } });
    expect(b.error).toBe("SignOnEJB Got naming exception! no such name");
  });

  // case: SWHJ9-C-2701@v1
  test("[SWHJ9-C-2701] user creation through the page continues with the sign-on service when it is available", async ({ request }) => {
    const r = await res(request, "signOnService.obtain", {});
    expect(r).toBeTruthy();
  });

  // case: SWHJ9-C-2702@v1
  test("[SWHJ9-C-2702] user creation fails with the create-service message when the service cannot be found", async ({ request }) => {
    const b = await failure(request, "signOnService.obtain", { inject: { fail: "lookup", message: "svc-missing" } });
    expect(b.error).toBe("Failed to Create SignOn EJB: caught svc-missing");
  });

  // case: SWHJ9-C-2703@v1
  test("[SWHJ9-C-2703] user creation fails with the create-service message when an instance cannot be created", async ({ request }) => {
    const b = await failure(request, "signOnService.obtain", { inject: { fail: "create", message: "inst-fail" } });
    expect(b.error).toBe("Failed to Create SignOn EJB: caught inst-fail");
  });

  // case: SWHJ9-C-2705@v1
  test("[SWHJ9-C-2705] submitted credentials are checked with the sign-on service", async ({ request }) => {
    const userName = uid("ck");
    await res(request, "user.create", { userName, password: "pw" });
    expect((await res(request, "signOnService.checkCredentials", { userName, password: "pw" })).accepted).toBe(true);
    expect((await res(request, "signOnService.checkCredentials", { userName, password: "bad" })).accepted).toBe(false);
  });

  // case: SWHJ9-C-2706@v1
  test("[SWHJ9-C-2706] submitting credentials fails with the create-service message when the service is unavailable", async ({ request }) => {
    const b = await failure(request, "signOnService.checkCredentials", { userName: "x", password: "y", inject: { fail: "lookup", message: "svc-gone" } });
    expect(b.error).toBe("Failed to Create SignOn EJB: caught svc-gone");
  });

  // case: SWHJ9-C-2588@v1
  test("[SWHJ9-C-2588] the customer of a set user id is returned", async ({ request }) => {
    const userId = uid("fc");
    await res(request, "customer.createFull", { userId });
    const c = await res(request, "facade.customer", { userId });
    expect(c).toMatchObject({ userId });
  });

  // case: SWHJ9-C-2589@v1
  test("[SWHJ9-C-2589] requesting the customer without a user id fails with the user-id-not-set message", async ({ request }) => {
    const b = await failure(request, "facade.customer", {});
    expect(b.error).toBe("ShoppingClientFacade: failed to look up name of customer: userId is not set");
  });

  // case: SWHJ9-C-2590@v1
  test("[SWHJ9-C-2590] an unreachable service on customer lookup fails with the caught message and the cause", async ({ request }) => {
    const b = await failure(request, "facade.customer", { userId: uid("fc"), inject: { fail: "naming", message: "svc-down" } });
    expect(b.error).toBe("ShoppingClientFacade: failed to look up name of customer: caught svc-down");
  });

  // case: SWHJ9-C-2591@v1
  test("[SWHJ9-C-2591] a failing customer search is returned to the caller unchanged", async ({ request }) => {
    const b = await failure(request, "facade.customer", { userId: uid("fc"), inject: { fail: "finder", message: "search-broke" } });
    expect(b.error).toContain("search-broke");
    expect(b.error).not.toContain("failed to look up name of customer");
  });

  // case: SWHJ9-C-2592@v1
  test("[SWHJ9-C-2592] a created customer exists and its user id is remembered", async ({ request }) => {
    const userId = uid("fn");
    await res(request, "facade.createCustomer", { userId });
    expect(await res(request, "customer.get", { userId })).not.toBeNull();
    expect(await res(request, "facade.rememberedUserId")).toBe(userId);
  });

  // case: SWHJ9-C-2593@v1
  test("[SWHJ9-C-2593] a failed customer creation fails with the create message and the user id is not remembered", async ({ request }) => {
    const userId = uid("fn");
    const b = await failure(request, "facade.createCustomer", { userId, inject: { fail: "create", message: "mk-fail" } });
    expect(b.error).toBe("ShoppingClientFacade: failed to create customer: caught mk-fail");
    expect(await res(request, "facade.rememberedUserId") ?? null).not.toBe(userId);
  });

  // case: SWHJ9-C-2594@v1
  test("[SWHJ9-C-2594] an unreachable service on customer creation fails with the look-up message and the cause", async ({ request }) => {
    const b = await failure(request, "facade.createCustomer", { userId: uid("fn"), inject: { fail: "naming", message: "svc-down2" } });
    expect(b.error).toBe("ShoppingClientFacade: failed to look up name of customer: caught svc-down2");
  });

  // case: SWHJ9-C-2595@v1
  test("[SWHJ9-C-2595] an update stores the new contact, card and profile and sets the session language", async ({ request }) => {
    const userId = uid("up");
    await res(request, "customer.createFull", { userId });
    const upd = { contactInfo: { givenName: "Zed", city: "Newtown" }, creditCard: { type: "Duke Express" }, profileInfo: { preferredLanguage: "ja_JP", favoriteCategory: "FISH" } };
    const r = await res(request, "customer.update", { userId, ...upd });
    expect(r.sessionLanguage).toBe("ja_JP");
    const c = await res(request, "customer.get", { userId });
    expect(c.contactInfo).toMatchObject(upd.contactInfo);
    expect(c.creditCard).toMatchObject(upd.creditCard);
    expect(c.profile ?? c.profileInfo).toMatchObject(upd.profileInfo);
  });

  // case: SWHJ9-C-2596@v1
  test("[SWHJ9-C-2596] updating a customer that does not exist returns a customer-not-found error and changes nothing", async ({ request }) => {
    const userId = uid("none");
    const b = await failure(request, "customer.update", { userId, contactInfo: { givenName: "X" } });
    expect(b.error).toMatch(/customer not found/i);
    expect((await res(request, "customer.get", { userId })) ?? null).toBeNull();
  });

  // case: SWHJ9-C-2597@v1
  test("[SWHJ9-C-2597] an update with unusual values stores them as given", async ({ request }) => {
    const userId = uid("up");
    await res(request, "customer.createFull", { userId });
    const odd = { givenName: "  ", telephone: "not a number", email: "no-at-sign", postalCode: "???" };
    await res(request, "customer.update", { userId, contactInfo: odd });
    expect((await res(request, "customer.get", { userId })).contactInfo).toMatchObject(odd);
  });

  // case: SWHJ9-C-2764@v1
  test("[SWHJ9-C-2764] submitting the form without editing the masked card number keeps the stored number", async ({ request }) => {
    const userId = uid("cm");
    await res(request, "customer.createFull", { userId, creditCard: { number: "1234567890123456" } });
    const r = await res(request, "contactCard.update", { userId, masked: true });
    expect(r.storedNumber).toBe("1234567890123456");
  });

  // case: SWHJ9-C-2765@v1
  test("[SWHJ9-C-2765] a new card number entered in the form is stored", async ({ request }) => {
    const userId = uid("cn");
    await res(request, "customer.createFull", { userId, creditCard: { number: "1234567890123456" } });
    const r = await res(request, "contactCard.update", { userId, cardNumber: "6543210987654321", masked: false });
    expect(r.storedNumber).toBe("6543210987654321");
  });
});

test.describe("customer-account-signon: customer form, account sign-up and user creation", () => {
  // case: SWHJ9-C-2708@v1
  test("[SWHJ9-C-2708] an update leaves the session and the sign-on state unchanged", async ({ request }) => {
    const userId = uid("us");
    await res(request, "customer.createFull", { userId });
    const r = await res(request, "customerForm.submit", { action: "update", userId, language: "en_US", favoriteCategory: "BIRDS", signedOn: true });
    expect(r.sessionChanged).toBe(false);
    expect(r.signedOn).toBe(true);
  });

  // case: SWHJ9-C-2709@v1
  test("[SWHJ9-C-2709] when one customer creates an account while another updates only the creating customer is signed on", async ({ request }) => {
    const creator = uid("cr");
    const updater = uid("ud");
    await res(request, "customer.createFull", { userId: updater });
    const [c, u] = await Promise.all([
      res(request, "customerForm.submit", { action: "create", userId: creator, language: "en_US", favoriteCategory: "BIRDS" }),
      res(request, "customerForm.submit", { action: "update", userId: updater, language: "en_US", favoriteCategory: "BIRDS", signedOn: false }),
    ]);
    expect(c.signedOn).toBe(true);
    expect(u.signedOn).toBe(false);
  });

  // case: SWHJ9-C-2710@v1
  test("[SWHJ9-C-2710] a blank language is reported as missing and no profile is created or updated", async ({ request }) => {
    const r = await res(request, "customerForm.submit", { action: "create", userId: uid("lg"), language: "  ", favoriteCategory: "BIRDS" });
    expect(r.missing).toEqual(["Language"]);
    expect(r.profileSaved).toBe(false);
  });

  // case: SWHJ9-C-2711@v1
  test("[SWHJ9-C-2711] a blank language and a blank favorite category are both reported and nothing is saved", async ({ request }) => {
    const r = await res(request, "customerForm.submit", { action: "create", userId: uid("lg"), language: "", favoriteCategory: " " });
    expect(r.missing).toEqual(expect.arrayContaining(["Language", "Favorite Category"]));
    expect(r.profileSaved).toBe(false);
  });

  // case: SWHJ9-C-2712@v1
  test("[SWHJ9-C-2712] the my-list preference is true when chosen and the banner preference false when not chosen", async ({ request }) => {
    const r = await res(request, "customerForm.submit", { action: "create", userId: uid("pf"), language: "en_US", favoriteCategory: "CATS", myList: true, banners: false });
    expect(r.profile).toMatchObject({ myListPreference: true, bannerPreference: false });
  });

  // case: SWHJ9-C-2814@v1
  test("[SWHJ9-C-2814] matching passwords let account creation proceed", async ({ request }) => {
    const r = await res(request, "account.signUp", { userName: uid("su"), password: "Same-pw-1", confirmation: "Same-pw-1" });
    expect(r.created).toBe(true);
  });

  // case: SWHJ9-C-2815@v1
  test("[SWHJ9-C-2815] a different confirmation creates no account and tells the user the passwords do not match", async ({ request }) => {
    const userName = uid("su");
    const r = await res(request, "account.signUp", { userName, password: "Same-pw-1", confirmation: "Other-pw-2" });
    expect(r.created).toBe(false);
    expect(r.message).toMatch(/match/i);
    expect(await rows(request, "sign_on", { user_name: userName })).toHaveLength(0);
  });

  // case: SWHJ9-C-2816@v1
  test("[SWHJ9-C-2816] a request without a user name or without a password creates no account", async ({ request }) => {
    const a = await res(request, "account.signUp", { password: "Same-pw-1", confirmation: "Same-pw-1" });
    expect(a.created).toBe(false);
    const userName = uid("su");
    const b = await res(request, "account.signUp", { userName, confirmation: "" });
    expect(b.created).toBe(false);
    expect(await rows(request, "sign_on", { user_name: userName })).toHaveLength(0);
  });

  // case: SWHJ9-C-2817@v1
  test("[SWHJ9-C-2817] a create request makes a customer for the user id with the submitted data", async ({ request }) => {
    const userId = uid("cr");
    await res(request, "customerRequest.process", { action: "create", userId, data: { contactInfo: { givenName: "Kim" } } });
    const c = await res(request, "customer.get", { userId });
    expect(c.contactInfo).toMatchObject({ givenName: "Kim" });
  });

  // case: SWHJ9-C-2818@v1
  test("[SWHJ9-C-2818] an update request changes the customer data and creates no new customer", async ({ request }) => {
    const userId = uid("ur");
    await res(request, "customer.createFull", { userId, contactInfo: { givenName: "Old" } });
    const before = (await rows(request, "customer")).length;
    await res(request, "customerRequest.process", { action: "update", userId, data: { contactInfo: { givenName: "Newer" } } });
    expect((await res(request, "customer.get", { userId })).contactInfo.givenName).toBe("Newer");
    expect(await rows(request, "customer")).toHaveLength(before);
  });

  // case: SWHJ9-C-2819@v1
  test("[SWHJ9-C-2819] a customer request with neither action creates and changes nothing", async ({ request }) => {
    const userId = uid("ot");
    const before = (await rows(request, "customer")).length;
    const r = await res(request, "customerRequest.process", { action: "other", userId, data: { contactInfo: { givenName: "No" } } });
    expect(r.changed).toBe(false);
    expect(await rows(request, "customer")).toHaveLength(before);
  });

  // case: SWHJ9-C-2820@v1
  test("[SWHJ9-C-2820] the customer of a signed-in session is returned by the lookup", async ({ request }) => {
    const userId = uid("lk");
    await res(request, "customer.createFull", { userId });
    expect(await res(request, "customer.get", { userId })).toMatchObject({ userId });
  });

  // case: SWHJ9-C-2821@v1
  test("[SWHJ9-C-2821] the lookup for a user without a customer returns an empty result and no error", async ({ request }) => {
    const b = await run(request, "customer.get", { userId: uid("nobody") });
    expect(b.error).toBeUndefined();
    expect(b.result ?? null).toBeNull();
  });

  // case: SWHJ9-C-2822@v1
  test("[SWHJ9-C-2822] a lookup that fails because of an error reports an error to the caller", async ({ request }) => {
    await failure(request, "customer.get", { userId: uid("lk"), inject: { fail: "finder" } });
  });

  // case: SWHJ9-C-2714@v1
  test("[SWHJ9-C-2714] account creation for an existing user name reports a duplicate-account error", async ({ request }) => {
    const userName = uid("dp");
    await res(request, "user.create", { userName, password: "pw" });
    const r = await res(request, "account.createUser", { userName, password: "pw", existing: true });
    expect(r.duplicate).toBe(true);
  });

  // case: SWHJ9-C-2715@v1
  test("[SWHJ9-C-2715] an unreachable sign-on service is reported as a service failure with the create-service cause, not as a duplicate", async ({ request }) => {
    const r = await res(request, "account.createUser", { userName: uid("dp"), password: "pw", inject: { fail: "lookup", message: "svc-x" } });
    expect(r.serviceFailure).toBe(true);
    expect(r.duplicate).toBe(false);
    expect(r.cause).toMatch(/^Failed to Create SignOn EJB: caught /);
  });

  // case: SWHJ9-C-2716@v1
  test("[SWHJ9-C-2716] a user that cannot be created for another reason is a service failure with the cause, not a duplicate", async ({ request }) => {
    const r = await res(request, "account.createUser", { userName: uid("dp"), password: "pw", inject: { fail: "create", message: "disk-full" } });
    expect(r.serviceFailure).toBe(true);
    expect(r.duplicate).toBe(false);
    expect(r.cause).toContain("disk-full");
  });

  // case: SWHJ9-C-2717@v1
  test("[SWHJ9-C-2717] at sign-on the session and the cart use the profile's preferred language ja_JP", async ({ request }) => {
    const userName = uid("lc");
    await res(request, "customer.createFull", { userId: userName, profileInfo: { preferredLanguage: "ja_JP" } });
    const r = await res(request, "signonEventHandler.handle", { userName });
    expect(r).toMatchObject({ sessionLocale: "ja_JP", cartLocale: "ja_JP" });
  });

  // case: SWHJ9-C-2718@v1
  test("[SWHJ9-C-2718] the customer looked up later in the session is the one who signed on", async ({ request }) => {
    const userName = uid("rb");
    await res(request, "customer.createFull", { userId: userName });
    await res(request, "signonEventHandler.handle", { userName });
    expect(await res(request, "facade.rememberedUserId")).toBe(userName);
  });

  // case: SWHJ9-C-2829@v1
  test("[SWHJ9-C-2829] no log shows the password of a created user in readable form", async ({ request }) => {
    const password = "Zq9-" + uid("lg");
    await res(request, "user.create", { userName: uid("lg"), password });
    const file = process.env.ACCEPTANCE_BACKEND_LOG;
    expect(file && existsSync(file), "the backend log file exists").toBeTruthy();
    const log = readFileSync(file as string, "utf8");
    expect(log.length, "the backend log is not empty").toBeGreaterThan(0);
    expect(log).not.toContain(password);
  });

  // case: SWHJ9-C-2830@v1
  test("[SWHJ9-C-2830] user creation fails with an error when the sign-on service cannot be reached", async ({ request }) => {
    const b = await run(request, "account.createUser", { userName: uid("un"), password: "pw", inject: { fail: "lookup" } });
    expect(b.error ?? b.result?.serviceFailure).toBeTruthy();
  });

  // case: SWHJ9-C-2834@v1
  test("[SWHJ9-C-2834] after a user named anna is created the shopper of the session is identified by anna", async ({ request }) => {
    await res(request, "session.createUser", { userName: "anna" });
    expect((await res(request, "session.shopper")).userId).toBe("anna");
  });

  // case: SWHJ9-C-2835@v1
  test("[SWHJ9-C-2835] a missing profile is logged, the default locale is used for the session and the cart and sign-on completes", async ({ request }) => {
    const userName = uid("np");
    const b = await run(request, "signonEventHandler.handle", { userName, inject: { fail: "finder" } });
    expect(b.error).toBeUndefined();
    expect(logOf(b).length).toBeGreaterThan(0);
    const d = await res(request, "profileInfo.defaults", {});
    expect(b.result).toMatchObject({ sessionLocale: d.preferredLanguage, cartLocale: d.preferredLanguage });
  });

  // case: SWHJ9-C-2836@v1
  test("[SWHJ9-C-2836] a found profile sets the session and cart to its preferred language", async ({ request }) => {
    const userName = uid("hp");
    await res(request, "customer.createFull", { userId: userName, profileInfo: { preferredLanguage: "zh_CN" } });
    const r = await res(request, "signonEventHandler.handle", { userName });
    expect(r).toMatchObject({ sessionLocale: "zh_CN", cartLocale: "zh_CN" });
  });

  // case: SWHJ9-C-2837@v1
  test("[SWHJ9-C-2837] handling sign-on for a session without shopper state fails with an error", async ({ request }) => {
    await failure(request, "signonEventHandler.handle", { userName: uid("ns"), noShopperState: true });
  });
});
