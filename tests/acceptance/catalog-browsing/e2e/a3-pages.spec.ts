import { expect, test, type Page } from "@playwright/test";
import { ensure, openAs, setProfile, signOn, itemLinks } from "./a3-util";
import { region, reset } from "../api/harness";
import { seed } from "../api/seed";

// Addresses, framework pages, banners, footers, error pages and welcome page of catalog-browsing.
// Pages: /catalog/{locale}/{screen}, /catalog/welcome, /catalog/waf/{page}; regions by data-testid.
const screenName = (page: Page) => expect(page.getByTestId("screen"));
const bannerImg = (page: Page) => page.locator('img[src*="banner_"]').first();

test.describe("catalog-browsing: addresses", () => {
  // case: SWHJ9-C-3084@v1
  test("[SWHJ9-C-3084] /language shows the main screen", async ({ page }) => {
    await ensure(page.request);
    await page.goto("/language");
    await screenName(page).toHaveAttribute("data-screen", "main");
  });

  // case: SWHJ9-C-3087@v1
  test("[SWHJ9-C-3087] an anonymous user requesting /help sees the help screen", async ({ page }) => {
    await ensure(page.request);
    await page.goto("/help");
    await screenName(page).toHaveAttribute("data-screen", "help");
    await expect(page).toHaveURL(/\/help/);
  });

  // case: SWHJ9-C-3088@v1
  test("[SWHJ9-C-3088] /productdetails is shown without asking for sign-in", async ({ page }) => {
    await ensure(page.request);
    await page.goto("/productdetails");
    await screenName(page).toHaveAttribute("data-screen", "productdetails");
    await expect(page).not.toHaveURL(/sign-?in|login|authorize/i);
  });

  // case: SWHJ9-C-3089@v1
  test("[SWHJ9-C-3089] the help page is titled Help and has its five areas", async ({ page }) => {
    await ensure(page.request);
    await page.goto("/help");
    await expect(region(page, "title")).toContainText("Help");
    for (const t of ["banner", "topindex", "body", "footer", "annotation"]) await expect(region(page, t), t).toBeVisible();
  });

  // case: SWHJ9-C-3168@v1
  test("[SWHJ9-C-3168] an anonymous visitor browses categories, products and items", async ({ page }) => {
    await openAs(page, "en_US", "category", { category_id: "DOGS" });
    await expect(page.getByRole("link", { name: /Bulldog/ })).toBeVisible();
    await openAs(page, "en_US", "product", { product_id: "K9-BD-01" });
    await expect(itemLinks(page).first()).toBeVisible();
    await openAs(page, "en_US", "item", { item_id: "EST-6" });
    await expect(page.getByText("Attr EST-6").first()).toBeVisible();
    await expect(page).not.toHaveURL(/sign-?in|login|authorize/i);
  });
});

test.describe("catalog-browsing: languages", () => {
  // case: SWHJ9-C-3085@v1
  test("[SWHJ9-C-3085] an en_US storefront screen shows English texts", async ({ page }) => {
    await openAs(page, "en_US", "main");
    await expect(region(page, "sidebar")).toContainText("Pets");
  });

  // case: SWHJ9-C-3086@v1
  test("[SWHJ9-C-3086] a ja_JP storefront screen shows Japanese texts", async ({ page }) => {
    await openAs(page, "ja_JP", "main");
    await expect(region(page, "sidebar")).toContainText("ペット");
  });

  // case: SWHJ9-C-3090@v1
  test("[SWHJ9-C-3090] screens are shown in each offered language", async ({ page }) => {
    await openAs(page, "en_US", "main");
    await expect(region(page, "title")).toContainText("Welcome to the BluePrints Petstore");
    await openAs(page, "ja_JP", "main");
    await expect(region(page, "title")).toContainText("ようこそ");
    await openAs(page, "zh_CN", "main");
    await expect(region(page, "title")).toContainText("欢迎您");
  });

  // case: SWHJ9-C-3091@v1
  test("[SWHJ9-C-3091] with no language chosen a screen is shown in en_US", async ({ page }) => {
    await ensure(page.request);
    await page.goto("/catalog/");
    await expect(region(page, "title")).toContainText("Welcome to the BluePrints Petstore");
  });

  // case: SWHJ9-C-3117@v1
  test("[SWHJ9-C-3117] the banner offers three language flags with their texts", async ({ page }) => {
    await openAs(page, "en_US", "main");
    const b = region(page, "banner");
    for (const t of ["Change the Language to English", "Change the Language to Japanese", "Change the Language to Chinese"])
      await expect(b.getByAltText(t)).toBeVisible();
  });

  // case: SWHJ9-C-3118@v1
  test("[SWHJ9-C-3118] choosing the Japanese flag shows pages in ja_JP", async ({ page }) => {
    await openAs(page, "en_US", "main");
    await region(page, "banner").getByAltText("Change the Language to Japanese").click();
    await expect(region(page, "sidebar")).toContainText("ペット");
  });
});

test.describe("catalog-browsing: framework pages", () => {
  // case: SWHJ9-C-3094@v1
  test("[SWHJ9-C-3094] the framework banner text is white on blue", async ({ page }) => {
    await ensure(page.request);
    await page.goto("/catalog/waf/banner");
    const el = page.getByText("BluePrints Web Application Framework (WAF)").first();
    await expect(el).toBeVisible();
    const c = await el.evaluate((e) => {
      let bg = "";
      for (let n: Element | null = e; n; n = n.parentElement) {
        const b = getComputedStyle(n).backgroundColor;
        if (b !== "rgba(0, 0, 0, 0)" && b !== "transparent") { bg = b; break; }
      }
      return { color: getComputedStyle(e).color, bg };
    });
    expect(c.color).toBe("rgb(255, 255, 255)");
    const [r, g, b] = c.bg.match(/\d+/g)!.map(Number);
    expect(b).toBeGreaterThan(r);
    expect(b).toBeGreaterThan(g);
  });

  // case: SWHJ9-C-3095@v1
  test("[SWHJ9-C-3095] the framework body shows the monkey image, the text and both links", async ({ page }) => {
    await ensure(page.request);
    await page.goto("/catalog/waf/body");
    await expect(page.locator('img[src*="monkey" i], img[alt*="monkey" i]').first()).toBeVisible();
    await expect(page.getByText("Project Monkey - BluePrints 1.3 provides additional best Practices for your J2EE Development")).toBeVisible();
    await expect(page.getByRole("link", { name: "The Web Application Framework" })).toBeVisible();
    await expect(page.getByRole("link", { name: "The BluePrints Web Site" })).toBeVisible();
  });

  // case: SWHJ9-C-3096@v1
  test("[SWHJ9-C-3096] following The Web Application Framework opens the page about it", async ({ page }) => {
    await ensure(page.request);
    await page.goto("/catalog/waf/body");
    await page.getByRole("link", { name: "The Web Application Framework" }).click();
    await expect(page.getByText("Web Application Framework").first()).toBeVisible();
    await expect(page).toHaveURL(/waf/);
  });

  // case: SWHJ9-C-3097@v1
  test("[SWHJ9-C-3097] The BluePrints Web Site link goes to the external site", async ({ page }) => {
    await ensure(page.request);
    await page.goto("/catalog/waf/body");
    await expect(page.getByRole("link", { name: "The BluePrints Web Site" })).toHaveAttribute("href", "http://java.sun.com/j2ee/blueprints");
  });

  // case: SWHJ9-C-3098@v1
  test("[SWHJ9-C-3098] the framework home page has its heading, welcome text and here links", async ({ page }) => {
    await ensure(page.request);
    await page.goto("/catalog/waf/home");
    await expect(page.getByRole("heading", { name: "Web Application Framework" })).toBeVisible();
    await expect(page.getByText("Designing Enterprise Applications with the Java 2 Platform, Enterprise Edition, Second Edition").first()).toBeVisible();
    expect(await page.getByRole("link", { name: "here" }).count()).toBeGreaterThan(0);
  });

  // case: SWHJ9-C-3099@v1
  test("[SWHJ9-C-3099] Learn More about the WAF opens the page about the framework", async ({ page }) => {
    await ensure(page.request);
    await page.goto("/catalog/waf/home");
    await page.getByRole("link", { name: "Learn More about the WAF" }).click();
    await expect(page).toHaveURL(/waf/);
    await expect(page.getByText("Web Application Framework").first()).toBeVisible();
  });
});

test.describe("catalog-browsing: category banners", () => {

  // case: SWHJ9-C-3108@v1
  test("[SWHJ9-C-3108] the cats category shows the cats banner", async ({ page }) => {
    await openAs(page, "en_US", "category", { category_id: "CATS" });
    await expect(bannerImg(page)).toHaveAttribute("src", /banner_cats/);
  });

  // case: SWHJ9-C-3109@v1
  test("[SWHJ9-C-3109] the fish category shows the fish banner", async ({ page }) => {
    await openAs(page, "en_US", "category", { category_id: "FISH" });
    await expect(bannerImg(page)).toHaveAttribute("src", /banner_fish/);
  });

  // case: SWHJ9-C-3110@v1
  test("[SWHJ9-C-3110] the birds category shows the birds banner", async ({ page }) => {
    await openAs(page, "en_US", "category", { category_id: "BIRDS" });
    await expect(bannerImg(page)).toHaveAttribute("src", /banner_birds/);
  });

  // case: SWHJ9-C-3111@v1
  test("[SWHJ9-C-3111] an unknown category shows the dogs banner", async ({ page }) => {
    await openAs(page, "en_US", "category", { category_id: "hamsters" });
    await expect(bannerImg(page)).toHaveAttribute("src", /banner_dogs/);
  });

  // case: SWHJ9-C-3112@v1
  test("[SWHJ9-C-3112] an empty category shows the dogs banner", async ({ page }) => {
    await openAs(page, "en_US", "category", { category_id: "" });
    await expect(bannerImg(page)).toHaveAttribute("src", /banner_dogs/);
  });

  // case: SWHJ9-C-3115@v1
  test("[SWHJ9-C-3115] the advice banner shows the favorite category banner in a table", async ({ page }) => {
    await ensure(page.request);
    await setProfile(page, { banner: true, favoriteCategory: "FISH" });
    await openAs(page, "en_US", "main");
    await expect(region(page, "advicebanner").locator('table img[src*="banner_fish"]')).toBeVisible();
  });

  // case: SWHJ9-C-3116@v1
  test("[SWHJ9-C-3116] the advice banner shows nothing when the customer does not want it", async ({ page }) => {
    await ensure(page.request);
    await setProfile(page, { banner: false, favoriteCategory: "FISH" });
    await openAs(page, "en_US", "main");
    await expect(region(page, "advicebanner").locator("img")).toHaveCount(0);
    await expect(region(page, "advicebanner")).toHaveText("");
  });
});

test.describe("catalog-browsing: UTF-8 search", () => {
  // case: SWHJ9-C-3113@v1
  test("[SWHJ9-C-3113] a Japanese search word typed into the search form is searched and shown unchanged", async ({ page }) => {
    await openAs(page, "ja_JP", "main");
    const box = region(page, "banner").getByRole("textbox");
    await box.fill("犬");
    await box.press("Enter");
    await expect(page.getByTestId("screen")).toHaveAttribute("data-screen", "search");
    await expect(region(page, "body")).toContainText("犬");
  });
});

test.describe("catalog-browsing: footers and error page", () => {
  // case: SWHJ9-C-3122@v1
  test("[SWHJ9-C-3122] the footer disclaimer links to the enterprise blueprints", async ({ page }) => {
    await openAs(page, "en_US", "main");
    await expect(region(page, "footer")).toContainText("The Java Pet Store Demo is");
    await expect(region(page, "footer").locator('a[href="http://java.sun.com/blueprints/enterprise/"]').first()).toBeVisible();
  });

  // case: SWHJ9-C-3123@v1
  test("[SWHJ9-C-3123] the footer shows its three links and the copyright line", async ({ page }) => {
    await openAs(page, "en_US", "main");
    const f = region(page, "footer");
    await expect(f.getByRole("link", { name: "Java BluePrints for the Enterprise" }).first()).toBeVisible();
    await expect(f.getByRole("link", { name: "Java Software" })).toHaveAttribute("href", "http://java.sun.com");
    await expect(f.getByRole("link", { name: "Sun Microsystems" })).toHaveAttribute("href", "http://sun.com");
    await expect(f).toContainText("© 2003 Sun Microsystems Inc. All rights reserved. Use is subject to license terms.");
  });

  // case: SWHJ9-C-3124@v1
  test("[SWHJ9-C-3124] the error page shows the friendly text and asks to notify the administrator", async ({ page }) => {
    await openAs(page, "en_US", "error");
    await expect(page.getByText("Server Error").first()).toBeVisible();
    await expect(page.getByText("Oops! Your request cannot be completed. The server got the following error.")).toBeVisible();
    await expect(page.getByText("Please notify the administrator. Thank you.")).toBeVisible();
  });

  // case: SWHJ9-C-3125@v1
  test("[SWHJ9-C-3125] the error page shows neither the exception message nor a stack trace", async ({ page }) => {
    await openAs(page, "en_US", "error");
    const text = await page.getByTestId("screen").innerText();
    expect(text).not.toMatch(/Exception|\bat [\w.$]+\(/);
  });

  // case: SWHJ9-C-3134@v1
  test("[SWHJ9-C-3134] the Japanese footer link text equals its target", async ({ page }) => {
    await openAs(page, "ja_JP", "main");
    const a = region(page, "footer").getByRole("link", { name: "http://java.sun.com/j2ee/blueprints/" });
    await expect(a).toHaveAttribute("href", "http://java.sun.com/j2ee/blueprints/");
  });

  // case: SWHJ9-C-3135@v1
  test("[SWHJ9-C-3135] the Japanese footer shows the three links and the copyright notice", async ({ page }) => {
    await openAs(page, "ja_JP", "main");
    const f = region(page, "footer");
    for (const n of ["Java BluePrints for the Enterprise", "Java Software", "Sun Microsystems"])
      await expect(f.getByRole("link", { name: n }).first()).toBeVisible();
    await expect(f).toContainText("© 2002 Sun Microsystems Inc. All rights reserved. Use is subject to license terms.");
  });

  // case: SWHJ9-C-3158@v1
  test("[SWHJ9-C-3158] the Chinese footer shows the notice and the link with its address text", async ({ page }) => {
    await openAs(page, "zh_CN", "main");
    const f = region(page, "footer");
    await expect(f).toContainText("Java Pet Store Demo是 Java BluePrints for the Enterprise 中的一个虚构样板程序。详细情况请访问");
    await expect(f.getByRole("link", { name: "http://java.sun.com/j2ee/blueprints/" })).toBeVisible();
  });

  // case: SWHJ9-C-3159@v1
  test("[SWHJ9-C-3159] the Chinese footer shows the three links and the copyright line", async ({ page }) => {
    await openAs(page, "zh_CN", "main");
    const f = region(page, "footer");
    for (const n of ["Java BluePrints for the Enterprise", "Java Software", "Sun Microsystems"])
      await expect(f.getByRole("link", { name: n }).first()).toBeVisible();
    await expect(f).toContainText("© 2002 Sun Microsystems Inc. All rights reserved. Use is subject to license terms.");
  });
});

test.describe("catalog-browsing: welcome page", () => {
  // case: SWHJ9-C-4674@v1
  test("[SWHJ9-C-4674] the welcome page shows its title, banner and heading", async ({ page }) => {
    await ensure(page.request);
    await page.goto("/");
    await expect.poll(() => page.title()).toBe("Java[tm] Pet Store Demo 1.3.2");
    await expect(region(page, "banner")).toBeVisible();
    await expect(region(page, "banner")).toContainText("Java Pet Store Demo 1.3.2");
    const h1 = page.getByRole("heading", { level: 1 });
    await expect(h1).toHaveCount(1);
    await expect(h1).toHaveText("Java Pet Store Demo 1.3.2");
  });

  // case: SWHJ9-C-3127@v1
  test("[SWHJ9-C-3127] the welcome page shows the description, its links and the copyright footer", async ({ page }) => {
    await ensure(page.request);
    await page.goto("/catalog/welcome");
    await expect(page.getByText("The Java Pet Store Demo is a sample application brought to").first()).toBeVisible();
    await expect(page.getByRole("link", { name: "Java BluePrints for the Enterprise" }).first()).toBeVisible();
    await expect(page.getByText("Copyright © 2003 Sun Microsystems, Inc. All Rights Reserved.")).toBeVisible();
  });

  // case: SWHJ9-C-3128@v1
  test("[SWHJ9-C-3128] following enter the store opens the store", async ({ page }) => {
    await ensure(page.request);
    // an empty database
    await reset(page.request);
    const empty = await page.request.post("/api/catalog/ops/catalog.getCategories", { data: { locale: "en_US", start: 0, count: 10 } });
    expect((await empty.json()).result?.list ?? []).toHaveLength(0);
    await page.goto("/catalog/welcome");
    await expect(page.getByText("To start using the demo,")).toBeVisible();
    await page.getByRole("link", { name: "enter the store" }).click();
    await expect(page.getByTestId("screen")).toHaveAttribute("data-screen", "main");
    const r = await page.request.post("/api/catalog/ops/catalog.getCategories", { data: { locale: "en_US", start: 0, count: 10 } });
    expect((await r.json()).result.list.length).toBeGreaterThan(0);
    await seed(page.request);
  });

  // case: SWHJ9-C-3129@v1
  test("[SWHJ9-C-3129] repopulate the demo's database is offered beside the waiting warning and repopulates", async ({ page }) => {
    await ensure(page.request);
    await page.goto("/catalog/welcome");
    await expect(page.getByText("You may also forcefully")).toBeVisible();
    await expect(page.getByText("(Be prepared to wait for a while as the database is populated.)")).toBeVisible();
    // the database is emptied first, so that populating it again can be seen
    await reset(page.request);
    const empty = await page.request.post("/api/catalog/ops/catalog.getCategories", { data: { locale: "en_US", start: 0, count: 10 } });
    expect((await empty.json()).result?.list ?? []).toHaveLength(0);
    await page.getByRole("link", { name: "repopulate the demo's database" }).click();
    const r = await page.request.post("/api/catalog/ops/catalog.getCategories", { data: { locale: "en_US", start: 0, count: 10 } });
    expect((await r.json()).result.list.length).toBeGreaterThan(0);
    await seed(page.request);
  });
});

test.describe("catalog-browsing: Japanese banner", () => {
  // case: SWHJ9-C-3131@v1
  test("[SWHJ9-C-3131] the signed-on Japanese banner shows ログアウト and not ログイン", async ({ page }) => {
    await ensure(page.request);
    await signOn(page);
    await openAs(page, "ja_JP", "main");
    await expect(region(page, "banner").getByRole("link", { name: "ログアウト" })).toBeVisible();
    await expect(region(page, "banner").getByRole("link", { name: "ログイン" })).toHaveCount(0);
  });

  // case: SWHJ9-C-3132@v1
  test("[SWHJ9-C-3132] the Japanese banner of a user not signed on shows ログイン", async ({ page }) => {
    await openAs(page, "ja_JP", "main");
    await expect(region(page, "banner").getByRole("link", { name: "ログイン" })).toBeVisible();
  });

  // case: SWHJ9-C-3133@v1
  test("[SWHJ9-C-3133] the Japanese banner has a keywords field of size 8, 検索, 顧客情報 and カート", async ({ page }) => {
    await openAs(page, "ja_JP", "main");
    const b = region(page, "banner");
    await expect(b.getByRole("textbox")).toHaveAttribute("size", "8");
    await expect(b.getByRole("button", { name: "検索" })).toBeVisible();
    await expect(b.getByRole("link", { name: "顧客情報" })).toBeVisible();
    await expect(b.getByRole("link", { name: "カート" })).toBeVisible();
  });
});
