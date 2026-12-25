import { expect, test } from "@playwright/test";
import { failure, res, run } from "./harness";

// Written from the approved cases of checkout-and-payment; each test cites its case above it.

const form = { name: "orderForm", url: "/order.do", requestUri: "/petstore/checkout/page.screen", previousScreen: "CHECK_OUT", id: "c1" };

test.describe("checkout-and-payment: form tag", () => {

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
