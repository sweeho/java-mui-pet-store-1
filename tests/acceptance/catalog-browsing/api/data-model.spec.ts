import { expect, test } from "@playwright/test";
import { insert, reset, res } from "./harness";

// Written from the approved cases of catalog-browsing (the catalog tables); each test cites its case.
// Rows go through POST /api/catalog/db/insert ({ table, row } -> { accepted }); a violation is
// accepted:false, never a 5xx.

const detail = (o: Record<string, unknown> = {}) => ({
  itemid: "EST-6", locale: "en_US", listprice: 10.5, unitcost: 8.25, image: "i.gif", descn: "d", ...o,
});

test.describe("catalog-browsing: data store", () => {
  test.beforeEach(async ({ request }) => {
    await reset(request);
    expect((await insert(request, "category", { catid: "DOGS" })).accepted).toBe(true);
    expect((await insert(request, "product", { productid: "K9-BD-01", catid: "DOGS" })).accepted).toBe(true);
    expect((await insert(request, "item", { itemid: "EST-6", productid: "K9-BD-01" })).accepted).toBe(true);
  });

  // case: SWHJ9-C-1398@v1
  test("[SWHJ9-C-1398] item_details refuses duplicates and nulls and stores decimal(10,2) prices", async ({ request }) => {
    expect((await insert(request, "item_details", detail())).accepted).toBe(true);
    expect((await insert(request, "item_details", detail())).accepted, "duplicate (itemid, locale)").toBe(false);
    for (const col of ["listprice", "unitcost", "image", "descn"])
      expect((await insert(request, "item_details", detail({ locale: "ja_JP", [col]: null }))).accepted, `null ${col}`).toBe(false);
    expect((await insert(request, "item_details", detail({ itemid: "NOPE", locale: "ja_JP" }))).accepted, "unknown item").toBe(false);
    expect((await insert(request, "item_details", detail({ locale: "ja_JP", image: "x".repeat(256) }))).accepted, "image over 255").toBe(false);
    expect((await insert(request, "item_details", detail({ locale: "ja_JP", attr1: "x".repeat(81) }))).accepted, "attr1 over 80").toBe(false);
    expect((await insert(request, "item_details", detail({ locale: "zh_CN", listprice: 1234.56, attr1: null, attr5: "x".repeat(80) }))).accepted).toBe(true);
    const item = await res(request, "catalog.getItem", { locale: "zh_CN", itemId: "EST-6" });
    expect(Number(item.listprice)).toBeCloseTo(1234.56, 2);
  });

  // case: SWHJ9-C-1399@v1
  test("[SWHJ9-C-1399] category refuses duplicate, null and 11-character catid", async ({ request }) => {
    expect((await insert(request, "category", { catid: "DOGS" })).accepted).toBe(false);
    expect((await insert(request, "category", { catid: null })).accepted).toBe(false);
    expect((await insert(request, "category", { catid: "ABCDEFGHIJK" })).accepted).toBe(false);
    expect((await insert(request, "category", { catid: "ABCDEFGHIJ" })).accepted).toBe(true);
  });

  // case: SWHJ9-C-1400@v1
  test("[SWHJ9-C-1400] category_details refuses invalid rows and keeps image and descn optional", async ({ request }) => {
    const row = (o: Record<string, unknown> = {}) => ({ catid: "DOGS", locale: "en_US", name: "Dogs", ...o });
    expect((await insert(request, "category_details", row({ name: null }))).accepted).toBe(false);
    expect((await insert(request, "category_details", row({ locale: null }))).accepted).toBe(false);
    expect((await insert(request, "category_details", row({ catid: "NOPE" }))).accepted).toBe(false);
    expect((await insert(request, "category_details", row({ image: null, descn: null }))).accepted).toBe(true);
    expect((await insert(request, "category_details", row())).accepted, "duplicate (catid, locale)").toBe(false);
  });

  // case: SWHJ9-C-1401@v1
  test("[SWHJ9-C-1401] product_details refuses an unknown product and a null name, stores per product and locale", async ({ request }) => {
    const row = (o: Record<string, unknown> = {}) => ({ productid: "K9-BD-01", locale: "en_US", name: "Bulldog", image: "b.gif", descn: "d", ...o });
    expect((await insert(request, "product_details", row({ productid: "NOPE" }))).accepted).toBe(false);
    expect((await insert(request, "product_details", row({ name: null }))).accepted).toBe(false);
    expect((await insert(request, "product_details", row({ name: "x".repeat(81) }))).accepted).toBe(false);
    expect((await insert(request, "product_details", row())).accepted).toBe(true);
    expect((await insert(request, "product_details", row({ locale: "ja_JP", image: null, descn: null }))).accepted).toBe(true);
    expect((await insert(request, "product_details", row())).accepted, "duplicate").toBe(false);
  });

  // case: SWHJ9-C-1402@v1
  test("[SWHJ9-C-1402] product refuses a duplicate productid, a null catid and an unknown category", async ({ request }) => {
    expect((await insert(request, "product", { productid: "K9-BD-01", catid: "DOGS" })).accepted).toBe(false);
    expect((await insert(request, "product", { productid: "K9-XX-01", catid: null })).accepted).toBe(false);
    expect((await insert(request, "product", { productid: "K9-XX-01", catid: "NOPE" })).accepted).toBe(false);
    expect((await insert(request, "product", { productid: null, catid: "DOGS" })).accepted).toBe(false);
  });

  // case: SWHJ9-C-1548@v1
  test("[SWHJ9-C-1548] a product holds the id, name and description it is constructed with", async ({ request }) => {
    const p = await res(request, "Product.new", { id: "K9-BD-01", name: "Bulldog", description: "Friendly" });
    expect(p).toMatchObject({ id: "K9-BD-01", name: "Bulldog", description: "Friendly" });
  });
});
