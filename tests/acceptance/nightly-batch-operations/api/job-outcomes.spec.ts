import { expect, test } from "@playwright/test";
import { DAY, HOUR, MIDNIGHT_MS, NOW_MS, lineMatching, order, runJob } from "./harness";

const YESTERDAY = "20260314";

test.describe("nightly-batch-operations: job outcomes", () => {
  // case: SWHJ9-C-0546@v1
  test("[SWHJ9-C-0546] extract returns only yesterday's orders, seven columns, ordered by po id", async ({
    request,
  }) => {
    const y = MIDNIGHT_MS - DAY;
    const r = await runJob(request, "PS_ORDER_EXTRACT", {
      seed: {
        orders: [
          order("P3", y + 5 * HOUR),
          order("P1", y + HOUR),
          order("OLD", y - 1),
          order("TODAY", MIDNIGHT_MS),
          order("P2", y),
        ],
      },
    });
    const lines = r.files[`orders_${YESTERDAY}.csv`].trim().split("\n");
    const data = lines.slice(0, -1);
    expect(data.map((l) => l.split(",")[0].replace(/"/g, ""))).toEqual(["P1", "P2", "P3"]);
    for (const l of data) expect(l.split(",")).toHaveLength(7);
  });

  // case: SWHJ9-C-0547@v1
  test("[SWHJ9-C-0547] backup failure logs FAILED: backup and exits 8", async ({ request }) => {
    const r = await runJob(request, "PS_DB_BACKUP", { inject: { fail: "backup" } });
    expect(r.log.join("\n")).toContain("FAILED: backup");
    expect(r.exitCode).toBe(8);
  });

  // case: SWHJ9-C-0548@v1
  test("[SWHJ9-C-0548] extract failure exits 8 and success logs end OK file rows exit 0", async ({
    request,
  }) => {
    const bad = await runJob(request, "PS_ORDER_EXTRACT", { inject: { fail: "export" } });
    expect(bad.log.join("\n")).toContain("FAILED: export");
    expect(bad.exitCode).toBe(8);
    const ok = await runJob(request, "PS_ORDER_EXTRACT", {
      seed: { orders: [order("P1", MIDNIGHT_MS - HOUR)] },
    });
    expect(ok.exitCode).toBe(0);
    expect(lineMatching(ok.log, /end OK file=\S*orders_\d{8}\.csv rows=\d+/)).toBeTruthy();
  });

  // case: SWHJ9-C-0549@v1
  test("[SWHJ9-C-0549] aging report exits 0 when clean and 8 when its query fails", async ({
    request,
  }) => {
    const clean = await runJob(request, "PS_ORDER_AGING_REPORT", { seed: { orders: [] } });
    expect(clean.exitCode).toBe(0);
    const bad = await runJob(request, "PS_ORDER_AGING_REPORT", { inject: { fail: "query" } });
    expect(bad.log.join("\n")).toContain("FAILED");
    expect(bad.exitCode).toBe(8);
  });

  // case: SWHJ9-C-0550@v1
  test("[SWHJ9-C-0550] inventory report failure logs FAILED and exits 8", async ({ request }) => {
    const r = await runJob(request, "PS_INVENTORY_REPORT", { inject: { fail: "query" } });
    expect(r.log.join("\n")).toContain("FAILED");
    expect(r.exitCode).toBe(8);
  });

  // case: SWHJ9-C-0551@v1
  test("[SWHJ9-C-0551] purge failure logs FAILED, exits 8 and appends to order_purge.log", async ({
    request,
  }) => {
    const r = await runJob(request, "PS_ORDER_PURGE", { inject: { fail: "purge" } });
    expect(r.log.join("\n")).toContain("FAILED");
    expect(r.exitCode).toBe(8);
    expect(r.files["order_purge.log"]).toBeTruthy();
  });

  // case: SWHJ9-C-0552@v1
  test("[SWHJ9-C-0552] health check exits 0 when every module answers 200", async ({ request }) => {
    const r = await runJob(request, "PS_HEALTH_CHECK", {
      inject: { moduleStatus: { store: 200, opc: 200, supplier: 200, admin: 200 } },
    });
    expect(r.requests.length).toBeGreaterThanOrEqual(4);
    expect(r.exitCode).toBe(0);
  });

  // case: SWHJ9-C-0553@v1
  test("[SWHJ9-C-0553] catalog check with a C2 line logs the integrity failure and exits 4", async ({
    request,
  }) => {
    const r = await runJob(request, "PS_CATALOG_CHECK", {
      seed: { products: [{ id: "PRODX", category: "CATX" }], items: [] },
    });
    expect(r.output.some((l) => l.startsWith("C2 "))).toBe(true);
    expect(r.log.join("\n")).toContain("FAILED: integrity check found rows");
    expect(r.exitCode).toBe(4);
  });

  // case: SWHJ9-C-0554@v1
  test("[SWHJ9-C-0554] missing catalog tables request a first load and re-run the check", async ({
    request,
  }) => {
    const r = await runJob(request, "PS_CATALOG_CHECK", { inject: { checkOutput: ["table does not exist"] } });
    expect(r.log.join("\n")).toContain("catalog tables missing, requesting first load");
    expect(r.requests.some((u) => u.includes("Populate?forcefully=false"))).toBe(true);
    expect(r.sql.length).toBeGreaterThanOrEqual(2);
    const bad = await runJob(request, "PS_CATALOG_CHECK", {
      inject: { checkOutput: ["table does not exist"], fail: "populate" },
    });
    expect(bad.log.join("\n")).toContain("FAILED: populate");
    expect(bad.exitCode).toBe(8);
  });

  // case: SWHJ9-C-0555@v1
  test("[SWHJ9-C-0555] backup replaces the same-day folder, prunes old folders and logs end OK", async ({
    request,
  }) => {
    const r = await runJob(request, "PS_DB_BACKUP", {
      now: "2026-03-15T01:00:00",
      seed: {
        backupFolders: ["PetStoreDB_20260315", "PetStoreDB_20260314", "PetStoreDB_20260301", "PetStoreDB_20260101"],
      },
    });
    expect(r.exitCode).toBe(0);
    expect(r.folders).toContain("PetStoreDB_20260315");
    expect(r.folders).toContain("PetStoreDB_20260314");
    expect(r.folders).not.toContain("PetStoreDB_20260301");
    expect(r.folders).not.toContain("PetStoreDB_20260101");
    expect(lineMatching(r.log, /end OK backup=\S*PetStoreDB_20260315/)).toBeTruthy();
  });

  // case: SWHJ9-C-0556@v1
  test("[SWHJ9-C-0556] aging report with a STUCK line logs a warning and exits 4", async ({
    request,
  }) => {
    const r = await runJob(request, "PS_ORDER_AGING_REPORT", {
      seed: { orders: [order("S1", NOW_MS - 30 * HOUR, { status: "PENDING" })] },
    });
    expect(lineMatching(r.log, /end WARNING stuck orders listed in \S*order_aging_20260315\.txt/)).toBeTruthy();
    expect(r.exitCode).toBe(4);
  });

  // case: SWHJ9-C-0557@v1
  test("[SWHJ9-C-0557] inventory report writes inventory_YYYYMMDD.txt and exits 0", async ({
    request,
  }) => {
    const r = await runJob(request, "PS_INVENTORY_REPORT", { now: "2026-03-15T01:50:00" });
    expect(Object.keys(r.files)).toContain("inventory_20260315.txt");
    expect(lineMatching(r.log, /end OK file=\S*inventory_20260315\.txt/)).toBeTruthy();
    expect(r.exitCode).toBe(0);
  });

  // case: SWHJ9-C-0558@v1
  test("[SWHJ9-C-0558] clean catalog check appends to the check log, logs end OK and exits 0", async ({
    request,
  }) => {
    const r = await runJob(request, "PS_CATALOG_CHECK", {
      now: "2026-03-15T06:00:00",
      seed: { categories: [], products: [], items: [] },
    });
    expect(r.output.some((l) => /^C[1-5]/.test(l))).toBe(false);
    expect(r.files["catalog_check.log"]).toBeTruthy();
    expect(r.log.join("\n")).toMatch(/end OK/);
    expect(r.exitCode).toBe(0);
  });

  // case: SWHJ9-C-0559@v1
  test("[SWHJ9-C-0559] a module answering 503 is logged DOWN and the check exits 8 after all modules", async ({
    request,
  }) => {
    const r = await runJob(request, "PS_HEALTH_CHECK", {
      inject: { moduleStatus: { store: 200, opc: 200, supplier: 503, admin: 200 } },
    });
    expect(lineMatching(r.log, /DOWN url=\S*supplier\S* http=503/)).toBeTruthy();
    expect(r.requests.length).toBeGreaterThanOrEqual(4);
    expect(r.exitCode).toBe(8);
  });
});
