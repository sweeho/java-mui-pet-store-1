import { expect, test } from "@playwright/test";
import { DAY, HOUR, NOW_MS, order, runJob, support } from "./harness";

test.describe("nightly-batch-operations: configuration and shared helpers", () => {




  // case: SWHJ9-C-0598@v1
  test("[SWHJ9-C-0598] purge uses 180 retention days by default", async ({ request }) => {
    const r = await runJob(request, "PS_ORDER_PURGE", {
      seed: { orders: [order("D179", NOW_MS - 179 * DAY), order("D181", NOW_MS - 181 * DAY)] },
    });
    expect(r.deleted["orders"]).toEqual(["D181"]);
  });

  // case: SWHJ9-C-0599@v1
  test("[SWHJ9-C-0599] backup keeps 7 days of folders by default", async ({ request }) => {
    const r = await runJob(request, "PS_DB_BACKUP", {
      now: "2026-03-15T01:00:00",
      seed: { backupFolders: ["PetStoreDB_20260309", "PetStoreDB_20260307"] },
    });
    expect(r.folders).toContain("PetStoreDB_20260309");
    expect(r.folders).not.toContain("PetStoreDB_20260307");
  });

  // case: SWHJ9-C-0600@v1
  test("[SWHJ9-C-0600] aging report uses 24 stuck hours by default", async ({ request }) => {
    const r = await runJob(request, "PS_ORDER_AGING_REPORT", {
      seed: {
        orders: [
          order("H23", NOW_MS - 23 * HOUR, { status: "PENDING" }),
          order("H25", NOW_MS - 25 * HOUR, { status: "PENDING" }),
        ],
      },
    });
    const stuck = r.output.filter((l) => l.startsWith("STUCK "));
    expect(stuck).toHaveLength(1);
    expect(stuck[0]).toContain("H25");
  });

  // case: SWHJ9-C-0601@v1
  test("[SWHJ9-C-0601] inventory report uses 500 as the low-stock threshold by default", async ({
    request,
  }) => {
    const r = await runJob(request, "PS_INVENTORY_REPORT", {
      seed: {
        items: [
          { id: "Q499", product: "P", description: "a", quantity: 499 },
          { id: "Q500", product: "P", description: "b", quantity: 500 },
        ],
      },
    });
    const text = r.output.join("\n");
    expect(text).toContain("Q499");
    expect(text).not.toContain("Q500");
  });

});
