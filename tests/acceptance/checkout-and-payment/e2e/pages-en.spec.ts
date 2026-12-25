import { expect, test } from "@playwright/test";
import { CARD, CART, CONTACT } from "../api/harness";
import { field, fits, forceSubmit, open, optionValues, options, section, selectedText, signIn, submitButton, typeInto, watch, withState } from "./helpers";

// Written from the approved cases of checkout-and-payment; each test cites its case above it.

const billing = (page: Parameters<typeof section>[0]) => section(page, "Billing Information");
const shipping = (page: Parameters<typeof section>[0]) => section(page, "Shipping Information");
const COUNTRIES = ["United States", "Canada", "Japan", "China"];

test.describe("checkout-and-payment: form validation on the page", () => {
  // case: SWHJ9-C-3463@v1
  test("[SWHJ9-C-3463] submitting with an empty validated field alerts that it is empty and does not submit", async ({ page }) => {
    await open(page, "en_US");
    const w = watch(page);
    await field(billing(page), "address_1").fill("");
    await submitButton(page).click();
    expect(w.dialogs).toContain("Street is empty.");
    expect(w.posts).toHaveLength(0);
  });

  // case: SWHJ9-C-3464@v1
  test("[SWHJ9-C-3464] two empty validated fields both raise an alert and the form is not submitted", async ({ page }) => {
    await open(page, "en_US");
    const w = watch(page);
    await field(billing(page), "address_1").fill("");
    await field(billing(page), "city").fill("");
    await submitButton(page).click();
    expect(w.dialogs).toContain("Street is empty.");
    expect(w.dialogs.some((d) => /^City is empty\.$/i.test(d))).toBe(true);
    expect(w.posts).toHaveLength(0);
  });

  // case: SWHJ9-C-3465@v1
  test("[SWHJ9-C-3465] a form with every validated field filled shows no alert and is submitted", async ({ page }) => {
    await open(page, "en_US");
    const w = watch(page);
    const posted = page.waitForRequest((r) => r.method() === "POST" && !r.url().includes("/api/"));
    await submitButton(page).click();
    await posted;
    expect(w.dialogs).toHaveLength(0);
  });
});

test.describe("checkout-and-payment: refusals and empty cart", () => {
  // case: SWHJ9-C-3541@v1
  test("[SWHJ9-C-3541] a form refused for a missing city shows the message and lists the city field", async ({ page }) => {
    await open(page, "en_US");
    await field(billing(page), "city").fill("");
    await forceSubmit(page);
    await expect(page.getByTestId("screen")).toContainText(/missing/i);
    await expect(page.getByTestId("screen")).toContainText(/city/i);
  });

  // case: SWHJ9-C-3503@v1
  test("[SWHJ9-C-3503] a customer with an empty cart who places an order sees the empty cart error page", async ({ page }) => {
    await signIn(page, "en_US", { cart: [] });
    await page.goto("/checkout/order.do?locale=en_US");
    await expect(page).toHaveTitle("Cart Empty Error");
    await expect(page.getByRole("heading", { name: "Your Order is Complete" })).toHaveCount(0);
  });

  // case: SWHJ9-C-3542@v1
  test("[SWHJ9-C-3542] an empty-cart order shows the Order Error heading, message and note spelling confirmation", async ({ page }) => {
    await signIn(page, "en_US", { cart: [] });
    await page.goto("/checkout/order.do?locale=en_US");
    await expect(page.getByText("Order Error")).toBeVisible();
    await expect(page.getByText("The Shopping Cart is Empty and the order could not be placed.")).toBeVisible();
    await expect(
      page.getByText(
        "You may have arrived at this page as a result of re-submitting the same order. If this is the case your order has been placed and you should receive confirmation of your order shortly.",
      ),
    ).toBeVisible();
  });
});

test.describe("checkout-and-payment: page titles", () => {
  const titled = async (page: Parameters<typeof open>[0], path: string, locale: "en_US" | "zh_CN", title: string, parts: boolean) => {
    await open(page, locale, {}, path);
    await expect(page).toHaveTitle(title);
    if (parts) {
      await expect(page.getByRole("banner")).toBeVisible();
      await expect(page.getByRole("complementary")).toBeVisible();
      await expect(page.getByRole("main")).toBeVisible();
      await expect(page.getByRole("contentinfo")).toBeVisible();
      for (const c of CART) await expect(page.getByTestId("screen")).toContainText(c.itemId);
    }
  };

  // case: SWHJ9-C-3504@v1
  test("[SWHJ9-C-3504] the order-complete page in en_US is titled Order Placed", async ({ page }) => {
    await titled(page, "order-complete", "en_US", "Order Placed", false);
  });

  // case: SWHJ9-C-3505@v1
  test("[SWHJ9-C-3505] the order-complete page in zh_CN is titled 订购完成", async ({ page }) => {
    await titled(page, "order-complete", "zh_CN", "订购完成", true);
  });

  // case: SWHJ9-C-3506@v1
  test("[SWHJ9-C-3506] the enter-order-information page in en_US is titled Enter Order Information", async ({ page }) => {
    await titled(page, "enter-order-information", "en_US", "Enter Order Information", false);
  });

  // case: SWHJ9-C-3507@v1
  test("[SWHJ9-C-3507] the enter-order-information page in zh_CN is titled 输入订购信息", async ({ page }) => {
    await titled(page, "enter-order-information", "zh_CN", "输入订购信息", true);
  });

  // case: SWHJ9-C-3508@v1
  test("[SWHJ9-C-3508] the order-error page in en_US is titled Cart Empty Error", async ({ page }) => {
    await titled(page, "order-error", "en_US", "Cart Empty Error", false);
  });

  // case: SWHJ9-C-3509@v1
  test("[SWHJ9-C-3509] the order-error page in zh_CN is titled 错误：购物筐为空", async ({ page }) => {
    await titled(page, "order-error", "zh_CN", "错误：购物筐为空", false);
  });

  // case: SWHJ9-C-3556@v1
  test("[SWHJ9-C-3556] the order completion page displays the order id and e-mail address of the order", async ({ page }) => {
    await signIn(page, "en_US");
    await page.goto("/checkout/en_US/order-complete?orderId=ORD-4711&email=zed%40example.com");
    await expect(page.getByText("ORD-4711")).toBeVisible();
    await expect(page.getByText("zed@example.com")).toBeVisible();
  });

  // case: SWHJ9-C-3598@v1
  test("[SWHJ9-C-3598] submitting a valid order form and cart processes the order and shows the completion page", async ({ page }) => {
    await open(page, "en_US");
    await submitButton(page).click();
    await expect(page.getByRole("heading", { name: "Your Order is Complete" })).toBeVisible();
  });
});

test.describe("checkout-and-payment: saved card display", () => {
  // case: SWHJ9-C-3558@v1
  test("[SWHJ9-C-3558] a saved card number is displayed only masked", async ({ page }) => {
    await signIn(page, "en_US");
    const r = await page.request.post("/api/checkout/cards", { data: CARD });
    expect(r.status()).toBe(200);
    await page.goto("/checkout/en_US/order-information");
    const html = await page.content();
    expect(html).not.toContain(CARD.cardNumber);
    await expect(page.locator("body")).toContainText(CARD.cardNumber.slice(-4));
  });
});

test.describe("checkout-and-payment: English billing and shipping forms", () => {
  // case: SWHJ9-C-3543@v1
  test("[SWHJ9-C-3543] the billing section is prefilled from the customer's contact info", async ({ page }) => {
    await open(page, "en_US");
    const b = billing(page);
    await expect(field(b, "family_name")).toHaveValue(CONTACT.familyName);
    await expect(field(b, "given_name")).toHaveValue(CONTACT.givenName);
    await expect(field(b, "address_1")).toHaveValue(CONTACT.address.streetName1);
    await expect(field(b, "address_2")).toHaveValue(CONTACT.address.streetName2);
    await expect(field(b, "city")).toHaveValue(CONTACT.address.city);
    await expect(field(b, "postal_code")).toHaveValue(CONTACT.address.zipCode);
  });

  // case: SWHJ9-C-3544@v1
  test("[SWHJ9-C-3544] the State/Province select offers CA, NY and TX with their values and preselects the customer's state", async ({ page }) => {
    await open(page, "en_US");
    const sel = field(billing(page), "state_or_province");
    expect(await options(sel)).toEqual(expect.arrayContaining(["CA", "NY", "TX"]));
    expect(await optionValues(sel)).toEqual(expect.arrayContaining(["California", "New York", "Texas"]));
    await expect(sel).toHaveValue("California");
  });

  // case: SWHJ9-C-3545@v1
  test("[SWHJ9-C-3545] an empty street address line 1 is reported by validation and line 2 is not validated", async ({ page }) => {
    await open(page, "en_US");
    const w = watch(page);
    await field(billing(page), "address_1").fill("");
    await field(billing(page), "address_2").fill("");
    await submitButton(page).click();
    expect(w.dialogs.length).toBeGreaterThan(0);
    expect(w.dialogs.some((d) => /address_1/.test(d))).toBe(true);
    expect(w.dialogs.some((d) => /address_2/.test(d))).toBe(false);
  });

  // case: SWHJ9-C-3546@v1
  test("[SWHJ9-C-3546] the shipping section is prefilled from the customer's contact info", async ({ page }) => {
    await open(page, "en_US");
    const s = shipping(page);
    await expect(field(s, "family_name")).toHaveValue(CONTACT.familyName);
    await expect(field(s, "given_name")).toHaveValue(CONTACT.givenName);
    await expect(field(s, "address_1")).toHaveValue(CONTACT.address.streetName1);
    await expect(field(s, "address_2")).toHaveValue(CONTACT.address.streetName2);
    await expect(field(s, "city")).toHaveValue(CONTACT.address.city);
    await expect(field(s, "state_or_province")).toHaveValue(CONTACT.address.state);
    await expect(field(s, "postal_code")).toHaveValue(CONTACT.address.zipCode);
  });

  // case: SWHJ9-C-3547@v1
  // case: SWHJ9-C-3568@v1
  test("[SWHJ9-C-3547][SWHJ9-C-3568] the shipping Country select offers United States, Canada, Japan and China", async ({ page }) => {
    await open(page, "en_US");
    expect(await options(field(shipping(page), "country"))).toEqual(COUNTRIES);
  });

  // case: SWHJ9-C-3567@v1
  test("[SWHJ9-C-3567] a customer in Canada sees the billing Country select with four readable countries and Canada preselected", async ({ page }) => {
    await open(page, "en_US", withState("California", "Canada"));
    const sel = field(billing(page), "country");
    expect(await options(sel)).toEqual(COUNTRIES);
    expect(await selectedText(sel)).toBe("Canada");
  });

  // case: SWHJ9-C-3569@v1
  test("[SWHJ9-C-3569] billing Telephone and E-Mail are prefilled, validated, size 12 and accept 70 characters", async ({ page }) => {
    await open(page, "en_US");
    const b = billing(page);
    for (const [name, value] of [["telephone_number", CONTACT.telephone], ["email", CONTACT.email]] as const) {
      const input = field(b, name);
      await expect(input).toHaveValue(value);
      await expect(input).toHaveAttribute("size", "12");
      await typeInto(input, "x".repeat(71));
      expect((await input.inputValue()).length).toBe(70);
    }
    const w = watch(page);
    await field(b, "telephone_number").fill("");
    await field(b, "email").fill("");
    await submitButton(page).click();
    expect(w.dialogs.some((d) => /telephone/i.test(d))).toBe(true);
    expect(w.dialogs.some((d) => /e-?mail/i.test(d))).toBe(true);
  });

  // case: SWHJ9-C-3570@v1
  test("[SWHJ9-C-3570] shipping Telephone and E-Mail show 30 characters fully and accept up to 70", async ({ page }) => {
    await open(page, "en_US");
    for (const name of ["telephone_number", "email"]) {
      const input = field(shipping(page), name);
      await typeInto(input, "a".repeat(30));
      expect(await fits(input), name).toBe(true);
      await typeInto(input, "a".repeat(71));
      expect((await input.inputValue()).length).toBe(70);
    }
  });

  // case: SWHJ9-C-3571@v1
  test("[SWHJ9-C-3571] shipping fields default to the same values as billing", async ({ page }) => {
    await open(page, "en_US");
    for (const name of ["family_name", "given_name", "address_1", "address_2", "city", "state_or_province", "postal_code", "country", "telephone_number", "email"]) {
      expect(await field(shipping(page), name).inputValue(), name).toBe(await field(billing(page), name).inputValue());
    }
  });

  // case: SWHJ9-C-3572@v1
  test("[SWHJ9-C-3572] a customer state containing markup is shown literally and no markup is applied", async ({ page }) => {
    await open(page, "en_US", withState("<b>x</b>"));
    await expect(page.locator("form b")).toHaveCount(0);
    expect(await page.locator("form").first().textContent()).toContain("<b>x</b>");
  });
});
