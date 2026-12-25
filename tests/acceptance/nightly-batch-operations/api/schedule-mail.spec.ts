import { expect, test } from "@playwright/test";
import { endJob, evaluate, runJob } from "./harness";

const OPS = "ps-ops@example.invalid";

test.describe("nightly-batch-operations: scheduling and mails", () => {
  // case: SWHJ9-C-0564@v1
  test("[SWHJ9-C-0564] aging report COMPSTAT=4 mails ps-ops", async ({ request }) => {
    const r = await endJob(request, "PS_ORDER_AGING_REPORT", { compstat: 4, date: "2026-03-15" });
    expect(r.mails).toEqual([
      {
        urgency: "R",
        to: OPS,
        subject: "Petstore stuck orders found",
        message: "See /var/petstore/extract/order_aging_20260315.txt",
      },
    ]);
  });

  // case: SWHJ9-C-0565@v1
  test("[SWHJ9-C-0565] catalog check COMPSTAT=4 sends the urgent mail to ps-catalog", async ({
    request,
  }) => {
    const r = await endJob(request, "PS_CATALOG_CHECK", { compstat: 4 });
    expect(r.mails).toEqual([
      {
        urgency: "U",
        to: "ps-catalog@example.invalid",
        subject: "Petstore catalog integrity check failed",
        message: "See /var/petstore/log/catalog_check.log",
      },
    ]);
  });

  // case: SWHJ9-C-0566@v1
  test("[SWHJ9-C-0566] health check NOTOK mails ps-ops", async ({ request }) => {
    const r = await endJob(request, "PS_HEALTH_CHECK", { result: "NOTOK" });
    expect(r.mails).toEqual([
      {
        urgency: "R",
        to: OPS,
        subject: "Petstore web module down",
        message: "See /var/petstore/log/batch.log",
      },
    ]);
  });

  // case: SWHJ9-C-0602@v1
  test("[SWHJ9-C-0602] backup NOTOK sends the urgent mail to ps-ops", async ({ request }) => {
    const r = await endJob(request, "PS_DB_BACKUP", { result: "NOTOK" });
    expect(r.mails).toEqual([
      {
        urgency: "U",
        to: OPS,
        subject: "PS_DB_BACKUP failed",
        message: "Petstore DB backup failed, order extract is held",
      },
    ]);
  });

  // case: SWHJ9-C-0620@v1
  test("[SWHJ9-C-0620] extract NOTOK mails Finance", async ({ request }) => {
    const r = await endJob(request, "PS_ORDER_EXTRACT", { result: "NOTOK" });
    expect(r.mails).toEqual([
      {
        urgency: "R",
        to: "ps-finance@example.invalid",
        subject: "PS_ORDER_EXTRACT failed",
        message: "Order extract for Finance not produced",
      },
    ]);
  });

  // case: SWHJ9-C-0592@v1
  test("[SWHJ9-C-0592] backup starts at 0100 as a critical job, 2 reruns, 7 days kept, urgent mail on NOTOK", async ({
    request,
  }) => {
    const e = await evaluate(request, { at: "2026-03-17T01:00:00", conditions: [] });
    expect(e.started).toContain("PS_DB_BACKUP");
    expect(e.critical).toContain("PS_DB_BACKUP");
    expect(e.maxReruns["PS_DB_BACKUP"]).toBe(2);
    expect(e.keepDays["PS_DB_BACKUP"]).toBe(7);
    const end = await endJob(request, "PS_DB_BACKUP", { result: "NOTOK" });
    expect(end.mails[0].urgency).toBe("U");
  });

  // case: SWHJ9-C-0593@v1
  test("[SWHJ9-C-0593] extract waits for PS_DB_BACKUP-OK, then swaps conditions", async ({ request }) => {
    const first = await evaluate(request, { at: "2026-03-15T01:30:00", conditions: [] });
    expect(first.started).not.toContain("PS_ORDER_EXTRACT");
    const second = await evaluate(request, { at: "2026-03-15T01:30:00", conditions: ["PS_DB_BACKUP-OK"] });
    expect(second.started).toContain("PS_ORDER_EXTRACT");
    expect(second.conditionsRemoved).toContain("PS_DB_BACKUP-OK");
    expect(second.conditionsAdded).toContain("PS_ORDER_EXTRACT-OK");
  });



  // case: SWHJ9-C-0596@v1
  test("[SWHJ9-C-0596] purge does not run on Monday 0200 and runs on Sunday 0200", async ({ request }) => {
    const mon = await evaluate(request, { at: "2026-03-16T02:00:00", conditions: ["PS_ORDER_EXTRACT-OK"] });
    expect(mon.started).not.toContain("PS_ORDER_PURGE");
    const sun = await evaluate(request, { at: "2026-03-15T02:00:00", conditions: ["PS_ORDER_EXTRACT-OK"] });
    expect(sun.started).toContain("PS_ORDER_PURGE");
  });



  // case: SWHJ9-C-0614@v1
  test("[SWHJ9-C-0614] a failed backup holds the extract and everything that depends on it", async ({
    request,
  }) => {
    const e = await evaluate(request, {
      at: "2026-03-15T01:30:00",
      conditions: [],
      failed: ["PS_DB_BACKUP"],
    });
    expect(e.started).not.toContain("PS_ORDER_EXTRACT");
    const later = await evaluate(request, { at: "2026-03-15T02:00:00", conditions: [] });
    for (const j of ["PS_ORDER_AGING_REPORT", "PS_INVENTORY_REPORT", "PS_ORDER_PURGE", "PS_ORDER_EXTRACT"])
      expect(later.started).not.toContain(j);
  });
});

function minus10(at: string): string {
  const d = new Date(`${at}Z`);
  d.setUTCMinutes(d.getUTCMinutes() - 10);
  return d.toISOString().slice(0, 19);
}
