import { expect, test } from "@playwright/test";
import { DAY, HOUR, NOW_MS, order, runJob, support } from "./harness";

test.describe("nightly-batch-operations: configuration and shared helpers", () => {
  // case: SWHJ9-C-0560@v1
  test("[SWHJ9-C-0560] extract goes to PS_EXTRACT_DIR when set, else /var/petstore/extract", async ({
    request,
  }) => {
    const set = await runJob(request, "PS_ORDER_EXTRACT", { env: { PS_EXTRACT_DIR: "/data/out" } });
    expect(set.paths.some((p) => p === "/data/out/orders_20260314.csv")).toBe(true);
    const dflt = await runJob(request, "PS_ORDER_EXTRACT", {});
    expect(dflt.paths.some((p) => p === "/var/petstore/extract/orders_20260314.csv")).toBe(true);
  });

  // case: SWHJ9-C-0561@v1
  test("[SWHJ9-C-0561] a log line is '<yyyy-MM-dd HH:mm:ss> [<job>] <message>' on stdout and in batch.log", async ({
    request,
  }) => {
    const r = await runJob(request, "PS_HEALTH_CHECK", {
      inject: { moduleStatus: { store: 200, opc: 200, supplier: 200, admin: 200 } },
    });
    const re = /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2} \[PS_HEALTH_CHECK\] \S/;
    expect(r.stdout.length).toBeGreaterThan(0);
    for (const l of r.stdout) expect(l).toMatch(re);
    expect(r.files["batch.log"]).toContain(r.stdout[0]);
  });

  // case: SWHJ9-C-0562@v1
  test("[SWHJ9-C-0562] a SQL tool line beginning ERROR is echoed and failure reported", async ({
    request,
  }) => {
    const bad = await support(request, "run-sql", { toolOutput: ["ok", "ERROR 42X05: table missing"] });
    expect(bad.ok).toBe(false);
    expect(bad.stdout.join("\n")).toContain("ERROR 42X05: table missing");
    const good = await support(request, "run-sql", { toolOutput: ["1 row inserted"] });
    expect(good.ok).toBe(true);
  });

  // case: SWHJ9-C-0563@v1
  test("[SWHJ9-C-0563] :LOW_QTY is replaced by 500 and a 3-day cutoff is local midnight 3 days ago in ms", async ({
    request,
  }) => {
    const prep = await support(request, "prepare-sql", {
      sql: "select * from inventory where quantity < :LOW_QTY",
      pairs: ["LOW_QTY=500"],
    });
    expect(prep.result).toBe("select * from inventory where quantity < 500");
    const cut = await support(request, "cutoff", { days: 3, now: "2026-03-15T01:30:00", timeZone: "UTC" });
    expect(cut.result).toBe(Date.parse("2026-03-12T00:00:00Z"));
  });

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

  // case: SWHJ9-C-0617@v1
  test("[SWHJ9-C-0617] batch scripts reach the storefront at http://psl-app01:8000/petstore by default", async ({
    request,
  }) => {
    const r = await runJob(request, "PS_HEALTH_CHECK", {
      inject: { moduleStatus: { store: 200, opc: 200, supplier: 200, admin: 200 } },
    });
    expect(r.requests).toContain("http://psl-app01:8000/petstore");
    expect(r.requests).toContain("http://psl-app01:8000/opc");
    expect(r.requests).toContain("http://psl-app01:8000/supplier");
    expect(r.requests).toContain("http://psl-app01:8000/admin");
  });
});
