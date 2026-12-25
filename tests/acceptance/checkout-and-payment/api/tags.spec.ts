import { expect, test } from "@playwright/test";
import { failure, res, run } from "./harness";

// Written from the approved cases of checkout-and-payment; each test cites its case above it.

const form = { name: "orderForm", url: "/order.do", requestUri: "/petstore/checkout/page.screen", previousScreen: "CHECK_OUT", id: "c1" };

test.describe("checkout-and-payment: form tag", () => {
  // case: SWHJ9-C-1107@v1
  test("[SWHJ9-C-1107] the form start posts to the target URL with hidden parameters, referring_URL, referring_screen and cacheId", async ({ request }) => {
    const html: string = (await res(request, "formTag.start", { ...form, parameters: { k1: "v1" } })).html;
    expect(html.startsWith('<form method="POST" action="/order.do">')).toBe(true);
    expect(html).toContain('<input type="hidden" name="k1" value="v1"');
    expect(html).toMatch(/<input type="hidden" name="referring_URL" value="page\.screen"/);
    expect(html).toMatch(/<input type="hidden" name="referring_screen" value="CHECK_OUT"/);
    expect(html).toMatch(/<input type="hidden" name="cacheId" value="c1"/);
    const unset = (await res(request, "formTag.start", { ...form, previousScreen: null })).html as string;
    expect(unset).toMatch(/name="referring_screen" value="null"/);
  });

  // case: SWHJ9-C-1108@v1
  test("[SWHJ9-C-1108] adding a parameter to a null map creates the map and stores the key and value", async ({ request }) => {
    const r = await res(request, "formTag.addParameter", { parameters: null, key: "a", value: "b" });
    expect(r.parameters).toEqual({ a: "b" });
  });

  // case: SWHJ9-C-1109@v1
  test("[SWHJ9-C-1109] validated fields are kept sorted by name with their type", async ({ request }) => {
    const r = await res(request, "formTag.addValidatedFields", {
      fields: [
        { name: "zip", type: "text" },
        { name: "city", type: "text" },
      ],
    });
    expect(r.fields).toEqual([
      { name: "city", type: "text" },
      { name: "zip", type: "text" },
    ]);
  });

  // case: SWHJ9-C-1110@v1
  test("[SWHJ9-C-1110] the form tag start evaluates the body and buffers it", async ({ request }) => {
    const r = await res(request, "formTag.doStartTag", { body: "<p>inner</p>" });
    expect(r.bodyEvaluated).toBe(true);
    expect(r.buffered).toBe(true);
  });

  // case: SWHJ9-C-1111@v1
  test("[SWHJ9-C-1111] after the body the text is captured as the form HTML, the buffer cleared, and the body not repeated", async ({ request }) => {
    const r = await res(request, "formTag.doAfterBody", { bodyContent: "<p>inner</p>" });
    expect(r.formHtml).toBe("<p>inner</p>");
    expect(r.buffer).toBe("");
    expect(r.repeatBody).toBe(false);
  });

  // case: SWHJ9-C-1077@v1
  test("[SWHJ9-C-1077] the form end writes </form>, swallows a write IOException, resets its fields and writes unescaped values", async ({ request }) => {
    const ok = await res(request, "formTag.end", { ...form, body: "<p>x</p>", cacheId: "c1" });
    expect(ok.html).toContain("</form>");
    expect(ok.after).toMatchObject({ altText: "", encodeParameters: true, encodeAttributes: true });
    const raw = await res(request, "formTag.end", {
      ...form,
      cacheId: "c1",
      parameters: { "a<b": "x&y" },
    });
    expect(raw.html).toContain('name="a<b" value="x&y"');

    const swallowed = await run(request, "formTag.end", { ...form, cacheId: "c1", inject: { fail: "write" } });
    expect(swallowed.error).toBeUndefined();
    expect((swallowed.stderr ?? []).join("\n")).toContain("ClientStateTag: Problems with writing...");

    const unset = await res(request, "formTag.end", { ...form, cacheId: null });
    expect(unset.html).toMatch(/name="cacheId" value="null"/);
    const npe = await failure(request, "formTag.end", {
      ...form,
      cacheId: null,
      requestParameters: { a: ["1"] },
    });
    expect(npe.errorType).toBe("NullPointerException");
  });

  // case: SWHJ9-C-1078@v1
  test("[SWHJ9-C-1078] the form end emits a validate_<name> script that checks every field for an empty value and blocks submit", async ({ request }) => {
    const html: string = (
      await res(request, "formTag.end", {
        ...form,
        cacheId: "c1",
        validatedFields: [
          { name: "zip", type: "text" },
          { name: "city", type: "number" },
        ],
      })
    ).html;
    expect(html).toContain('<script language="JavaScript">');
    expect(html).toContain("function validate_orderForm");
    expect(html).toContain(" var ret = true;");
    expect(html).toContain(" return ret;");
    expect(html).toContain('window.document.orderForm.city.value == ""');
    expect(html).toContain("city is empty.");
    expect(html).toContain("zip is empty.");
    expect(html).toContain("ret = false");
    expect(html.indexOf("city is empty.")).toBeLessThan(html.indexOf("zip is empty."));
    expect(html).toMatch(/onSubmit="return validate_orderForm\(\)/i);
    // the type is stored but unused: both fields are checked the same way
    expect(html).toContain('window.document.orderForm.zip.value == ""');
  });

  // case: SWHJ9-C-1180@v1
  test("[SWHJ9-C-1180] request parameters and serializable attributes are carried as hidden fields, cacheId and servlet names excluded", async ({ request }) => {
    const r = await res(request, "formTag.hiddenFields", {
      encodeRequestParameters: false,
      requestParameters: { a: ["1", "2"], cacheId_x: ["z"] },
      requestAttributes: {
        k: "text value",
        cacheId_q: "skip",
        "javax.servlet.x": "skip",
        bad: { __nonSerializable: true },
      },
    });
    expect(r.html).toMatch(/name="a" value="1"/);
    expect(r.html).not.toContain('value="2"');
    expect(r.html).not.toContain('name="cacheId_x"');
    expect(r.html).toMatch(/name="cacheId_attribute_k" value="[A-Za-z0-9+/=]+"/);
    expect(r.html).not.toContain("cacheId_attribute_cacheId_q");
    expect(r.html).not.toContain("javax.servlet");
    expect(r.html).not.toContain("cacheId_attribute_bad");
    expect((r.stdout ?? []).join("\n")).toContain("bad");
    const npe = await failure(request, "formTag.hiddenFields", {
      requestParameters: { a: ["1"] },
      requestAttributes: { k: null },
    });
    expect(npe.errorType).toBe("NullPointerException");
    const io = await run(request, "formTag.hiddenFields", {
      requestParameters: { a: ["1"] },
      requestAttributes: { k: "v" },
      inject: { fail: "serialize" },
    });
    expect((io.stderr ?? []).join("\n")).toContain("ClientStateTag caught: ");
  });
});

test.describe("checkout-and-payment: submit tag", () => {
  // case: SWHJ9-C-1182@v1
  test("[SWHJ9-C-1182] an image URL gives an image input, none gives a submit input with the button text; alt text is always emitted", async ({ request }) => {
    const img: string = (await res(request, "submitTag.render", { imageUrl: "/images/go.gif", altText: "Go", buttonText: "Send" })).html;
    expect(img).toMatch(/<input[^>]*type="image"/);
    expect(img).toContain('src="/images/go.gif"');
    expect(img).toContain('alt="Go"');
    const plain: string = (await res(request, "submitTag.render", { buttonText: "Send" })).html;
    expect(plain).toMatch(/<input[^>]*type="submit"/);
    expect(plain).toContain('value="Send"');
    expect(plain).toContain('alt=""');
  });
});
