import { expect, type APIRequestContext } from "@playwright/test";
import { insert, reset } from "./harness";

// A small catalog in three locales (the zh_CN product names equal the English ones). DOGS has four products (Bulldog, Dalmation, Poodle, Retriever when
// sorted by name); K9-BD-01 has three items. Names are the same in every test that reads them.
export const CATEGORIES = ["BIRDS", "CATS", "DOGS", "FISH", "REPTILES"];
export const CAT_EN: Record<string, string> = { BIRDS: "Birds", CATS: "Cats", DOGS: "Dogs", FISH: "Fish", REPTILES: "Reptiles" };
export const CAT_JA: Record<string, string> = { BIRDS: "鳥", CATS: "猫", DOGS: "犬", FISH: "魚", REPTILES: "爬虫類" };
export const PRODUCTS: Array<[string, string, string, string, string]> = [
  // productid, catid, en name, ja name, en descn
  ["K9-BD-01", "DOGS", "Bulldog", "ブルドッグ", "Friendly dog from England"],
  ["K9-DL-01", "DOGS", "Dalmation", "ダルメシアン", "Great dog for a Fire Station"],
  ["K9-PO-02", "DOGS", "Poodle", "プードル", "Cute dog from France"],
  ["K9-RT-01", "DOGS", "Retriever", "レトリーバー", "Great family dog"],
  ["FL-DSH-01", "CATS", "Manx", "マンクス", "Great for reducing mouse populations"],
  ["FI-SW-01", "FISH", "Angelfish", "エンゼルフィッシュ", "Salt Water fish from Australia"],
];
// itemid, productid, listprice, unitcost
export const ITEMS: Array<[string, string, number, number]> = [
  ["EST-6", "K9-BD-01", 18.5, 16.5],
  ["EST-7", "K9-BD-01", 38.5, 36.5],
  ["EST-8", "K9-BD-01", 28.5, 26.5],
  ["EST-9", "K9-DL-01", 18.5, 16.5],
  ["EST-10", "K9-PO-02", 18.5, 16.5],
  ["EST-11", "K9-RT-01", 18.5, 16.5],
  ["EST-1", "FI-SW-01", 16.5, 10],
  ["EST-14", "FL-DSH-01", 58.5, 56.5],
];
export const CAT_ZH: Record<string, string> = { BIRDS: "鸟", CATS: "猫", DOGS: "狗", FISH: "鱼", REPTILES: "爬行动物" };
export const LOCALES = ["en_US", "ja_JP", "zh_CN"] as const;

async function ok(request: APIRequestContext, table: string, row: Record<string, unknown>) {
  const r = await insert(request, table, row);
  expect(r.accepted, `${table} ${JSON.stringify(row)} accepted: ${r.error ?? ""}`).toBe(true);
}

export async function seed(request: APIRequestContext) {
  await reset(request);
  for (const c of CATEGORIES) {
    await ok(request, "category", { catid: c });
    for (const l of LOCALES)
      await ok(request, "category_details", {
        catid: c, locale: l, name: l === "en_US" ? CAT_EN[c] : l === "ja_JP" ? CAT_JA[c] : CAT_ZH[c], image: `${c.toLowerCase()}_icon.gif`, descn: `${c} description ${l}`,
      });
  }
  for (const [pid, cat, en, ja, d] of PRODUCTS) {
    await ok(request, "product", { productid: pid, catid: cat });
    await ok(request, "product_details", { productid: pid, locale: "en_US", name: en, image: `${pid}.gif`, descn: d });
    await ok(request, "product_details", { productid: pid, locale: "ja_JP", name: ja, image: `${pid}.gif`, descn: `${d} (ja)` });
    await ok(request, "product_details", { productid: pid, locale: "zh_CN", name: en, image: `${pid}.gif`, descn: `${d} (zh)` });
  }
  for (const [iid, pid, lp, uc] of ITEMS) {
    await ok(request, "item", { itemid: iid, productid: pid });
    for (const l of LOCALES)
      await ok(request, "item_details", {
        itemid: iid, locale: l, listprice: lp, unitcost: uc, image: `${iid}.gif`,
        descn: iid === "EST-14" ? `Hairy ${l} cat` : `Item ${iid} ${l}`, attr1: `Attr ${iid}`, attr2: "a2", attr3: "a3", attr4: "a4", attr5: "a5",
      });
  }
}

/** Seeds once per spec file: call `const ensure = seedOnce()` at file level, `await ensure(request)` in each test. */
export function seedOnce() {
  let done: Promise<void> | undefined;
  return (request: APIRequestContext) => (done ??= seed(request));
}
