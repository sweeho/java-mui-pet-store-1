import { expect, test } from "@playwright/test";
import { op } from "./harness";

const U = async (
  request: Parameters<typeof op>[0],
  name: string,
  args: Record<string, unknown> = {},
) => (await op(request, name, args)).result;

test.describe("order-administration: about dialog", () => {







});

test.describe("order-administration: chart panels and chart models", () => {

  // case: SWHJ9-C-0308@v1
  test("[SWHJ9-C-0308] the chart panel defaults to 1/1/2001 and 12/31/2002", async ({
    request,
  }) => {
    expect(await U(request, "chartpanel/create", {})).toMatchObject({
      start: "1/1/2001",
      end: "12/31/2002",
    });
  });





















  // case: SWHJ9-C-0382@v1
  test("[SWHJ9-C-0382] the chart palette has the five specified colours", async ({ request }) => {
    expect(await U(request, "chart/palette", {})).toEqual([
      [170, 170, 178],
      [170, 139, 232],
      [229, 223, 129],
      [136, 184, 224],
      [142, 232, 158],
    ]);
  });






















});
