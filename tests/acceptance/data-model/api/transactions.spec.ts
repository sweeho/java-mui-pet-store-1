import { expect, test } from "@playwright/test";
import { expectTx } from "./harness";

// Written from the approved cases of data-model; each test cites its case above it.

test.describe("data-model: transactions", () => {
  // case: SWHJ9-C-2097@v1
  test("[SWHJ9-C-2097] ContactInfo getTelephone transactional", async ({ request }) => {
  await expectTx(request, "ContactInfo", "getTelephone");
  });

  // case: SWHJ9-C-2098@v1
  test("[SWHJ9-C-2098] ContactInfo setFamilyName transactional", async ({ request }) => {
  await expectTx(request, "ContactInfo", "setFamilyName");
  });

  // case: SWHJ9-C-2099@v1
  test("[SWHJ9-C-2099] ContactInfo getFamilyName transactional", async ({ request }) => {
  await expectTx(request, "ContactInfo", "getFamilyName");
  });

  // case: SWHJ9-C-2100@v1
  test("[SWHJ9-C-2100] ContactInfo setEmail transactional", async ({ request }) => {
  await expectTx(request, "ContactInfo", "setEmail");
  });

  // case: SWHJ9-C-2101@v1
  test("[SWHJ9-C-2101] ContactInfo findByPrimaryKey transactional", async ({ request }) => {
  await expectTx(request, "ContactInfo", "findByPrimaryKey");
  });

  // case: SWHJ9-C-2102@v1
  test("[SWHJ9-C-2102] ContactInfo setTelephone transactional", async ({ request }) => {
  await expectTx(request, "ContactInfo", "setTelephone");
  });

  // case: SWHJ9-C-2103@v1
  test("[SWHJ9-C-2103] ContactInfo getGivenName transactional", async ({ request }) => {
  await expectTx(request, "ContactInfo", "getGivenName");
  });

  // case: SWHJ9-C-2104@v1
  test("[SWHJ9-C-2104] ContactInfo getEmail transactional", async ({ request }) => {
  await expectTx(request, "ContactInfo", "getEmail");
  });

  // case: SWHJ9-C-2105@v1
  test("[SWHJ9-C-2105] ContactInfo setAddress transactional", async ({ request }) => {
  await expectTx(request, "ContactInfo", "setAddress");
  });

  // case: SWHJ9-C-2106@v1
  test("[SWHJ9-C-2106] ContactInfo remove transactional", async ({ request }) => {
  await expectTx(request, "ContactInfo", "remove");
  });

  // case: SWHJ9-C-2107@v1
  test("[SWHJ9-C-2107] ContactInfo getAddress transactional", async ({ request }) => {
  await expectTx(request, "ContactInfo", "getAddress");
  });

  // case: SWHJ9-C-2108@v1
  test("[SWHJ9-C-2108] ContactInfo setGivenName transactional", async ({ request }) => {
  await expectTx(request, "ContactInfo", "setGivenName");
  });

  // case: SWHJ9-C-2109@v1
  test("[SWHJ9-C-2109] ContactInfo getData transactional", async ({ request }) => {
  await expectTx(request, "ContactInfo", "getData");
  });

  // case: SWHJ9-C-2110@v1
  test("[SWHJ9-C-2110] ContactInfo create from four strings and address transactional", async ({ request }) => {
  await expectTx(request, "ContactInfo", "createFromStringsAndAddress");
  });

  // case: SWHJ9-C-2111@v1
  test("[SWHJ9-C-2111] ContactInfo create from ContactInfo transactional", async ({ request }) => {
  await expectTx(request, "ContactInfo", "createFromContactInfo");
  });

  // case: SWHJ9-C-2112@v1
  test("[SWHJ9-C-2112] Address getCountry transactional", async ({ request }) => {
  await expectTx(request, "Address", "getCountry");
  });

  // case: SWHJ9-C-2113@v1
  test("[SWHJ9-C-2113] Address setStreetName2 transactional", async ({ request }) => {
  await expectTx(request, "Address", "setStreetName2");
  });

  // case: SWHJ9-C-2114@v1
  test("[SWHJ9-C-2114] Address setStreetName1 transactional", async ({ request }) => {
  await expectTx(request, "Address", "setStreetName1");
  });

  // case: SWHJ9-C-2115@v1
  test("[SWHJ9-C-2115] Address getZipCode transactional", async ({ request }) => {
  await expectTx(request, "Address", "getZipCode");
  });

  // case: SWHJ9-C-2116@v1
  test("[SWHJ9-C-2116] Address setState transactional", async ({ request }) => {
  await expectTx(request, "Address", "setState");
  });

  // case: SWHJ9-C-2117@v1
  test("[SWHJ9-C-2117] Address getCity transactional", async ({ request }) => {
  await expectTx(request, "Address", "getCity");
  });

  // case: SWHJ9-C-2118@v1
  test("[SWHJ9-C-2118] Address remove transactional", async ({ request }) => {
  await expectTx(request, "Address", "remove");
  });

  // case: SWHJ9-C-2119@v1
  test("[SWHJ9-C-2119] Address setZipCode transactional", async ({ request }) => {
  await expectTx(request, "Address", "setZipCode");
  });

  // case: SWHJ9-C-2120@v1
  test("[SWHJ9-C-2120] Address getStreetName2 transactional", async ({ request }) => {
  await expectTx(request, "Address", "getStreetName2");
  });

  // case: SWHJ9-C-2121@v1
  test("[SWHJ9-C-2121] Address getStreetName1 transactional", async ({ request }) => {
  await expectTx(request, "Address", "getStreetName1");
  });

  // case: SWHJ9-C-2122@v1
  test("[SWHJ9-C-2122] Address setCountry transactional", async ({ request }) => {
  await expectTx(request, "Address", "setCountry");
  });

  // case: SWHJ9-C-2123@v1
  test("[SWHJ9-C-2123] Address getState transactional", async ({ request }) => {
  await expectTx(request, "Address", "getState");
  });

  // case: SWHJ9-C-2124@v1
  test("[SWHJ9-C-2124] Address setCity transactional", async ({ request }) => {
  await expectTx(request, "Address", "setCity");
  });

  // case: SWHJ9-C-2132@v1
  test("[SWHJ9-C-2132] Setting contact address transactional", async ({ request }) => {
  await expectTx(request, "ContactInfo", "setAddress");
  });

  // case: SWHJ9-C-2133@v1
  test("[SWHJ9-C-2133] Contact info removal transactional", async ({ request }) => {
  await expectTx(request, "ContactInfo", "remove");
  });

  // case: SWHJ9-C-2134@v1
  test("[SWHJ9-C-2134] Reading contact address transactional", async ({ request }) => {
  await expectTx(request, "ContactInfo", "getAddress");
  });

  // case: SWHJ9-C-2135@v1
  test("[SWHJ9-C-2135] Setting given name transactional", async ({ request }) => {
  await expectTx(request, "ContactInfo", "setGivenName");
  });

  // case: SWHJ9-C-2136@v1
  test("[SWHJ9-C-2136] Reading contact data transactional", async ({ request }) => {
  await expectTx(request, "ContactInfo", "getData");
  });

  // case: SWHJ9-C-2137@v1
  test("[SWHJ9-C-2137] Contact creation from four strings and address transactional", async ({ request }) => {
  await expectTx(request, "ContactInfo", "createFromStringsAndAddress");
  });

  // case: SWHJ9-C-2138@v1
  test("[SWHJ9-C-2138] No-arg contact creation transactional", async ({ request }) => {
  await expectTx(request, "ContactInfo", "create");
  });

  // case: SWHJ9-C-2139@v1
  test("[SWHJ9-C-2139] Reading address country transactional", async ({ request }) => {
  await expectTx(request, "Address", "getCountry");
  });

  // case: SWHJ9-C-2140@v1
  test("[SWHJ9-C-2140] Setting street name 2 transactional", async ({ request }) => {
  await expectTx(request, "Address", "setStreetName2");
  });

  // case: SWHJ9-C-2141@v1
  test("[SWHJ9-C-2141] Setting street name 1 transactional", async ({ request }) => {
  await expectTx(request, "Address", "setStreetName1");
  });

  // case: SWHJ9-C-2142@v1
  test("[SWHJ9-C-2142] Reading zip code transactional", async ({ request }) => {
  await expectTx(request, "Address", "getZipCode");
  });

  // case: SWHJ9-C-2143@v1
  test("[SWHJ9-C-2143] Setting state transactional", async ({ request }) => {
  await expectTx(request, "Address", "setState");
  });

  // case: SWHJ9-C-2144@v1
  test("[SWHJ9-C-2144] Reading city transactional", async ({ request }) => {
  await expectTx(request, "Address", "getCity");
  });

  // case: SWHJ9-C-2145@v1
  test("[SWHJ9-C-2145] Address removal transactional", async ({ request }) => {
  await expectTx(request, "Address", "remove");
  });

  // case: SWHJ9-C-2146@v1
  test("[SWHJ9-C-2146] Setting zip code transactional", async ({ request }) => {
  await expectTx(request, "Address", "setZipCode");
  });

  // case: SWHJ9-C-2147@v1
  test("[SWHJ9-C-2147] Reading street name 2 transactional", async ({ request }) => {
  await expectTx(request, "Address", "getStreetName2");
  });

  // case: SWHJ9-C-2148@v1
  test("[SWHJ9-C-2148] Reading street name 1 transactional", async ({ request }) => {
  await expectTx(request, "Address", "getStreetName1");
  });

  // case: SWHJ9-C-2149@v1
  test("[SWHJ9-C-2149] Setting country transactional", async ({ request }) => {
  await expectTx(request, "Address", "setCountry");
  });

  // case: SWHJ9-C-2150@v1
  test("[SWHJ9-C-2150] Reading state transactional", async ({ request }) => {
  await expectTx(request, "Address", "getState");
  });

  // case: SWHJ9-C-2151@v1
  test("[SWHJ9-C-2151] Setting city transactional", async ({ request }) => {
  await expectTx(request, "Address", "setCity");
  });

  // case: SWHJ9-C-2152@v1
  test("[SWHJ9-C-2152] Reading address data transactional", async ({ request }) => {
  await expectTx(request, "Address", "getData");
  });

  // case: SWHJ9-C-2153@v1
  test("[SWHJ9-C-2153] Address creation from six strings transactional", async ({ request }) => {
  await expectTx(request, "Address", "createFromStrings");
  });

  // case: SWHJ9-C-2154@v1
  test("[SWHJ9-C-2154] No-arg address creation transactional", async ({ request }) => {
  await expectTx(request, "Address", "create");
  });

  // case: SWHJ9-C-2155@v1
  test("[SWHJ9-C-2155] Address find by key transactional", async ({ request }) => {
  await expectTx(request, "Address", "findByPrimaryKey");
  });

  // case: SWHJ9-C-2162@v1
  test("[SWHJ9-C-2162] Contact address read transactional", async ({ request }) => {
  await expectTx(request, "ContactInfo", "getAddress");
  });

  // case: SWHJ9-C-2163@v1
  test("[SWHJ9-C-2163] Contact given-name update transactional", async ({ request }) => {
  await expectTx(request, "ContactInfo", "setGivenName");
  });

  // case: SWHJ9-C-2164@v1
  test("[SWHJ9-C-2164] Contact data retrieval transactional", async ({ request }) => {
  await expectTx(request, "ContactInfo", "getData");
  });

  // case: SWHJ9-C-2165@v1
  test("[SWHJ9-C-2165] Contact creation from four strings transactional", async ({ request }) => {
  await expectTx(request, "ContactInfo", "createFromStringsAndAddress");
  });

  // case: SWHJ9-C-2166@v1
  test("[SWHJ9-C-2166] No-arg contact creation transactional", async ({ request }) => {
  await expectTx(request, "ContactInfo", "create");
  });

  // case: SWHJ9-C-2167@v1
  test("[SWHJ9-C-2167] Address country read transactional", async ({ request }) => {
  await expectTx(request, "Address", "getCountry");
  });

  // case: SWHJ9-C-2168@v1
  test("[SWHJ9-C-2168] Address street name 2 update transactional", async ({ request }) => {
  await expectTx(request, "Address", "setStreetName2");
  });

  // case: SWHJ9-C-2169@v1
  test("[SWHJ9-C-2169] Address street name 1 update transactional", async ({ request }) => {
  await expectTx(request, "Address", "setStreetName1");
  });

  // case: SWHJ9-C-2170@v1
  test("[SWHJ9-C-2170] Address zip code read transactional", async ({ request }) => {
  await expectTx(request, "Address", "getZipCode");
  });

  // case: SWHJ9-C-2171@v1
  test("[SWHJ9-C-2171] Address state update transactional", async ({ request }) => {
  await expectTx(request, "Address", "setState");
  });

  // case: SWHJ9-C-2172@v1
  test("[SWHJ9-C-2172] Address city read transactional", async ({ request }) => {
  await expectTx(request, "Address", "getCity");
  });

  // case: SWHJ9-C-2173@v1
  test("[SWHJ9-C-2173] Address removal transactional", async ({ request }) => {
  await expectTx(request, "Address", "remove");
  });

  // case: SWHJ9-C-2174@v1
  test("[SWHJ9-C-2174] Address zip update transactional", async ({ request }) => {
  await expectTx(request, "Address", "setZipCode");
  });

  // case: SWHJ9-C-2175@v1
  test("[SWHJ9-C-2175] Address street 2 read transactional", async ({ request }) => {
  await expectTx(request, "Address", "getStreetName2");
  });

  // case: SWHJ9-C-2176@v1
  test("[SWHJ9-C-2176] Address street 1 read transactional", async ({ request }) => {
  await expectTx(request, "Address", "getStreetName1");
  });

  // case: SWHJ9-C-2177@v1
  test("[SWHJ9-C-2177] Address country update transactional", async ({ request }) => {
  await expectTx(request, "Address", "setCountry");
  });

  // case: SWHJ9-C-2178@v1
  test("[SWHJ9-C-2178] Address state read transactional", async ({ request }) => {
  await expectTx(request, "Address", "getState");
  });

  // case: SWHJ9-C-2179@v1
  test("[SWHJ9-C-2179] Address city update transactional", async ({ request }) => {
  await expectTx(request, "Address", "setCity");
  });

  // case: SWHJ9-C-2180@v1
  test("[SWHJ9-C-2180] Address data retrieval transactional", async ({ request }) => {
  await expectTx(request, "Address", "getData");
  });

  // case: SWHJ9-C-2181@v1
  test("[SWHJ9-C-2181] Address creation from six strings transactional", async ({ request }) => {
  await expectTx(request, "Address", "createFromStrings");
  });

  // case: SWHJ9-C-2182@v1
  test("[SWHJ9-C-2182] No-arg address creation transactional", async ({ request }) => {
  await expectTx(request, "Address", "create");
  });

  // case: SWHJ9-C-2183@v1
  test("[SWHJ9-C-2183] Address lookup by key transactional", async ({ request }) => {
  await expectTx(request, "Address", "findByPrimaryKey");
  });

  // case: SWHJ9-C-2184@v1
  test("[SWHJ9-C-2184] Credit card number read transactional", async ({ request }) => {
  await expectTx(request, "CreditCard", "getCardNumber");
  });

  // case: SWHJ9-C-2185@v1
  test("[SWHJ9-C-2185] Credit card number set transactional", async ({ request }) => {
  await expectTx(request, "CreditCard", "setCardNumber");
  });

  // case: SWHJ9-C-2186@v1
  test("[SWHJ9-C-2186] Credit card type read transactional", async ({ request }) => {
  await expectTx(request, "CreditCard", "getCardType");
  });

  // case: SWHJ9-C-2187@v1
  test("[SWHJ9-C-2187] Credit card data read transactional", async ({ request }) => {
  await expectTx(request, "CreditCard", "getData");
  });

  // case: SWHJ9-C-2188@v1
  test("[SWHJ9-C-2188] Line item category id read transactional", async ({ request }) => {
  await expectTx(request, "LineItem", "getCategoryId");
  });

  // case: SWHJ9-C-2189@v1
  test("[SWHJ9-C-2189] Line item product id read transactional", async ({ request }) => {
  await expectTx(request, "LineItem", "getProductId");
  });

  // case: SWHJ9-C-2190@v1
  test("[SWHJ9-C-2190] Line item item id read transactional", async ({ request }) => {
  await expectTx(request, "LineItem", "getItemId");
  });

  // case: SWHJ9-C-2191@v1
  test("[SWHJ9-C-2191] Line number read transactional", async ({ request }) => {
  await expectTx(request, "LineItem", "getLineNumber");
  });

  // case: SWHJ9-C-2192@v1
  test("[SWHJ9-C-2192] Line item quantity read transactional", async ({ request }) => {
  await expectTx(request, "LineItem", "getQuantity");
  });

  // case: SWHJ9-C-2193@v1
  test("[SWHJ9-C-2193] Shipped quantity read transactional", async ({ request }) => {
  await expectTx(request, "LineItem", "getQuantityShipped");
  });

  // case: SWHJ9-C-2194@v1
  test("[SWHJ9-C-2194] Shipped quantity update transactional", async ({ request }) => {
  await expectTx(request, "LineItem", "setQuantityShipped");
  });

  // case: SWHJ9-C-2195@v1
  test("[SWHJ9-C-2195] Line item data read transactional", async ({ request }) => {
  await expectTx(request, "LineItem", "getData");
  });

  // case: SWHJ9-C-2196@v1
  test("[SWHJ9-C-2196] Line item creation from raw values transactional", async ({ request }) => {
  await expectTx(request, "LineItem", "createFromValues");
  });

  // case: SWHJ9-C-2197@v1
  test("[SWHJ9-C-2197] Line item creation from existing transactional", async ({ request }) => {
  await expectTx(request, "LineItem", "createFromLineItem");
  });

  // case: SWHJ9-C-2198@v1
  test("[SWHJ9-C-2198] Line item find by key transactional", async ({ request }) => {
  await expectTx(request, "LineItem", "findByPrimaryKey");
  });
});
