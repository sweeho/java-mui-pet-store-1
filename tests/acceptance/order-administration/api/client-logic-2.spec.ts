import { expect, test } from "@playwright/test";
import { op } from "./harness";

const U = async (
  request: Parameters<typeof op>[0],
  name: string,
  args: Record<string, unknown> = {},
) => (await op(request, name, args)).result;

test.describe("order-administration: about dialog", () => {
  // case: SWHJ9-C-0305@v1
  test("[SWHJ9-C-0305] painting with an empty or null names array does no validation and fails", async ({
    request,
  }) => {
    for (const names of [[], null]) {
      const r = await op(request, "about/paint", { names });
      expect(r.error).toBeTruthy();
      expect(r.result?.validated ?? false).toBe(false);
    }
  });

  // case: SWHJ9-C-0306@v1
  test("[SWHJ9-C-0306] the icon index increments while fading or while it is at most the icon count", async ({
    request,
  }) => {
    expect(
      await U(request, "about/tick", { fading: true, iconIndex: 9, iconCount: 3 }),
    ).toMatchObject({ iconIndex: 10 });
    expect(
      await U(request, "about/tick", { fading: false, iconIndex: 3, iconCount: 3 }),
    ).toMatchObject({ iconIndex: 4 });
    expect(
      await U(request, "about/tick", { fading: false, iconIndex: 4, iconCount: 3 }),
    ).toMatchObject({ iconIndex: 4 });
  });

  // case: SWHJ9-C-0372@v1
  test("[SWHJ9-C-0372] the animation timer starts when the dialog is shown and stops when hidden", async ({
    request,
  }) => {
    expect(await U(request, "about/set-visible", { visible: true })).toMatchObject({
      timerRunning: true,
      visible: true,
    });
    expect(await U(request, "about/set-visible", { visible: false })).toMatchObject({
      timerRunning: false,
      visible: false,
    });
  });

  // case: SWHJ9-C-0373@v1
  test("[SWHJ9-C-0373] the background is a gradient from white to RGB 120,120,255", async ({
    request,
  }) => {
    expect(await U(request, "about/background", {})).toEqual({
      from: [255, 255, 255],
      to: [120, 120, 255],
    });
  });

  // case: SWHJ9-C-0374@v1
  test("[SWHJ9-C-0374] names are drawn in bold Dialog at size 25", async ({ request }) => {
    expect(await U(request, "about/names-font", {})).toEqual({
      family: "Dialog",
      bold: true,
      size: 25,
    });
  });

  // case: SWHJ9-C-0375@v1
  test("[SWHJ9-C-0375] the animation ticks every 80 ms", async ({ request }) => {
    expect((await U(request, "about/timer", {})).delayMs).toBe(80);
  });

  // case: SWHJ9-C-0376@v1
  test("[SWHJ9-C-0376] the label is painted white at 0.6 opacity then antialiased text", async ({
    request,
  }) => {
    expect(await U(request, "about/label-paint", {})).toMatchObject({
      background: "white",
      opacity: 0.6,
      antialiased: true,
      order: ["background", "text"],
    });
  });

  // case: SWHJ9-C-0377@v1
  test("[SWHJ9-C-0377] the label is centred with its text as black Dialog HTML", async ({
    request,
  }) => {
    const r = await U(request, "about/label-build", { text: "x" });
    expect(r.alignment).toBe("CENTER");
    expect(r.html).toMatch(/^<html>.*Dialog.*black.*x.*<\/html>$/is);
  });
});

test.describe("order-administration: chart panels and chart models", () => {
  // case: SWHJ9-C-0307@v1
  test("[SWHJ9-C-0307] bar chart axes are black with a tic and centred label per key", async ({
    request,
  }) => {
    const r = await U(request, "barchart/draw-axes", { keys: ["A", "B", "C"], barWidth: 40 });
    expect(r.axisColor).toBe("black");
    expect(r.axes).toEqual(["y", "x"]);
    expect(r.tics).toHaveLength(3);
    expect(r.labels.map((l: { text: string }) => l.text)).toEqual(["A", "B", "C"]);
    expect(r.tics[1].x - r.tics[0].x).toBe(40);
    expect(
      r.labels.every((l: { centered: boolean; belowAxis: boolean }) => l.centered && l.belowAxis),
    ).toBe(true);
  });

  // case: SWHJ9-C-0308@v1
  test("[SWHJ9-C-0308] the chart panel defaults to 1/1/2001 and 12/31/2002", async ({
    request,
  }) => {
    expect(await U(request, "chartpanel/create", {})).toMatchObject({
      start: "1/1/2001",
      end: "12/31/2002",
    });
  });

  // case: SWHJ9-C-0309@v1
  test("[SWHJ9-C-0309] a chart model starts with the default dates and a null view mode", async ({
    request,
  }) => {
    expect(await U(request, "chartmodel/create", {})).toMatchObject({
      start: "1/1/2001",
      end: "12/31/2002",
      viewMode: null,
      constructorActions: [],
    });
  });

  // case: SWHJ9-C-0313@v1
  test("[SWHJ9-C-0313] the pie legend draws a coloured square and text per key", async ({
    request,
  }) => {
    const r = await U(request, "piechart/legend", {
      keys: ["a", "b", "c"],
      boxWH: 12,
      colors: ["c0", "c1"],
      descent: 3,
    });
    expect(r.boxes.map((b: { color: string }) => b.color)).toEqual(["c0", "c1", "c0"]);
    expect(r.boxes[0]).toMatchObject({ x: 10, w: 12, h: 12, textX: 24, textColor: "black" });
    expect(r.boxes[1].y - r.boxes[0].y).toBe(14);
  });

  // case: SWHJ9-C-0334@v1
  test("[SWHJ9-C-0334] a point-containment test with no arcs is false", async ({ request }) => {
    expect(await U(request, "piechart/contains", { arcs: [], x: 5, y: 5 })).toBe(false);
  });

  // case: SWHJ9-C-0355@v1
  test("[SWHJ9-C-0355] drawing slices with null keys draws nothing", async ({ request }) => {
    expect((await U(request, "piechart/draw-slices", { keys: null })).drawn).toBe(0);
  });

  // case: SWHJ9-C-0342@v1
  test("[SWHJ9-C-0342] the bar chart maximum is the largest orders count and ticks derive from it", async ({
    request,
  }) => {
    const r = await U(request, "barchart/determine-values", { orders: [3, 9, 6], numTics: 4 });
    expect(r.max).toBe(9);
    expect(r.ticInterval).toBe(3);
    expect(r.labels).toEqual(["0.0", "3.0", "6.0"]);
  });

  // case: SWHJ9-C-0343@v1
  test("[SWHJ9-C-0343] a bar hit-test with no bars is false", async ({ request }) => {
    expect(await U(request, "barchart/contains", { bars: [], x: 1, y: 1 })).toBe(false);
  });

  // case: SWHJ9-C-0515@v1
  test("[SWHJ9-C-0515] bar chart insets and bar width follow the label, spacing and tic length", async ({
    request,
  }) => {
    const r = await U(request, "barchart/determine-values", {
      orders: [0, 0],
      keys: ["A", "B"],
      panelWidth: 200,
      emptySpace: 3,
      ticLen: 3,
      fontHeight: 12,
      widestLabel: 20,
    });
    expect(r.leftInset).toBe(20 + 2 * 3 + 3);
    expect(r.topInset).toBe(12 + 2 * 3 + 3);
    expect(r.barWidth).toBe((200 - 2 * r.leftInset) / 2);
    expect(r.max).toBe(0);
    expect(r.ticInterval).toBe(0);
    expect(r.labels.every((l: string) => l === "0.0")).toBe(true);
  });

  // case: SWHJ9-C-0516@v1
  test("[SWHJ9-C-0516] totals with null keys return without recalculating", async ({ request }) => {
    const r = await U(request, "piechart/totals", {
      keys: null,
      previous: { orders: 4, revenue: 9 },
    });
    expect(r).toEqual({ recalculated: false, orders: 4, revenue: 9 });
  });

  // case: SWHJ9-C-0344@v1
  test("[SWHJ9-C-0344] the data source assigns its parent only after setup completes", async ({
    request,
  }) => {
    expect((await U(request, "datasource/construct", {})).steps).toEqual([
      "setup",
      "assign-parent",
    ]);
  });

  // case: SWHJ9-C-0350@v1
  test("[SWHJ9-C-0350] BarChart.numTics is read as an integer", async ({ request }) => {
    expect(Number.isInteger(await U(request, "settings/int", { key: "BarChart.numTics" }))).toBe(
      true,
    );
  });

  // case: SWHJ9-C-0476@v1
  test("[SWHJ9-C-0476] BarChart.ticLen is read as an integer", async ({ request }) => {
    expect(Number.isInteger(await U(request, "settings/int", { key: "BarChart.ticLen" }))).toBe(true);
  });

  // case: SWHJ9-C-0477@v1
  test("[SWHJ9-C-0477] BarChart.emptySpace is read as an integer", async ({ request }) => {
    expect(Number.isInteger(await U(request, "settings/int", { key: "BarChart.emptySpace" }))).toBe(true);
  });

  // case: SWHJ9-C-0537@v1
  test("[SWHJ9-C-0537] PieChart.indent is read as an integer", async ({ request }) => {
    expect(Number.isInteger(await U(request, "settings/int", { key: "PieChart.indent" }))).toBe(true);
  });

  // case: SWHJ9-C-0379@v1
  test("[SWHJ9-C-0379] the bar chart panel enables, disables and repaints on property events", async ({
    request,
  }) => {
    const fire = (event: string) => U(request, "barchart/property-event", { event });
    expect((await fire("DISABLE_ACTIONS")).submitEnabled).toBe(false);
    expect((await fire("ENABLE_ACTIONS")).submitEnabled).toBe(true);
    expect((await fire("BAR_CHART_DATA_CHANGED")).repainted).toBe(true);
  });

  // case: SWHJ9-C-0403@v1
  test("[SWHJ9-C-0403] the pie chart panel enables, disables and repaints on property events", async ({
    request,
  }) => {
    const fire = (event: string) => U(request, "piechart/property-event", { event });
    expect((await fire("DISABLE_ACTIONS")).submitEnabled).toBe(false);
    expect((await fire("ENABLE_ACTIONS")).submitEnabled).toBe(true);
    expect((await fire("PIE_CHART_DATA_CHANGED")).repainted).toBe(true);
  });

  // case: SWHJ9-C-0380@v1
  test("[SWHJ9-C-0380] the bar chart tooltip binds the shared tooltip to the chart", async ({
    request,
  }) => {
    expect(await U(request, "barchart/create-tooltip", {})).toMatchObject({
      shared: true,
      boundToChart: true,
      returned: true,
    });
  });

  // case: SWHJ9-C-0404@v1
  test("[SWHJ9-C-0404] the pie tooltip attaches the shared tooltip to the chart and returns it", async ({
    request,
  }) => {
    expect(await U(request, "piechart/create-tooltip", {})).toMatchObject({
      shared: true,
      componentIsChart: true,
      returned: true,
    });
  });

  // case: SWHJ9-C-0405@v1
  test("[SWHJ9-C-0405] pie tooltip text is set on both the internal tooltip and the component", async ({
    request,
  }) => {
    expect(await U(request, "piechart/set-tooltip-text", { text: "t" })).toEqual({
      internal: "t",
      component: "t",
    });
  });

  // case: SWHJ9-C-0381@v1
  test("[SWHJ9-C-0381] the bar tooltip is placed at mouse x and above the cursor", async ({
    request,
  }) => {
    expect(
      await U(request, "barchart/tooltip-location", { x: 50, y: 80, tooltipHeight: 20 }),
    ).toEqual({ x: 50, y: 60 });
  });

  // case: SWHJ9-C-0406@v1
  test("[SWHJ9-C-0406] the pie tooltip is placed at mouse x and above the cursor", async ({
    request,
  }) => {
    expect(
      await U(request, "piechart/tooltip-location", { x: 50, y: 80, tooltipHeight: 20 }),
    ).toEqual({ x: 50, y: 60 });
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

  // case: SWHJ9-C-0383@v1
  test("[SWHJ9-C-0383] a chart gets background RGB 196,194,195 and stores its model", async ({
    request,
  }) => {
    expect(await U(request, "chart/create", { model: "m" })).toMatchObject({
      background: [196, 194, 195],
      model: "m",
    });
  });

  // case: SWHJ9-C-0384@v1
  test("[SWHJ9-C-0384] listeners register for all properties or for the named property only", async ({
    request,
  }) => {
    const r = await U(request, "chart/listeners", {});
    expect(r.allListenerEvents).toEqual(["A", "B"]);
    expect(r.namedListenerEvents).toEqual(["A"]);
  });

  // case: SWHJ9-C-0378@v1
  test("[SWHJ9-C-0378] the chart panel formats dates as MM/dd/yyyy", async ({ request }) => {
    expect(await U(request, "chartpanel/format-date", { iso: "2002-03-05" })).toBe("03/05/2002");
  });

  // case: SWHJ9-C-0391@v1
  test("[SWHJ9-C-0391] start and end dates are returned as copies", async ({ request }) => {
    const r = await U(request, "chartmodel/dates-copy", {});
    expect(r.mutatedCopyChangedModel).toBe(false);
  });

  // case: SWHJ9-C-0392@v1
  test("[SWHJ9-C-0392] the refresh action stores its chart model", async ({ request }) => {
    expect(await U(request, "refreshaction/create", { model: "cm" })).toMatchObject({
      model: "cm",
    });
  });

  // case: SWHJ9-C-0393@v1
  test("[SWHJ9-C-0393] updating the pie model sets sales, resets keys and fires PIE_CHART_DATA_CHANGED", async ({
    request,
  }) => {
    expect(await U(request, "piemodel/update", { sales: [1] })).toMatchObject({
      sales: [1],
      keys: null,
      fired: "PIE_CHART_DATA_CHANGED",
    });
  });

  // case: SWHJ9-C-0394@v1
  test("[SWHJ9-C-0394] updating the bar model sets sales, resets keys and fires BAR_CHART_DATA_CHANGED", async ({
    request,
  }) => {
    expect(await U(request, "barmodel/update", { sales: [1] })).toMatchObject({
      sales: [1],
      keys: null,
      fired: "BAR_CHART_DATA_CHANGED",
    });
  });

  // case: SWHJ9-C-0507@v1
  test("[SWHJ9-C-0507] a null view mode uses the top level view", async ({ request }) => {
    expect(await U(request, "chartmodel/view", { viewMode: null })).toEqual({ level: "top" });
  });

  // case: SWHJ9-C-0420@v1
  test("[SWHJ9-C-0420] a bar chart is built on its bar chart model via the base chart", async ({
    request,
  }) => {
    expect(await U(request, "barchart/create", { model: "bm" })).toMatchObject({
      model: "bm",
      baseChartCalled: true,
    });
  });

  // case: SWHJ9-C-0437@v1
  test("[SWHJ9-C-0437] a pie chart is created from a model by passing it to the base chart", async ({
    request,
  }) => {
    expect(await U(request, "piechart/create", { model: "pm" })).toMatchObject({
      model: "pm",
      baseChartCalled: true,
    });
  });

  // case: SWHJ9-C-0423@v1
  test("[SWHJ9-C-0423] chart keys are null for null sales, otherwise built once and cached", async ({
    request,
  }) => {
    expect((await U(request, "chartmodel/keys", { sales: null })).keys).toBeNull();
    expect(
      await U(request, "chartmodel/keys", {
        sales: [{ category: "A" }, { category: "B" }],
        calls: 2,
      }),
    ).toMatchObject({ keys: ["A", "B"], builds: 1 });
  });

  // case: SWHJ9-C-0424@v1
  test("[SWHJ9-C-0424] orders for a category is 0 when none match, otherwise the last matching entry's", async ({
    request,
  }) => {
    const sales = [
      { category: "A", orders: 1 },
      { category: "A", orders: 7 },
    ];
    expect(await U(request, "chartmodel/orders-for", { sales, category: "A" })).toBe(7);
    expect(await U(request, "chartmodel/orders-for", { sales, category: "Z" })).toBe(0);
    expect(await U(request, "chartmodel/orders-for", { sales: null, category: "A" })).toBe(0);
  });

  // case: SWHJ9-C-0425@v1
  test("[SWHJ9-C-0425] revenue for a category is 0 when none match, otherwise the last matching entry's", async ({
    request,
  }) => {
    const sales = [
      { category: "A", revenue: 1 },
      { category: "A", revenue: 7.5 },
    ];
    expect(await U(request, "chartmodel/revenue-for", { sales, category: "A" })).toBe(7.5);
    expect(await U(request, "chartmodel/revenue-for", { sales, category: "Z" })).toBe(0);
    expect(await U(request, "chartmodel/revenue-for", { sales: null, category: "A" })).toBe(0);
  });

  // case: SWHJ9-C-0324@v1
  test("[SWHJ9-C-0324] a refresh-chart response is stored only for pie or bar models", async ({
    request,
  }) => {
    expect(
      await U(request, "chartmodel/refresh-response", { model: "pie", sales: [1] }),
    ).toMatchObject({ stored: true, status: null, fired: "ENABLE_ACTIONS" });
    expect(
      (await U(request, "chartmodel/refresh-response", { model: "bar", sales: [1] })).stored,
    ).toBe(true);
    expect(
      (await U(request, "chartmodel/refresh-response", { model: "other", sales: [1] })).stored,
    ).toBe(false);
  });

  // case: SWHJ9-C-0484@v1
  test("[SWHJ9-C-0484] setting chart dates stores them then refreshes the chart data from the server", async ({
    request,
  }) => {
    expect(
      (await U(request, "chartmodel/set-dates", { start: "01/01/2002", end: "02/02/2002" })).steps,
    ).toEqual(["store", "fetch"]);
  });

  // case: SWHJ9-C-0487@v1
  test("[SWHJ9-C-0487] the pie model fetches with the pie chart server data", async ({
    request,
  }) => {
    expect((await U(request, "piemodel/fetch", {})).source).toBe("pie");
  });

  // case: SWHJ9-C-0488@v1
  test("[SWHJ9-C-0488] the bar model fetches with the bar chart server data", async ({
    request,
  }) => {
    expect((await U(request, "barmodel/fetch", {})).source).toBe("bar");
  });

  // case: SWHJ9-C-0492@v1
  test("[SWHJ9-C-0492] a chart refresh requests the chart data from the server", async ({
    request,
  }) => {
    expect((await U(request, "chartpanel/refresh", {})).requested).toBe(true);
  });

  // case: SWHJ9-C-0496@v1
  test("[SWHJ9-C-0496] constructing the pie panel creates a 2-digit decimal format, keeps the model and builds the UI", async ({
    request,
  }) => {
    expect(await U(request, "piepanel/construct", { model: "pm" })).toMatchObject({
      maxFractionDigits: 2,
      model: "pm",
      uiBuilt: true,
    });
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
