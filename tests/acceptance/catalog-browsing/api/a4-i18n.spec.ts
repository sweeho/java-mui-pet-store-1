import { expect, test } from "@playwright/test";
import { run } from "./harness";
import { BUNDLES, n, ok, refused, time0, yen } from "./a4-helpers";

// Written from the approved cases SWHJ9-C-3198..3286 (locale, time zone, bundle, message, number and
// date actions of a page, and the change-locale event). Operation shape: see a4-helpers.ts
// (page.render). event.changeLocale { locale } -> { result: null } with no response of its own;
// session.locale -> the user's current locale.

const setv = (name: string, value: unknown, scope?: string) => n("set", { var: name, value, ...(scope ? { scope } : {}) });
const msg = (key: string, extra: Record<string, unknown> = {}, body: Parameters<typeof n>[2] = []) => n("message", { key, ...extra }, body);
const price = n("formatNumber", { value: 12.5, type: "currency" });

test.describe("catalog-browsing: locale and time zone actions", () => {
  // case: SWHJ9-C-3198@v1
  test("[SWHJ9-C-3198] a stored ja_JP locale formats a later amount for ja_JP", async ({ request }) => {
    const r = await ok(request, [n("setLocale", { value: "ja_JP" }), price]);
    expect(r.output).toMatch(yen);
  });

  // case: SWHJ9-C-3199@v1
  test("[SWHJ9-C-3199] setLocale with a value stores the locale for later formatting", async ({ request }) => {
    const r = await ok(request, [n("setLocale", { value: "ja_JP" }), price]);
    expect(r.output).toMatch(yen);
  });

  // case: SWHJ9-C-3200@v1
  test("[SWHJ9-C-3200] a locale value computed at render is stored", async ({ request }) => {
    const r = await ok(request, [setv("loc", "ja_JP"), n("setLocale", { value: "${loc}" }), price]);
    expect(r.output).toMatch(yen);
  });

  // case: SWHJ9-C-3201@v1
  test("[SWHJ9-C-3201] setLocale without a value is refused", async ({ request }) => {
    await refused(request, [n("setLocale", {})]);
  });

  // case: SWHJ9-C-3202@v1
  test("[SWHJ9-C-3202] a locale with language and country and no variant renders and is stored", async ({ request }) => {
    const r = await ok(request, [n("setLocale", { value: "ja_JP" }), price]);
    expect(r.output).toMatch(yen);
  });

  // case: SWHJ9-C-3203@v1
  test("[SWHJ9-C-3203] the stored locale carries a variant computed at render", async ({ request }) => {
    const r = await ok(request, [setv("v", "POSIX"), n("setLocale", { value: "ja_JP", variant: "${v}" })]);
    expect(r.locale).toContain("POSIX");
  });

  // case: SWHJ9-C-3204@v1
  test("[SWHJ9-C-3204] storing a locale without scope is not refused", async ({ request }) => {
    await ok(request, [n("setLocale", { value: "ja_JP" })]);
  });

  // case: SWHJ9-C-3205@v1
  test("[SWHJ9-C-3205] a date formatted inside a timeZone body is shown in that zone", async ({ request }) => {
    const r = await ok(request, [n("timeZone", { value: "Asia/Tokyo" }, [time0()])]);
    expect(r.output).toContain("09:00");
  });

  // case: SWHJ9-C-3206@v1
  test("[SWHJ9-C-3206] a date formatted after the timeZone body is not in the body's zone", async ({ request }) => {
    const r = await ok(request, [n("timeZone", { value: "Asia/Tokyo" }, []), time0({ pattern: "HH:mm" })], {});
    expect(r.output).not.toContain("09:00");
  });

  // case: SWHJ9-C-3207@v1
  test("[SWHJ9-C-3207] timeZone without value is refused", async ({ request }) => {
    await refused(request, [n("timeZone", {}, [time0()])]);
  });

  // case: SWHJ9-C-3208@v1
  test("[SWHJ9-C-3208] a timeZone value computed at render is applied", async ({ request }) => {
    const r = await ok(request, [setv("tz", "Asia/Tokyo"), n("timeZone", { value: "${tz}" }, [time0()])]);
    expect(r.output).toContain("09:00");
  });

  // case: SWHJ9-C-3209@v1
  test("[SWHJ9-C-3209] setTimeZone then formatting shows the date in the stored zone", async ({ request }) => {
    const r = await ok(request, [n("setTimeZone", { value: "Asia/Tokyo" }), time0()]);
    expect(r.output).toContain("09:00");
  });

  // case: SWHJ9-C-3210@v1
  test("[SWHJ9-C-3210] setTimeZone with body content is refused", async ({ request }) => {
    await refused(request, [n("setTimeZone", { value: "Asia/Tokyo" }, ["content"])]);
  });

  // case: SWHJ9-C-3211@v1
  test("[SWHJ9-C-3211] setTimeZone without value is refused", async ({ request }) => {
    await refused(request, [n("setTimeZone", {})]);
  });

  // case: SWHJ9-C-3212@v1
  test("[SWHJ9-C-3212] a setTimeZone value computed at render is stored", async ({ request }) => {
    const r = await ok(request, [setv("tz", "Asia/Tokyo"), n("setTimeZone", { value: "${tz}" }), time0()]);
    expect(r.output).toContain("09:00");
  });

  // case: SWHJ9-C-3213@v1
  test("[SWHJ9-C-3213] storing a time zone without variable name is not refused", async ({ request }) => {
    await ok(request, [n("setTimeZone", { value: "Asia/Tokyo", scope: "request" })]);
  });

  // case: SWHJ9-C-3214@v1
  test("[SWHJ9-C-3214] storing a time zone without scope is not refused", async ({ request }) => {
    await ok(request, [n("setTimeZone", { value: "Asia/Tokyo", var: "z" })]);
  });
});

test.describe("catalog-browsing: bundle and message actions", () => {
  // case: SWHJ9-C-3215@v1
  test("[SWHJ9-C-3215] a message inside a bundle body shows the bundle's text", async ({ request }) => {
    const r = await ok(request, [n("bundle", { basename: "app" }, [msg("greeting")])], { bundles: BUNDLES });
    expect(r.output).toContain("Hello");
  });

  // case: SWHJ9-C-3216@v1
  test("[SWHJ9-C-3216] a message after the bundle body does not use that bundle", async ({ request }) => {
    const r = await ok(request, [n("bundle", { basename: "app" }, []), msg("greeting")], { bundles: BUNDLES });
    expect(r.output).not.toContain("Hello");
  });

  // case: SWHJ9-C-3217@v1
  test("[SWHJ9-C-3217] bundle without basename is refused", async ({ request }) => {
    await refused(request, [n("bundle", {}, [msg("greeting")])], { bundles: BUNDLES });
  });

  // case: SWHJ9-C-3218@v1
  test("[SWHJ9-C-3218] a bundle basename computed at render loads that bundle", async ({ request }) => {
    const r = await ok(request, [setv("b", "app"), n("bundle", { basename: "${b}" }, [msg("greeting")])], { bundles: BUNDLES });
    expect(r.output).toContain("Hello");
  });

  // case: SWHJ9-C-3219@v1
  test("[SWHJ9-C-3219] bundle with basename and no prefix renders", async ({ request }) => {
    const r = await ok(request, [n("bundle", { basename: "app" }, [msg("greeting")])], { bundles: BUNDLES });
    expect(r.output).toContain("Hello");
  });

  // case: SWHJ9-C-3220@v1
  test("[SWHJ9-C-3220] a bundle prefix computed at render is accepted", async ({ request }) => {
    const r = await ok(request, [setv("p", "x"), n("bundle", { basename: "app", prefix: "${p}" }, ["BODY"])], { bundles: BUNDLES });
    expect(r.output).toContain("BODY");
  });

  // case: SWHJ9-C-3221@v1
  test("[SWHJ9-C-3221] a message naming the variable of a loaded bundle takes its text from it", async ({ request }) => {
    const r = await ok(request, [n("setBundle", { basename: "app", var: "bb" }), msg("greeting", { bundle: "${bb}" })], { bundles: BUNDLES });
    expect(r.output).toContain("Hello");
  });

  // case: SWHJ9-C-3222@v1
  test("[SWHJ9-C-3222] a message naming no bundle uses the page's default bundle", async ({ request }) => {
    const r = await ok(request, [n("setBundle", { basename: "app" }), msg("greeting")], { bundles: BUNDLES });
    expect(r.output).toContain("Hello");
  });

  // case: SWHJ9-C-3223@v1
  test("[SWHJ9-C-3223] setBundle with body content is refused", async ({ request }) => {
    await refused(request, [n("setBundle", { basename: "app" }, ["content"])], { bundles: BUNDLES });
  });

  // case: SWHJ9-C-3224@v1
  test("[SWHJ9-C-3224] setBundle without basename is refused", async ({ request }) => {
    await refused(request, [n("setBundle", {})], { bundles: BUNDLES });
  });

  // case: SWHJ9-C-3225@v1
  test("[SWHJ9-C-3225] a setBundle basename computed at render loads that bundle", async ({ request }) => {
    const r = await ok(request, [setv("b", "app"), n("setBundle", { basename: "${b}" }), msg("greeting")], { bundles: BUNDLES });
    expect(r.output).toContain("Hello");
  });

  // case: SWHJ9-C-3226@v1
  test("[SWHJ9-C-3226] loading a bundle without variable name is not refused", async ({ request }) => {
    await ok(request, [n("setBundle", { basename: "app", scope: "request" })], { bundles: BUNDLES });
  });

  // case: SWHJ9-C-3227@v1
  test("[SWHJ9-C-3227] loading a bundle without scope is not refused", async ({ request }) => {
    await ok(request, [n("setBundle", { basename: "app", var: "bb" })], { bundles: BUNDLES });
  });

  // case: SWHJ9-C-3228@v1
  test("[SWHJ9-C-3228] message with a key shows the localized text", async ({ request }) => {
    const r = await ok(request, [n("setBundle", { basename: "app" }), msg("greeting")], { bundles: BUNDLES });
    expect(r.output).toContain("Hello");
  });

  // case: SWHJ9-C-3229@v1
  test("[SWHJ9-C-3229] an argument replaces the parameter of the text", async ({ request }) => {
    const r = await ok(request, [n("setBundle", { basename: "app" }), msg("hi", {}, [n("param", { value: "Bob" })])], { bundles: BUNDLES });
    expect(r.output).toContain("Hi Bob");
  });

  // case: SWHJ9-C-3230@v1
  test("[SWHJ9-C-3230] message without key is accepted", async ({ request }) => {
    await ok(request, [n("setBundle", { basename: "app" }), n("message", {})], { bundles: BUNDLES });
  });

  // case: SWHJ9-C-3231@v1
  test("[SWHJ9-C-3231] a message key computed at render shows that key's text", async ({ request }) => {
    const r = await ok(request, [n("setBundle", { basename: "app" }), setv("k", "greeting"), msg("${k}")], { bundles: BUNDLES });
    expect(r.output).toContain("Hello");
  });

  // case: SWHJ9-C-3232@v1
  test("[SWHJ9-C-3232] message without bundle is accepted", async ({ request }) => {
    await ok(request, [msg("greeting")], { bundles: BUNDLES });
  });

  // case: SWHJ9-C-3233@v1
  test("[SWHJ9-C-3233] a message bundle computed at render supplies the text", async ({ request }) => {
    const r = await ok(request, [n("setBundle", { basename: "app", var: "bb" }), setv("pick", "x"), msg("greeting", { bundle: "${bb}" })], { bundles: BUNDLES });
    expect(r.output).toContain("Hello");
  });

  // case: SWHJ9-C-3234@v1
  test("[SWHJ9-C-3234] a message kept under a variable name is available under it", async ({ request }) => {
    const r = await ok(request, [n("setBundle", { basename: "app" }), msg("greeting", { var: "m", scope: "request" })], { bundles: BUNDLES });
    expect(r.vars.request.m).toBe("Hello");
  });

  // case: SWHJ9-C-3235@v1
  test("[SWHJ9-C-3235] message without variable name renders", async ({ request }) => {
    const r = await ok(request, [n("setBundle", { basename: "app" }), msg("greeting")], { bundles: BUNDLES });
    expect(r.output).toContain("Hello");
  });

  // case: SWHJ9-C-3236@v1
  test("[SWHJ9-C-3236] a message variable is kept in the named scope", async ({ request }) => {
    const r = await ok(request, [n("setBundle", { basename: "app" }), msg("greeting", { var: "m", scope: "session" })], { bundles: BUNDLES });
    expect(r.vars.session.m).toBe("Hello");
  });

  // case: SWHJ9-C-3237@v1
  test("[SWHJ9-C-3237] a message variable without scope renders", async ({ request }) => {
    await ok(request, [n("setBundle", { basename: "app" }), msg("greeting", { var: "m" })], { bundles: BUNDLES });
  });

  // case: SWHJ9-C-3238@v1
  test("[SWHJ9-C-3238] the argument of param appears in place of the parameter", async ({ request }) => {
    const r = await ok(request, [n("setBundle", { basename: "app" }), msg("hi", {}, [n("param", { value: "Ann" })])], { bundles: BUNDLES });
    expect(r.output).toContain("Hi Ann");
  });

  // case: SWHJ9-C-3239@v1
  test("[SWHJ9-C-3239] param without value is accepted", async ({ request }) => {
    await ok(request, [n("setBundle", { basename: "app" }), msg("hi", {}, [n("param", {})])], { bundles: BUNDLES });
  });

  // case: SWHJ9-C-3240@v1
  test("[SWHJ9-C-3240] a param value computed at render is used as the argument", async ({ request }) => {
    const r = await ok(request, [n("setBundle", { basename: "app" }), setv("who", "Cy"), msg("hi", {}, [n("param", { value: "${who}" })])], { bundles: BUNDLES });
    expect(r.output).toContain("Hi Cy");
  });
});

test.describe("catalog-browsing: number and date actions", () => {
  // case: SWHJ9-C-3241@v1
  test("[SWHJ9-C-3241] 12.5 as currency in en_US is shown with the currency symbol", async ({ request }) => {
    const r = await ok(request, [n("setLocale", { value: "en_US" }), price]);
    expect(r.output).toMatch(/\$\s?12\.5/);
  });

  // case: SWHJ9-C-3242@v1
  test("[SWHJ9-C-3242] 0.25 as percentage is shown as 25%", async ({ request }) => {
    const r = await ok(request, [n("formatNumber", { value: 0.25, type: "percent" })]);
    expect(r.output).toContain("25%");
  });

  // case: SWHJ9-C-3245@v1
  test("[SWHJ9-C-3245] the text 1,234.5 is parsed as a number", async ({ request }) => {
    const r = await ok(request, [n("parseNumber", { value: "1,234.5", var: "p", scope: "request" })]);
    expect(r.vars.request.p).toBe(1234.5);
  });

  // case: SWHJ9-C-3246@v1
  test("[SWHJ9-C-3246] number parsing without text is accepted", async ({ request }) => {
    await ok(request, [n("parseNumber", {})]);
  });

  // case: SWHJ9-C-3247@v1
  test("[SWHJ9-C-3247] 15% is parsed as a percentage", async ({ request }) => {
    const r = await ok(request, [n("parseNumber", { value: "15%", type: "percent", var: "p", scope: "request" })]);
    expect(r.vars.request.p).toBeCloseTo(0.15);
  });

  // case: SWHJ9-C-3248@v1
  test("[SWHJ9-C-3248] number parsing with no kind is accepted", async ({ request }) => {
    await ok(request, [n("parseNumber", { value: "5" })]);
  });

  // case: SWHJ9-C-3249@v1
  test("[SWHJ9-C-3249] text is parsed according to the given pattern", async ({ request }) => {
    const r = await ok(request, [n("parseNumber", { value: "1,234.50", pattern: "#,##0.00", var: "p", scope: "request" })]);
    expect(r.vars.request.p).toBe(1234.5);
  });

  // case: SWHJ9-C-3250@v1
  test("[SWHJ9-C-3250] number parsing with no pattern is accepted", async ({ request }) => {
    await ok(request, [n("parseNumber", { value: "5" })]);
  });

  // case: SWHJ9-C-3251@v1
  test("[SWHJ9-C-3251] text in a named locale's format is parsed with its conventions", async ({ request }) => {
    const r = await ok(request, [n("parseNumber", { value: "1.234,5", parseLocale: "de_DE", var: "p", scope: "request" })]);
    expect(r.vars.request.p).toBe(1234.5);
  });

  // case: SWHJ9-C-3252@v1
  test("[SWHJ9-C-3252] number parsing naming no locale is accepted", async ({ request }) => {
    await ok(request, [n("parseNumber", { value: "5" })]);
  });

  // case: SWHJ9-C-3253@v1
  test("[SWHJ9-C-3253] integer-only parsing of 12.7 gives 12", async ({ request }) => {
    const r = await ok(request, [n("parseNumber", { value: "12.7", integerOnly: true, var: "p", scope: "request" })]);
    expect(r.vars.request.p).toBe(12);
  });

  // case: SWHJ9-C-3254@v1
  test("[SWHJ9-C-3254] number parsing with no integer-only choice is accepted", async ({ request }) => {
    await ok(request, [n("parseNumber", { value: "5" })]);
  });

  // case: SWHJ9-C-3255@v1
  test("[SWHJ9-C-3255] the parsed number is available under the named variable", async ({ request }) => {
    const r = await ok(request, [n("parseNumber", { value: "42", var: "p", scope: "request" })]);
    expect(r.vars.request.p).toBe(42);
  });

  // case: SWHJ9-C-3256@v1
  test("[SWHJ9-C-3256] number parsing naming no variable is accepted", async ({ request }) => {
    await ok(request, [n("parseNumber", { value: "42" })]);
  });

  // case: SWHJ9-C-3257@v1
  test("[SWHJ9-C-3257] the parsed number is kept in the named scope", async ({ request }) => {
    const r = await ok(request, [n("parseNumber", { value: "42", var: "p", scope: "session" })]);
    expect(r.vars.session.p).toBe(42);
  });

  // case: SWHJ9-C-3258@v1
  test("[SWHJ9-C-3258] number parsing naming no scope is accepted", async ({ request }) => {
    await ok(request, [n("parseNumber", { value: "42", var: "p" })]);
  });

  // case: SWHJ9-C-3259@v1
  test("[SWHJ9-C-3259] a given date value is shown formatted", async ({ request }) => {
    const r = await ok(request, [n("formatDate", { value: 0, type: "date" })]);
    expect(r.output).toContain("1970");
  });

  // case: SWHJ9-C-3260@v1
  test("[SWHJ9-C-3260] date formatting without a value is refused", async ({ request }) => {
    await refused(request, [n("formatDate", { type: "date" })]);
  });

  // case: SWHJ9-C-3261@v1
  test("[SWHJ9-C-3261] choosing date only shows only the date part", async ({ request }) => {
    const r = await ok(request, [n("formatDate", { value: 0, type: "date" })]);
    expect(r.output).toContain("1970");
    expect(r.output).not.toContain(":");
  });

  // case: SWHJ9-C-3262@v1
  test("[SWHJ9-C-3262] date formatting with no kind is accepted", async ({ request }) => {
    await ok(request, [n("formatDate", { value: 0 })]);
  });

  // case: SWHJ9-C-3263@v1
  test("[SWHJ9-C-3263] the chosen date style decides how the date is shown", async ({ request }) => {
    const long = await ok(request, [n("formatDate", { value: 0, type: "date", dateStyle: "long" })]);
    const short = await ok(request, [n("formatDate", { value: 0, type: "date", dateStyle: "short" })]);
    expect(long.output).toContain("January");
    expect(short.output).not.toContain("January");
  });

  // case: SWHJ9-C-3264@v1
  test("[SWHJ9-C-3264] date formatting with no style is accepted", async ({ request }) => {
    await ok(request, [n("formatDate", { value: 0, type: "date" })]);
  });
});

test.describe("catalog-browsing: repeated action definitions", () => {
  // case: SWHJ9-C-3265@v1
  test("[SWHJ9-C-3265] setLocale with language and country and no variant renders and stores the locale", async ({ request }) => {
    const r = await ok(request, [n("setLocale", { value: "ja_JP" }), price]);
    expect(r.output).toMatch(yen);
  });

  // case: SWHJ9-C-3266@v1
  test("[SWHJ9-C-3266] a date inside a timeZone body is shown in the body's zone", async ({ request }) => {
    const r = await ok(request, [n("timeZone", { value: "Asia/Tokyo" }, [time0()])]);
    expect(r.output).toContain("09:00");
  });

  // case: SWHJ9-C-3267@v1
  test("[SWHJ9-C-3267] timeZone without value is refused", async ({ request }) => {
    await refused(request, [n("timeZone", {}, ["x"])]);
  });

  // case: SWHJ9-C-3268@v1
  test("[SWHJ9-C-3268] timeZone with a value is accepted", async ({ request }) => {
    await ok(request, [n("timeZone", { value: "Asia/Tokyo" }, ["x"])]);
  });

  // case: SWHJ9-C-3269@v1
  test("[SWHJ9-C-3269] the stored time zone is used by a later date", async ({ request }) => {
    const r = await ok(request, [n("setTimeZone", { value: "Asia/Tokyo" }), time0()]);
    expect(r.output).toContain("09:00");
  });

  // case: SWHJ9-C-3270@v1
  test("[SWHJ9-C-3270] setTimeZone with body is refused", async ({ request }) => {
    await refused(request, [n("setTimeZone", { value: "Asia/Tokyo" }, ["x"])]);
  });

  // case: SWHJ9-C-3271@v1
  test("[SWHJ9-C-3271] setTimeZone without value is refused", async ({ request }) => {
    await refused(request, [n("setTimeZone", {})]);
  });

  // case: SWHJ9-C-3272@v1
  test("[SWHJ9-C-3272] setTimeZone with a value is accepted", async ({ request }) => {
    const r = await ok(request, [n("setTimeZone", { value: "Asia/Tokyo" }), "DONE"]);
    expect(r.output).toContain("DONE");
  });

  // case: SWHJ9-C-3273@v1
  test("[SWHJ9-C-3273] a bundle loaded under a variable name supplies a message naming it", async ({ request }) => {
    const r = await ok(request, [n("setBundle", { basename: "app", var: "bb" }), msg("greeting", { bundle: "${bb}" })], { bundles: BUNDLES });
    expect(r.output).toContain("Hello");
  });

  // case: SWHJ9-C-3274@v1
  test("[SWHJ9-C-3274] setBundle with body is refused", async ({ request }) => {
    await refused(request, [n("setBundle", { basename: "app" }, ["x"])], { bundles: BUNDLES });
  });

  // case: SWHJ9-C-3275@v1
  test("[SWHJ9-C-3275] setBundle without basename is refused", async ({ request }) => {
    await refused(request, [n("setBundle", {})], { bundles: BUNDLES });
  });

  // case: SWHJ9-C-3276@v1
  test("[SWHJ9-C-3276] setBundle with basename is accepted", async ({ request }) => {
    const r = await ok(request, [n("setBundle", { basename: "app" }), "DONE"], { bundles: BUNDLES });
    expect(r.output).toContain("DONE");
  });

  // case: SWHJ9-C-3277@v1
  test("[SWHJ9-C-3277] message with a key shows the localized text", async ({ request }) => {
    const r = await ok(request, [n("setBundle", { basename: "app" }), msg("greeting")], { bundles: BUNDLES });
    expect(r.output).toContain("Hello");
  });

  // case: SWHJ9-C-3278@v1
  test("[SWHJ9-C-3278] the argument appears in place of the one parameter", async ({ request }) => {
    const r = await ok(request, [n("setBundle", { basename: "app" }), msg("hi", {}, [n("param", { value: "Dee" })])], { bundles: BUNDLES });
    expect(r.output).toContain("Hi Dee");
  });

  // case: SWHJ9-C-3279@v1
  test("[SWHJ9-C-3279] the argument of param appears in place of the parameter", async ({ request }) => {
    const r = await ok(request, [n("setBundle", { basename: "app" }), msg("hi", {}, [n("param", { value: "Eve" })])], { bundles: BUNDLES });
    expect(r.output).toContain("Hi Eve");
  });

  // case: SWHJ9-C-3280@v1
  test("[SWHJ9-C-3280] 12.5 as currency is shown as a currency amount in the locale in use", async ({ request }) => {
    const r = await ok(request, [n("setLocale", { value: "en_US" }), price]);
    expect(r.output).toMatch(/\$\s?12\.5/);
  });

  // case: SWHJ9-C-3281@v1
  test("[SWHJ9-C-3281] 0.25 as percentage is shown as 25%", async ({ request }) => {
    const r = await ok(request, [n("formatNumber", { value: 0.25, type: "percent" })]);
    expect(r.output).toContain("25%");
  });

  // case: SWHJ9-C-3282@v1
  test("[SWHJ9-C-3282] formatting with only the number shows it formatted without error", async ({ request }) => {
    const r = await ok(request, [n("formatNumber", { value: 1234.5 })]);
    expect(r.output).toContain("1");
    expect(r.output).toContain("234");
  });

  // case: SWHJ9-C-3283@v1
  test("[SWHJ9-C-3283] currency with a currency code and 2 minimum fraction digits shows at least 2 fraction digits", async ({ request }) => {
    const r = await ok(request, [n("formatNumber", { value: 12.5, type: "currency", currencyCode: "USD", minFractionDigits: 2 })]);
    expect(r.output).toMatch(/12\.50/);
  });
});

test.describe("catalog-browsing: change-locale event", () => {
  // case: SWHJ9-C-3286@v1
  test("[SWHJ9-C-3286] a change-locale event for ja_JP is remembered, later screens use ja_JP and the event answers nothing", async ({ request }) => {
    const before = await (await request.get("/api/catalog/screens/main", { params: { locale: "ja_JP" } })).json();
    const ev = await run(request, "event.changeLocale", { locale: "ja_JP" });
    expect(ev.error).toBeUndefined();
    expect(ev.result ?? null).toBeNull();
    const cur = await run(request, "session.locale", {});
    expect(cur.result).toBe("ja_JP");
    const after = await (await request.get("/api/catalog/screens/main")).json();
    expect(after.title).toBe(before.title);
  });
});
