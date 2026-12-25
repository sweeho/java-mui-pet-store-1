import { expect, test } from "@playwright/test";
import { failure, res, run, tld } from "./harness";

// Written from the approved cases of catalog-browsing (framework tags, banner helper, locale and
// number helpers); each test cites its case above it. Operations (POST /api/catalog/ops/{name}):
//   tag.cache { scope, body, duration, cached?, repeat? } -> { printed, stored, evaluations }
//   tag.checked { body, parent? } -> { checked }; tag.checkbox { name, value, checked }; tag.select
//   { options: [{ value, text }], selected, editable, name, size } -> { html }; tag.select.options;
//   tag.link { options, selected, name, size, editable } -> { state } after the end tag
//   tag.insert.start / .lookup / .sequence / .end, Banner.new / Banner.setCategory / Banner.forCategory,
//   entityCatalog.load, locale.parse / locale.parseTrace / locale.fromString, text.encode,
//   keywords.split, format.number / format.currency (locale in en_US), jvm.defaultLocale.
// A locale is { language, country } or null.

const stderr = (b: { stderr?: string[] }) => (b.stderr ?? []).join("\n");

test.describe("catalog-browsing: cache tag", () => {
});

test.describe("catalog-browsing: banner helper", () => {



});

test.describe("catalog-browsing: locale, number and text helpers", () => {





  // case: SWHJ9-C-1403@v1
  test("[SWHJ9-C-1403] a currency amount shows exactly the requested number of fraction digits", async ({ request }) => {
    expect(await res(request, "format.currency", { value: 10, precision: 2, locale: "en_US" })).toMatch(/^\$10\.00$/);
    expect(await res(request, "format.currency", { value: 10, precision: 0, locale: "en_US" })).toMatch(/^\$10$/);
  });






});

test.describe("catalog-browsing: tags", () => {









});
