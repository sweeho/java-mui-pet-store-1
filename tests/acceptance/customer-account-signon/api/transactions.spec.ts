import { expect, test } from "@playwright/test";
import { TXSET, desc, failure, res, uid } from "./harness";

// Written from the approved cases of customer-account-signon; each test cites its case above it.
// GET /api/account/descriptors/transactions answers { "<Bean>.<method>": "<transaction attribute>" }
// for every business method of the account beans; a method runs in a transaction when its
// attribute is Required, RequiresNew or Mandatory.

let tx: Record<string, string>;
test.beforeAll(async ({ request }) => { tx = await desc(request, "transactions"); });

test.describe("customer-account-signon: transaction attributes", () => {
  // case: SWHJ9-C-0138@v1
  test("[SWHJ9-C-0138] ShoppingClientFacade.getUserId runs within a transaction", () => {
    expect(TXSET).toContain(tx["ShoppingClientFacade.getUserId"]);
  });

  // case: SWHJ9-C-0139@v1
  test("[SWHJ9-C-0139] ShoppingClientFacade.createCustomer(String) runs within a transaction", () => {
    expect(TXSET).toContain(tx["ShoppingClientFacade.createCustomer(String)"]);
  });

  // case: SWHJ9-C-0140@v1
  test("[SWHJ9-C-0140] ShoppingClientFacade.setUserId runs within a transaction", () => {
    expect(TXSET).toContain(tx["ShoppingClientFacade.setUserId"]);
  });

  // case: SWHJ9-C-0141@v1
  test("[SWHJ9-C-0141] ShoppingClientFacade.getCustomer runs within a transaction", () => {
    expect(TXSET).toContain(tx["ShoppingClientFacade.getCustomer"]);
  });

  // case: SWHJ9-C-0159@v1
  test("[SWHJ9-C-0159] Customer.getAccount runs within a transaction", () => {
    expect(TXSET).toContain(tx["Customer.getAccount"]);
  });

  // case: SWHJ9-C-0160@v1
  test("[SWHJ9-C-0160] Customer.getProfile runs within a transaction", () => {
    expect(TXSET).toContain(tx["Customer.getProfile"]);
  });

  // case: SWHJ9-C-0161@v1
  test("[SWHJ9-C-0161] CustomerHome.remove runs within a transaction", () => {
    expect(TXSET).toContain(tx["CustomerHome.remove"]);
  });

  // case: SWHJ9-C-0162@v1
  test("[SWHJ9-C-0162] CustomerLocal.remove runs within a transaction", () => {
    expect(TXSET).toContain(tx["CustomerLocal.remove"]);
  });

  // case: SWHJ9-C-0163@v1
  test("[SWHJ9-C-0163] CustomerHome.create runs within a transaction", () => {
    expect(TXSET).toContain(tx["CustomerHome.create"]);
  });

  // case: SWHJ9-C-0164@v1
  test("[SWHJ9-C-0164] CustomerHome.findByPrimaryKey runs within a transaction", () => {
    expect(TXSET).toContain(tx["CustomerHome.findByPrimaryKey"]);
  });

  // case: SWHJ9-C-0165@v1
  test("[SWHJ9-C-0165] CustomerHome.findAll runs within a transaction", () => {
    expect(TXSET).toContain(tx["CustomerHome.findAll"]);
  });

  // case: SWHJ9-C-0166@v1
  test("[SWHJ9-C-0166] Customer.getUserId runs within a transaction", () => {
    expect(TXSET).toContain(tx["Customer.getUserId"]);
  });

  // case: SWHJ9-C-0167@v1
  test("[SWHJ9-C-0167] ProfileHome.remove runs within a transaction", () => {
    expect(TXSET).toContain(tx["ProfileHome.remove"]);
  });

  // case: SWHJ9-C-0168@v1
  test("[SWHJ9-C-0168] Profile.setPreferredLanguage runs within a transaction", () => {
    expect(TXSET).toContain(tx["Profile.setPreferredLanguage"]);
  });

  // case: SWHJ9-C-0169@v1
  test("[SWHJ9-C-0169] Profile.getMyListPreference runs within a transaction", () => {
    expect(TXSET).toContain(tx["Profile.getMyListPreference"]);
  });

  // case: SWHJ9-C-0170@v1
  test("[SWHJ9-C-0170] ProfileHome.findByPrimaryKey runs within a transaction", () => {
    expect(TXSET).toContain(tx["ProfileHome.findByPrimaryKey"]);
  });

  // case: SWHJ9-C-0179@v1
  test("[SWHJ9-C-0179] AccountHome.remove(Object) runs within a transaction", () => {
    expect(TXSET).toContain(tx["AccountHome.remove(Object)"]);
  });

  // case: SWHJ9-C-0180@v1
  test("[SWHJ9-C-0180] Account.getContactInfo runs within a transaction", () => {
    expect(TXSET).toContain(tx["Account.getContactInfo"]);
  });

  // case: SWHJ9-C-0181@v1
  test("[SWHJ9-C-0181] AccountHome.findByPrimaryKey runs within a transaction", () => {
    expect(TXSET).toContain(tx["AccountHome.findByPrimaryKey"]);
  });

  // case: SWHJ9-C-0182@v1
  test("[SWHJ9-C-0182] Account.getStatus runs within a transaction", () => {
    expect(TXSET).toContain(tx["Account.getStatus"]);
  });

  // case: SWHJ9-C-0183@v1
  test("[SWHJ9-C-0183] AccountHome.create(String,ContactInfo,CreditCard) runs within a transaction", () => {
    expect(TXSET).toContain(tx["AccountHome.create(String,ContactInfo,CreditCard)"]);
  });

  // case: SWHJ9-C-0184@v1
  test("[SWHJ9-C-0184] Account.setCreditCard runs within a transaction", () => {
    expect(TXSET).toContain(tx["Account.setCreditCard"]);
  });

  // case: SWHJ9-C-0185@v1
  test("[SWHJ9-C-0185] AccountHome.create(String) runs within a transaction", () => {
    expect(TXSET).toContain(tx["AccountHome.create(String)"]);
  });

  // case: SWHJ9-C-0186@v1
  test("[SWHJ9-C-0186] Account.getCreditCard runs within a transaction", () => {
    expect(TXSET).toContain(tx["Account.getCreditCard"]);
  });

  // case: SWHJ9-C-0187@v1
  test("[SWHJ9-C-0187] Account.remove runs within a transaction", () => {
    expect(TXSET).toContain(tx["Account.remove"]);
  });

  // case: SWHJ9-C-0189@v1
  test("[SWHJ9-C-0189] Account.setStatus(String) runs within a transaction", () => {
    expect(TXSET).toContain(tx["Account.setStatus(String)"]);
  });

  // case: SWHJ9-C-0195@v1
  test("[SWHJ9-C-0195] User.getPassword runs within a transaction", () => {
    expect(TXSET).toContain(tx["User.getPassword"]);
  });

  // case: SWHJ9-C-0196@v1
  test("[SWHJ9-C-0196] UserHome.remove(Object) runs within a transaction", () => {
    expect(TXSET).toContain(tx["UserHome.remove(Object)"]);
  });

  // case: SWHJ9-C-0197@v1
  test("[SWHJ9-C-0197] User.remove runs within a transaction", () => {
    expect(TXSET).toContain(tx["User.remove"]);
  });

  // case: SWHJ9-C-0198@v1
  test("[SWHJ9-C-0198] User.matchPassword runs within a transaction", () => {
    expect(TXSET).toContain(tx["User.matchPassword"]);
  });

  // case: SWHJ9-C-0199@v1
  test("[SWHJ9-C-0199] UserHome.findByPrimaryKey runs within a transaction", () => {
    expect(TXSET).toContain(tx["UserHome.findByPrimaryKey"]);
  });

  // case: SWHJ9-C-0200@v1
  test("[SWHJ9-C-0200] UserHome.findAllUsers runs within a transaction", () => {
    expect(TXSET).toContain(tx["UserHome.findAllUsers"]);
  });

  // case: SWHJ9-C-0201@v1
  test("[SWHJ9-C-0201] User.setPassword runs within a transaction", () => {
    expect(TXSET).toContain(tx["User.setPassword"]);
  });

  // case: SWHJ9-C-0202@v1
  test("[SWHJ9-C-0202] User.getUserName runs within a transaction", () => {
    expect(TXSET).toContain(tx["User.getUserName"]);
  });

  // case: SWHJ9-C-0204@v1
  test("[SWHJ9-C-0204] SignOn.authenticate runs within a transaction", () => {
    expect(TXSET).toContain(tx["SignOn.authenticate"]);
  });

  // case: SWHJ9-C-0279@v1
  test("[SWHJ9-C-0279] UserHome.create(String,String) runs within a transaction", () => {
    expect(TXSET).toContain(tx["UserHome.create(String,String)"]);
  });

  // case: SWHJ9-C-0171@v1
  test("[SWHJ9-C-0171] Profile.setMyListPreference has transaction attribute Required", () => {
    expect(tx["Profile.setMyListPreference"]).toBe("Required");
  });

  // case: SWHJ9-C-0172@v1
  test("[SWHJ9-C-0172] Profile.getPreferredLanguage has transaction attribute Required", () => {
    expect(tx["Profile.getPreferredLanguage"]).toBe("Required");
  });

  // case: SWHJ9-C-0173@v1
  test("[SWHJ9-C-0173] ProfileHome.create(String,String,boolean,boolean) has transaction attribute Required", () => {
    expect(tx["ProfileHome.create(String,String,boolean,boolean)"]).toBe("Required");
  });

  // case: SWHJ9-C-0174@v1
  test("[SWHJ9-C-0174] Profile.remove has transaction attribute Required", () => {
    expect(tx["Profile.remove"]).toBe("Required");
  });

  // case: SWHJ9-C-0175@v1
  test("[SWHJ9-C-0175] Profile.getBannerPreference has transaction attribute Required", () => {
    expect(tx["Profile.getBannerPreference"]).toBe("Required");
  });

  // case: SWHJ9-C-0176@v1
  test("[SWHJ9-C-0176] Profile.setBannerPreference has transaction attribute Required", () => {
    expect(tx["Profile.setBannerPreference"]).toBe("Required");
  });

  // case: SWHJ9-C-0177@v1
  test("[SWHJ9-C-0177] Profile.getFavoriteCategory has transaction attribute Required", () => {
    expect(tx["Profile.getFavoriteCategory"]).toBe("Required");
  });

  // case: SWHJ9-C-0178@v1
  test("[SWHJ9-C-0178] Profile.setFavoriteCategory has transaction attribute Required", () => {
    expect(tx["Profile.setFavoriteCategory"]).toBe("Required");
  });

  // case: SWHJ9-C-0188@v1
  test("[SWHJ9-C-0188] the contact-information update joins or starts a transaction and keeps nothing after a failure", async ({ request }) => {
    expect(TXSET).toContain(tx["Account.updateContactInfo"]);
    const id = uid("acct");
    await res(request, "account.create", { accountId: id, status: "active" });
    const f = await failure(request, "account.updateContactInfo", { accountId: id, contactInfo: { givenName: "Changed" }, inject: { fail: "midway" } });
    expect(f.error ?? f.errorType).toBeTruthy();
    const after = await res(request, "account.get", { accountId: id });
    expect(after.contactInfo?.givenName ?? null).not.toBe("Changed");
  });

  // case: SWHJ9-C-0203@v1
  test("[SWHJ9-C-0203] sign-on createUser runs within a transaction, all or nothing", async ({ request }) => {
    expect(TXSET).toContain(tx["SignOn.createUser"]);
    const name = uid("tx");
    await failure(request, "signon.createUser", { userName: name, password: "pw", inject: { fail: "midway" } });
    const found = await res(request, "user.find", { userName: name });
    expect(found).toBeNull();
  });
});
