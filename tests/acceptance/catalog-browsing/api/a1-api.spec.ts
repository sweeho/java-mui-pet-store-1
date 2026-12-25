import { expect, test } from "@playwright/test";
import { desc, insert, reset, res, run, type PageResult } from "./harness";
import { seed } from "./seed";

// Written from the approved cases SWHJ9-C-2845 to SWHJ9-C-2900 of catalog-browsing.

const has = (v: unknown, ...parts: Array<string | number>) => {
  const s = JSON.stringify(v);
  for (const p of parts) expect(s, `${p} is in ${s}`).toContain(String(p));
};
const refused = async (request: Parameters<typeof insert>[0], table: string, row: Record<string, unknown>) =>
  expect((await insert(request, table, row)).accepted, `${table} ${JSON.stringify(row)} refused`).toBe(false);
const stored = async (request: Parameters<typeof insert>[0], table: string, row: Record<string, unknown>) => {
  const r = await insert(request, table, row);
  expect(r.accepted, `${table} accepted: ${r.error ?? ""}`).toBe(true);
};
const ids = (p: PageResult) => p.list.map((i) => i.itemid ?? i.itemId);
const getItems = (request: Parameters<typeof insert>[0], productId: string, locale = "en_US") =>
  res(request, "catalog.getItems", { locale, productId, start: 0, count: 50 }) as Promise<PageResult>;
const getItem = async (request: Parameters<typeof insert>[0], itemId: string, locale = "en_US") =>
  (await run(request, "catalog.getItem", { locale, itemId })).result ?? null;
const baseDetails = (itemid: string, locale: string, extra: Record<string, unknown> = {}) => ({
  itemid, locale, listprice: 10.5, unitcost: 8.25, image: `${itemid}.gif`, descn: `desc ${itemid} ${locale}`, ...extra,
});

test.describe("catalog-browsing: item details", () => {
  test.beforeEach(async ({ request }) => seed(request));

  // case: SWHJ9-C-2845@v1
  test("[SWHJ9-C-2845] item details are stored and read back with the same values", async ({ request }) => {
    await stored(request, "item", { itemid: "NEW-1", productid: "FI-SW-01" });
    await stored(request, "item_details", baseDetails("NEW-1", "en_US"));
    const it = await getItem(request, "NEW-1");
    expect(it).not.toBeNull();
    has(it, 10.5, 8.25, "NEW-1.gif", "desc NEW-1 en_US");
  });

  // case: SWHJ9-C-2846@v1
  test("[SWHJ9-C-2846] details for two locales are kept and each returned only for its own locale", async ({ request }) => {
    await stored(request, "item", { itemid: "NEW-2", productid: "FI-SW-01" });
    await stored(request, "item_details", baseDetails("NEW-2", "en_US"));
    await stored(request, "item_details", baseDetails("NEW-2", "ja_JP"));
    const en = await getItem(request, "NEW-2", "en_US");
    const ja = await getItem(request, "NEW-2", "ja_JP");
    has(en, "desc NEW-2 en_US");
    expect(JSON.stringify(en)).not.toContain("desc NEW-2 ja_JP");
    has(ja, "desc NEW-2 ja_JP");
    expect(JSON.stringify(ja)).not.toContain("desc NEW-2 en_US");
  });

  // case: SWHJ9-C-2847@v1
  test("[SWHJ9-C-2847] details for an unknown item are refused and nothing is saved", async ({ request }) => {
    await refused(request, "item_details", baseDetails("NO-SUCH", "en_US"));
    expect(await getItem(request, "NO-SUCH")).toBeNull();
  });

  // case: SWHJ9-C-2848@v1
  test("[SWHJ9-C-2848] details without a unit cost are refused and nothing is saved", async ({ request }) => {
    await stored(request, "item", { itemid: "NEW-3", productid: "FI-SW-01" });
    const d: Record<string, unknown> = baseDetails("NEW-3", "en_US");
    delete d.unitcost;
    await refused(request, "item_details", d);
    expect(await getItem(request, "NEW-3")).toBeNull();
  });
});

test.describe("catalog-browsing: categories and products", () => {
  test.beforeEach(async ({ request }) => reset(request));

  // case: SWHJ9-C-2849@v1
  test("[SWHJ9-C-2849] a category DOGS is stored", async ({ request }) => {
    await stored(request, "category", { catid: "DOGS" });
  });

  // case: SWHJ9-C-2850@v1
  test("[SWHJ9-C-2850] a second category DOGS is refused and the first remains", async ({ request }) => {
    await stored(request, "category", { catid: "DOGS" });
    await refused(request, "category", { catid: "DOGS" });
    await stored(request, "category_details", { catid: "DOGS", locale: "en_US", name: "Dogs" });
    has(await res(request, "catalog.getCategory", { locale: "en_US", catid: "DOGS" }), "Dogs");
  });

  // case: SWHJ9-C-2851@v1
  test("[SWHJ9-C-2851] a category id of 11 characters or none is refused", async ({ request }) => {
    await refused(request, "category", { catid: "ABCDEFGHIJK" });
    await refused(request, "category", {});
    await stored(request, "category", { catid: "ABCDEFGHIJ" });
  });

  // case: SWHJ9-C-2852@v1
  test("[SWHJ9-C-2852] category details are stored and returned for the category and locale", async ({ request }) => {
    await stored(request, "category", { catid: "DOGS" });
    await stored(request, "category_details", { catid: "DOGS", locale: "en_US", name: "Dogs" });
    has(await res(request, "catalog.getCategory", { locale: "en_US", catid: "DOGS" }), "Dogs");
  });

  // case: SWHJ9-C-2853@v1
  test("[SWHJ9-C-2853] category details of two locales are each returned for their own locale", async ({ request }) => {
    await stored(request, "category", { catid: "DOGS" });
    await stored(request, "category_details", { catid: "DOGS", locale: "en_US", name: "Dogs" });
    await stored(request, "category_details", { catid: "DOGS", locale: "ja_JP", name: "犬" });
    has(await res(request, "catalog.getCategory", { locale: "en_US", catid: "DOGS" }), "Dogs");
    const ja = await res(request, "catalog.getCategory", { locale: "ja_JP", catid: "DOGS" });
    has(ja, "犬");
    expect(JSON.stringify(ja)).not.toContain("Dogs");
  });

  // case: SWHJ9-C-2854@v1
  test("[SWHJ9-C-2854] category details for an unknown category are refused", async ({ request }) => {
    await refused(request, "category_details", { catid: "UNKNOWN", locale: "en_US", name: "Nothing" });
    expect((await run(request, "catalog.getCategory", { locale: "en_US", catid: "UNKNOWN" })).result ?? null).toBeNull();
  });

  // case: SWHJ9-C-2855@v1
  test("[SWHJ9-C-2855] category details without a name are refused", async ({ request }) => {
    await stored(request, "category", { catid: "DOGS" });
    await refused(request, "category_details", { catid: "DOGS", locale: "en_US" });
  });

  // case: SWHJ9-C-2856@v1
  test("[SWHJ9-C-2856] a product description is stored and returned for the product and locale", async ({ request }) => {
    await stored(request, "category", { catid: "FISH" });
    await stored(request, "product", { productid: "FI-SW-01", catid: "FISH" });
    await stored(request, "product_details", { productid: "FI-SW-01", locale: "en_US", name: "Angelfish" });
    has(await res(request, "catalog.getProduct", { locale: "en_US", productId: "FI-SW-01" }), "Angelfish");
  });

  // case: SWHJ9-C-2857@v1
  test("[SWHJ9-C-2857] a description for an unknown product is refused", async ({ request }) => {
    await refused(request, "product_details", { productid: "XX-00", locale: "en_US", name: "Nothing" });
  });

  // case: SWHJ9-C-2858@v1
  test("[SWHJ9-C-2858] a product description without a name is refused", async ({ request }) => {
    await stored(request, "category", { catid: "FISH" });
    await stored(request, "product", { productid: "FI-SW-01", catid: "FISH" });
    await refused(request, "product_details", { productid: "FI-SW-01", locale: "en_US" });
  });

  // case: SWHJ9-C-2859@v1
  test("[SWHJ9-C-2859] a product in an existing category is stored", async ({ request }) => {
    await stored(request, "category", { catid: "FISH" });
    await stored(request, "product", { productid: "FI-SW-01", catid: "FISH" });
  });

  // case: SWHJ9-C-2860@v1
  test("[SWHJ9-C-2860] a second product with the same id is refused", async ({ request }) => {
    await stored(request, "category", { catid: "FISH" });
    await stored(request, "product", { productid: "FI-SW-01", catid: "FISH" });
    await refused(request, "product", { productid: "FI-SW-01", catid: "FISH" });
  });

  // case: SWHJ9-C-2861@v1
  test("[SWHJ9-C-2861] a product in an unknown category is refused", async ({ request }) => {
    await refused(request, "product", { productid: "FI-SW-01", catid: "NONE" });
  });
});

test.describe("catalog-browsing: item reads", () => {
  test.beforeEach(async ({ request }) => seed(request));

  // case: SWHJ9-C-2862@v1
  test("[SWHJ9-C-2862] an item is returned with category, product, product name and details", async ({ request }) => {
    const it = await getItem(request, "EST-1", "en_US");
    expect(it).not.toBeNull();
    has(it, "FISH", "FI-SW-01", "Angelfish", "EST-1.gif", "Item EST-1 en_US", "Attr EST-1", "a2", "a3", "a4", "a5", 16.5, 10);
  });

  // case: SWHJ9-C-2863@v1
  test("[SWHJ9-C-2863] the product name follows the requested locale", async ({ request }) => {
    const it = await getItem(request, "EST-1", "ja_JP");
    has(it, "エンゼルフィッシュ");
    expect(JSON.stringify(it)).not.toContain("Angelfish");
  });

  // case: SWHJ9-C-2864@v1
  test("[SWHJ9-C-2864] an unknown item is not returned", async ({ request }) => {
    const b = await run(request, "catalog.getItem", { locale: "en_US", itemId: "NO-SUCH" });
    expect(b.result ?? null).toBeNull();
  });
});

test.describe("catalog-browsing: item lists", () => {
  test.beforeEach(async ({ request }) => {
    await reset(request);
    await stored(request, "category", { catid: "FISH" });
    await stored(request, "product", { productid: "FI-SW-01", catid: "FISH" });
    await stored(request, "product_details", { productid: "FI-SW-01", locale: "en_US", name: "Angelfish", image: "a.gif", descn: "fish" });
    for (const id of ["EST-3", "EST-1", "EST-2"]) {
      await stored(request, "item", { itemid: id, productid: "FI-SW-01" });
      await stored(request, "item_details", { ...baseDetails(id, "en_US"), attr1: `A-${id}`, attr2: "b", attr3: "c", attr4: "d", attr5: "e" });
    }
  });

  // case: SWHJ9-C-2865@v1
  test("[SWHJ9-C-2865] items are listed by item id ascending", async ({ request }) => {
    expect(ids(await getItems(request, "FI-SW-01"))).toEqual(["EST-1", "EST-2", "EST-3"]);
  });

  // case: SWHJ9-C-2866@v1
  test("[SWHJ9-C-2866] listing twice gives the same order", async ({ request }) => {
    const a = ids(await getItems(request, "FI-SW-01"));
    const b = ids(await getItems(request, "FI-SW-01"));
    expect(a).toHaveLength(3);
    expect(b).toEqual(a);
  });

  // case: SWHJ9-C-2867@v1
  test("[SWHJ9-C-2867] an item entry holds category, name, item id, image, description, attributes and prices", async ({ request }) => {
    await reset(request);
    await stored(request, "category", { catid: "FISH" });
    await stored(request, "product", { productid: "FI-SW-01", catid: "FISH" });
    await stored(request, "product_details", { productid: "FI-SW-01", locale: "en_US", name: "Angelfish" });
    await stored(request, "item", { itemid: "EST-1", productid: "FI-SW-01" });
    await stored(request, "item_details", { ...baseDetails("EST-1", "en_US"), attr1: "A1", attr2: "A2", attr3: "A3", attr4: "A4", attr5: "A5" });
    const p = await getItems(request, "FI-SW-01");
    expect(p.list).toHaveLength(1);
    has(p.list[0], "FISH", "Angelfish", "EST-1", "EST-1.gif", "desc EST-1 en_US", "A1", "A2", "A3", "A4", "A5", 10.5, 8.25);
  });
});

test.describe("catalog-browsing: locales, tags and caches", () => {
  test.beforeEach(async ({ request }) => seed(request));

  // case: SWHJ9-C-2869@v1
  test("[SWHJ9-C-2869] en_US, ja_JP and zh_CN are offered", async ({ request }) => {
    has(await desc(request, "locales"), "en_US", "ja_JP", "zh_CN");
  });

  // case: SWHJ9-C-2878@v1
  test("[SWHJ9-C-2878] the first render creates a list with Entry 0 and a count of 0", async ({ request }) => {
    const r = await res(request, "clientCacheLink.render", {});
    has(r, "Entry 0");
    expect(r.count).toBe(0);
  });

  // case: SWHJ9-C-2880@v1
  test("[SWHJ9-C-2880] an existing list with no count renders with count 0 and no error", async ({ request }) => {
    const r = await res(request, "clientCacheLink.render", { list: ["Entry 0"] });
    expect(r.count).toBe(0);
  });

  // case: SWHJ9-C-2885@v1
  test("[SWHJ9-C-2885] with no cache and session scope the content is shown and kept", async ({ request }) => {
    const r = await res(request, "tag.cache", { scope: "session", body: "FRESH", duration: 60000 });
    expect(String(r.printed)).toContain("FRESH");
    expect(r.stored).toBeTruthy();
  });

  // case: SWHJ9-C-2886@v1
  test("[SWHJ9-C-2886] cached content is shown instead of generating it again", async ({ request }) => {
    const r = await res(request, "tag.cache", { scope: "session", body: "NEWBODY", duration: 60000, cached: "OLDCONTENT" });
    expect(String(r.printed)).toContain("OLDCONTENT");
    expect(String(r.printed)).not.toContain("NEWBODY");
  });

  // case: SWHJ9-C-2887@v1
  test("[SWHJ9-C-2887] an unknown scope is not cached and is generated and shown each time", async ({ request }) => {
    const r = await res(request, "tag.cache", { scope: "nowhere", body: "GEN", duration: 60000, repeat: 2 });
    expect(String(r.printed)).toContain("GEN");
    expect(r.stored).toBeFalsy();
    expect(r.evaluations).toBe(2);
  });

  // case: SWHJ9-C-2888@v1
  test("[SWHJ9-C-2888] a write failure is logged with detail and the page continues", async ({ request }) => {
    const b = await run(request, "tag.cache", { scope: "session", body: "X", duration: 60000, inject: { fail: "io", message: "disk full" } });
    expect(b.error).toBeUndefined();
    expect((b.stderr ?? []).join("\n")).toContain("disk full");
    expect(String(b.result?.printed)).toContain("X");
  });

  // case: SWHJ9-C-2900@v1
  test("[SWHJ9-C-2900] the category page cache is keyed by category and page", async ({ request }) => {
    const page = async (category_id: string, start: number) =>
      JSON.stringify(await res(request, "page.render", { screen: "category", locale: "en_US", category_id, start, count: 2 }));
    expect(await page("DOGS", 0)).toContain("Bulldog");
    const fish = await page("FISH", 0);
    expect(fish).toContain("Angelfish");
    expect(fish).not.toContain("Bulldog");
    const dogs2 = await page("DOGS", 2);
    expect(dogs2).toContain("Poodle");
    expect(dogs2).not.toContain("Bulldog");
  });
});
