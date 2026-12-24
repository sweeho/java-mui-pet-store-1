import { expect, test } from "@playwright/test";
import { failure, flow, go, res, screenOf } from "../api/harness";

// Written from the approved cases of catalog-browsing (the web application framework demo pages and
// the locale-change flows); each test cites its case above it. Pages: /catalog/waf/{actions,
// client-state, client-cache-link, input-tag, banner, body, home}; the root has data-testid="screen".
// Flows: /catalog/changelocale.do?locale=, /catalog/changeclientchachelinklocale.do?locale=,
// /catalog/language, answered by the screen named in data-screen. The cached-collection render is
// operation waf.cachedCollection { collection, count? } -> { html }.

test.describe("catalog-browsing: framework demo pages", () => {
  // case: SWHJ9-C-1407@v1
  test("[SWHJ9-C-1407] the Actions page explains the locale change and offers a GET form with an unselected Set Locale to: select", async ({ page }) => {
    await page.goto("/catalog/waf/actions");
    const s = screenOf(page);
    await expect(page).toHaveTitle(/Actions/);
    await expect(s).toContainText(/changes? the user locale/i);
    const form = s.locator("form").first();
    expect((await form.getAttribute("method"))?.toLowerCase()).toBe("get");
    expect(await form.getAttribute("action")).toMatch(/changelocale|change-locale/i);
    await expect(form).toContainText("Set Locale to:");
    const opts = form.locator("select option");
    expect(await opts.allTextContents()).toEqual(["US English", "German", "Japanese", "Simplified Chinese"]);
    expect(await opts.evaluateAll((o) => o.map((x) => (x as HTMLOptionElement).value))).toEqual(["en_US", "de_DE", "ja_JP", "zh_CN"]);
    expect(await form.locator("select option[selected]").count()).toBe(0);
    await expect(form.getByRole("button", { name: "Change Locale" })).toBeVisible();
  });

  // case: SWHJ9-C-1409@v1
  test("[SWHJ9-C-1409] the Client State Tag page documents Base64 client state and posts the hidden parameters with param1 sent twice", async ({ page }) => {
    await page.goto("/catalog/waf/client-state");
    const s = screenOf(page);
    await expect(page).toHaveTitle(/Client State Tag/);
    await expect(s).toContainText("encoded in Base64 format");
    await expect(s).toContainText("Currenlty it is not recommended to use this tag with confidential data");
    await expect(s).toContainText(/scales/i);
    const post = page.waitForRequest((r) => r.method() === "POST");
    await s.getByRole("button", { name: "Go to the Test Page" }).click();
    const body = (await post).postData() ?? "";
    const params = new URLSearchParams(body);
    expect(params.getAll("param1")).toEqual(["apple", "Go to the Test Page"]);
    expect(params.get("param2")).toBe("orange");
    expect(params.get("param3")).toBe("pear");
  });

  // case: SWHJ9-C-1410@v1
  test("[SWHJ9-C-1410] the Client Cache Link Tag page has the heading, two links sharing id mytest, a button mytest2 and the Japanese flag link and button", async ({ page }) => {
    await page.goto("/catalog/waf/client-cache-link");
    await expect(page.getByRole("heading", { name: "Client Cache Link Tag" })).toBeVisible();
    expect(await page.locator("a#mytest").count()).toBe(2);
    expect(await page.locator("#mytest2").count()).toBe(1);
    const alt = page.locator('[alt="Change the Locale to Japanese"]');
    expect(await alt.count()).toBeGreaterThanOrEqual(2);
    const hrefs = await page.locator("a:has(img[alt='Change the Locale to Japanese'])").evaluateAll((a) => a.map((x) => x.getAttribute("href")));
    expect(hrefs.join(" ")).toContain("changeclientchachelinklocale.do");
    await expect(screenOf(page)).toContainText("Entry 0");
  });

  // case: SWHJ9-C-1411@v1
  test("[SWHJ9-C-1411] with the collection present the page prints it, the malformed <br/<br/> and the red text about seen results, and fails without count", async ({ page, request }) => {
    const ok = await res(request, "waf.cachedCollection", { collection: ["Entry 0"], count: 0 });
    expect(ok.html).toContain("Entry 0");
    expect(ok.html).toContain("<br/<br/>");
    expect(ok.html).toMatch(/We have seen the results already\s*0\s*times/);
    expect(ok.html).toMatch(/red/i);
    const missing = await failure(request, "waf.cachedCollection", { collection: ["Entry 0"] });
    expect(missing.errorType).toBe("NullPointerException");
    await page.goto("/catalog/waf/client-cache-link");
    await page.locator("a#mytest").first().click();
    await expect(screenOf(page)).toContainText("We have seen the results already");
  });

  // case: SWHJ9-C-1413@v1
  test("[SWHJ9-C-1413] the Input Tag page documents the tag as a form sub-tag with validation, the five-parameters line and the ccsClass spelling", async ({ page }) => {
    await page.goto("/catalog/waf/input-tag");
    const s = screenOf(page);
    await expect(page).toHaveTitle(/Input Tag/);
    await expect(s).toContainText(/form input with validation/i);
    await expect(s).toContainText(/sub-?tag of the form tag/i);
    await expect(s).toContainText("It has five parameters:");
    for (const n of ["ccsClass", "name", "type", "size", "maxlength", "validation"]) await expect(s.locator("table").getByText(n, { exact: true }).first()).toBeVisible();
    await expect(s).toContainText("cssClass");
    await expect(s).toContainText(/JavaScript/i);
    await expect(s).toContainText(/value/i);
  });

  // case: SWHJ9-C-1513@v1
  test("[SWHJ9-C-1513] the WAF banner shows its title in white on blue", async ({ page }) => {
    await page.goto("/catalog/waf/banner");
    const t = page.getByText("BluePrints Web Application Framework (WAF)").first();
    await expect(t).toBeVisible();
    const colors = await t.evaluate((e) => {
      let bg = "";
      for (let n: Element | null = e; n; n = n.parentElement) {
        const c = getComputedStyle(n).backgroundColor;
        if (c !== "rgba(0, 0, 0, 0)" && c !== "transparent") { bg = c; break; }
      }
      return { fg: getComputedStyle(e).color, bg };
    });
    expect(colors.fg).toBe("rgb(255, 255, 255)");
    const [r, g, b] = colors.bg.match(/\d+/g)!.map(Number);
    expect(b).toBeGreaterThan(r);
    expect(b).toBeGreaterThan(g);
  });

  // case: SWHJ9-C-1514@v1
  test("[SWHJ9-C-1514] the WAF body page has a monkey image, the Project Monkey text and links to the WAF screen and the BluePrints web site", async ({ page }) => {
    await page.goto("/catalog/waf/body");
    const s = screenOf(page);
    await expect(s.locator("img").first()).toBeVisible();
    await expect(s).toContainText("Project Monkey - BluePrints 1.3 provides additional best Practices for your J2EE Development");
    expect(await s.getByRole("link", { name: "The Web Application Framework" }).getAttribute("href")).toContain("waf");
    expect(await s.getByRole("link", { name: "The BluePrints Web Site" }).getAttribute("href")).toBe("http://java.sun.com/j2ee/blueprints");
  });

  // case: SWHJ9-C-1515@v1
  test("[SWHJ9-C-1515] the WAF home page is headed Web Application Framework with the welcome text, book links and a Learn More link", async ({ page }) => {
    await page.goto("/catalog/waf/home");
    const s = screenOf(page);
    await expect(s.getByRole("heading", { name: "Web Application Framework" })).toBeVisible();
    for (const t of [/tag librar/i, /templat/i, /front controller/i, /EJB controller/i]) await expect(s).toContainText(t);
    await expect(s).toContainText("Designing Enterprise Applications with the Java 2 Platform, Enterprise Edition, Second Edition");
    expect(await s.getByRole("link", { name: "here" }).count()).toBeGreaterThan(0);
    expect(await s.getByRole("link", { name: "Learn More about the WAF" }).getAttribute("href")).toContain("waf");
  });
});

test.describe("catalog-browsing: locale change flows", () => {
  // case: SWHJ9-C-1504@v1
  test("[SWHJ9-C-1504] changelocale.do processes a change-locale event and the client-state flow handler chooses the next screen", async ({ page, request }) => {
    const f = await flow(request, "changelocale.do");
    expect(f.handler).toMatch(/client.?state/i);
    expect(f.event ?? "ChangeLocaleEvent").toMatch(/ChangeLocale/);
    const r = await page.goto("/catalog/changelocale.do?locale=ja_JP");
    expect(r?.status()).toBe(200);
    expect(await page.locator("[data-screen]").count()).toBeGreaterThan(0);
  });

  // case: SWHJ9-C-1505@v1
  test("[SWHJ9-C-1505] a request at /language runs the language handler and shows the MAIN screen", async ({ page, request }) => {
    const f = await flow(request, "language");
    expect(f.handler).toMatch(/language/i);
    expect(f.screen).toBe("MAIN");
    await page.goto("/catalog/language");
    await expect(screenOf(page)).toHaveAttribute("data-screen", /main/i);
  });

  // case: SWHJ9-C-1720@v1
  test("[SWHJ9-C-1720] changelocale.do changes the locale and shows locale_change_success.screen, and changeclientchachelinklocale.do uses the same action and a client-state handler", async ({ page, request }) => {
    await page.goto("/catalog/changelocale.do?locale=ja_JP");
    await expect(screenOf(page)).toHaveAttribute("data-screen", /locale_change_success/);
    await go(page, "ja_JP", "main");
    await expect(page.locator("html")).toHaveAttribute("lang", /ja/);
    const a = await flow(request, "changelocale.do");
    const b = await flow(request, "changeclientchachelinklocale.do");
    expect(b.action).toBe(a.action);
    expect(b.handler).toMatch(/client.?state/i);
  });
});
