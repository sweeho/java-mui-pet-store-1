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





  // case: SWHJ9-C-0226@v1
  test("[SWHJ9-C-0226] destroying the filter releases its configuration", async ({ request }) => {
    expect((await res(request, "signonFilter.destroy")).configReleased).toBe(true);
  });





});

test.describe("customer-account-signon: session and request handling", () => {

  // case: SWHJ9-C-0043@v1
  test("[SWHJ9-C-0043] a web controller that cannot be created is a runtime error and is not stored in the session", async ({ request }) => {
    const b = await failure(request, "webController.create", { inject: { fail: "lookup", message: "x" } });
    expect(b.error).toContain("Cannot create bean of class WebController: ");
    expect(b.errorType).toBe("RuntimeException");
    expect((await res(request, "webController.stored")).stored).toBe(false);
  });










  // case: SWHJ9-C-0220@v1
  test("[SWHJ9-C-0220] removing any attribute does nothing and removing the signed-on attribute triggers no sign-on", async ({ request }) => {
    for (const name of ["x", "j_signon"]) {
      const r = await res(request, "signonNotifier.attributeRemoved", { name });
      expect(r.handled).toBe(false);
    }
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

});

test.describe("customer-account-signon: customer actions and facade", () => {

  // case: SWHJ9-C-0056@v1
  test("[SWHJ9-C-0056] an unknown or missing customer action produces no event", async ({ request }) => {
    expect((await res(request, "customerAction.perform", { action: "foo" })).event ?? null).toBeNull();
    expect((await res(request, "customerAction.perform", {})).event ?? null).toBeNull();
  });














});

test.describe("customer-account-signon: configuration reading", () => {
  const xml = (inner: string) => `<signon-config>${inner}</signon-config>`;









  // case: SWHJ9-C-0222@v1
  test("[SWHJ9-C-0222] the sign-on bean's set-context, remove, activate and passivate do nothing", async ({ request }) => {
    for (const c of ["setSessionContext", "remove", "activate", "passivate"]) {
      expect((await res(request, "entity.callback", { bean: "SignOn", callback: c })).changed, c).toBe(false);
    }
  });


});
