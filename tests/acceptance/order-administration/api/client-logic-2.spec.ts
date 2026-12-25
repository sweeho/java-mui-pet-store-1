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













  // case: SWHJ9-C-0537@v1
  test("[SWHJ9-C-0537] PieChart.indent is read as an integer", async ({ request }) => {
    expect(Number.isInteger(await U(request, "settings/int", { key: "PieChart.indent" }))).toBe(true);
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




















  // case: SWHJ9-C-0538@v1
  test("[SWHJ9-C-0538] a chart renders only for a 2D graphics context", async ({ request }) => {
    expect((await U(request, "chart/render", { graphics: "2d" })).rendered).toBe(true);
    expect((await U(request, "chart/render", { graphics: "plain" })).rendered).toBe(false);
  });

  // case: SWHJ9-C-0539@v1
  test("[SWHJ9-C-0539] constructing the bar chart panel keeps the model then builds the UI", async ({
    request,
  }) => {
    expect((await U(request, "barpanel/construct", { model: "bm" })).steps).toEqual([
      "keep-model",
      "build-ui",
    ]);
  });

  // case: SWHJ9-C-0540@v1
  test("[SWHJ9-C-0540] constructing the approve panel keeps the table model then builds the UI", async ({
    request,
  }) => {
    expect((await U(request, "approvepanel/construct", { model: "tm" })).steps).toEqual([
      "keep-model",
      "build-ui",
    ]);
  });
});
