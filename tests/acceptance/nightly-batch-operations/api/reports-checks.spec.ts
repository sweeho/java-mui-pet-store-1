import { expect, test } from "@playwright/test";
import { HOUR, NOW_MS, order, runJob } from "./harness";

const check = (request: Parameters<typeof runJob>[0], seed: Record<string, unknown>) =>
  runJob(request, "PS_CATALOG_CHECK", { seed });

test.describe("nightly-batch-operations: catalog check and reports", () => {
  // case: SWHJ9-C-0567@v1
  test("[SWHJ9-C-0567] C1 row for a category with no product", async ({ request }) => {
    const r = await check(request, { categories: [{ id: "EMPTYCAT" }], products: [], items: [] });
    expect(r.output.some((l) => l.startsWith("C1") && l.includes("EMPTYCAT"))).toBe(true);
  });

  // case: SWHJ9-C-0568@v1
  test("[SWHJ9-C-0568] C2 row for a product with no item", async ({ request }) => {
    const r = await check(request, {
      categories: [{ id: "CAT" }],
      products: [{ id: "NOITEM", category: "CAT" }],
      items: [],
    });
    expect(r.output.some((l) => l.startsWith("C2") && l.includes("NOITEM"))).toBe(true);
  });


  // case: SWHJ9-C-0570@v1
  test("[SWHJ9-C-0570] C5 row for an item without an inventory row", async ({ request }) => {
    const r = await check(request, {
      categories: [{ id: "CAT", locales: ["en_US"] }],
      products: [{ id: "PR", category: "CAT" }],
      items: [{ id: "NOINV", product: "PR", details: ["en_US"] }],
    });
    expect(r.output.some((l) => l.startsWith("C5") && l.includes("NOINV"))).toBe(true);
  });

  // case: SWHJ9-C-0571@v1
  test("[SWHJ9-C-0571] a C3 row makes the job exit 4", async ({ request }) => {
    const r = await check(request, {
      categories: [{ id: "CAT", locales: ["en_US"] }],
      products: [{ id: "PR", category: "CAT" }],
      items: [{ id: "IT1", product: "PR", details: [{ locale: "en_US", listprice: 5, unitcost: 8 }], inventory: 1 }],
    });
    expect(r.output.some((l) => l.startsWith("C3"))).toBe(true);
    expect(r.exitCode).toBe(4);
  });



  // case: SWHJ9-C-0572@v1
  test("[SWHJ9-C-0572] only the order stuck 30 hours is listed as a STUCK row", async ({ request }) => {
    const r = await runJob(request, "PS_ORDER_AGING_REPORT", {
      seed: {
        orders: [
          order("OLD30", NOW_MS - 30 * HOUR, { status: "PENDING", userId: "u30", locale: "en_US", value: 99 }),
          order("NEW2", NOW_MS - 2 * HOUR, { status: "APPROVED" }),
        ],
      },
    });
    const stuck = r.output.filter((l) => l.startsWith("STUCK "));
    expect(stuck).toHaveLength(1);
    for (const part of ["OLD30", "u30", "en_US", "99", "PENDING"]) expect(stuck[0]).toContain(part);
    expect(r.output.join("\n")).not.toContain("NEW2");
  });

  // case: SWHJ9-C-0573@v1
  test("[SWHJ9-C-0573] a MISMATCH row lists the order id, status and supplier status", async ({
    request,
  }) => {
    const r = await runJob(request, "PS_ORDER_AGING_REPORT", {
      seed: {
        orders: [order("M1", NOW_MS - HOUR, { status: "PENDING" })],
        supplierOrders: [{ orderId: "M1", poStatus: "COMPLETED" }],
      },
    });
    const row = r.output.find((l) => l.startsWith("MISMATCH "));
    expect(row).toBeTruthy();
    for (const part of ["M1", "PENDING", "COMPLETED"]) expect(row).toContain(part);
  });




});
