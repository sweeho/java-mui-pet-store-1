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

  // case: SWHJ9-C-0569@v1
  test("[SWHJ9-C-0569] C4 row for an item missing the ja_JP detail", async ({ request }) => {
    const r = await check(request, {
      categories: [{ id: "CAT", locales: ["en_US", "ja_JP"] }],
      products: [{ id: "PR", category: "CAT" }],
      items: [{ id: "IT1", product: "PR", details: ["en_US"], inventory: 10 }],
    });
    expect(r.output.some((l) => l.startsWith("C4") && l.includes("IT1") && l.includes("ja_JP"))).toBe(true);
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

  // case: SWHJ9-C-0621@v1
  test("[SWHJ9-C-0621] C3 row with item id and locale when list price is below unit cost", async ({
    request,
  }) => {
    const r = await check(request, {
      categories: [{ id: "CAT", locales: ["en_US"] }],
      products: [{ id: "PR", category: "CAT" }],
      items: [{ id: "EST-1", product: "PR", details: [{ locale: "en_US", listprice: 5, unitcost: 8 }], inventory: 1 }],
    });
    expect(r.output.some((l) => l.startsWith("C3") && l.includes("EST-1") && l.includes("en_US"))).toBe(true);
  });

  // case: SWHJ9-C-0574@v1
  test("[SWHJ9-C-0574] catalog counts for categories and items are written for the log", async ({
    request,
  }) => {
    const r = await check(request, {
      categories: [{ id: "A", locales: ["en_US"] }, { id: "B", locales: ["en_US"] }],
      products: [{ id: "P1", category: "A" }, { id: "P2", category: "B" }],
      items: [
        { id: "I1", product: "P1", details: ["en_US"], inventory: 1 },
        { id: "I2", product: "P1", details: ["en_US"], inventory: 1 },
        { id: "I3", product: "P2", details: ["en_US"], inventory: 1 },
      ],
    });
    const text = r.output.join("\n");
    expect(text).toMatch(/categories\D+2/);
    expect(text).toMatch(/items\D+3/);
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

  // case: SWHJ9-C-0576@v1
  test("[SWHJ9-C-0576] low-stock rows list quantities 100 and 499 lowest first, not 500", async ({
    request,
  }) => {
    const r = await runJob(request, "PS_INVENTORY_REPORT", {
      env: { PS_LOW_STOCK_QTY: "500" },
      seed: {
        items: [
          { id: "I499", product: "P", description: "Cat 499", quantity: 499 },
          { id: "I500", product: "P", description: "Cat 500", quantity: 500 },
          { id: "I100", product: "P", description: "Cat 100", quantity: 100 },
        ],
      },
    });
    const rows = r.output.filter((l) => /I(100|499|500)/.test(l));
    expect(rows).toHaveLength(2);
    expect(rows[0]).toContain("I100");
    expect(rows[0]).toContain("Cat 100");
    expect(rows[1]).toContain("I499");
    expect(rows[0]).toContain("P");
  });

  // case: SWHJ9-C-0577@v1
  test("[SWHJ9-C-0577] inventory totals items_tracked and units_in_stock", async ({ request }) => {
    const r = await runJob(request, "PS_INVENTORY_REPORT", {
      seed: {
        items: [
          { id: "A", product: "P", description: "a", quantity: 10 },
          { id: "B", product: "P", description: "b", quantity: 30 },
        ],
      },
    });
    const text = r.output.join("\n");
    expect(text).toMatch(/items_tracked\D+2/);
    expect(text).toMatch(/units_in_stock\D+40/);
  });

  // case: SWHJ9-C-0578@v1
  test("[SWHJ9-C-0578] one count per order status, ordered by status", async ({ request }) => {
    const r = await runJob(request, "PS_ORDER_AGING_REPORT", {
      seed: {
        orders: [
          order("1", NOW_MS - HOUR, { status: "PENDING" }),
          order("2", NOW_MS - HOUR, { status: "APPROVED" }),
          order("3", NOW_MS - HOUR, { status: "PENDING" }),
        ],
      },
    });
    const rows = r.output.filter((l) => /^(APPROVED|PENDING)\b/.test(l));
    expect(rows).toHaveLength(2);
    expect(rows[0]).toMatch(/^APPROVED\D+1/);
    expect(rows[1]).toMatch(/^PENDING\D+2/);
  });

  // case: SWHJ9-C-0575@v1
  test("[SWHJ9-C-0575] backup SQL produces PetStoreDB under the default directory, then moves it", async ({
    request,
  }) => {
    const r = await runJob(request, "PS_DB_BACKUP", { now: "2026-03-15T01:00:00" });
    expect(r.sql.join("\n")).toContain("SYSCS_UTIL.SYSCS_BACKUP_DATABASE");
    expect(r.sql.join("\n")).toContain("/var/petstore/backup");
    expect(r.folders).toContain("PetStoreDB_20260315");
    expect(r.folders).not.toContain("PetStoreDB");
  });
});
