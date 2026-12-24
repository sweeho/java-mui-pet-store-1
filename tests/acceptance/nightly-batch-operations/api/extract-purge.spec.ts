import { expect, test } from "@playwright/test";
import { DAY, HOUR, MIDNIGHT_MS, NOW_MS, order, runJob } from "./harness";

test.describe("nightly-batch-operations: extract and purge", () => {
  // case: SWHJ9-C-0618@v1
  test("[SWHJ9-C-0618] extract of 3 order lines starts with data and ends with TRAILER,YYYYMMDD,3", async ({
    request,
  }) => {
    const y = MIDNIGHT_MS - DAY;
    const r = await runJob(request, "PS_ORDER_EXTRACT", {
      seed: { orders: [order("A", y + HOUR), order("B", y + 2 * HOUR), order("C", y + 3 * HOUR)] },
    });
    const lines = r.files["orders_20260314.csv"].trim().split("\n");
    expect(lines[0]).toContain("A");
    expect(lines[0]).not.toMatch(/po.?id/i);
    expect(lines.at(-1)).toBe("TRAILER,20260314,3");
  });

  // case: SWHJ9-C-0619@v1
  test("[SWHJ9-C-0619] 01:30 extract writes orders_YYYYMMDD.csv without header, with trailer, exit 0", async ({
    request,
  }) => {
    const y = MIDNIGHT_MS - DAY;
    const r = await runJob(request, "PS_ORDER_EXTRACT", {
      seed: { orders: [order("A", y + HOUR), order("B", y + 2 * HOUR)] },
    });
    const lines = r.files["orders_20260314.csv"].trim().split("\n");
    expect(lines).toHaveLength(3);
    expect(lines[0]).toContain("A");
    expect(lines.at(-1)).toBe("TRAILER,20260314,2");
    expect(r.exitCode).toBe(0);
  });

  // case: SWHJ9-C-0625@v1
  test("[SWHJ9-C-0625] extract file uses comma, double quote and UTF-8, named orders_YYYYMMDD.csv", async ({
    request,
  }) => {
    const y = MIDNIGHT_MS - DAY;
    const r = await runJob(request, "PS_ORDER_EXTRACT", {
      seed: { orders: [order("A,1", y + HOUR, { locale: "ja_JP" }), order("Zoë", y + 2 * HOUR)] },
    });
    expect(r.files).toHaveProperty(["orders_20260314.csv"]);
    const body = r.files["orders_20260314.csv"];
    expect(body.split("\n")[0]).toMatch(/^"A,1",/);
    expect(body).toContain("Zoë");
  });

  // case: SWHJ9-C-0615@v1
  test("[SWHJ9-C-0615] Sunday purge deletes the old COMPLETED order and its dependent rows", async ({
    request,
  }) => {
    const r = await runJob(request, "PS_ORDER_PURGE", {
      now: "2026-03-15T02:00:00",
      seed: { orders: [order("OLD", NOW_MS - 200 * DAY, { contactInfoId: "CI1" })] },
    });
    expect(r.deleted["orders"]).toContain("OLD");
    expect(Object.keys(r.deleted).length).toBeGreaterThan(1);
    expect(r.files["order_purge.log"]).toBeTruthy();
    expect(r.log.join("\n")).toMatch(/end OK/);
    expect(r.exitCode).toBe(0);
  });

  // case: SWHJ9-C-0616@v1
  test("[SWHJ9-C-0616] a shared address row is deleted with the selected order", async ({ request }) => {
    const r = await runJob(request, "PS_ORDER_PURGE", {
      seed: {
        orders: [
          order("OLD", NOW_MS - 200 * DAY, { contactInfoId: "CI-S" }),
          order("KEEP", NOW_MS - 10 * DAY, { contactInfoId: "CI-S" }),
        ],
        sharedAddress: "ADDR-1",
      },
    });
    expect(r.deleted["address"]).toContain("ADDR-1");
    expect(r.deleted["orders"]).toEqual(["OLD"]);
  });

  // case: SWHJ9-C-0622@v1
  test("[SWHJ9-C-0622] purge deletes only the old COMPLETED and DENIED orders", async ({ request }) => {
    const r = await runJob(request, "PS_ORDER_PURGE", {
      seed: {
        orders: [
          order("C200", NOW_MS - 200 * DAY, { status: "COMPLETED" }),
          order("D200", NOW_MS - 200 * DAY, { status: "DENIED" }),
          order("P200", NOW_MS - 200 * DAY, { status: "PENDING" }),
          order("C10", NOW_MS - 10 * DAY, { status: "COMPLETED" }),
        ],
      },
    });
    expect([...(r.deleted["orders"] as string[])].sort()).toEqual(["C200", "D200"]);
  });

  // case: SWHJ9-C-0623@v1
  test("[SWHJ9-C-0623] an old COMPLETED order without contact_info is not purged", async ({ request }) => {
    const r = await runJob(request, "PS_ORDER_PURGE", {
      seed: {
        orders: [
          order("NOCI", NOW_MS - 200 * DAY, { hasContactInfo: false }),
          order("WITHCI", NOW_MS - 200 * DAY),
        ],
      },
    });
    expect(r.deleted["orders"]).toEqual(["WITHCI"]);
  });

  // case: SWHJ9-C-0624@v1
  test("[SWHJ9-C-0624] a delete failing midway commits nothing", async ({ request }) => {
    const r = await runJob(request, "PS_ORDER_PURGE", {
      seed: {
        orders: [
          order("A", NOW_MS - 200 * DAY),
          order("B", NOW_MS - 201 * DAY),
          order("C", NOW_MS - 202 * DAY),
        ],
      },
      inject: { fail: "purge", failAfterDeletes: 2 },
    });
    expect(r.committed).toBe(false);
    expect(r.exitCode).toBe(8);
    expect(r.deleted["orders"] ?? []).toEqual([]);
  });
});
