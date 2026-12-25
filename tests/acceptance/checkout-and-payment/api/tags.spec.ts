import { expect, test } from "@playwright/test";
import { failure, res, run } from "./harness";

// Written from the approved cases of checkout-and-payment; each test cites its case above it.

const form = { name: "orderForm", url: "/order.do", requestUri: "/petstore/checkout/page.screen", previousScreen: "CHECK_OUT", id: "c1" };

test.describe("checkout-and-payment: form tag", () => {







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
