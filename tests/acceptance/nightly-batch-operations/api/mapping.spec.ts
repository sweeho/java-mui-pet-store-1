import { expect, test } from "@playwright/test";
import { mapping } from "./harness";

const doc = (inner: string): string => `<?xml version="1.0"?><root>${inner}</root>`;

test.describe("nightly-batch-operations: URL mapping and mapping-file loader", () => {
  // case: SWHJ9-C-0579@v1
  test("[SWHJ9-C-0579] full URL mapping stores all values and leaves ejbActionClass null", async ({
    request,
  }) => {
    const r = await mapping(request, "url-mapping/create", {
      url: "/u", screen: "s", isAction: true, useFlowHandler: true,
      webActionClass: "W", flowHandler: "F", resultMappings: { k: "v" },
    });
    expect(r.result).toMatchObject({
      url: "/u", screen: "s", isAction: true, useFlowHandler: true,
      webActionClass: "W", flowHandler: "F", resultMappings: { k: "v" }, ejbActionClass: null,
    });
  });

  // case: SWHJ9-C-0580@v1
  test("[SWHJ9-C-0580] screen lookup with null result mappings returns null", async ({ request }) => {
    const r = await mapping(request, "url-mapping/screen-for", { resultMappings: null, key: "k" });
    expect(r.result).toBeNull();
  });

  // case: SWHJ9-C-0581@v1
  test("[SWHJ9-C-0581] action exception carries no message or a message", async ({ request }) => {
    const none = await mapping(request, "action-exception", {});
    const some = await mapping(request, "action-exception", { message: "boom" });
    expect(none.result.message ?? null).toBeNull();
    expect(some.result.message).toBe("boom");
  });

  // case: SWHJ9-C-0582@v1
  test("[SWHJ9-C-0582] flow handler exception is checked with an optional message", async ({
    request,
  }) => {
    const none = await mapping(request, "flow-handler-exception", {});
    const some = await mapping(request, "flow-handler-exception", { message: "bad flow" });
    expect(none.result.checked).toBe(true);
    expect(none.result.message ?? null).toBeNull();
    expect(some.result.message).toBe("bad flow");
  });

  // case: SWHJ9-C-0583@v1
  test("[SWHJ9-C-0583] HTML action stores the servlet context for subclasses", async ({ request }) => {
    const r = await mapping(request, "html-action/set-servlet-context", { context: "ctx-1" });
    expect(r.result.contextSeenBySubclass).toBe("ctx-1");
  });

  // case: SWHJ9-C-0584@v1
  test("[SWHJ9-C-0584] two-argument URL mapping has false flags and four nulls", async ({ request }) => {
    const r = await mapping(request, "url-mapping/create", { url: "/u", screen: "s" });
    expect(r.result).toMatchObject({
      isAction: false, useFlowHandler: false, flowHandler: null,
      webActionClass: null, ejbActionClass: null, resultMappings: null,
    });
  });

  // case: SWHJ9-C-0603@v1
  test("[SWHJ9-C-0603] URL mapping from URL and screen is not an action and has no result mappings", async ({
    request,
  }) => {
    const r = await mapping(request, "url-mapping/create", { url: "/home", screen: "main" });
    expect(r.result).toMatchObject({ url: "/home", screen: "main", isAction: false, useFlowHandler: false });
    expect(r.result.resultMappings).toBeNull();
  });

  // case: SWHJ9-C-0586@v1
  test("[SWHJ9-C-0586] an unparsable document writes error lines to stderr and returns null", async ({
    request,
  }) => {
    const r = await mapping(request, "load-document", { xml: "<root><unclosed></root>" });
    expect(r.result).toBeNull();
    const err = r.stderr.join("\n");
    expect(err).toMatch(/URLMappingsXmlDAO \*\* Parsing error, line \d+, uri /);
    expect(err).toMatch(/URLMappingsXmlDAO error: ./);
  });

  // case: SWHJ9-C-0587@v1
  test("[SWHJ9-C-0587] screen flow data holds exception mappings and the default screen; null root throws NPE", async ({
    request,
  }) => {
    const r = await mapping(request, "screen-flow-data", {
      xml: doc(`<exception-mapping exception-class="java.io.IOException" screen="err"/><default-screen>home</default-screen>`),
    });
    expect(r.result.exceptionMappings).toEqual({ "java.io.IOException": "err" });
    expect(r.result.defaultScreen).toBe("home");
    const bad = await mapping(request, "screen-flow-data", { xml: null });
    expect(bad.error).toContain("NullPointerException");
  });

  // case: SWHJ9-C-0588@v1
  test("[SWHJ9-C-0588] reading request mappings without a loadable document throws NPE", async ({
    request,
  }) => {
    const r = await mapping(request, "request-mappings", { xml: "<root><unclosed></root>" });
    expect(r.error).toContain("NullPointerException");
  });

  // case: SWHJ9-C-0589@v1
  test("[SWHJ9-C-0589] an event mapping with an empty event-class is skipped", async ({ request }) => {
    const r = await mapping(request, "event-mappings", {
      xml: doc(
        `<event-mapping><event-class></event-class><ejb-action-class>A</ejb-action-class></event-mapping>` +
          `<event-mapping><event-class>E1</event-class><ejb-action-class>B</ejb-action-class></event-mapping>`,
      ),
    });
    expect(r.result).toEqual({ E1: "B" });
  });

  // case: SWHJ9-C-0590@v1
  test("[SWHJ9-C-0590] two flow-handler children: first class wins and a non-fatal message goes to stderr", async ({
    request,
  }) => {
    const r = await mapping(request, "request-mappings", {
      xml: doc(
        `<url-mapping url="/u" screen="s" useFlowHandler="true"><flow-handler class="First"/><flow-handler class="Second"/></url-mapping>`,
      ),
    });
    expect(r.result["/u"].flowHandler).toBe("First");
    expect(r.stderr.join("\n")).toContain("Non fatal error: There can be only one <flow-handler");
  });

  // case: SWHJ9-C-0591@v1
  test("[SWHJ9-C-0591] a url defined twice is logged and the first is kept", async ({ request }) => {
    const r = await mapping(request, "request-mappings", {
      xml: doc(`<url-mapping url="/dup" screen="first"/><url-mapping url="/dup" screen="second"/>`),
    });
    expect(r.result["/dup"].screen).toBe("first");
    expect([...r.stdout, ...r.stderr].join("\n")).toContain(
      "*** Non Fatal errror: Screen /dup defined more than once in screen definitions file",
    );
  });

  // case: SWHJ9-C-0604@v1
  test("[SWHJ9-C-0604] sub-tag value of a null node is the empty string", async ({ request }) => {
    const r = await mapping(request, "sub-tag-value", { node: null, subTag: "x" });
    expect(r.result).toBe("");
  });

  // case: SWHJ9-C-0605@v1
  test("[SWHJ9-C-0605] sub-tag value by tag name with no matching value is the empty string", async ({
    request,
  }) => {
    const r = await mapping(request, "sub-tag-value-by-tag", {
      xml: doc(`<a><other>v</other></a>`),
      tag: "a",
      subTag: "x",
    });
    expect(r.result).toBe("");
  });

  // case: SWHJ9-C-0606@v1
  test("[SWHJ9-C-0606] first element value with no first child value is the empty string", async ({
    request,
  }) => {
    const r = await mapping(request, "first-element-value", { xml: doc(`<a></a>`), tag: "a" });
    expect(r.result).toBe("");
  });

  // case: SWHJ9-C-0608@v1
  test("[SWHJ9-C-0608] a mapping file using every listed element name is loaded and each is recognised", async ({
    request,
  }) => {
    const xml = doc(
      `<url-mapping url="/a" screen="sa" isAction="true" requiresSignin="false" useFlowHandler="true" language="en" template="t">` +
        `<web-action-class class="W"/><flow-handler class="F"/><result handler-result="r" screen="sr"/>` +
        `</url-mapping>` +
        `<event-mapping><event-class>EV</event-class><ejb-action-class>EJB</ejb-action-class></event-mapping>` +
        `<exception-mapping exception-class="java.io.IOException" screen="err"/>` +
        `<default-screen>home</default-screen>`,
    );
    const urls = await mapping(request, "request-mappings", { xml });
    expect(urls.error ?? null).toBeNull();
    expect(urls.result["/a"].screen).toBe("sa");
    expect(urls.result["/a"].flowHandler).toBe("F");
    expect(urls.result["/a"].isAction).toBe(true);
    expect(urls.result["/a"].useFlowHandler).toBe(true);
    expect(urls.result["/a"].webActionClass).toBe("W");
    // the result element (handler-result, screen) is read
    expect(Object.keys(urls.result["/a"].resultMappings ?? {}).length).toBeGreaterThan(0);
    const events = await mapping(request, "event-mappings", { xml });
    expect(events.result).toEqual({ EV: "EJB" });
    const flow = await mapping(request, "screen-flow-data", { xml });
    expect(flow.result.exceptionMappings).toEqual({ "java.io.IOException": "err" });
    expect(flow.result.defaultScreen).toBe("home");
  });

  // case: SWHJ9-C-0609@v1
  test("[SWHJ9-C-0609] a mapping file using the additional names is loaded and each is recognised", async ({
    request,
  }) => {
    const xml = doc(
      `<url-mapping url="/b" screen="sb"><result key="k" value="v" direct="true" screen-name="sn"><parameter key="p" value="pv"/></result></url-mapping>`,
    );
    const urls = await mapping(request, "request-mappings", { xml });
    expect(urls.error ?? null).toBeNull();
    expect(urls.result["/b"].screen).toBe("sb");
    // the result element (key, value, direct, screen-name, parameter) is read: a result map is created only when results exist
    expect(urls.result["/b"].resultMappings).not.toBeNull();
    expect(Object.keys(urls.result["/b"].resultMappings ?? {}).length).toBeGreaterThan(0);
  });

  // case: SWHJ9-C-0610@v1
  test("[SWHJ9-C-0610] exception mappings are returned from a loadable document", async ({ request }) => {
    const r = await mapping(request, "exception-mappings", {
      xml: doc(`<exception-mapping exception-class="E" screen="S"/>`),
    });
    expect(r.result).toEqual({ E: "S" });
  });

  // case: SWHJ9-C-0611@v1
  test("[SWHJ9-C-0611] event mappings are returned from a loadable document", async ({ request }) => {
    const r = await mapping(request, "event-mappings", {
      xml: doc(`<event-mapping><event-class>EV</event-class><ejb-action-class>A</ejb-action-class></event-mapping>`),
    });
    expect(r.result).toEqual({ EV: "A" });
  });

  // case: SWHJ9-C-0612@v1
  test("[SWHJ9-C-0612] a later duplicate exception-class replaces the earlier screen", async ({
    request,
  }) => {
    const r = await mapping(request, "exception-mappings", {
      xml: doc(
        `<exception-mapping exception-class="E" screen="old"/><exception-mapping exception-class="E" screen="new"/>`,
      ),
    });
    expect(r.result).toEqual({ E: "new" });
  });
});
