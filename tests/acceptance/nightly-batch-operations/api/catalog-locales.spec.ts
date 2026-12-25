import { expect, test } from "@playwright/test";
import { runJob } from "./harness";

const check = (request: Parameters<typeof runJob>[0], seed: Record<string, unknown>) =>
  runJob(request, "PS_CATALOG_CHECK", { seed });

test.describe("nightly-batch-operations: catalog check descriptions per locale", () => {
  // case: SWHJ9-C-4037@v1
  test("[SWHJ9-C-4037] an item without a description for a locale of its category gets a C4 row", async ({
    request,
  }) => {
    const r = await check(request, {
      categories: [{ id: "CAT", locales: ["en_US", "ja_JP"] }],
      products: [{ id: "PR", category: "CAT" }],
      items: [{ id: "NOJA", product: "PR", details: ["en_US"], inventory: 1 }],
    });
    expect(r.output.some((l) => l.startsWith("C4") && l.includes("NOJA") && l.includes("ja_JP"))).toBe(true);
  });

  // case: SWHJ9-C-4038@v1
  test("[SWHJ9-C-4038] items with every locale description give no C4 row", async ({ request }) => {
    const r = await check(request, {
      categories: [{ id: "CAT", locales: ["en_US", "ja_JP"] }],
      products: [{ id: "PR", category: "CAT" }],
      items: [{ id: "FULL", product: "PR", details: ["en_US", "ja_JP"], inventory: 1 }],
    });
    expect(r.output.some((l) => l.startsWith("C4"))).toBe(false);
  });

  // case: SWHJ9-C-4039@v1
  test("[SWHJ9-C-4039] a locale its category does not define is not reported", async ({ request }) => {
    const r = await check(request, {
      categories: [{ id: "CAT", locales: ["en_US"] }],
      products: [{ id: "PR", category: "CAT" }],
      items: [{ id: "ENONLY", product: "PR", details: ["en_US"], inventory: 1 }],
    });
    expect(r.output.some((l) => l.startsWith("C4") && l.includes("ja_JP"))).toBe(false);
    expect(r.output.some((l) => l.startsWith("C4"))).toBe(false);
  });
});
