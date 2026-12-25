import { expect, test } from "@playwright/test";
import { endJob, evaluate, runJob } from "./harness";

test.describe("nightly-batch-operations: nightly schedule of reports, catalog check and health check", () => {
  // case: SWHJ9-C-4064@v1
  test("[SWHJ9-C-4064] the aging report runs at 01:45 after the extract completed", async ({ request }) => {
    const e = await evaluate(request, { at: "2026-03-15T01:45:00", conditions: ["PS_ORDER_EXTRACT-OK"] });
    expect(e.started).toContain("PS_ORDER_AGING_REPORT");
  });

  // case: SWHJ9-C-4065@v1
  test("[SWHJ9-C-4065] the aging report does not run at 01:45 without the extract", async ({ request }) => {
    const e = await evaluate(request, { at: "2026-03-15T01:45:00", conditions: [] });
    expect(e.started).not.toContain("PS_ORDER_AGING_REPORT");
  });

  // case: SWHJ9-C-4066@v1
  test("[SWHJ9-C-4066] a warning end of the aging report mails the stuck orders notice to ps-ops", async ({
    request,
  }) => {
    const r = await endJob(request, "PS_ORDER_AGING_REPORT", { compstat: 4, date: "2026-03-15" });
    expect(r.mails).toHaveLength(1);
    expect(r.mails[0]).toMatchObject({
      to: "ps-ops@example.invalid",
      subject: "Petstore stuck orders found",
      message: "See /var/petstore/extract/order_aging_20260315.txt",
    });
  });

  // case: SWHJ9-C-4067@v1
  test("[SWHJ9-C-4067] an aging report ending with exit code 0 sends no mail", async ({ request }) => {
    const r = await endJob(request, "PS_ORDER_AGING_REPORT", { compstat: 0, date: "2026-03-15" });
    expect(r.mails).toEqual([]);
  });

  // case: SWHJ9-C-4068@v1
  test("[SWHJ9-C-4068] the inventory report runs at 01:50 after the extract and lists items below 500", async ({
    request,
  }) => {
    const e = await evaluate(request, { at: "2026-03-15T01:50:00", conditions: ["PS_ORDER_EXTRACT-OK"] });
    expect(e.started).toContain("PS_INVENTORY_REPORT");
    const r = await runJob(request, "PS_INVENTORY_REPORT", {
      now: "2026-03-15T01:50:00",
      seed: {
        items: [
          { id: "LOWI", product: "P", description: "a", quantity: 499 },
          { id: "OKI", product: "P", description: "b", quantity: 500 },
        ],
      },
    });
    const text = r.output.join("\n");
    expect(text).toContain("LOWI");
    expect(text).not.toContain("OKI");
  });

  // case: SWHJ9-C-4069@v1
  test("[SWHJ9-C-4069] the inventory report does not run at 01:50 without the extract", async ({ request }) => {
    const e = await evaluate(request, { at: "2026-03-15T01:50:00", conditions: [] });
    expect(e.started).not.toContain("PS_INVENTORY_REPORT");
  });

  // case: SWHJ9-C-4070@v1
  test("[SWHJ9-C-4070] a failed inventory report sends no mail", async ({ request }) => {
    const r = await endJob(request, "PS_INVENTORY_REPORT", { result: "NOTOK" });
    expect(r.mails).toEqual([]);
  });

  // case: SWHJ9-C-4071@v1
  test("[SWHJ9-C-4071] the catalog check starts at 06:00 as a critical job with no other job done", async ({
    request,
  }) => {
    const e = await evaluate(request, { at: "2026-03-15T06:00:00", conditions: [] });
    expect(e.started).toContain("PS_CATALOG_CHECK");
    expect(e.critical).toContain("PS_CATALOG_CHECK");
  });

  // case: SWHJ9-C-4072@v1
  test("[SWHJ9-C-4072] an empty catalog gets a first load", async ({ request }) => {
    const r = await runJob(request, "PS_CATALOG_CHECK", {
      now: "2026-03-15T06:00:00",
      seed: { catalogMissing: true },
    });
    expect(r.requests.some((u) => /Populate/.test(u))).toBe(true);
  });

  // case: SWHJ9-C-4073@v1
  test("[SWHJ9-C-4073] a catalog check ending with exit code 4 sends the urgent integrity mail", async ({
    request,
  }) => {
    const r = await endJob(request, "PS_CATALOG_CHECK", { compstat: 4 });
    expect(r.mails).toHaveLength(1);
    expect(r.mails[0]).toMatchObject({
      urgency: "U",
      to: "ps-catalog@example.invalid",
      subject: "Petstore catalog integrity check failed",
      message: "See /var/petstore/log/catalog_check.log",
    });
  });

  // case: SWHJ9-C-4089@v1
  test("[SWHJ9-C-4089] the health check starts every 10 minutes at any time of day and checks all four modules", async ({
    request,
  }) => {
    for (const at of ["2026-03-15T03:10:00", "2026-03-15T14:50:00", "2026-03-15T23:40:00"]) {
      const e = await evaluate(request, { at, conditions: [] });
      expect(e.started).toContain("PS_HEALTH_CHECK");
    }
    const r = await runJob(request, "PS_HEALTH_CHECK", {
      inject: { moduleStatus: { store: 200, opc: 200, supplier: 200, admin: 200 } },
    });
    expect(r.requests.length).toBeGreaterThanOrEqual(4);
  });

  // case: SWHJ9-C-4090@v1
  test("[SWHJ9-C-4090] a module that does not answer mails the web module down notice to ps-ops", async ({
    request,
  }) => {
    const run = await runJob(request, "PS_HEALTH_CHECK", {
      inject: { moduleStatus: { store: 200, opc: 200, supplier: 503, admin: 200 } },
    });
    expect(run.exitCode).toBe(8);
    const r = await endJob(request, "PS_HEALTH_CHECK", { result: "NOTOK" });
    expect(r.mails).toHaveLength(1);
    expect(r.mails[0]).toMatchObject({
      to: "ps-ops@example.invalid",
      subject: "Petstore web module down",
      message: "See /var/petstore/log/batch.log",
    });
  });

  // case: SWHJ9-C-4091@v1
  test("[SWHJ9-C-4091] when every module answers no mail is sent", async ({ request }) => {
    const run = await runJob(request, "PS_HEALTH_CHECK", {
      inject: { moduleStatus: { store: 200, opc: 200, supplier: 200, admin: 200 } },
    });
    expect(run.exitCode).toBe(0);
    const r = await endJob(request, "PS_HEALTH_CHECK", { result: "OK" });
    expect(r.mails).toEqual([]);
  });
});

