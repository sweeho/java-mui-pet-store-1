import { expect, test } from "@playwright/test";
import { runJob, support } from "./harness";

test.describe("nightly-batch-operations: directories, log format, SQL errors, host", () => {
  // case: SWHJ9-C-4029@v1
  test("[SWHJ9-C-4029] with nothing configured the four default directories are used", async ({ request }) => {
    const r = await support(request, "directories", { env: {} });
    expect(r.result).toMatchObject({
      log: "/var/petstore/log",
      backup: "/var/petstore/backup",
      extract: "/var/petstore/extract",
      tmp: "/var/petstore/tmp",
    });
  });

  // case: SWHJ9-C-4030@v1
  test("[SWHJ9-C-4030] a configured log directory is used and the other directories keep their defaults", async ({
    request,
  }) => {
    const r = await support(request, "directories", { env: { PS_LOG_DIR: "/custom/log" } });
    expect(r.result).toMatchObject({
      log: "/custom/log",
      backup: "/var/petstore/backup",
      extract: "/var/petstore/extract",
      tmp: "/var/petstore/tmp",
    });
    const job = await runJob(request, "PS_DB_BACKUP", { env: { PS_LOG_DIR: "/custom/log" } });
    expect(job.paths.some((p) => p.startsWith("/custom/log/"))).toBe(true);
  });

  // case: SWHJ9-C-4031@v1
  test("[SWHJ9-C-4031] a job message is one dated line on standard output and at the end of batch.log", async ({
    request,
  }) => {
    const r = await runJob(request, "PS_DB_BACKUP", { now: "2026-12-25T01:00:05" });
    const re = /^2026-12-25 01:00:05 \[PS_DB_BACKUP\] \S/;
    expect(r.stdout.some((l) => re.test(l))).toBe(true);
    const lines = r.files["batch.log"].trimEnd().split("\n");
    expect(re.test(lines.at(-1) ?? "") || lines.some((l) => re.test(l))).toBe(true);
    expect(lines.at(-1)).toBe(r.stdout.filter((l) => re.test(l)).at(-1));
  });

  // case: SWHJ9-C-4032@v1
  test("[SWHJ9-C-4032] earlier batch.log lines remain and the new line follows them", async ({ request }) => {
    const earlier = "2026-12-24 01:00:05 [PS_DB_BACKUP] earlier run\n";
    const r = await runJob(request, "PS_DB_BACKUP", {
      now: "2026-12-25T01:00:05",
      seed: { files: { "batch.log": earlier } },
    });
    const log = r.files["batch.log"];
    expect(log.startsWith(earlier)).toBe(true);
    expect(log.length).toBeGreaterThan(earlier.length);
    expect(log.slice(earlier.length)).toContain("2026-12-25 01:00:05 [PS_DB_BACKUP]");
  });

  // case: SWHJ9-C-4033@v1
  test("[SWHJ9-C-4033] a script printing a line beginning ERROR is shown and reported failed", async ({ request }) => {
    const r = await support(request, "run-sql-script", { output: ["ERROR: relation does not exist"] });
    expect(r.ok).toBe(false);
    expect(r.stdout.join("\n")).toContain("ERROR: relation does not exist");
  });

  // case: SWHJ9-C-4034@v1
  test("[SWHJ9-C-4034] a script printing no ERROR line is reported successful", async ({ request }) => {
    const r = await support(request, "run-sql-script", { output: ["1 row inserted", "done"] });
    expect(r.ok).toBe(true);
  });

  // case: SWHJ9-C-4094@v1
  test("[SWHJ9-C-4094] an unchanged host setting gives psl-app01 for the four applications", async ({ request }) => {
    const r = await runJob(request, "PS_HEALTH_CHECK", {
      inject: { moduleStatus: { store: 200, opc: 200, supplier: 200, admin: 200 } },
    });
    expect(r.requests.length).toBeGreaterThanOrEqual(4);
    for (const u of r.requests) expect(u).toContain("psl-app01");
  });

  // case: SWHJ9-C-4095@v1
  test("[SWHJ9-C-4095] a changed host setting is used by the job and the application configuration, not psl-app01", async ({
    request,
  }) => {
    const env = { PS_APP_HOST: "other-host" };
    const job = await runJob(request, "PS_HEALTH_CHECK", {
      env,
      inject: { moduleStatus: { store: 200, opc: 200, supplier: 200, admin: 200 } },
    });
    expect(job.requests.length).toBeGreaterThanOrEqual(4);
    for (const u of job.requests) {
      expect(u).toContain("other-host");
      expect(u).not.toContain("psl-app01");
    }
    const cfg = await support(request, "application-config", { env });
    const text = JSON.stringify(cfg.result);
    expect(text).toContain("other-host");
    expect(text).not.toContain("psl-app01");
  });
});
