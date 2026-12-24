import { expect, test } from "@playwright/test";
import { run, res, failure, konst, expectOp, expectFail } from "./harness";

// Written from the approved cases of data-model; each test cites its case above it.

test.describe("data-model: xml-helpers", () => {
  // case: SWHJ9-C-2214@v1
  test("[SWHJ9-C-2214] Default entity catalog path", async ({ request }) => {
  await konst(request, "resolver.defaultCatalogPath", "/com/sun/j2ee/blueprints/xmldocuments/rsrc/EntityCatalog.properties");
  });

  // case: SWHJ9-C-2215@v1
  test("[SWHJ9-C-2215] Default resolver has no parent", async ({ request }) => {
  expect(await res(request, "resolver.create", {})).toMatchObject({ parent: null });
  });

  // case: SWHJ9-C-2216@v1
  test("[SWHJ9-C-2216] URL-only resolver has no parent", async ({ request }) => {
  expect(await res(request, "resolver.create", { catalogUrl: "valid" })).toMatchObject({ parent: null });
  });

  // case: SWHJ9-C-2217@v1
  test("[SWHJ9-C-2217] Properties-only resolver has no parent", async ({ request }) => {
  expect(await res(request, "resolver.create", { supplied: { a: "b" } })).toMatchObject({ parent: null });
  });

  // case: SWHJ9-C-2218@v1
  test("[SWHJ9-C-2218] URIs mapped through catalog", async ({ request }) => {
  expect(await res(request, "resolver.resolveUri", { uri: "urn:cat:1", catalog: { "urn:cat:1": "file:/x.xsd" } })).toBe("file:/x.xsd");
  });

  // case: SWHJ9-C-2219@v1
  test("[SWHJ9-C-2219] Default editor cannot set source", async ({ request }) => {
  await expectFail(request, "editor.setSource", {}, {"errorType":"UnsupportedOperationException"});
  });

  // case: SWHJ9-C-2220@v1
  test("[SWHJ9-C-2220] Default editor cannot return source", async ({ request }) => {
  await expectFail(request, "editor.getSource", {}, {"errorType":"UnsupportedOperationException"});
  });

  // case: SWHJ9-C-2221@v1
  test("[SWHJ9-C-2221] Default editor cannot copy document", async ({ request }) => {
  await expectFail(request, "editor.copy", {}, {"errorType":"UnsupportedOperationException"});
  });

  // case: SWHJ9-C-2222@v1
  test("[SWHJ9-C-2222] Validation off by default", async ({ request }) => {
  expect(await res(request, "resolver.getters", {})).toMatchObject({ validating: false });
  });

  // case: SWHJ9-C-2223@v1
  test("[SWHJ9-C-2223] No catalog URL by default", async ({ request }) => {
  expect(await res(request, "resolver.getters", {})).toMatchObject({ catalogUrl: null });
  });

  // case: SWHJ9-C-2224@v1
  test("[SWHJ9-C-2224] Supporting XSD off by default", async ({ request }) => {
  expect(await res(request, "resolver.getters", {})).toMatchObject({ supportingXsd: false });
  });

  // case: SWHJ9-C-2225@v1
  test("[SWHJ9-C-2225] XML document error with message and cause", async ({ request }) => {
  await expectOp(request, "xmlDocumentException.create", {"message":"m","cause":"c"}, {"message":"m","cause":"c"});
  });

  // case: SWHJ9-C-2226@v1
  test("[SWHJ9-C-2226] XML document error message only", async ({ request }) => {
  await expectOp(request, "xmlDocumentException.create", {"message":"m"}, {"cause":null});
  });

  // case: SWHJ9-C-2227@v1
  test("[SWHJ9-C-2227] XML document error cause only", async ({ request }) => {
  await expectOp(request, "xmlDocumentException.create", {"cause":"c"}, {"message":null});
  });

  // case: SWHJ9-C-2228@v1
  test("[SWHJ9-C-2228] XML document error root cause", async ({ request }) => {
  expect(await res(request, "xmlDocumentException.rootCause", { nested: ["a", "b", "c"] })).toBe("c");
  expect(await res(request, "xmlDocumentException.rootCause", { wrapped: "w" })).toBe("w");
  expect(await res(request, "xmlDocumentException.rootCause", {})).toBe("self");
  });

  // case: SWHJ9-C-2229@v1
  test("[SWHJ9-C-2229] XML document error text", async ({ request }) => {
  expect(await res(request, "xmlDocumentException.getMessage", { message: "own", wrapped: "w" })).toBe("w");
  expect(await res(request, "xmlDocumentException.getMessage", { message: "own" })).toBe("own");
  });

  // case: SWHJ9-C-2301@v1
  test("[SWHJ9-C-2301] Editor factory with no args has no mappings", async ({ request }) => {
  expect(await res(request, "editorFactory.create", {})).toMatchObject({ mappings: 0 });
  });

  // case: SWHJ9-C-2302@v1
  test("[SWHJ9-C-2302] Editor created from mapped class", async ({ request }) => {
  expect(await res(request, "editorFactory.createEditor", { schema: "urn:mapped", mappings: { "urn:mapped": "com.example.Editor" } })).toMatchObject({ editorClass: "com.example.Editor" });
  const unmapped = await failure(request, "editorFactory.createEditor", { schema: "urn:other", mappings: {} });
  expect(unmapped.error).toBe("No mapping for schema: urn:other");
  // no wrapped exception
  expect((unmapped as Record<string, unknown>).cause ?? null).toBeNull();
  });

  // case: SWHJ9-C-2303@v1
  test("[SWHJ9-C-2303] Editor instantiation by class name", async ({ request }) => {
  expect(await res(request, "editorFactory.instantiate", { className: "com.example.Editor" })).toMatchObject({ created: true });
  expect((await failure(request, "editorFactory.instantiate", { className: "no.such.Cls" })).error).toBe("Can't instantiate XDE: no.such.Cls");
  });

  // case: SWHJ9-C-2304@v1
  test("[SWHJ9-C-2304] Default XML encoding UTF-8", async ({ request }) => {
  await konst(request, "xml.defaultEncoding", "UTF-8");
  });

  // case: SWHJ9-C-2305@v1
  test("[SWHJ9-C-2305] Schemas directory path", async ({ request }) => {
  expect(await res(request, "constant", { name: "xml.schemasDirectory" })).toBe("/com/sun/j2ee/blueprints/xmldocuments/rsrc/schemas/");
  });

  // case: SWHJ9-C-2306@v1
  test("[SWHJ9-C-2306] JAXP schemaLanguage name", async ({ request }) => {
  await konst(request, "xml.schemaLanguage", "http://java.sun.com/xml/jaxp/properties/schemaLanguage");
  });

  // case: SWHJ9-C-2307@v1
  test("[SWHJ9-C-2307] JAXP schemaSource name", async ({ request }) => {
  await konst(request, "xml.schemaSource", "http://java.sun.com/xml/jaxp/properties/schemaSource");
  });

  // case: SWHJ9-C-2308@v1
  test("[SWHJ9-C-2308] W3C XML schema constant", async ({ request }) => {
  await konst(request, "xml.w3cSchema", "http://www.w3.org/2001/XMLSchema");
  });

  // case: SWHJ9-C-2309@v1
  test("[SWHJ9-C-2309] Schema location name", async ({ request }) => {
  await konst(request, "xml.schemaLocation", "xsi:schemaLocation");
  });

  // case: SWHJ9-C-2310@v1
  test("[SWHJ9-C-2310] Schema instance namespace", async ({ request }) => {
  await konst(request, "xml.schemaInstanceNs", "http://www.w3.org/2001/XMLSchema-instance");
  });

  // case: SWHJ9-C-2311@v1
  test("[SWHJ9-C-2311] SAX namespace-prefixes feature", async ({ request }) => {
  await konst(request, "xml.namespacePrefixes", "http://xml.org/sax/features/namespace-prefixes");
  });

  // case: SWHJ9-C-2312@v1
  test("[SWHJ9-C-2312] First element child checked only", async ({ request }) => {
  expect(await res(request, "xml.expectTag", { xml: "<r><a/><b/></r>", tag: "a" })).not.toBeNull();
  expect(await res(request, "xml.expectTag", { xml: "<r><a/><b/></r>", tag: "b" })).toBeNull();
  });

  // case: SWHJ9-C-2313@v1
  test("[SWHJ9-C-2313] First matching child anywhere", async ({ request }) => {
  expect(await res(request, "xml.getChild", { xml: "<r><a id='1'/><b/><a id='2'/></r>", tag: "a" })).toMatchObject({ attributes: { id: "1" } });
  });

  // case: SWHJ9-C-2314@v1
  test("[SWHJ9-C-2314] Next sibling with matching name", async ({ request }) => {
  expect(await res(request, "xml.getNextSibling", { xml: "<r><a id='1'/><b/><a id='2'/></r>", from: 0, tag: "a", skipOthers: true })).toMatchObject({ attributes: { id: "2" } });
  });

  // case: SWHJ9-C-2315@v1
  test("[SWHJ9-C-2315] Invalid float content raises format error", async ({ request }) => {
  expect((await failure(request, "xml.getFloat", { xml: "<a>x</a>" })).error).toMatch(/element: content format error\./);
  });

  // case: SWHJ9-C-2316@v1
  test("[SWHJ9-C-2316] Non-integer namespaced attribute format error", async ({ request }) => {
  expect((await failure(request, "xml.getIntAttributeNS", { name: "q", ns: "urn:x", value: "x" })).error).toMatch(/\/@q attribute: value format error\./);
  });

  // case: SWHJ9-C-2317@v1
  test("[SWHJ9-C-2317] String attribute delegates to generic lookup", async ({ request }) => {
  const a = await res(request, "xml.getAttribute", { value: "v" });
  expect(await res(request, "xml.getStringAttribute", { value: "v" })).toEqual(a);
  });

  // case: SWHJ9-C-2318@v1
  test("[SWHJ9-C-2318] String content delegates to generic lookup", async ({ request }) => {
  const a = await res(request, "xml.getText", { xml: "<a>t</a>" });
  expect(await res(request, "xml.getStringContent", { xml: "<a>t</a>" })).toEqual(a);
  });

  // case: SWHJ9-C-2319@v1
  test("[SWHJ9-C-2319] Namespaced string attribute delegates", async ({ request }) => {
  const a = await res(request, "xml.getAttributeNS", { name: "q", ns: "urn:x", value: "v" });
  expect(await res(request, "xml.getStringAttributeNS", { name: "q", ns: "urn:x", value: "v" })).toEqual(a);
  });

  // case: SWHJ9-C-2320@v1
  test("[SWHJ9-C-2320] Fatal parse error aborts, warnings continue", async ({ request }) => {
  const f = await run(request, "xml.parseFatal", { handler: "xml" });
  expect(f.error ?? f.errorType).toBeTruthy();
  expect(f.stderr?.length ?? 0).toBeGreaterThan(0);
  const w = await run(request, "xml.parseWarning", { handler: "xml" });
  expect(w.result.continued).toBe(true);
  const e = await run(request, "xml.parseError", { handler: "xml" });
  expect(e.result.continued).toBe(true);
  });

  // case: SWHJ9-C-2321@v1
  test("[SWHJ9-C-2321] Document builders namespace-aware", async ({ request }) => {
  expect(await res(request, "xml.createBuilder", {})).toMatchObject({ namespaceAware: true });
  expect((await failure(request, "xml.createBuilder", { inject: { fail: "xml" } })).errorType).toBe("XMLDocumentException");
  });

  // case: SWHJ9-C-2322@v1
  test("[SWHJ9-C-2322] SAX fatal error rethrown", async ({ request }) => {
  const f = await run(request, "xml.saxErrors", { kinds: ["fatal"] });
  expect(f.error ?? f.errorType).toBeTruthy();
  expect(f.stderr?.length ?? 0).toBeGreaterThan(0);
  expect((await res(request, "xml.saxErrors", { kinds: ["warning", "error"] })).continued).toBe(true);
  });

  // case: SWHJ9-C-2323@v1
  test("[SWHJ9-C-2323] New empty document", async ({ request }) => {
  expect(await res(request, "xml.createDocument", {})).toMatchObject({ empty: true });
  });

  // case: SWHJ9-C-2324@v1
  test("[SWHJ9-C-2324] Transformer creation failure", async ({ request }) => {
  expect(await res(request, "xml.createTransformer", {})).toMatchObject({ created: true });
  expect((await failure(request, "xml.createTransformer", { inject: { fail: "xml" } })).errorType).toBe("XMLDocumentException");
  });

  // case: SWHJ9-C-2325@v1
  test("[SWHJ9-C-2325] Document type check by public id", async ({ request }) => {
  const id = "-//X//DTD A 1.0//EN";
  expect(await res(request, "xml.checkType", { publicId: id, expected: id })).toBe(true);
  expect(await res(request, "xml.checkType", { publicId: "-//Y//DTD B 1.0//EN", expected: id })).toBe(false);
  expect(await res(request, "xml.checkType", { publicId: null, expected: id })).toBe(true);
  });

  // case: SWHJ9-C-2326@v1
  test("[SWHJ9-C-2326] Input tag registers validated fields and renders", async ({ request }) => {
  const r = await res(request, "tag.input", { type: "text", name: "n", size: 5, maxlength: 7, validation: "required", value: "<v>" });
  expect(r.registeredWithForm).toBe(true);
  expect(r.html).toMatch(/^<input /);
  expect(r.html).toContain('size="5"');
  expect(r.html).toContain('name="n"');
  expect(r.html).toContain("<v>");
  });

  // case: SWHJ9-C-2327@v1
  test("[SWHJ9-C-2327] New screens registry empty with default template", async ({ request }) => {
  expect(await res(request, "screens.create", {})).toMatchObject({ screens: 0, defaultTemplate: expect.any(String) });
  });

  // case: SWHJ9-C-2328@v1
  test("[SWHJ9-C-2328] Screen with existing name replaced", async ({ request }) => {
  expect(await res(request, "screens.addTwice", { kind: "screen", name: "s", first: "a", second: "b" })).toMatchObject({ count: 1, value: "b" });
  });

  // case: SWHJ9-C-2329@v1
  test("[SWHJ9-C-2329] Template with existing name replaced", async ({ request }) => {
  expect(await res(request, "screens.addTwice", { kind: "template", name: "t", first: "a", second: "b" })).toMatchObject({ count: 1, value: "b" });
  });

  // case: SWHJ9-C-2330@v1
  test("[SWHJ9-C-2330] Undefined screen lookup logs error", async ({ request }) => {
  expect(await res(request, "screens.get", { name: "s", defined: true })).toBeTruthy();
  const b = await run(request, "screens.get", { name: "nope", defined: false });
  expect(b.result).toBeNull();
  expect(b.stderr?.length ?? 0).toBeGreaterThan(0);
  });

  // case: SWHJ9-C-2331@v1
  test("[SWHJ9-C-2331] Screen defined check", async ({ request }) => {
  expect(await res(request, "screens.isDefined", { kind: "screen", name: "s", defined: true })).toBe(true);
  expect(await res(request, "screens.isDefined", { kind: "screen", name: "x", defined: false })).toBe(false);
  });

  // case: SWHJ9-C-2332@v1
  test("[SWHJ9-C-2332] Template defined check", async ({ request }) => {
  expect(await res(request, "screens.isDefined", { kind: "template", name: "t", defined: true })).toBe(true);
  expect(await res(request, "screens.isDefined", { kind: "template", name: "x", defined: false })).toBe(false);
  });

  // case: SWHJ9-C-2333@v1
  test("[SWHJ9-C-2333] Template lookup falls back to default", async ({ request }) => {
  expect(await res(request, "screens.getTemplate", { screen: "s", hasTemplate: true })).toBe("own");
  expect(await res(request, "screens.getTemplate", { screen: "s", hasTemplate: false })).toBe("default");
  const b = await run(request, "screens.getTemplate", { screen: "nope", undefinedScreen: true });
  expect(b.stderr?.length ?? 0).toBeGreaterThan(0);
  });
});
