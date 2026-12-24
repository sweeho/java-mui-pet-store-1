import { expect, test } from "@playwright/test";
import { desc, failure, flow, res, run, screen } from "./harness";

// Written from the approved cases of catalog-browsing (screen definitions, front controller,
// template servlet, deployment facts and screens); each test cites its case above it.
// Operations (POST /api/catalog/ops/{name}), every one answers { result?, error?, errorType?, stdout?, stderr? }:
//   screens.load { xml } -> { root } or null; screens.languages / templates / parameters / screens
//   { xml } -> the registered entries; xml.childValue / xml.subtagText / xml.elementValue { xml, tag }
//   mainServlet.init / templateServlet.init { resource: "present" | "missing" | "malformed" }
//   templateServlet.forward { uri, mappings } -> { currentScreen, forwardedTo }
//   mainController.screenName { uri, previous? }, mainController.service { uri, method, ... }
//   screens.resolve { locale, name, definitions } -> { currentScreen, usedLocale, forwarded, ... }
//   action.changeLocale { locale, session? }, event.changeLocale { locale, cart? }
// Descriptors: web (servlets, filters, resource references, welcome files), settings, catalog-bean.

const stderr = (b: { stderr?: string[]; stdout?: string[] }) => [...(b.stderr ?? []), ...(b.stdout ?? [])].join("\n");
const DEFS = (inner: string) => `<screen-definitions>${inner}</screen-definitions>`;

test.describe("catalog-browsing: screen definition files", () => {
  // case: SWHJ9-C-1466@v1
  test("[SWHJ9-C-1466] a definitions file returns its normalized root and a parse failure prints the stated messages and returns nothing", async ({ request }) => {
    const ok = await res(request, "screens.load", { xml: DEFS("") });
    expect(ok.root).toBe("screen-definitions");
    const bad = await run(request, "screens.load", { xml: "<screen-definitions><oops></screen-definitions>" });
    expect(bad.result).toBeNull();
    const log = stderr(bad);
    expect(log).toContain("ScreenFlowXmlDAO ** Parsing error");
    expect(log).toMatch(/, line \d+, uri /);
    expect(log).toContain("ScreenFlowXmlDAO error: ");
    const other = await run(request, "screens.load", { xml: DEFS(""), inject: { fail: "io", message: "unreadable" } });
    expect(other.result).toBeNull();
    expect(stderr(other)).toContain("ScreenFlowXmlDAO error: ");
  });

  // case: SWHJ9-C-1467@v1
  test("[SWHJ9-C-1467] each language maps to one url and a duplicate or null is logged and ignored", async ({ request }) => {
    const xml = DEFS('<language>en_US<url>/a.xml</url></language><language>en_US<url>/b.xml</url></language><language name="ja_JP" url="/ja.xml"/><language name="zh_CN"/>');
    const b = await run(request, "screens.languages", { xml });
    expect(b.error).toBeUndefined();
    expect(b.result.en_US).toBe("/a.xml");
    expect(b.result.ja_JP).toBe("/ja.xml");
    expect(b.result.zh_CN).toBe("");
    expect(stderr(b)).toContain("*** Non Fatal errror: ScreenDefinitions for language en_US defined more than once in screen definitions file");
  });

  // case: SWHJ9-C-1468@v1
  test("[SWHJ9-C-1468] screens are built from templates and parameters, duplicates keep the first and a missing default template returns null", async ({ request }) => {
    const xml = DEFS('<default-template>/template.jsp</default-template><template name="t"><url>/t.jsp</url></template><screen name="s" template="t"><parameter key="title" value="One"/></screen><screen name="s" template="t"><parameter key="title" value="Two"/></screen><screen/>');
    const b = await run(request, "screens.screens", { xml });
    expect(b.error).toBeUndefined();
    expect(b.result.s.parameters.title.value).toBe("One");
    expect(b.result[""]).toMatchObject({ template: "" });
    expect(stderr(b)).toContain("*** Non Fatal errror: Screen s defined more than once in screen definitions file");
    const none = await run(request, "screens.screens", { xml: DEFS(""), defaultTemplate: null });
    expect(none.result).toBeNull();
    expect(stderr(none)).toContain("*** ScreenDefinitionDAO error: ");
    expect(stderr(none)).toContain(" Default Template not Defined.");
  });

  // case: SWHJ9-C-1469@v1
  test("[SWHJ9-C-1469] templates are registered by name with a url, empty strings when absent, and a duplicate is logged and ignored", async ({ request }) => {
    const xml = DEFS('<template name="a"><url>/a.jsp</url></template><template name="a"><url>/dup.jsp</url></template><template><url>/anon.jsp</url></template><template name="nourl"/>');
    const b = await run(request, "screens.templates", { xml });
    expect(b.result.a).toBe("/a.jsp");
    expect(b.result[""]).toBe("/anon.jsp");
    expect(b.result.nourl).toBe("");
    expect(stderr(b)).toContain("*** Non Fatal errror: Template a defined more than once in screen definitions file");
  });

  // case: SWHJ9-C-1470@v1
  test("[SWHJ9-C-1470] parameters are registered by key, a duplicate keeps the first and direct is true only for the value true", async ({ request }) => {
    const xml = DEFS('<screen name="s"><parameter key="k" value="1" direct="true"/><parameter key="k" value="2"/><parameter key="m" value="3" direct="yes"/></screen>');
    const b = await run(request, "screens.parameters", { xml, screen: "s" });
    expect(b.result.k).toMatchObject({ value: "1", direct: true });
    expect(b.result.m.direct).toBe(false);
    expect(stderr(b)).toContain("*** Non Fatal errror: Parameter k is defined more than once");
  });

  // case: SWHJ9-C-1471@v1
  test("[SWHJ9-C-1471] a child value is the first child's value or an empty string, and a matching child with no content fails", async ({ request }) => {
    expect(await res(request, "xml.childValue", { xml: "<a><b>text</b></a>", tag: "b" })).toBe("text");
    expect(await res(request, "xml.childValue", { xml: "<a><c/></a>", tag: "b" })).toBe("");
    expect((await failure(request, "xml.childValue", { xml: "<a><b/></a>", tag: "b" })).errorType).toBe("NullPointerException");
  });

  // case: SWHJ9-C-1472@v1
  test("[SWHJ9-C-1472] a subtag text is the first text of a matching subtag or an empty string, and a matching subtag with no content fails", async ({ request }) => {
    expect(await res(request, "xml.subtagText", { xml: "<a><b>one</b><b>two</b></a>", tag: "b" })).toBe("one");
    expect(await res(request, "xml.subtagText", { xml: "<a/>", tag: "b" })).toBe("");
    expect((await failure(request, "xml.subtagText", { xml: "<a><b/></a>", tag: "b" })).errorType).toBe("NullPointerException");
  });

  // case: SWHJ9-C-1473@v1
  test("[SWHJ9-C-1473] an element value is the first child's value or an empty string and an empty default template becomes an empty string", async ({ request }) => {
    expect(await res(request, "xml.elementValue", { xml: "<a><default-template>/t.jsp</default-template></a>", tag: "default-template" })).toBe("/t.jsp");
    expect(await res(request, "xml.elementValue", { xml: "<a><default-template/></a>", tag: "default-template" })).toBe("");
    expect(await res(request, "xml.elementValue", { xml: "<a/>", tag: "default-template" })).toBe("");
  });
});

test.describe("catalog-browsing: front controller and template servlet", () => {
  // case: SWHJ9-C-1464@v1
  test("[SWHJ9-C-1464] start-up loads request and event mappings from /WEB-INF/mappings.xml, logs a malformed URL and fails when the file is missing", async ({ request }) => {
    const ok = await res(request, "mainServlet.init", { resource: "present" });
    expect(ok).toMatchObject({ mappingsPath: "/WEB-INF/mappings.xml", requestMappings: true, eventMappings: true, storedInContext: true, screenFlowManager: true, requestProcessor: true });
    const bad = await run(request, "mainServlet.init", { resource: "malformed" });
    expect(bad.error).toBeUndefined();
    expect(stderr(bad)).toContain("MainServlet: initializing ScreenFlowManager malformed URL exception: ");
    expect(bad.result.url).toBeNull();
    expect((await failure(request, "mainServlet.init", { resource: "missing" })).errorType).toBe("NullPointerException");
  });

  // case: SWHJ9-C-1465@v1
  test("[SWHJ9-C-1465] a URL mapping lookup returns the mapping when present and null otherwise, and request handling never calls it", async ({ request }) => {
    const mappings = { "/cart.do": { screen: "cart" } };
    expect(await res(request, "urlMappings.lookup", { pattern: "/cart.do", mappings })).toMatchObject({ screen: "cart" });
    expect(await res(request, "urlMappings.lookup", { pattern: "/other.do", mappings })).toBeNull();
    const handled = await run(request, "mainController.service", { uri: "/petstore/cart.do", method: "GET" });
    expect(handled.calls ?? handled.result.calls ?? []).not.toContain("urlMappings.lookup");
  });

  // case: SWHJ9-C-1479@v1
  test("[SWHJ9-C-1479] the template servlet loads URL mappings from the servlet context attribute and screen flow data from /WEB-INF/mappings.xml", async ({ request }) => {
    const ok = await res(request, "templateServlet.init", { resource: "present" });
    expect(ok).toMatchObject({ urlMappingsFrom: "servlet-context-attribute", screenFlowData: "/WEB-INF/mappings.xml" });
    expect(ok.defaultScreen).toBeDefined();
    expect(ok.exceptionMappings).toBeDefined();
    const bad = await run(request, "templateServlet.init", { resource: "malformed" });
    expect(stderr(bad)).toContain("malformed");
    expect(bad.result.url).toBeNull();
    expect((await failure(request, "templateServlet.init", { resource: "missing" })).errorType).toBe("NullPointerException");
  });

  // case: SWHJ9-C-1480@v1
  test("[SWHJ9-C-1480] the screen name is the part after the last slash, a mapping or flow handler chooses the screen and a null screen is an error", async ({ request }) => {
    const m = { "cart.screen": { screen: "cart" }, "flow.screen": { screen: null, flowHandler: "demo.Handler" }, "bad.screen": { flowHandler: "no.Such", screen: null } };
    const a = await res(request, "templateServlet.forward", { uri: "/petstore/cart.screen", mappings: m });
    expect(a).toMatchObject({ selectedName: "cart.screen", currentScreen: "cart", forwardedTo: "/cart" });
    const b = await res(request, "templateServlet.forward", { uri: "cart.screen", mappings: m });
    expect(b.selectedName).toBe("cart.screen");
    const h = await res(request, "templateServlet.forward", { uri: "/petstore/flow.screen", mappings: m, handlerResult: "fromFlow" });
    expect(h).toMatchObject({ handlerCalls: ["start", "processFlow", "end"], currentScreen: "fromFlow" });
    const x = await run(request, "templateServlet.forward", { uri: "/petstore/bad.screen", mappings: m });
    expect(stderr(x)).toContain("ScreenFlowManager caught loading handler: ");
    expect(x.result.currentScreen).toBe("");
    const nul = await failure(request, "templateServlet.forward", { uri: "/petstore/cart.screen", mappings: { "cart.screen": { screen: null } } });
    expect(nul.errorType).toBe("RuntimeException");
    expect(nul.error).toBe("Screen not found for cart.screen");
  });

  // case: SWHJ9-C-1481@v1
  test("[SWHJ9-C-1481] an unmapped screen name leaves the current screen empty and forwards to the root without error", async ({ request }) => {
    const r = await run(request, "templateServlet.forward", { uri: "/petstore/unmapped.screen", mappings: {} });
    expect(r.error).toBeUndefined();
    expect(r.result).toMatchObject({ currentScreen: "", forwardedTo: "/" });
  });

  // case: SWHJ9-C-1482@v1
  test("[SWHJ9-C-1482] the main controller takes the screen name between the last slash and the last dot and replaces PREVIOUS", async ({ request }) => {
    expect(await res(request, "mainController.screenName", { uri: "/a/b.do" })).toBe("b");
    expect((await failure(request, "mainController.screenName", { uri: "/a/nodot" })).errorType).toBe("NullPointerException");
    expect(await res(request, "mainController.screenName", { uri: "/a/PREVIOUS.do", previous: "cart.screen" })).toBe("cart");
    expect(await res(request, "mainController.screenName", { uri: "/a/PREVIOUS.do", previous: "nodot" })).toBe("PREVIOUS");
    expect((await failure(request, "mainController.screenName", { uri: "/a/PREVIOUS.do", previous: null })).errorType).toBe("NullPointerException");
  });

  // case: SWHJ9-C-1483@v1
  test("[SWHJ9-C-1483] redisplaying PREVIOUS restores cached parameters and attributes and fails without saved ones", async ({ request }) => {
    const r = await res(request, "mainController.previous", { cacheParameters: true, cacheAttributes: true, savedParameters: { a: ["1"] }, savedAttributes: { x: "y" } });
    expect(r.requestParameters).toMatchObject({ a: ["1"] });
    expect(r.requestAttributes).toMatchObject({ x: "y" });
    expect((await failure(request, "mainController.previous", { cacheParameters: true, cacheAttributes: false, savedParameters: null })).errorType).toBe("NullPointerException");
    expect((await failure(request, "mainController.previous", { cacheParameters: false, cacheAttributes: true, savedAttributes: null })).errorType).toBe("NullPointerException");
  });

  // case: SWHJ9-C-1484@v1
  test("[SWHJ9-C-1484] a normal request saves the previous screen always and parameters and attributes only when caching is enabled", async ({ request }) => {
    const on = await res(request, "mainController.save", { uri: "/a/cart.do", cacheParameters: true, cacheAttributes: true, parameters: { p: ["1"] }, attributes: { q: 2 } });
    expect(on.previousScreen).toBe("cart.do");
    expect(on.previousParameters).toMatchObject({ p: ["1"] });
    expect(on.previousAttributes).toMatchObject({ q: 2 });
    const off = await res(request, "mainController.save", { uri: "/a/cart.do", cacheParameters: false, cacheAttributes: false, parameters: { p: ["1"] }, attributes: { q: 2 } });
    expect(off.previousScreen).toBe("cart.do");
    expect(off.previousParameters ?? null).toBeNull();
    expect(off.previousAttributes ?? null).toBeNull();
  });

  // case: SWHJ9-C-1485@v1
  test("[SWHJ9-C-1485] an unknown screen falls back to the default locale, an empty template gives an empty response and a screen missing everywhere shows the error text", async ({ request }) => {
    const defs = { en_US: { screens: { home: { template: "/template.jsp" }, bare: { template: null } } }, ja_JP: { screens: {} } };
    const fb = await run(request, "screens.resolve", { locale: "ja_JP", name: "home", definitions: defs });
    expect(fb.result).toMatchObject({ usedLocale: "en_US", currentScreen: "home", forwarded: true });
    expect(stderr(fb)).toContain("Screen not Found loading default from ");
    const bare = await res(request, "screens.resolve", { locale: "en_US", name: "bare", definitions: defs });
    expect(bare).toMatchObject({ currentScreen: "bare", forwarded: false, body: "" });
    const none = await res(request, "screens.resolve", { locale: "en_US", name: "ghost", definitions: defs });
    expect(none.contentType).toBe("text/html;charset=8859_1");
    expect(none.body).toBe("<font size=+4>Error:</font><br>Definition for screen ghost not found");
    expect((await failure(request, "screens.resolve", { locale: "ja_JP", name: "home", definitions: { ja_JP: { screens: {} } } })).errorType).toBe("NullPointerException");
  });

  // case: SWHJ9-C-1486@v1
  test("[SWHJ9-C-1486] the forward runs in a user transaction that is always committed, a failed begin is printed and the forward proceeds", async ({ request }) => {
    const ok = await res(request, "forward.inTransaction", { screen: "home" });
    expect(ok).toMatchObject({ transaction: "begun", forwarded: true, committed: true });
    const nb = await run(request, "forward.inTransaction", { screen: "home", inject: { fail: "tx-begin" } });
    expect(nb.result).toMatchObject({ transaction: "none", forwarded: true });
    expect(stderr(nb).length).toBeGreaterThan(0);
    const thrown = await run(request, "forward.inTransaction", { screen: "home", inject: { fail: "forward", message: "no page" } });
    expect(thrown.error).toContain("no page");
    expect(thrown.committed ?? thrown.result?.committed).toBe(true);
    expect(thrown.rolledBack ?? thrown.result?.rolledBack ?? false).toBe(false);
  });

  // case: SWHJ9-C-1658@v1
  test("[SWHJ9-C-1658] a session without a locale gets the default locale and the request is processed before the next screen is shown", async ({ request }) => {
    const r = await res(request, "mainServlet.service", { session: {}, uri: "/petstore/cart.do", defaultLocale: "en_US" });
    expect(r.sessionLocale).toEqual({ language: "en", country: "US" });
    expect(r.order).toEqual(["process", "forward"]);
  });

  // case: SWHJ9-C-1657@v1
  test("[SWHJ9-C-1657] GET and POST requests are processed identically by the front controller", async ({ request }) => {
    const get = await res(request, "mainServlet.service", { session: {}, uri: "/petstore/cart.do", method: "GET", defaultLocale: "en_US" });
    const post = await res(request, "mainServlet.service", { session: {}, uri: "/petstore/cart.do", method: "POST", defaultLocale: "en_US" });
    expect(post).toEqual(get);
  });

  // case: SWHJ9-C-1672@v1
  test("[SWHJ9-C-1672] POST and GET are handled identically by the main controller", async ({ request }) => {
    const get = await res(request, "mainController.service", { uri: "/petstore/changelocale.do", method: "GET", locale: "ja_JP" });
    const post = await res(request, "mainController.service", { uri: "/petstore/changelocale.do", method: "POST", locale: "ja_JP" });
    expect(post).toEqual(get);
  });

  // case: SWHJ9-C-1714@v1
  test("[SWHJ9-C-1714] the default locale is the converted default_locale setting without validation, null when absent or invalid", async ({ request }) => {
    expect(await res(request, "mainServlet.defaultLocale", { settings: { default_locale: "ja_JP" } })).toEqual({ language: "ja", country: "JP" });
    expect(await res(request, "mainServlet.defaultLocale", { settings: {} })).toBeNull();
    expect(await res(request, "mainServlet.defaultLocale", { settings: { default_locale: "xyz" } })).toBeNull();
    const s = await res(request, "mainServlet.service", { session: {}, uri: "/petstore/cart.do", settings: { default_locale: "xyz" } });
    expect(s.sessionLocale).toBeNull();
  });

  // case: SWHJ9-C-1715@v1
  test("[SWHJ9-C-1715] a throwable during processing is stored in the request and forwarded to the mapped exception screen, otherwise a ServletException is raised", async ({ request }) => {
    const mapped = await run(request, "mainServlet.handleThrowable", { exception: "java.lang.IllegalStateException", mappings: [{ exception: "java.lang.Exception", screen: "general_error" }] });
    expect(mapped.error).toBeUndefined();
    expect(mapped.result).toMatchObject({ requestAttribute: "javax.servlet.jsp.jspException", forwardedTo: "/general_error", order: ["store", "forward"] });
    expect(stderr(mapped)).not.toContain("at ");
    const unmapped = await run(request, "mainServlet.handleThrowable", { exception: "java.lang.IllegalStateException", mappings: [] });
    expect(unmapped.errorType).toBe("ServletException");
    expect(unmapped.error).toBe("MainServlet: unknown exception: java.lang.IllegalStateException");
    expect(stderr(unmapped).length).toBeGreaterThan(0);
    const fwd = await run(request, "mainServlet.handleThrowable", { exception: "java.lang.IllegalStateException", mappings: [{ exception: "java.lang.Exception", screen: "x" }], inject: { fail: "forward", message: "no" } });
    expect(fwd.error).toBeTruthy();
  });

  // case: SWHJ9-C-1717@v1
  test("[SWHJ9-C-1717] a throwable maps to / plus the screen of the first assignable mapped exception, null if none, logging each check", async ({ request }) => {
    const mappings = [{ exception: "com.example.Missing", screen: "no" }, { exception: "java.io.IOException", screen: "io" }, { exception: "java.lang.Exception", screen: "any" }];
    const b = await run(request, "screenFlow.exceptionToScreen", { throwable: "java.io.FileNotFoundException", mappings });
    expect(b.result).toBe("/io");
    const log = stderr(b);
    expect(log).toContain("Checking exception: ");
    expect(log).toContain("ScreenFlowManager: found exception for");
    expect(log).toContain("matches");
    expect(log).toContain("com.example.Missing");
    expect(await res(request, "screenFlow.exceptionToScreen", { throwable: "java.lang.Error", mappings })).toBeNull();
  });

  // case: SWHJ9-C-1718@v1
  test("[SWHJ9-C-1718] each request clears the current URL, prefers the locale parameter, falls back to the default and derives the screen from the URI", async ({ request }) => {
    const p = await res(request, "mainController.service", { uri: "/petstore/cart.do", session: { locale: "en_US", currentUrl: "/x" }, locale: "ja_JP", defaultLocale: "en_US" });
    expect(p.session.currentUrl ?? null).toBeNull();
    expect(p.locale).toBe("ja_JP");
    expect(p.screen).toBe("cart");
    const s = await res(request, "mainController.service", { uri: "/petstore/cart.do", session: { locale: "ja_JP" }, defaultLocale: "en_US" });
    expect(s.locale).toBe("ja_JP");
    const d = await res(request, "mainController.service", { uri: "/petstore/cart.do", session: { locale: "xx_XX" }, defaultLocale: "en_US", loadedLocales: ["en_US"] });
    expect(d.locale).toBe("en_US");
    const created = await res(request, "mainController.service", { uri: "/petstore/cart.do", session: null, defaultLocale: "en_US" });
    expect(created.sessionCreated).toBe(true);
  });

  // case: SWHJ9-C-1478@v1
  test("[SWHJ9-C-1478] changing the language creates a session, stores a valid locale and fails with an action error for an invalid one", async ({ request }) => {
    const ok = await res(request, "action.changeLocale", { locale: "ja_JP", session: null });
    expect(ok).toMatchObject({ sessionCreated: true, sessionLocale: { language: "ja", country: "JP" }, event: { type: "ChangeLocaleEvent", locale: { language: "ja", country: "JP" } } });
    const bad = await failure(request, "action.changeLocale", { locale: "nonsense", session: {} });
    expect(bad.errorType).toBe("ActionException");
    expect(bad.error).toBe("ChangeLocaleAction: Unable to change language to nonsense");
  });

  // case: SWHJ9-C-1649@v1
  test("[SWHJ9-C-1649] a change-locale event stores the locale under attribute locale in the state machine and returns no response", async ({ request }) => {
    const r = await res(request, "event.changeLocale", { locale: "ja_JP" });
    expect(r.stateMachine.locale).toEqual({ language: "ja", country: "JP" });
    expect(r.response ?? null).toBeNull();
  });

  // case: SWHJ9-C-1687@v1
  test("[SWHJ9-C-1687] a change-locale event stores the locale in the state machine and on the shopping cart", async ({ request }) => {
    const r = await res(request, "event.changeLocale", { locale: "zh_CN", cart: true });
    expect(r.stateMachine.locale).toEqual({ language: "zh", country: "CN" });
    expect(r.cart.locale).toEqual({ language: "zh", country: "CN" });
  });

  // case: SWHJ9-C-1670@v1
  test("[SWHJ9-C-1670] the selected locale is held in the session under com.sun.j2ee.blueprints.waf.LOCALE", async ({ request }) => {
    const r = await res(request, "session.locale", { value: "ja_JP" });
    expect(r.key).toBe("com.sun.j2ee.blueprints.waf.LOCALE");
    expect(r.value).toEqual({ language: "ja", country: "JP" });
  });

  // case: SWHJ9-C-1671@v1
  test("[SWHJ9-C-1671] a request for the screen PREVIOUS redisplays the previous screen", async ({ request }) => {
    const r = await res(request, "mainController.service", { uri: "/petstore/PREVIOUS.do", session: { previousScreen: "cart.screen" } });
    expect(r.screen).toBe("cart");
    expect(r.redisplayedPrevious).toBe(true);
  });
});

test.describe("catalog-browsing: general failures", () => {
  // case: SWHJ9-C-1693@v1
  test("[SWHJ9-C-1693] a general failure shows the error screen", async ({ request }) => {
    const r = await res(request, "failure.general", {});
    expect(r.screen).toBe("error");
  });

  // case: SWHJ9-C-1719@v1
  test("[SWHJ9-C-1719] the framework's general-failure exception shows error.screen", async ({ request }) => {
    const r = await res(request, "failure.general", { framework: true });
    expect(r.screen).toBe("error.screen");
  });
});

test.describe("catalog-browsing: deployment facts", () => {
  // case: SWHJ9-C-1406@v1
  test("[SWHJ9-C-1406] the catalog offers en_US, ja_JP and zh_CN, defaults to en_US and shows two items per page", async ({ request }) => {
    const s = await desc(request, "settings");
    expect(s.locales).toBe("en_US,ja_JP,zh_CN");
    expect(s.default_locale).toBe("en_US");
    expect(Number(s["catalog.pageSize"])).toBe(2);
  });

  // case: SWHJ9-C-1442@v1
  test("[SWHJ9-C-1442] the catalog reference of the enclosing bean resolves to ejb/petstore/catalog/Catalog", async ({ request }) => {
    const d = await desc(request, "catalog-bean");
    expect(d.ejbRefs["ejb/petstore/catalog/Catalog"] ?? d.jndiName).toBeDefined();
    expect(d.jndiName ?? Object.keys(d.ejbRefs)[0]).toBe("ejb/petstore/catalog/Catalog");
  });

  // case: SWHJ9-C-1695@v1
  test("[SWHJ9-C-1695] the web tier reads catalog data through the container-authenticated data source jdbc/CatalogDB", async ({ request }) => {
    const d = await desc(request, "web");
    expect(d.resourceRefs["jdbc/CatalogDB"]).toMatchObject({ type: "javax.sql.DataSource", auth: "Container" });
    expect(d.resourceRefs["url/CatalogDAOSQLURL"]).toMatchObject({ type: "java.net.URL" });
  });

  // case: SWHJ9-C-1510@v1
  test("[SWHJ9-C-1510] the template servlet loads at start-up in order 2 with en_US locales and no previous-screen caching", async ({ request }) => {
    const t = (await desc(request, "web")).servlets.template;
    expect(t.loadOnStartup).toBe(2);
    expect(t.initParams).toMatchObject({ locales: "en_US", default_locale: "en_US", cache_previous_screen_attributes: "false", cache_previous_screen_parameters: "false" });
  });

  // case: SWHJ9-C-1511@v1
  test("[SWHJ9-C-1511] *.screen requests are handled by the template servlet", async ({ request }) => {
    expect((await desc(request, "web")).servlets.template.urlPatterns).toContain("*.screen");
    expect((await flow(request, "main.screen")).handler).toBe("template");
  });

  // case: SWHJ9-C-1512@v1
  test("[SWHJ9-C-1512] *.do requests are handled by the main controller", async ({ request }) => {
    expect((await desc(request, "web")).servlets.main.urlPatterns).toContain("*.do");
    expect((await flow(request, "cart.do")).handler).toBe("main");
  });

  // case: SWHJ9-C-1521@v1
  test("[SWHJ9-C-1521] an encoding filter is declared with encoding UTF-8", async ({ request }) => {
    expect((await desc(request, "web")).filters.encoding.initParams.encoding).toBe("UTF-8");
  });

  // case: SWHJ9-C-1522@v1
  test("[SWHJ9-C-1522] the encoding filter applies to every request matching /*", async ({ request }) => {
    expect((await desc(request, "web")).filters.encoding.urlPatterns).toContain("/*");
    const r = await res(request, "filter.encoding", { path: "/anything/at/all" });
    expect(r.applied).toBe(true);
    expect(r.requestEncoding).toBe("UTF-8");
  });

  // case: SWHJ9-C-1523@v1
  test("[SWHJ9-C-1523] requests matching *.do are handled by the front controller servlet", async ({ request }) => {
    const d = await desc(request, "web");
    expect(d.servlets.main.urlPatterns).toEqual(expect.arrayContaining(["*.do"]));
    expect(d.servlets.main.role ?? "front-controller").toBe("front-controller");
  });
});

test.describe("catalog-browsing: screens and request flow", () => {
  // case: SWHJ9-C-1497@v1
  test("[SWHJ9-C-1497] a screen without its own template renders with /template.jsp", async ({ request }) => {
    const s = await screen(request, "main");
    expect(s.template).toBe("/template.jsp");
  });

  // case: SWHJ9-C-1509@v1
  test("[SWHJ9-C-1509] every storefront screen is composed in one common template from its named parts", async ({ request }) => {
    for (const n of ["main", "category", "product", "item", "search", "general_error"]) {
      const s = await screen(request, n);
      expect(s.template, n).toBe("/template.jsp");
      expect(s.parts.length, n).toBeGreaterThan(0);
      for (const p of ["banner", "sidebar", "body", "footer"]) expect(s.parts, `${n} has ${p}`).toContain(p);
    }
  });

  // case: SWHJ9-C-1498@v1
  test("[SWHJ9-C-1498] the main screen is titled by locale and composed of banner, sidebar, body and footer plus mylist and advicebanner", async ({ request }) => {
    const want = { en_US: "Welcome to the BluePrints Petstore", ja_JP: "ようこそ", zh_CN: "欢迎您" };
    for (const [l, t] of Object.entries(want)) {
      const s = await screen(request, "main", l);
      expect(s.title).toBe(t);
      for (const p of ["banner", "sidebar", "body", "footer", "mylist", "advicebanner"]) expect(s.parts).toContain(p);
    }
  });

  // case: SWHJ9-C-1499@v1
  test("[SWHJ9-C-1499] the category screen is titled Items, カテゴリ and 宠物种类 with banner, sidebar, body, footer and mylist", async ({ request }) => {
    const want = { en_US: "Items", ja_JP: "カテゴリ", zh_CN: "宠物种类" };
    for (const [l, t] of Object.entries(want)) {
      const s = await screen(request, "category", l);
      expect(s.title).toBe(t);
      for (const p of ["banner", "sidebar", "body", "footer", "mylist"]) expect(s.parts).toContain(p);
    }
  });

  // case: SWHJ9-C-1500@v1
  test("[SWHJ9-C-1500] the product screen is titled Product, 商品に相当するアイテム and 产品系列 with mylist", async ({ request }) => {
    const want = { en_US: "Product", ja_JP: "商品に相当するアイテム", zh_CN: "产品系列" };
    for (const [l, t] of Object.entries(want)) {
      const s = await screen(request, "product", l);
      expect(s.title).toBe(t);
      for (const p of ["banner", "sidebar", "body", "footer", "mylist"]) expect(s.parts).toContain(p);
    }
  });

  // case: SWHJ9-C-1501@v1
  test("[SWHJ9-C-1501] the item screen is titled Item, アイテム and 详细产品 with mylist", async ({ request }) => {
    const want = { en_US: "Item", ja_JP: "アイテム", zh_CN: "详细产品" };
    for (const [l, t] of Object.entries(want)) {
      const s = await screen(request, "item", l);
      expect(s.title).toBe(t);
      for (const p of ["banner", "sidebar", "body", "footer", "mylist"]) expect(s.parts).toContain(p);
    }
  });

  // case: SWHJ9-C-1502@v1
  test("[SWHJ9-C-1502] the search screen is titled Search, 検索 and 检索 with mylist", async ({ request }) => {
    const want = { en_US: "Search", ja_JP: "検索", zh_CN: "检索" };
    for (const [l, t] of Object.entries(want)) {
      const s = await screen(request, "search", l);
      expect(s.title).toBe(t);
      for (const p of ["banner", "sidebar", "body", "footer", "mylist"]) expect(s.parts).toContain(p);
    }
  });

  // case: SWHJ9-C-1503@v1
  test("[SWHJ9-C-1503] the general_error screen is titled General Error, General Error and 一般错误", async ({ request }) => {
    const want = { en_US: "General Error", ja_JP: "General Error", zh_CN: "一般错误" };
    for (const [l, t] of Object.entries(want)) {
      const s = await screen(request, "general_error", l);
      expect(s.title).toBe(t);
      for (const p of ["banner", "sidebar", "body", "footer"]) expect(s.parts).toContain(p);
    }
  });

  // case: SWHJ9-C-1508@v1
  test("[SWHJ9-C-1508] the HELP screen is titled Help with banner, top index, body, footer and an annotation panel", async ({ request }) => {
    const s = await screen(request, "HELP");
    expect(s.title).toBe("Help");
    for (const p of ["banner", "topindex", "body", "footer", "annotation"]) expect(s.parts).toContain(p);
  });

  // case: SWHJ9-C-1506@v1
  test("[SWHJ9-C-1506] the storefront screens exist in en_US and ja_JP, each from its own screen definition file", async ({ request }) => {
    const defs = await desc(request, "mappings");
    expect(Object.keys(defs.screenDefinitionFiles)).toEqual(expect.arrayContaining(["en_US", "ja_JP"]));
    expect(defs.screenDefinitionFiles.en_US).not.toBe(defs.screenDefinitionFiles.ja_JP);
    expect((await screen(request, "main", "en_US")).title).not.toBe((await screen(request, "main", "ja_JP")).title);
  });

  // case: SWHJ9-C-1507@v1
  test("[SWHJ9-C-1507] MAIN, SEARCH, CATEGORY, PRODUCT, CATALOG, ERROR, HELP and PRODUCT_DETAILS are served at their addresses without sign-in", async ({ request }) => {
    const want: Record<string, string> = { main: "MAIN", search: "SEARCH", category: "CATEGORY", product: "PRODUCT", catalog: "CATALOG", error: "ERROR", help: "HELP", productdetails: "PRODUCT_DETAILS" };
    for (const [path, name] of Object.entries(want)) {
      const f = await flow(request, path);
      expect(f.screen, path).toBe(name);
      expect(f.signInRequired, path).toBe(false);
    }
  });
});
