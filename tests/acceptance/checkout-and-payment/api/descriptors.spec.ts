import { expect, test } from "@playwright/test";
import { desc } from "./harness";

// Written from the approved cases of checkout-and-payment; each test cites its case above it.

test.describe("checkout-and-payment: credit card entity and constants", () => {
  // case: SWHJ9-C-1169@v1
  test("[SWHJ9-C-1169] the credit card DTD public id", async ({ request }) => {
    expect((await desc(request, "creditcard-xml")).publicId).toBe(
      "-//Sun Microsystems, Inc. - J2EE Blueprints Group//DTD CreditCard 1.1//EN",
    );
  });

  // case: SWHJ9-C-1170@v1
  test("[SWHJ9-C-1170] the credit card DTD system id", async ({ request }) => {
    expect((await desc(request, "creditcard-xml")).systemId).toBe(
      "/com/sun/j2ee/blueprints/creditcard/rsrc/schemas/CreditCard.dtd",
    );
  });
});
