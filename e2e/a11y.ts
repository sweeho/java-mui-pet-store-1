import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";

/**
 * ACCESSIBILITY CHECK
 *
 * The automated WCAG 2.2 level AA check Vortex's baseline rule A11Y-001 asks
 * for: no serious or critical violation that axe-core can find on the page as
 * it is now. Call it in any e2e spec after the page reaches the state you want
 * checked (a dialog open, a form with its errors shown):
 *
 *   await expectNoSeriousA11yViolations(page);
 *
 * Automated rules decide only part of WCAG, so a pass is not a conformance claim.
 */
export const WCAG_22_AA_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

export async function expectNoSeriousA11yViolations(
  page: Page,
  options: { exclude?: string[] } = {},
): Promise<void> {
  let builder = new AxeBuilder({ page }).withTags(WCAG_22_AA_TAGS);
  for (const selector of options.exclude ?? []) builder = builder.exclude(selector);
  const { violations } = await builder.analyze();
  const serious = violations
    .filter((v) => v.impact === "serious" || v.impact === "critical")
    .map(
      (v) =>
        `${v.id} (${v.impact}): ${v.help} at ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`,
    );
  expect(serious, "serious or critical accessibility violations").toEqual([]);
}
