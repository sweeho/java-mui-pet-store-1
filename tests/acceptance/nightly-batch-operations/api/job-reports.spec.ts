import { expect, test } from "@playwright/test";
import { DAY, HOUR, MIDNIGHT_MS, NOW_MS, lineMatching, order, runJob } from "./harness";

const item = (id: string, quantity: number) => ({
  id,
  product: `PR-${id}`,
  description: `desc ${id}`,
  quantity,
});
const withRefs = (poId: string, poDate: number, refs: Record<string, string>, extra = {}) => ({
  ...order(poId, poDate, extra),
  ...refs,
});

test.describe("nightly-batch-operations: reports, backup, export and purge outcomes", () => {
  // case: SWHJ9-C-4015@v1
  test("[SWHJ9-C-4015] inventory report logs end OK with the file and exits 0", async ({ request }) => {
    const r = await runJob(request, "PS_INVENTORY_REPORT", { seed: { items: [item("A1", 10)] } });
    expect(lineMatching(r.log, /end OK file=\S*inventory_\d{8}\.txt/)).toBeTruthy();
    expect(r.exitCode).toBe(0);
  });

  // case: SWHJ9-C-4016@v1
  test("[SWHJ9-C-4016] inventory report with unreadable data logs FAILED and exits 8", async ({ request }) => {
    const r = await runJob(request, "PS_INVENTORY_REPORT", { inject: { fail: "query" } });
    expect(r.log.join("\n")).toContain("FAILED");
    expect(r.exitCode).toBe(8);
  });

  // case: SWHJ9-C-4017@v1
  test("[SWHJ9-C-4017] purge success logs end OK, exits 0 and appends to order_purge.log", async ({ request }) => {
    const r = await runJob(request, "PS_ORDER_PURGE", {
      seed: { orders: [order("OLD", NOW_MS - 200 * DAY)] },
    });
    expect(r.log.join("\n")).toContain("end OK");
    expect(r.exitCode).toBe(0);
    expect(r.files["order_purge.log"]).toContain("end OK");
  });

  // case: SWHJ9-C-4018@v1
  test("[SWHJ9-C-4018] purge failure logs FAILED, exits 8 and appends to order_purge.log", async ({ request }) => {
    const r = await runJob(request, "PS_ORDER_PURGE", {
      seed: { orders: [order("OLD", NOW_MS - 200 * DAY)] },
      inject: { fail: "purge" },
    });
    expect(r.log.join("\n")).toContain("FAILED");
    expect(r.exitCode).toBe(8);
    expect(r.files["order_purge.log"]).toContain("FAILED");
  });

  // case: SWHJ9-C-4019@v1
  test("[SWHJ9-C-4019] earlier order_purge.log content stays and the new output follows", async ({ request }) => {
    const r = await runJob(request, "PS_ORDER_PURGE", {
      seed: { orders: [], files: { "order_purge.log": "EARLIER-RUN-OUTPUT\n" } },
    });
    const log = r.files["order_purge.log"];
    expect(log.startsWith("EARLIER-RUN-OUTPUT\n")).toBe(true);
    expect(log.length).toBeGreaterThan("EARLIER-RUN-OUTPUT\n".length);
  });

  // case: SWHJ9-C-4020@v1
  test("[SWHJ9-C-4020] missing catalog tables log the first-load message and the check runs again", async ({
    request,
  }) => {
    const r = await runJob(request, "PS_CATALOG_CHECK", {
      now: "2026-03-15T06:00:00",
      seed: { catalogMissing: true },
    });
    expect(r.log.join("\n")).toContain("catalog tables missing, requesting first load");
    expect(r.requests.some((u) => /Populate/.test(u))).toBe(true);
    expect(r.output.join("\n")).not.toContain("does not exist");
    expect(r.exitCode).toBe(0);
  });

  // case: SWHJ9-C-4021@v1
  test("[SWHJ9-C-4021] a failing first load logs FAILED: populate and exits 8", async ({ request }) => {
    const r = await runJob(request, "PS_CATALOG_CHECK", {
      now: "2026-03-15T06:00:00",
      seed: { catalogMissing: true },
      inject: { fail: "populate" },
    });
    expect(r.log.join("\n")).toContain("FAILED: populate");
    expect(r.exitCode).toBe(8);
  });

  // case: SWHJ9-C-4022@v1
  test("[SWHJ9-C-4022] the first load is not a forced reload", async ({ request }) => {
    const r = await runJob(request, "PS_CATALOG_CHECK", {
      now: "2026-03-15T06:00:00",
      seed: { catalogMissing: true },
    });
    const populate = r.requests.filter((u) => /Populate/.test(u));
    expect(populate.length).toBeGreaterThan(0);
    for (const u of populate) expect(u).not.toMatch(/forcefully=true/);
  });

  // case: SWHJ9-C-4023@v1
  test("[SWHJ9-C-4023] daily backup creates PetStoreDB_<date> under the backup directory", async ({ request }) => {
    const r = await runJob(request, "PS_DB_BACKUP", { now: "2026-03-15T01:00:00" });
    expect(r.folders).toContain("PetStoreDB_20260315");
    expect(r.paths.some((p) => p.startsWith("/var/petstore/backup") && p.includes("PetStoreDB_20260315"))).toBe(true);
    expect(lineMatching(r.log, /end OK backup=\S*PetStoreDB_20260315/)).toBeTruthy();
    expect(r.exitCode).toBe(0);
  });

  // case: SWHJ9-C-4024@v1
  test("[SWHJ9-C-4024] a same-day backup folder is replaced and holds only the new backup", async ({ request }) => {
    const r = await runJob(request, "PS_DB_BACKUP", {
      now: "2026-03-15T01:00:00",
      seed: {
        backupFolders: ["PetStoreDB_20260315"],
        backupContents: { PetStoreDB_20260315: ["stale-earlier-backup.dat"] },
      },
    });
    expect(r.folders.filter((f) => f === "PetStoreDB_20260315")).toHaveLength(1);
    expect(r.paths.some((p) => p.includes("stale-earlier-backup.dat"))).toBe(false);
    expect(r.paths.some((p) => p.includes("PetStoreDB_20260315"))).toBe(true);
  });

  // case: SWHJ9-C-4025@v1
  test("[SWHJ9-C-4025] backup folders older than the keep period are deleted, newer ones remain", async ({
    request,
  }) => {
    const r = await runJob(request, "PS_DB_BACKUP", {
      now: "2026-03-15T01:00:00",
      seed: { backupFolders: ["PetStoreDB_20260301", "PetStoreDB_20260313"] },
    });
    expect(r.folders).not.toContain("PetStoreDB_20260301");
    expect(r.folders).toContain("PetStoreDB_20260313");
  });

  // case: SWHJ9-C-4026@v1
  test("[SWHJ9-C-4026] a backup that cannot be made logs FAILED: backup and exits 8", async ({ request }) => {
    const r = await runJob(request, "PS_DB_BACKUP", { inject: { fail: "backup" } });
    expect(r.log.join("\n")).toContain("FAILED: backup");
    expect(r.exitCode).toBe(8);
  });

  // case: SWHJ9-C-4027@v1
  test("[SWHJ9-C-4027] inventory_<date>.txt in the extract directory lists the low items", async ({ request }) => {
    const r = await runJob(request, "PS_INVENTORY_REPORT", {
      now: "2026-03-15T01:50:00",
      seed: { items: [item("LOW1", 10), item("HIGH1", 900)] },
    });
    const name = Object.keys(r.files).find((f) => f === "inventory_20260315.txt");
    expect(name).toBeTruthy();
    expect(r.files["inventory_20260315.txt"]).toContain("LOW1");
    expect(r.files["inventory_20260315.txt"]).not.toContain("HIGH1");
    expect(r.paths.some((p) => p.startsWith("/var/petstore/extract") && p.includes("inventory_20260315.txt"))).toBe(true);
    expect(lineMatching(r.log, /end OK file=\S*inventory_20260315\.txt/)).toBeTruthy();
    expect(r.exitCode).toBe(0);
  });

  // case: SWHJ9-C-4028@v1
  test("[SWHJ9-C-4028] an inventory report that cannot be produced logs FAILED and exits 8", async ({ request }) => {
    const r = await runJob(request, "PS_INVENTORY_REPORT", { inject: { fail: "query" } });
    expect(r.log.join("\n")).toContain("FAILED");
    expect(r.exitCode).toBe(8);
  });

  // case: SWHJ9-C-4040@v1
  test("[SWHJ9-C-4040] the check output shows categories 5 and items 40", async ({ request }) => {
    const categories = Array.from({ length: 5 }, (_, i) => ({ id: `CAT${i}`, locales: ["en_US"] }));
    const items = Array.from({ length: 40 }, (_, i) => ({
      id: `IT${i}`,
      product: "PR",
      details: ["en_US"],
      inventory: 1,
    }));
    const r = await runJob(request, "PS_CATALOG_CHECK", {
      seed: { categories, products: [{ id: "PR", category: "CAT0" }], items },
    });
    const text = r.output.join("\n");
    expect(text).toMatch(/categories\W+5\b/);
    expect(text).toMatch(/items\W+40\b/);
  });

  // case: SWHJ9-C-4041@v1
  test("[SWHJ9-C-4041] backup while the database is in use places a complete backup in the dated folder", async ({
    request,
  }) => {
    const r = await runJob(request, "PS_DB_BACKUP", {
      now: "2026-03-15T01:00:00",
      seed: { databaseInUse: true },
    });
    expect(r.paths.some((p) => p.startsWith("/var/petstore/backup") && p.includes("PetStoreDB_20260315"))).toBe(true);
    expect(r.exitCode).toBe(0);
    expect(r.log.join("\n")).not.toContain("FAILED");
  });

  // case: SWHJ9-C-4042@v1
  test("[SWHJ9-C-4042] low items are listed lowest quantity first, then by item id, without the 500 item", async ({
    request,
  }) => {
    const r = await runJob(request, "PS_INVENTORY_REPORT", {
      seed: { items: [item("A1", 10), item("A2", 10), item("A3", 3), item("A4", 500)] },
    });
    const text = r.output.join("\n");
    expect(text).not.toContain("A4");
    const pos = ["A3", "A1", "A2"].map((id) => text.indexOf(id));
    expect(pos.every((p) => p >= 0)).toBe(true);
    expect(pos[0]).toBeLessThan(pos[1]);
    expect(pos[1]).toBeLessThan(pos[2]);
    for (const part of ["PR-A3", "desc A3"]) expect(text).toContain(part);
    expect(text).toMatch(/A3\D*3\b/);
  });

  // case: SWHJ9-C-4043@v1
  test("[SWHJ9-C-4043] the inventory report shows items_tracked 3 and units_in_stock 60", async ({ request }) => {
    const r = await runJob(request, "PS_INVENTORY_REPORT", {
      seed: { items: [item("T1", 10), item("T2", 20), item("T3", 30)] },
    });
    const text = r.output.join("\n");
    expect(text).toMatch(/items_tracked\W+3\b/);
    expect(text).toMatch(/units_in_stock\W+60\b/);
  });

  // case: SWHJ9-C-4044@v1
  test("[SWHJ9-C-4044] the aging report counts orders per status, ordered by status", async ({ request }) => {
    const r = await runJob(request, "PS_ORDER_AGING_REPORT", {
      seed: {
        orders: [
          order("O1", NOW_MS - HOUR, { status: "PENDING" }),
          order("O2", NOW_MS - HOUR, { status: "APPROVED" }),
          order("O3", NOW_MS - HOUR, { status: "APPROVED" }),
        ],
      },
    });
    const text = r.output.join("\n");
    expect(text).toMatch(/APPROVED\W+2\b/);
    expect(text).toMatch(/PENDING\W+1\b/);
    expect(text.indexOf("APPROVED")).toBeLessThan(text.indexOf("PENDING"));
  });

  // case: SWHJ9-C-4092@v1
  test("[SWHJ9-C-4092] contact, address and card used only by purged orders are deleted", async ({ request }) => {
    const r = await runJob(request, "PS_ORDER_PURGE", {
      seed: {
        orders: [withRefs("OLD", NOW_MS - 200 * DAY, { contactInfoId: "CI-ONLY", addressId: "AD-ONLY", creditCardId: "CC-ONLY" })],
      },
    });
    const deleted = JSON.stringify(r.deleted);
    for (const id of ["CI-ONLY", "AD-ONLY", "CC-ONLY"]) expect(deleted).toContain(id);
  });

  // case: SWHJ9-C-4093@v1
  test("[SWHJ9-C-4093] an address shared with a kept order stays and the purged order is deleted", async ({
    request,
  }) => {
    const r = await runJob(request, "PS_ORDER_PURGE", {
      seed: {
        orders: [
          withRefs("OLD", NOW_MS - 200 * DAY, { contactInfoId: "CI1", addressId: "AD-SHARED" }),
          withRefs("KEPT", NOW_MS - HOUR, { contactInfoId: "CI2", addressId: "AD-SHARED" }, { status: "PENDING" }),
        ],
      },
    });
    expect(r.deleted["orders"]).toEqual(["OLD"]);
    expect(JSON.stringify(r.deleted)).not.toContain("AD-SHARED");
    expect(r.exitCode).toBe(0);
  });

  // case: SWHJ9-C-4096@v1
  test("[SWHJ9-C-4096] export of 3 orders has 3 lines, no header, a TRAILER line and exits 0", async ({ request }) => {
    const y = MIDNIGHT_MS - DAY;
    const r = await runJob(request, "PS_ORDER_EXTRACT", {
      now: "2026-03-15T01:30:00",
      seed: { orders: [order("A", y + HOUR), order("B", y + 2 * HOUR), order("C", y + 3 * HOUR)] },
    });
    const lines = r.files["orders_20260314.csv"].trim().split("\n");
    expect(lines).toHaveLength(4);
    expect(lines[0]).not.toMatch(/po.?id/i);
    expect(lines.at(-1)).toBe("TRAILER,20260314,3");
    expect(r.paths.some((p) => p.startsWith("/var/petstore/extract") && p.includes("orders_20260314.csv"))).toBe(true);
    expect(r.exitCode).toBe(0);
  });

  // case: SWHJ9-C-4097@v1
  test("[SWHJ9-C-4097] with no orders yesterday the file holds only the TRAILER line with 0", async ({ request }) => {
    const r = await runJob(request, "PS_ORDER_EXTRACT", { seed: { orders: [] } });
    expect(r.files["orders_20260314.csv"].trim()).toBe("TRAILER,20260314,0");
    expect(r.exitCode).toBe(0);
  });

  // case: SWHJ9-C-4098@v1
  test("[SWHJ9-C-4098] an export that cannot be produced logs FAILED: export and exits 8", async ({ request }) => {
    const r = await runJob(request, "PS_ORDER_EXTRACT", { inject: { fail: "export" } });
    expect(r.log.join("\n")).toContain("FAILED: export");
    expect(r.exitCode).toBe(8);
  });

  // case: SWHJ9-C-4099@v1
  test("[SWHJ9-C-4099] an item with list price 5 below unit cost 8 gets a C3 row with its id and locale", async ({
    request,
  }) => {
    const r = await runJob(request, "PS_CATALOG_CHECK", {
      seed: {
        categories: [{ id: "CAT", locales: ["en_US"] }],
        products: [{ id: "PR", category: "CAT" }],
        items: [{ id: "CHEAP", product: "PR", details: [{ locale: "en_US", listprice: 5, unitcost: 8 }], inventory: 1 }],
      },
    });
    expect(r.output.some((l) => l.startsWith("C3") && l.includes("CHEAP") && l.includes("en_US"))).toBe(true);
  });

  // case: SWHJ9-C-4100@v1
  test("[SWHJ9-C-4100] list prices at or above unit cost give no C3 row", async ({ request }) => {
    const r = await runJob(request, "PS_CATALOG_CHECK", {
      seed: {
        categories: [{ id: "CAT", locales: ["en_US"] }],
        products: [{ id: "PR", category: "CAT" }],
        items: [
          { id: "EQ", product: "PR", details: [{ locale: "en_US", listprice: 8, unitcost: 8 }], inventory: 1 },
          { id: "ABOVE", product: "PR", details: [{ locale: "en_US", listprice: 9, unitcost: 8 }], inventory: 1 },
        ],
      },
    });
    expect(r.output.some((l) => l.startsWith("C3"))).toBe(false);
  });

  // case: SWHJ9-C-4101@v1
  test("[SWHJ9-C-4101] an old COMPLETED order without contact information is not deleted", async ({ request }) => {
    const r = await runJob(request, "PS_ORDER_PURGE", {
      seed: { orders: [order("NOCONTACT", NOW_MS - 200 * DAY, { hasContactInfo: false })] },
    });
    expect(r.deleted["orders"] ?? []).not.toContain("NOCONTACT");
  });

  // case: SWHJ9-C-4102@v1
  test("[SWHJ9-C-4102] an old COMPLETED order with contact information is deleted", async ({ request }) => {
    const r = await runJob(request, "PS_ORDER_PURGE", {
      seed: { orders: [order("WITHCONTACT", NOW_MS - 200 * DAY, { hasContactInfo: true, contactInfoId: "CI9" })] },
    });
    expect(r.deleted["orders"]).toContain("WITHCONTACT");
  });

  // case: SWHJ9-C-4103@v1
  test("[SWHJ9-C-4103] a purged order's lines, supplier order, order manager row and own records are all deleted", async ({
    request,
  }) => {
    const r = await runJob(request, "PS_ORDER_PURGE", {
      seed: {
        orders: [withRefs("OLD", NOW_MS - 200 * DAY, { contactInfoId: "CI-OWN", addressId: "AD-OWN", creditCardId: "CC-OWN" })],
        supplierOrders: [{ orderId: "OLD", poStatus: "COMPLETED" }],
      },
    });
    expect(r.deleted["orders"]).toContain("OLD");
    const deleted = JSON.stringify(r.deleted);
    for (const id of ["CI-OWN", "AD-OWN", "CC-OWN"]) expect(deleted).toContain(id);
    expect(Object.keys(r.deleted).length).toBeGreaterThanOrEqual(5);
  });

  // case: SWHJ9-C-4104@v1
  test("[SWHJ9-C-4104] a credit card shared with a kept order stays and the purge completes", async ({ request }) => {
    const r = await runJob(request, "PS_ORDER_PURGE", {
      seed: {
        orders: [
          withRefs("OLD", NOW_MS - 200 * DAY, { contactInfoId: "CI1", creditCardId: "CC-SHARED" }),
          withRefs("KEPT", NOW_MS - HOUR, { contactInfoId: "CI2", creditCardId: "CC-SHARED" }, { status: "PENDING" }),
        ],
      },
    });
    expect(r.deleted["orders"]).toEqual(["OLD"]);
    expect(JSON.stringify(r.deleted)).not.toContain("CC-SHARED");
    expect(r.exitCode).toBe(0);
  });

  // case: SWHJ9-C-4105@v1
  test("[SWHJ9-C-4105] a purge that fails midway saves no deletion", async ({ request }) => {
    const r = await runJob(request, "PS_ORDER_PURGE", {
      seed: { orders: [order("OLD", NOW_MS - 200 * DAY)] },
      inject: { fail: "purge" },
    });
    expect(r.committed).toBe(false);
    expect(r.exitCode).toBe(8);
  });
});
