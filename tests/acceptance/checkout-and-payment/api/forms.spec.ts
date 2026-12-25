import { expect, test } from "@playwright/test";
import { failure, hiddenValues, res, run } from "./harness";

// Written from the approved cases of checkout-and-payment; each test cites its case above it.

const form = { name: "orderForm", url: "/order.do", requestUri: "/shop/checkout", previousScreen: "CHECK_OUT", id: "c1" };
const render = async (request: Parameters<typeof res>[0], over: Record<string, unknown> = {}): Promise<string> =>
  (await res(request, "formTag.render", { ...form, ...over })).html;

test.describe("checkout-and-payment: form output", () => {
  // case: SWHJ9-C-3461@v1
  test("[SWHJ9-C-3461] a form with parameters and a button is written whole, ending in </form>", async ({ request }) => {
    const html = await render(request, { parameters: { a: "1" }, buttonText: "Send" });
    expect(html.trimEnd().endsWith("</form>")).toBe(true);
    expect(hiddenValues(html).a).toEqual(["1"]);
    expect(html).toContain("Send");
  });

  // case: SWHJ9-C-3462@v1
  test("[SWHJ9-C-3462] a failure writing the form is logged and shown as an error, not an incomplete page", async ({ request }) => {
    const body = await failure(request, "formTag.render", { ...form, inject: { fail: "write" } });
    expect(body.error ?? body.errorType).toBeTruthy();
    expect((body.stderr ?? []).length).toBeGreaterThan(0);
    expect(body.result?.html ?? "").not.toContain("<form");
  });

  // case: SWHJ9-C-3466@v1
  test("[SWHJ9-C-3466] a field name with quote or angle bracket is escaped and injects no markup", async ({ request }) => {
    const html = await render(request, { validatedFields: [{ name: 'x"><script>alert(1)</script>', type: "text" }] });
    expect(html).not.toContain("<script>alert(1)</script>");
    expect(html).not.toMatch(/x"><script/);
  });

  // case: SWHJ9-C-3528@v1
  test("[SWHJ9-C-3528] a form with parameters a=1 and b=2 posts to the target with hidden a=1 and b=2", async ({ request }) => {
    const html = await render(request, { parameters: { a: "1", b: "2" } });
    expect(html).toMatch(/<form[^>]*method="post"/i);
    expect(html).toMatch(/<form[^>]*action="[^"]*\/order\.do"/i);
    expect(hiddenValues(html).a).toEqual(["1"]);
    expect(hiddenValues(html).b).toEqual(["2"]);
  });

  // case: SWHJ9-C-3529@v1
  test("[SWHJ9-C-3529] a request for /shop/checkout puts the hidden value checkout in the form", async ({ request }) => {
    const html = await render(request, { requestUri: "/shop/checkout" });
    expect(Object.values(hiddenValues(html)).flat()).toContain("checkout");
  });

  // case: SWHJ9-C-3530@v1
  test("[SWHJ9-C-3530] with no previous screen the hidden previous-screen value is the text null", async ({ request }) => {
    const html = await render(request, { previousScreen: null });
    expect(Object.values(hiddenValues(html)).flat()).toContain("null");
  });

  // case: SWHJ9-C-3531@v1
  test("[SWHJ9-C-3531] a form with identifier c1 holds a hidden value c1", async ({ request }) => {
    const html = await render(request, { id: "c1" });
    expect(Object.values(hiddenValues(html)).flat()).toContain("c1");
  });
});

test.describe("checkout-and-payment: carrying request values", () => {
  const carry = async (request: Parameters<typeof run>[0], over: Record<string, unknown>) =>
    await run(request, "clientStateTag.render", {
      parameters: { city: ["Tokyo"] },
      attributes: { token: "abc" },
      ...over,
    });

  // case: SWHJ9-C-3564@v1
  test("[SWHJ9-C-3564] with carrying of parameters on, parameter city=Tokyo is a hidden value in the form", async ({ request }) => {
    const body = await carry(request, { carryParameters: true, carryAttributes: false });
    expect(body.error).toBeUndefined();
    expect(hiddenValues(body.result.html).city).toEqual(["Tokyo"]);
  });

  // case: SWHJ9-C-3565@v1
  test("[SWHJ9-C-3565] with parameter carrying off and attribute carrying on, no parameter but the attribute is carried", async ({ request }) => {
    const body = await carry(request, { carryParameters: false, carryAttributes: true });
    expect(body.error).toBeUndefined();
    const hidden = hiddenValues(body.result.html);
    expect(hidden.city).toBeUndefined();
    expect(hidden.token?.length).toBe(1);
    expect(hidden.token[0]).not.toBe("");
  });

  // case: SWHJ9-C-3566@v1
  test("[SWHJ9-C-3566] a non-serializable attribute is skipped and logged and the form is still produced", async ({ request }) => {
    const body = await carry(request, { carryParameters: true, carryAttributes: true, nonSerializableAttributes: ["bad"] });
    expect(body.error).toBeUndefined();
    const hidden = hiddenValues(body.result.html);
    expect(hidden.bad).toBeUndefined();
    expect(body.result.html).toContain("</form>");
    expect([...(body.stderr ?? []), ...(body.stdout ?? [])].join("\n")).toContain("bad");
  });
});
