import { expect, test } from "@playwright/test";
import { res, failure, desc, put, rows, expectAttr, expectTag, konst, expectOp, uid } from "./harness";

// Written from the approved cases of data-model; each test cites its case above it.

test.describe("data-model: tag-library", () => {
  // case: SWHJ9-C-1911@v1
  test("[SWHJ9-C-1911] choose tag defined", async ({ request }) => {
  await expectTag(request, "x:choose");
  });

  // case: SWHJ9-C-1912@v1
  test("[SWHJ9-C-1912] out tag prints XPath result", async ({ request }) => {
  expect(await res(request, "tag.xOut", { xml: "<a><b>hi</b></a>", select: "/a/b" })).toBe("hi");
  });

  // case: SWHJ9-C-1913@v1
  test("[SWHJ9-C-1913] out select required and static", async ({ request }) => {
  await expectAttr(request, "x:out", "select", true, false);
  });

  // case: SWHJ9-C-1914@v1
  test("[SWHJ9-C-1914] if tag runs body when true", async ({ request }) => {
  expect(await res(request, "tag.xIf", { xml: "<a/>", select: "/a" })).toMatchObject({ bodyRun: true });
  expect(await res(request, "tag.xIf", { xml: "<a/>", select: "/b" })).toMatchObject({ bodyRun: false });
  });

  // case: SWHJ9-C-1915@v1
  test("[SWHJ9-C-1915] if select required and static", async ({ request }) => {
  await expectAttr(request, "x:if", "select", true, false);
  });

  // case: SWHJ9-C-1916@v1
  test("[SWHJ9-C-1916] if var optional", async ({ request }) => {
  await expectAttr(request, "x:if", "var", false);
  });

  // case: SWHJ9-C-1917@v1
  test("[SWHJ9-C-1917] if scope optional", async ({ request }) => {
  await expectAttr(request, "x:if", "scope", false);
  });

  // case: SWHJ9-C-1918@v1
  test("[SWHJ9-C-1918] forEach iterates XML nodes", async ({ request }) => {
  expect(await res(request, "tag.xForEach", { xml: "<a><b/><b/><b/></a>", select: "/a/b" })).toMatchObject({ iterations: 3 });
  });

  // case: SWHJ9-C-1919@v1
  test("[SWHJ9-C-1919] forEach var optional", async ({ request }) => {
  await expectAttr(request, "x:forEach", "var", false);
  });

  // case: SWHJ9-C-1920@v1
  test("[SWHJ9-C-1920] forEach select required", async ({ request }) => {
  await expectAttr(request, "x:forEach", "select", true);
  });

  // case: SWHJ9-C-1921@v1
  test("[SWHJ9-C-1921] param passes transform parameter", async ({ request }) => {
  expect(await res(request, "tag.xTransform", { xml: "<a/>", xslt: '<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform"><xsl:param name="p"/><xsl:template match="/"><o><xsl:value-of select="$p"/></o></xsl:template></xsl:stylesheet>', params: { p: "v" } })).toContain("<o>v</o>");
  });

  // case: SWHJ9-C-1922@v1
  test("[SWHJ9-C-1922] param name required", async ({ request }) => {
  await expectAttr(request, "x:param", "name", true);
  });

  // case: SWHJ9-C-1923@v1
  test("[SWHJ9-C-1923] parse var optional", async ({ request }) => {
  await expectAttr(request, "x:parse", "var", false);
  });

  // case: SWHJ9-C-1924@v1
  test("[SWHJ9-C-1924] parse varDom optional", async ({ request }) => {
  await expectAttr(request, "x:parse", "varDom", false);
  });

  // case: SWHJ9-C-1925@v1
  test("[SWHJ9-C-1925] parse scope optional", async ({ request }) => {
  await expectAttr(request, "x:parse", "scope", false);
  });

  // case: SWHJ9-C-1926@v1
  test("[SWHJ9-C-1926] parse scopeDom optional", async ({ request }) => {
  await expectAttr(request, "x:parse", "scopeDom", false);
  });

  // case: SWHJ9-C-1927@v1
  test("[SWHJ9-C-1927] parse xml optional", async ({ request }) => {
  await expectAttr(request, "x:parse", "xml", false);
  });

  // case: SWHJ9-C-1928@v1
  test("[SWHJ9-C-1928] parse systemId optional", async ({ request }) => {
  await expectAttr(request, "x:parse", "systemId", false);
  });

  // case: SWHJ9-C-1929@v1
  test("[SWHJ9-C-1929] parse filter optional", async ({ request }) => {
  await expectAttr(request, "x:parse", "filter", false);
  });

  // case: SWHJ9-C-1930@v1
  test("[SWHJ9-C-1930] set stores XPath result", async ({ request }) => {
  expect(await res(request, "tag.xSet", { xml: "<a><b>v</b></a>", select: "/a/b", var: "r" })).toMatchObject({ r: "v" });
  });

  // case: SWHJ9-C-1931@v1
  test("[SWHJ9-C-1931] set var required", async ({ request }) => {
  await expectAttr(request, "x:set", "var", true);
  });

  // case: SWHJ9-C-1932@v1
  test("[SWHJ9-C-1932] set select optional", async ({ request }) => {
  await expectAttr(request, "x:set", "select", false);
  });

  // case: SWHJ9-C-1933@v1
  test("[SWHJ9-C-1933] set scope optional", async ({ request }) => {
  await expectAttr(request, "x:set", "scope", false);
  });

  // case: SWHJ9-C-1934@v1
  test("[SWHJ9-C-1934] transform var optional", async ({ request }) => {
  await expectAttr(request, "x:transform", "var", false);
  });

  // case: SWHJ9-C-1935@v1
  test("[SWHJ9-C-1935] transform scope optional", async ({ request }) => {
  await expectAttr(request, "x:transform", "scope", false);
  });

  // case: SWHJ9-C-1936@v1
  test("[SWHJ9-C-1936] transform result optional", async ({ request }) => {
  await expectAttr(request, "x:transform", "result", false);
  });

  // case: SWHJ9-C-1937@v1
  test("[SWHJ9-C-1937] transform xml optional", async ({ request }) => {
  await expectAttr(request, "x:transform", "xml", false);
  });

  // case: SWHJ9-C-1938@v1
  test("[SWHJ9-C-1938] transform xmlSystemId optional", async ({ request }) => {
  await expectAttr(request, "x:transform", "xmlSystemId", false);
  });

  // case: SWHJ9-C-1939@v1
  test("[SWHJ9-C-1939] transform xslt optional", async ({ request }) => {
  await expectAttr(request, "x:transform", "xslt", false);
  });

  // case: SWHJ9-C-1940@v1
  test("[SWHJ9-C-1940] transform xsltSystemId optional", async ({ request }) => {
  await expectAttr(request, "x:transform", "xsltSystemId", false);
  });

  // case: SWHJ9-C-1941@v1
  test("[SWHJ9-C-1941] when includes body if true", async ({ request }) => {
  expect(await res(request, "tag.xChoose", { xml: "<a/>", whens: ["/a", "/b"] })).toMatchObject({ includedWhen: 0 });
  expect(await res(request, "tag.xChoose", { xml: "<a/>", whens: ["/b"] })).toMatchObject({ includedWhen: null });
  });

  // case: SWHJ9-C-1942@v1
  test("[SWHJ9-C-1942] when select required", async ({ request }) => {
  await expectAttr(request, "x:when", "select", true);
  });

  // case: SWHJ9-C-1943@v1
  test("[SWHJ9-C-1943] Application contains waf-ejb.jar", async ({ request }) => {
  expect((await desc(request, "application")).modules).toEqual(expect.arrayContaining([expect.objectContaining({ type: "ejb", uri: "waf-ejb.jar" })]));
  });

  // case: SWHJ9-C-1944@v1
  test("[SWHJ9-C-1944] Application contains waf.war at context root waf", async ({ request }) => {
  expect((await desc(request, "application")).modules).toEqual(expect.arrayContaining([expect.objectContaining({ type: "web", uri: "waf.war", contextRoot: "waf" })]));
  });

  // case: SWHJ9-C-1945@v1
  test("[SWHJ9-C-1945] Screen flow data keeps mappings and default screen", async ({ request }) => {
  const r = await res(request, "screenFlow.create", { mappings: { "java.lang.Exception": "/err" }, defaultScreen: "/main" });
  expect(r).toMatchObject({ mappings: { "java.lang.Exception": "/err" }, defaultScreen: "/main" });
  });

  // case: SWHJ9-C-1946@v1
  test("[SWHJ9-C-1946] Screen flow data text form", async ({ request }) => {
  const s = await res(request, "screenFlow.toString", { mappings: { "java.lang.Exception": "/err" }, defaultScreen: "/main" });
  expect(s).toMatch(/^ScreenFlowData: \{defaultScreen=\/main, exceptionMappings=\{?java\.lang\.Exception=\/err\}?\}$/);
  });

  // case: SWHJ9-C-1947@v1
  test("[SWHJ9-C-1947] Event exception with or without message", async ({ request }) => {
  expect(await res(request, "eventException.create", {})).toMatchObject({ message: null });
  expect(await res(request, "eventException.create", { message: "m" })).toMatchObject({ message: "m" });
  });

  // case: SWHJ9-C-1948@v1
  test("[SWHJ9-C-1948] Event response keeps payload", async ({ request }) => {
  await expectOp(request, "eventResponse.create", {"payload":{"a":1}}, {"payload":{"a":1}});
  });

  // case: SWHJ9-C-1949@v1
  test("[SWHJ9-C-1949] Base event has no name", async ({ request }) => {
  expect(await res(request, "event.getName", {})).toBeNull();
  });

  // case: SWHJ9-C-1950@v1
  test("[SWHJ9-C-1950] Application exception unchecked with message", async ({ request }) => {
  expect(await res(request, "applicationException.create", { message: "m" })).toMatchObject({ message: "m", unchecked: true });
  });

  // case: SWHJ9-C-1951@v1
  test("[SWHJ9-C-1951] General failure with message has no cause", async ({ request }) => {
  await expectOp(request, "generalFailure.create", {"message":"m"}, {"cause":null});
  });

  // case: SWHJ9-C-1952@v1
  test("[SWHJ9-C-1952] General failure reports cause message with prefix", async ({ request }) => {
  expect(await res(request, "generalFailure.getMessage", { cause: "inner" })).toBe("Received throwable with Message: inner");
  await failure(request, "generalFailure.getMessage", {});
  });

  // case: SWHJ9-C-1953@v1
  test("[SWHJ9-C-1953] JNDI names class not instantiable", async ({ request }) => {
  await failure(request, "jndiNames.instantiate", {});
  });

  // case: SWHJ9-C-1954@v1
  test("[SWHJ9-C-1954] EJB controller JNDI name", async ({ request }) => {
  await konst(request, "jndi.ejbController", "java:comp/env/ejb/EJBController");
  });

  // case: SWHJ9-C-1955@v1
  test("[SWHJ9-C-1955] Component manager JNDI name", async ({ request }) => {
  await konst(request, "jndi.componentManager", "java:comp/env/param/ComponentManager");
  });

  // case: SWHJ9-C-1956@v1
  test("[SWHJ9-C-1956] Default web controller JNDI name", async ({ request }) => {
  await konst(request, "jndi.webController", "java:comp/env/param/WebController");
  });

  // case: SWHJ9-C-1957@v1
  test("[SWHJ9-C-1957] General failure with message and cause keeps both", async ({ request }) => {
  await expectOp(request, "generalFailure.create", {"message":"m","cause":"c"}, {"message":"m","cause":"c"});
  });

  // case: SWHJ9-C-1958@v1
  test("[SWHJ9-C-1958] client_cache_link renders link carrying parameters", async ({ request }) => {
  const r = await res(request, "tag.clientCacheLink", { id: "l", targetURL: "/t", encodeRequestParameters: true, params: { a: "1" } });
  const hidden = (html: string) => [...html.matchAll(/<input[^>]*type="hidden"[^>]*value="([^"]*)"/g)].map((m) => Buffer.from(m[1], "base64").toString("latin1"));
  expect(r.html).toContain("<form");
  expect(hidden(r.html).some((v) => v.includes("a") && v.includes("1")), "parameter a=1 is carried Base64-encoded").toBe(true);
  expect(r.html).not.toContain('value="1"');
  const btn = await res(request, "tag.clientCacheLink", { id: "l", targetURL: "/t", buttonText: "Go", params: { a: "1" } });
  expect(btn.html).toMatch(/<(input|button)[^>]*>/);
  expect(btn.html).toContain("Go");
  expect(hidden(btn.html).some((v) => v.includes("a") && v.includes("1")), "button variant carries the parameter").toBe(true);
  const img = await res(request, "tag.clientCacheLink", { id: "l", targetURL: "/t", imageURL: "/i.gif", alt: "x", params: { a: "1" } });
  expect(img.html).toContain("/i.gif");
  expect(hidden(img.html).some((v) => v.includes("a") && v.includes("1")), "image variant carries the parameter").toBe(true);
  });

  // case: SWHJ9-C-1959@v1
  test("[SWHJ9-C-1959] client_cache_link id required", async ({ request }) => {
  await expectAttr(request, "waf:client_cache_link", "id", true, true);
  });

  // case: SWHJ9-C-1960@v1
  test("[SWHJ9-C-1960] client_cache_link targetURL required", async ({ request }) => {
  await expectAttr(request, "waf:client_cache_link", "targetURL", true, true);
  });

  // case: SWHJ9-C-1961@v1
  test("[SWHJ9-C-1961] client_cache_link encodeRequestParameters optional", async ({ request }) => {
  await expectAttr(request, "waf:client_cache_link", "encodeRequestParameters", false, true);
  });

  // case: SWHJ9-C-1962@v1
  test("[SWHJ9-C-1962] client_cache_link alt optional", async ({ request }) => {
  await expectAttr(request, "waf:client_cache_link", "alt", false, true);
  });

  // case: SWHJ9-C-1963@v1
  test("[SWHJ9-C-1963] client_cache_link encodeRequestAttributes optional", async ({ request }) => {
  await expectAttr(request, "waf:client_cache_link", "encodeRequestAttributes", false, true);
  });

  // case: SWHJ9-C-1964@v1
  test("[SWHJ9-C-1964] client_cache_link buttonText optional", async ({ request }) => {
  await expectAttr(request, "waf:client_cache_link", "buttonText", false, true);
  });

  // case: SWHJ9-C-1965@v1
  test("[SWHJ9-C-1965] client_cache_link imageURL optional", async ({ request }) => {
  await expectAttr(request, "waf:client_cache_link", "imageURL", false, true);
  });

  // case: SWHJ9-C-1966@v1
  test("[SWHJ9-C-1966] param tag supplies link parameter", async ({ request }) => {
  const html: string = (await res(request, "tag.clientCacheLink", { id: "l", targetURL: "/t", params: { kparam: "vvalue" } })).html;
  const decoded = [...html.matchAll(/<input[^>]*type="hidden"[^>]*value="([^"]*)"/g)].map((m) => Buffer.from(m[1], "base64").toString("latin1"));
  expect(decoded.some((v) => v.includes("kparam") && v.includes("vvalue")), "the param reaches the link's hidden variables").toBe(true);
  const none = (await res(request, "tag.clientCacheLink", { id: "l", targetURL: "/t" })).html as string;
  expect(none.includes("kparam")).toBe(false);
  });

  // case: SWHJ9-C-1967@v1
  test("[SWHJ9-C-1967] param name required", async ({ request }) => {
  await expectAttr(request, "waf:param", "name", true, true);
  });

  // case: SWHJ9-C-1968@v1
  test("[SWHJ9-C-1968] param value required", async ({ request }) => {
  await expectAttr(request, "waf:param", "value", true, true);
  });

  // case: SWHJ9-C-1969@v1
  test("[SWHJ9-C-1969] cache tag keeps content until time passed", async ({ request }) => {
  expect(await res(request, "tag.cache", { name: "n", scope: "application", durationSeconds: 60, body: "a", rerenderBody: "b", elapsedSeconds: 1 })).toBe("a");
  expect(await res(request, "tag.cache", { name: "n2", scope: "application", durationSeconds: 60, body: "a", rerenderBody: "b", elapsedSeconds: 61 })).toBe("b");
  });

  // case: SWHJ9-C-1970@v1
  test("[SWHJ9-C-1970] cache scope required", async ({ request }) => {
  await expectAttr(request, "waf:cache", "scope", true, true);
  });

  // case: SWHJ9-C-1971@v1
  test("[SWHJ9-C-1971] cache duration optional", async ({ request }) => {
  await expectAttr(request, "waf:cache", "duration", false, true);
  });

  // case: SWHJ9-C-1972@v1
  test("[SWHJ9-C-1972] cache name required", async ({ request }) => {
  await expectAttr(request, "waf:cache", "name", true, true);
  });

  // case: SWHJ9-C-1973@v1
  test("[SWHJ9-C-1973] form name required", async ({ request }) => {
  await expectAttr(request, "waf:form", "name", true);
  });

  // case: SWHJ9-C-1974@v1
  test("[SWHJ9-C-1974] form action required", async ({ request }) => {
  await expectAttr(request, "waf:form", "action", true);
  });

  // case: SWHJ9-C-1975@v1
  test("[SWHJ9-C-1975] form method required", async ({ request }) => {
  await expectAttr(request, "waf:form", "method", true);
  });

  // case: SWHJ9-C-1976@v1
  test("[SWHJ9-C-1976] checkbox tag available", async ({ request }) => {
  await expectTag(request, "waf:checkbox");
  expect((await res(request, "tag.checkbox", {})).html).toContain('type="checkbox"');
  });

  // case: SWHJ9-C-1977@v1
  test("[SWHJ9-C-1977] checkbox name optional", async ({ request }) => {
  await expectAttr(request, "waf:checkbox", "name", false);
  });

  // case: SWHJ9-C-1978@v1
  test("[SWHJ9-C-1978] checked tag sets checked state", async ({ request }) => {
  expect((await res(request, "tag.checkbox", { checked: true })).html).toContain("checked");
  });

  // case: SWHJ9-C-1979@v1
  test("[SWHJ9-C-1979] checked name optional", async ({ request }) => {
  await expectAttr(request, "waf:checked", "name", false);
  });

  // case: SWHJ9-C-1980@v1
  test("[SWHJ9-C-1980] input type required", async ({ request }) => {
  await expectAttr(request, "waf:input", "type", true);
  });

  // case: SWHJ9-C-1981@v1
  test("[SWHJ9-C-1981] input size optional", async ({ request }) => {
  await expectAttr(request, "waf:input", "size", false);
  });

  // case: SWHJ9-C-1982@v1
  test("[SWHJ9-C-1982] input name optional", async ({ request }) => {
  await expectAttr(request, "waf:input", "name", false);
  });

  // case: SWHJ9-C-1983@v1
  test("[SWHJ9-C-1983] input validation optional", async ({ request }) => {
  await expectAttr(request, "waf:input", "validation", false);
  });

  // case: SWHJ9-C-1984@v1
  test("[SWHJ9-C-1984] input maxlength optional", async ({ request }) => {
  await expectAttr(request, "waf:input", "maxlength", false);
  });

  // case: SWHJ9-C-1985@v1
  test("[SWHJ9-C-1985] input cssClass optional", async ({ request }) => {
  await expectAttr(request, "waf:input", "cssClass", false);
  });

  // case: SWHJ9-C-1986@v1
  test("[SWHJ9-C-1986] input value optional", async ({ request }) => {
  await expectAttr(request, "waf:input", "value", false);
  });

  // case: SWHJ9-C-1987@v1
  test("[SWHJ9-C-1987] select name required", async ({ request }) => {
  await expectAttr(request, "waf:select", "name", true);
  });

  // case: SWHJ9-C-1988@v1
  test("[SWHJ9-C-1988] select size optional", async ({ request }) => {
  await expectAttr(request, "waf:select", "size", false);
  });

  // case: SWHJ9-C-1989@v1
  test("[SWHJ9-C-1989] select editable optional", async ({ request }) => {
  await expectAttr(request, "waf:select", "editable", false);
  });

  // case: SWHJ9-C-1990@v1
  test("[SWHJ9-C-1990] option value required", async ({ request }) => {
  await expectAttr(request, "waf:option", "value", true);
  });

  // case: SWHJ9-C-1991@v1
  test("[SWHJ9-C-1991] Component manager registered at web app start", async ({ request }) => {
  expect(await res(request, "webapp.start", {})).toMatchObject({ componentManagerRegistered: true });
  expect(await res(request, "webapp.fireLifecycleEvent", {})).toMatchObject({ componentManagerNotified: true });
  });

  // case: SWHJ9-C-2230@v1
  test("[SWHJ9-C-2230] catch tag traps errors", async ({ request }) => {
  expect(await res(request, "tag.cCatch", { throwInside: true, var: "e" })).toMatchObject({ trapped: true, exposed: true });
  expect(await res(request, "tag.cCatch", { throwInside: true })).toMatchObject({ trapped: true, exposed: false });
  });

  // case: SWHJ9-C-2231@v1
  test("[SWHJ9-C-2231] choose wraps when/otherwise", async ({ request }) => {
  for (const when of [true, false]) expect(await res(request, "tag.cChoose", { when }), String(when)).toMatchObject({ branchesRun: 1 });
  });

  // case: SWHJ9-C-2232@v1
  test("[SWHJ9-C-2232] out prints expression values", async ({ request }) => {
  expect(await res(request, "tag.cOut", { value: "v" })).toBe("v");
  });

  // case: SWHJ9-C-2233@v1
  test("[SWHJ9-C-2233] out value required", async ({ request }) => {
  await expectAttr(request, "c:out", "value", true);
  });

  // case: SWHJ9-C-2234@v1
  test("[SWHJ9-C-2234] out default optional", async ({ request }) => {
  await expectAttr(request, "c:out", "default", false);
  });

  // case: SWHJ9-C-2235@v1
  test("[SWHJ9-C-2235] out escapeXml optional", async ({ request }) => {
  await expectAttr(request, "c:out", "escapeXml", false);
  });

  // case: SWHJ9-C-2236@v1
  test("[SWHJ9-C-2236] if runs body when true and exposes result", async ({ request }) => {
  expect(await res(request, "tag.cIf", { test: true, var: "r" })).toMatchObject({ bodyRun: true, r: true });
  expect(await res(request, "tag.cIf", { test: false, var: "r" })).toMatchObject({ bodyRun: false, r: false });
  });

  // case: SWHJ9-C-2237@v1
  test("[SWHJ9-C-2237] if test required", async ({ request }) => {
  await expectAttr(request, "c:if", "test", true);
  });

  // case: SWHJ9-C-2238@v1
  test("[SWHJ9-C-2238] if var optional", async ({ request }) => {
  await expectAttr(request, "c:if", "var", false);
  });

  // case: SWHJ9-C-2239@v1
  test("[SWHJ9-C-2239] if scope optional", async ({ request }) => {
  await expectAttr(request, "c:if", "scope", false);
  });

  // case: SWHJ9-C-2240@v1
  test("[SWHJ9-C-2240] import url required", async ({ request }) => {
  await expectAttr(request, "c:import", "url", true);
  });

  // case: SWHJ9-C-2241@v1
  test("[SWHJ9-C-2241] import var optional", async ({ request }) => {
  await expectAttr(request, "c:import", "var", false);
  });

  // case: SWHJ9-C-2242@v1
  test("[SWHJ9-C-2242] import scope optional", async ({ request }) => {
  await expectAttr(request, "c:import", "scope", false);
  });

  // case: SWHJ9-C-2243@v1
  test("[SWHJ9-C-2243] import varReader optional", async ({ request }) => {
  await expectAttr(request, "c:import", "varReader", false);
  });

  // case: SWHJ9-C-2244@v1
  test("[SWHJ9-C-2244] import context optional", async ({ request }) => {
  await expectAttr(request, "c:import", "context", false);
  });

  // case: SWHJ9-C-2245@v1
  test("[SWHJ9-C-2245] import charEncoding optional", async ({ request }) => {
  await expectAttr(request, "c:import", "charEncoding", false);
  });

  // case: SWHJ9-C-2246@v1
  test("[SWHJ9-C-2246] forEach items optional", async ({ request }) => {
  await expectAttr(request, "c:forEach", "items", false);
  });

  // case: SWHJ9-C-2247@v1
  test("[SWHJ9-C-2247] forEach begin optional", async ({ request }) => {
  await expectAttr(request, "c:forEach", "begin", false);
  });

  // case: SWHJ9-C-2248@v1
  test("[SWHJ9-C-2248] forEach end optional", async ({ request }) => {
  await expectAttr(request, "c:forEach", "end", false);
  });

  // case: SWHJ9-C-2249@v1
  test("[SWHJ9-C-2249] forEach step optional", async ({ request }) => {
  await expectAttr(request, "c:forEach", "step", false);
  });

  // case: SWHJ9-C-2250@v1
  test("[SWHJ9-C-2250] forEach var optional", async ({ request }) => {
  await expectAttr(request, "c:forEach", "var", false);
  });

  // case: SWHJ9-C-2251@v1
  test("[SWHJ9-C-2251] forEach varStatus optional", async ({ request }) => {
  await expectAttr(request, "c:forEach", "varStatus", false);
  });

  // case: SWHJ9-C-2252@v1
  test("[SWHJ9-C-2252] forTokens iterates delimited tokens", async ({ request }) => {
  expect(await res(request, "tag.cForTokens", { items: "a,b,c", delims: "," })).toEqual(["a", "b", "c"]);
  });

  // case: SWHJ9-C-2253@v1
  test("[SWHJ9-C-2253] forTokens items required", async ({ request }) => {
  await expectAttr(request, "c:forTokens", "items", true);
  });

  // case: SWHJ9-C-2254@v1
  test("[SWHJ9-C-2254] forTokens delims required", async ({ request }) => {
  await expectAttr(request, "c:forTokens", "delims", true);
  });

  // case: SWHJ9-C-2255@v1
  test("[SWHJ9-C-2255] forTokens begin optional", async ({ request }) => {
  await expectAttr(request, "c:forTokens", "begin", false);
  });

  // case: SWHJ9-C-2256@v1
  test("[SWHJ9-C-2256] forTokens end optional", async ({ request }) => {
  await expectAttr(request, "c:forTokens", "end", false);
  });

  // case: SWHJ9-C-2257@v1
  test("[SWHJ9-C-2257] forTokens step optional", async ({ request }) => {
  await expectAttr(request, "c:forTokens", "step", false);
  });

  // case: SWHJ9-C-2258@v1
  test("[SWHJ9-C-2258] forTokens var optional", async ({ request }) => {
  await expectAttr(request, "c:forTokens", "var", false);
  });

  // case: SWHJ9-C-2259@v1
  test("[SWHJ9-C-2259] forTokens varStatus optional", async ({ request }) => {
  await expectAttr(request, "c:forTokens", "varStatus", false);
  });

  // case: SWHJ9-C-2260@v1
  test("[SWHJ9-C-2260] otherwise runs only if all when false", async ({ request }) => {
  expect(await res(request, "tag.cChoose", { whens: [false, false] })).toMatchObject({ otherwiseRun: true });
  expect(await res(request, "tag.cChoose", { whens: [false, true] })).toMatchObject({ otherwiseRun: false });
  });

  // case: SWHJ9-C-2261@v1
  test("[SWHJ9-C-2261] param adds parameter to import URL", async ({ request }) => {
  expect((await res(request, "tag.cImport", { url: "/x", params: { a: "1" } })).url).toContain("a=1");
  });

  // case: SWHJ9-C-2262@v1
  test("[SWHJ9-C-2262] param name required", async ({ request }) => {
  await expectAttr(request, "c:param", "name", true);
  });

  // case: SWHJ9-C-2263@v1
  test("[SWHJ9-C-2263] param value optional", async ({ request }) => {
  await expectAttr(request, "c:param", "value", false);
  });

  // case: SWHJ9-C-2264@v1
  test("[SWHJ9-C-2264] redirect sends user to new URL", async ({ request }) => {
  expect(await res(request, "tag.cRedirect", { url: "/new" })).toMatchObject({ redirected: true, location: "/new" });
  });

  // case: SWHJ9-C-2265@v1
  test("[SWHJ9-C-2265] redirect var optional", async ({ request }) => {
  await expectAttr(request, "c:redirect", "var", false);
  });

  // case: SWHJ9-C-2266@v1
  test("[SWHJ9-C-2266] redirect scope optional", async ({ request }) => {
  await expectAttr(request, "c:redirect", "scope", false);
  });

  // case: SWHJ9-C-2267@v1
  test("[SWHJ9-C-2267] redirect url optional", async ({ request }) => {
  await expectAttr(request, "c:redirect", "url", false);
  });

  // case: SWHJ9-C-2268@v1
  test("[SWHJ9-C-2268] redirect context optional", async ({ request }) => {
  await expectAttr(request, "c:redirect", "context", false);
  });

  // case: SWHJ9-C-2269@v1
  test("[SWHJ9-C-2269] remove deletes scoped variable, no body", async ({ request }) => {
  expect(await res(request, "tag.cRemove", { var: "v", scope: "page" })).toMatchObject({ removed: true });
  expect((await desc(request, "tld")).tags["c:remove"].bodyContent).toBe("empty");
  });

  // case: SWHJ9-C-2270@v1
  test("[SWHJ9-C-2270] remove var required", async ({ request }) => {
  await expectAttr(request, "c:remove", "var", true);
  });

  // case: SWHJ9-C-2271@v1
  test("[SWHJ9-C-2271] remove scope optional", async ({ request }) => {
  await expectAttr(request, "c:remove", "scope", false);
  });

  // case: SWHJ9-C-2272@v1
  test("[SWHJ9-C-2272] transaction tag runs actions as one unit", async ({ request }) => {
  const name = uid("t");
  await put(request, "counter", { name, counter: 1 });
  await failure(request, "tag.sqlTransaction", { statements: [`update counter set counter = 2 where name = '${name}'`, "bogus"] });
  expect((await rows(request, "counter", { name }))[0].counter).toBe(1);
  });

  // case: SWHJ9-C-2273@v1
  test("[SWHJ9-C-2273] query tag stores results in required var", async ({ request }) => {
  await put(request, "counter", { name: "qv-2273", counter: 4 });
  expect(await res(request, "tag.sqlQuery", { sql: "select counter from counter where name = 'qv-2273'", var: "r" })).toMatchObject({ r: [{ counter: 4 }] });
  await expectAttr(request, "sql:query", "var", true);
  });

  // case: SWHJ9-C-2274@v1
  test("[SWHJ9-C-2274] param sets SQL parameter", async ({ request }) => {
  await put(request, "counter", { name: "p-2274", counter: 4 });
  expect(await res(request, "tag.sqlQuery", { sql: "select counter from counter where name = ?", params: ["p-2274"], var: "r" })).toMatchObject({ r: [{ counter: 4 }] });
  });

  // case: SWHJ9-C-2275@v1
  test("[SWHJ9-C-2275] transaction dataSource optional", async ({ request }) => {
  await expectAttr(request, "sql:transaction", "dataSource", false);
  });

  // case: SWHJ9-C-2276@v1
  test("[SWHJ9-C-2276] transaction isolation optional", async ({ request }) => {
  await expectAttr(request, "sql:transaction", "isolation", false);
  });

  // case: SWHJ9-C-2277@v1
  test("[SWHJ9-C-2277] query var required", async ({ request }) => {
  await expectAttr(request, "sql:query", "var", true);
  });

  // case: SWHJ9-C-2278@v1
  test("[SWHJ9-C-2278] query scope optional", async ({ request }) => {
  await expectAttr(request, "sql:query", "scope", false);
  });

  // case: SWHJ9-C-2279@v1
  test("[SWHJ9-C-2279] query sql optional", async ({ request }) => {
  await expectAttr(request, "sql:query", "sql", false);
  });

  // case: SWHJ9-C-2280@v1
  test("[SWHJ9-C-2280] query dataSource optional", async ({ request }) => {
  await expectAttr(request, "sql:query", "dataSource", false);
  });

  // case: SWHJ9-C-2281@v1
  test("[SWHJ9-C-2281] query startRow optional", async ({ request }) => {
  await expectAttr(request, "sql:query", "startRow", false);
  });

  // case: SWHJ9-C-2282@v1
  test("[SWHJ9-C-2282] query maxRows optional", async ({ request }) => {
  await expectAttr(request, "sql:query", "maxRows", false);
  });

  // case: SWHJ9-C-2283@v1
  test("[SWHJ9-C-2283] update runs SQL from body or attribute", async ({ request }) => {
  const name = uid("u");
  await put(request, "counter", { name, counter: 1 });
  await res(request, "tag.sqlUpdate", { sql: `update counter set counter = 2 where name = '${name}'` });
  expect((await rows(request, "counter", { name }))[0].counter).toBe(2);
  await res(request, "tag.sqlUpdate", { body: `update counter set counter = 3 where name = '${name}'` });
  expect((await rows(request, "counter", { name }))[0].counter).toBe(3);
  });

  // case: SWHJ9-C-2284@v1
  test("[SWHJ9-C-2284] update var optional", async ({ request }) => {
  await expectAttr(request, "sql:update", "var", false);
  });

  // case: SWHJ9-C-2285@v1
  test("[SWHJ9-C-2285] update scope optional", async ({ request }) => {
  await expectAttr(request, "sql:update", "scope", false);
  });

  // case: SWHJ9-C-2286@v1
  test("[SWHJ9-C-2286] update sql optional", async ({ request }) => {
  await expectAttr(request, "sql:update", "sql", false);
  });

  // case: SWHJ9-C-2287@v1
  test("[SWHJ9-C-2287] update dataSource optional", async ({ request }) => {
  await expectAttr(request, "sql:update", "dataSource", false);
  });

  // case: SWHJ9-C-2288@v1
  test("[SWHJ9-C-2288] param sets SQL statement value", async ({ request }) => {
  await put(request, "counter", { name: "pp-2288", counter: 6 });
  expect((await res(request, "tag.sqlQuery", { sql: "select counter from counter where name = ?", params: ["pp-2288"], var: "r" })).r).toEqual([{ counter: 6 }]);
  });

  // case: SWHJ9-C-2289@v1
  test("[SWHJ9-C-2289] param value optional", async ({ request }) => {
  await expectAttr(request, "sql:param", "value", false);
  });

  // case: SWHJ9-C-2290@v1
  test("[SWHJ9-C-2290] dateParam value required, runtime expression allowed", async ({ request }) => {
  await expectAttr(request, "sql:dateParam", "value", true, true);
  });

  // case: SWHJ9-C-2291@v1
  test("[SWHJ9-C-2291] dateParam type optional, runtime expression allowed", async ({ request }) => {
  await expectAttr(request, "sql:dateParam", "type", false, true);
  });
});
