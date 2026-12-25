import { expect, test } from "@playwright/test";
import { failure, insert, res, rows, run, uid } from "./harness";

// Written from the approved cases of customer-account-signon (stored accounts, customers, profiles,
// sign-on users and the operations that create them); each test cites its case above it.
// Tables of POST /api/account/db/insert and /rows: contact_info { id }, credit_card { id },
// account { account_id, status, contact_info_id, credit_card_id }, profile { profile_id,
// preferred_language, favorite_category?, my_list_preference, banner_preference },
// sign_on { user_name, password }, customer { user_id, account_id, profile_id }.
// Operations (POST /api/account/ops/{name}):
//   user.create { userName, password } / user.signOn { userName, password } -> { accepted }
//   customer.create { userId } -> { userId, accountId, profileId }; customer.createFull { userId, password?,
//     contactInfo?, creditCard?, profileInfo? }; customer.get { userId } -> customer | null;
//   customer.remove { userId }; customer.update { userId, contactInfo?, creditCard?, profileInfo? }
//   account.create { status?, contactInfo?, creditCard?, contactInfoId?, creditCardId? } -> { accountId };
//   account.get { accountId } -> { status, contactInfoId, creditCardId, contactInfo, creditCard } | null
//   profile.create { ... } / profile.get { profileId }.   `inject` forces a failure:
//   { fail: "lookup" | "create" | "remove" | "naming" | "finder" | "midway", target?, message? }.

async function parents(request: Parameters<typeof insert>[0]) {
  const contactId = uid("ci");
  const cardId = uid("cc");
  expect((await insert(request, "contact_info", { id: contactId })).accepted, "contact stored").toBe(true);
  expect((await insert(request, "credit_card", { id: cardId })).accepted, "card stored").toBe(true);
  return { contactId, cardId };
}
const acct = (id: string, status: string | undefined, p: { contactId: string; cardId: string }) => ({
  account_id: id, status, contact_info_id: p.contactId, credit_card_id: p.cardId,
});
async function profile(request: Parameters<typeof insert>[0]) {
  const id = uid("pf");
  expect((await insert(request, "profile", { profile_id: id, preferred_language: "en_US", my_list_preference: 1, banner_preference: 1 })).accepted).toBe(true);
  return id;
}
async function account(request: Parameters<typeof insert>[0]) {
  const p = await parents(request);
  const id = uid("ac");
  expect((await insert(request, "account", acct(id, "Active", p))).accepted).toBe(true);
  return id;
}

test.describe("customer-account-signon: accounts, customers and profiles", () => {
  // case: SWHJ9-C-2467@v1
  test("[SWHJ9-C-2467] a complete account is stored and read back with the same values", async ({ request }) => {
    const p = await parents(request);
    const id = uid("ac");
    expect((await insert(request, "account", acct(id, "Active", p))).accepted).toBe(true);
    const r = await rows(request, "account", { account_id: id });
    expect(r).toHaveLength(1);
    expect(r[0]).toMatchObject({ account_id: id, status: "Active", contact_info_id: p.contactId, credit_card_id: p.cardId });
  });

  // case: SWHJ9-C-2468@v1
  test("[SWHJ9-C-2468] an account without a status is refused and nothing is stored", async ({ request }) => {
    const p = await parents(request);
    const id = uid("ac");
    const r = await insert(request, "account", acct(id, undefined, p));
    expect(r.accepted).toBe(false);
    expect(await rows(request, "account", { account_id: id })).toHaveLength(0);
  });

  // case: SWHJ9-C-2469@v1
  test("[SWHJ9-C-2469] an account pointing to an unknown credit card is refused and nothing is stored", async ({ request }) => {
    const contactId = uid("ci");
    await insert(request, "contact_info", { id: contactId });
    const id = uid("ac");
    const r = await insert(request, "account", { account_id: id, status: "Active", contact_info_id: contactId, credit_card_id: uid("nocard") });
    expect(r.accepted).toBe(false);
    expect(await rows(request, "account", { account_id: id })).toHaveLength(0);
  });

  // case: SWHJ9-C-2470@v1
  test("[SWHJ9-C-2470] a 41-character account id is refused and a 40-character one is accepted", async ({ request }) => {
    const p = await parents(request);
    const long = "a".repeat(41);
    expect((await insert(request, "account", acct(long, "Active", p))).accepted).toBe(false);
    const ok = uid("k").padEnd(40, "z").slice(0, 40);
    expect((await insert(request, "account", acct(ok, "Active", p))).accepted).toBe(true);
  });

  // case: SWHJ9-C-2471@v1
  test("[SWHJ9-C-2471] a complete customer is stored and read back with the same references", async ({ request }) => {
    const userName = uid("cu");
    await res(request, "user.create", { userName, password: "pw" });
    const a = await account(request);
    const pf = await profile(request);
    expect((await insert(request, "customer", { user_id: userName, account_id: a, profile_id: pf })).accepted).toBe(true);
    const r = await rows(request, "customer", { user_id: userName });
    expect(r).toHaveLength(1);
    expect(r[0]).toMatchObject({ user_id: userName, account_id: a, profile_id: pf });
  });

  // case: SWHJ9-C-2472@v1
  test("[SWHJ9-C-2472] a customer with an unknown sign-on user is refused and nothing is stored", async ({ request }) => {
    const ghost = uid("ghost");
    const r = await insert(request, "customer", { user_id: ghost, account_id: await account(request), profile_id: await profile(request) });
    expect(r.accepted).toBe(false);
    expect(await rows(request, "customer", { user_id: ghost })).toHaveLength(0);
  });

  // case: SWHJ9-C-2473@v1
  test("[SWHJ9-C-2473] a customer without a profile is refused and nothing is stored", async ({ request }) => {
    const userName = uid("cu");
    await res(request, "user.create", { userName, password: "pw" });
    const r = await insert(request, "customer", { user_id: userName, account_id: await account(request) });
    expect(r.accepted).toBe(false);
    expect(await rows(request, "customer", { user_id: userName })).toHaveLength(0);
  });

  // case: SWHJ9-C-2474@v1
  test("[SWHJ9-C-2474] a 51-character user id is refused and a 50-character one is accepted", async ({ request }) => {
    const a = await account(request);
    const pf = await profile(request);
    expect((await insert(request, "customer", { user_id: "u".repeat(51), account_id: a, profile_id: pf })).accepted).toBe(false);
    const name50 = uid("u").padEnd(50, "z").slice(0, 50);
    await res(request, "user.create", { userName: name50, password: "pw" });
    expect((await insert(request, "customer", { user_id: name50, account_id: a, profile_id: pf })).accepted).toBe(true);
  });

  // case: SWHJ9-C-2475@v1
  test("[SWHJ9-C-2475] a profile without a favorite category is stored with the category empty", async ({ request }) => {
    const id = uid("pf");
    expect((await insert(request, "profile", { profile_id: id, preferred_language: "en_US", my_list_preference: 1, banner_preference: 1 })).accepted).toBe(true);
    const r = await rows(request, "profile", { profile_id: id });
    expect(r).toHaveLength(1);
    expect(r[0].favorite_category ?? null).toBeNull();
  });

  // case: SWHJ9-C-2476@v1
  test("[SWHJ9-C-2476] a second profile with the same identifier is refused and the first stays unchanged", async ({ request }) => {
    const id = uid("pf");
    const base = { profile_id: id, preferred_language: "en_US", my_list_preference: 1, banner_preference: 1 };
    expect((await insert(request, "profile", base)).accepted).toBe(true);
    expect((await insert(request, "profile", { ...base, preferred_language: "ja_JP" })).accepted).toBe(false);
    const r = await rows(request, "profile", { profile_id: id });
    expect(r).toHaveLength(1);
    expect(r[0].preferred_language).toBe("en_US");
  });

  // case: SWHJ9-C-2477@v1
  test("[SWHJ9-C-2477] a profile without a preferred language is refused", async ({ request }) => {
    const id = uid("pf");
    expect((await insert(request, "profile", { profile_id: id, my_list_preference: 1, banner_preference: 1 })).accepted).toBe(false);
    expect(await rows(request, "profile", { profile_id: id })).toHaveLength(0);
  });

  // case: SWHJ9-C-2478@v1
  test("[SWHJ9-C-2478] a profile without a banner preference is refused", async ({ request }) => {
    const id = uid("pf");
    expect((await insert(request, "profile", { profile_id: id, preferred_language: "en_US", my_list_preference: 1 })).accepted).toBe(false);
    expect(await rows(request, "profile", { profile_id: id })).toHaveLength(0);
  });

  // case: SWHJ9-C-2686@v1
  test("[SWHJ9-C-2686] a profile created with ja_JP, CATS, my-list false and banner true is read back unchanged", async ({ request }) => {
    const created = await res(request, "profile.create", { preferredLanguage: "ja_JP", favoriteCategory: "CATS", myListPreference: false, bannerPreference: true });
    const p = await res(request, "profile.get", { profileId: created.profileId });
    expect(p).toMatchObject({ preferredLanguage: "ja_JP", favoriteCategory: "CATS", myListPreference: false, bannerPreference: true });
  });
});

// A stored hash: text that is not the password, does not contain it, and is long, with no spaces.
const isHash = (v: unknown, plain: string) =>
  typeof v === "string" && v !== plain && !v.includes(plain) && v.length >= 32 && !/\s/.test(v);

test.describe("customer-account-signon: sign-on users", () => {
  // case: SWHJ9-C-2479@v1
  test("[SWHJ9-C-2479] a password is stored only as a salted hash and the readable text appears in no column", async ({ request }) => {
    const userName = uid("pw");
    await res(request, "user.create", { userName, password: "secret1" });
    const r = await rows(request, "sign_on", { user_name: userName });
    expect(r).toHaveLength(1);
    expect(JSON.stringify(r[0])).not.toContain("secret1");
    expect(isHash(r[0].password, "secret1")).toBe(true);
    const other = uid("pw");
    await res(request, "user.create", { userName: other, password: "secret1" });
    const r2 = await rows(request, "sign_on", { user_name: other });
    expect(r2[0].password, "salted: same password, different hash").not.toBe(r[0].password);
  });

  // case: SWHJ9-C-2480@v1
  test("[SWHJ9-C-2480] signing on with the original password succeeds", async ({ request }) => {
    const userName = uid("so");
    await res(request, "user.create", { userName, password: "pw-ok" });
    expect((await res(request, "user.signOn", { userName, password: "pw-ok" })).accepted).toBe(true);
  });

  // case: SWHJ9-C-2481@v1
  test("[SWHJ9-C-2481] signing on with another password is refused", async ({ request }) => {
    const userName = uid("so");
    await res(request, "user.create", { userName, password: "pw-ok" });
    const b = await run(request, "user.signOn", { userName, password: "pw-other" });
    expect(b.result?.accepted ?? false).toBe(false);
  });

  // case: SWHJ9-C-2482@v1
  test("[SWHJ9-C-2482] two users saved with the same password have different stored hashes", async ({ request }) => {
    const a = uid("sa");
    const b = uid("sb");
    await res(request, "user.create", { userName: a, password: "same-pw" });
    await res(request, "user.create", { userName: b, password: "same-pw" });
    const ra = await rows(request, "sign_on", { user_name: a });
    const rb = await rows(request, "sign_on", { user_name: b });
    expect(ra[0].password).toBeTruthy();
    expect(ra[0].password).not.toBe(rb[0].password);
  });

  // case: SWHJ9-C-2483@v1
  test("[SWHJ9-C-2483] a second user with an existing user name is refused and one user remains", async ({ request }) => {
    const userName = uid("du");
    await res(request, "user.create", { userName, password: "pw" });
    await failure(request, "user.create", { userName, password: "pw2" });
    expect(await rows(request, "sign_on", { user_name: userName })).toHaveLength(1);
  });

  // case: SWHJ9-C-2823@v1
  test("[SWHJ9-C-2823] a created user's password is stored only as a salted one-way hash", async ({ request }) => {
    const userName = uid("hh");
    await res(request, "user.create", { userName, password: "Plain-pw-7" });
    const r = await rows(request, "sign_on", { user_name: userName });
    expect(isHash(r[0].password, "Plain-pw-7")).toBe(true);
    expect(JSON.stringify(r[0])).not.toContain("Plain-pw-7");
    const other = uid("hh");
    await res(request, "user.create", { userName: other, password: "Plain-pw-7" });
    const r2 = await rows(request, "sign_on", { user_name: other });
    expect(r2[0].password, "salted: same password, different hash").not.toBe(r[0].password);
  });

  // case: SWHJ9-C-2824@v1
  test("[SWHJ9-C-2824] creating a user with an existing name is rejected with an error and nothing is saved", async ({ request }) => {
    const userName = uid("dn");
    await res(request, "user.create", { userName, password: "pw" });
    const b = await failure(request, "user.create", { userName, password: "other" });
    expect(b.error).toBeTruthy();
    expect(await rows(request, "sign_on", { user_name: userName })).toHaveLength(1);
  });

  // case: SWHJ9-C-2825@v1
  test("[SWHJ9-C-2825] creating a user with an empty name is rejected with an error", async ({ request }) => {
    const b = await failure(request, "user.create", { userName: "", password: "pw" });
    expect(b.error).toBeTruthy();
  });
});

test.describe("customer-account-signon: customer, account and profile operations", () => {
  // case: SWHJ9-C-2497@v1
  test("[SWHJ9-C-2497] a new customer gets an Active account and a default profile linked to it", async ({ request }) => {
    const userId = uid("nc");
    const c = await res(request, "customer.create", { userId });
    const a = await res(request, "account.get", { accountId: c.accountId });
    expect(a.status).toBe("Active");
    const p = await res(request, "profile.get", { profileId: c.profileId });
    const d = await res(request, "profileInfo.defaults", {});
    expect(p).toMatchObject({ preferredLanguage: d.preferredLanguage, myListPreference: d.myListPreference, bannerPreference: d.bannerPreference });
    const got = await res(request, "customer.get", { userId });
    expect(got).toMatchObject({ accountId: c.accountId, profileId: c.profileId });
  });

  // case: SWHJ9-C-2498@v1
  test("[SWHJ9-C-2498] customer creation fails with the lookup message followed by the cause", async ({ request }) => {
    const b = await failure(request, "customer.create", { userId: uid("nc"), inject: { fail: "lookup", message: "boom-cause" } });
    expect(b.error).toMatch(/^could not lookup ejb\. Exception is /);
    expect(b.error).toContain("boom-cause");
  });

  // case: SWHJ9-C-2499@v1
  test("[SWHJ9-C-2499] removing a customer is accepted and the customer no longer exists", async ({ request }) => {
    const userId = uid("rm");
    await res(request, "customer.createFull", { userId });
    await res(request, "customer.remove", { userId });
    expect((await res(request, "customer.get", { userId })) ?? null).toBeNull();
  });

  // case: SWHJ9-C-2500@v1
  test("[SWHJ9-C-2500] the account and the profile still exist after the customer is removed", async ({ request }) => {
    const userId = uid("rm");
    const c = await res(request, "customer.createFull", { userId });
    await res(request, "customer.remove", { userId });
    expect(await res(request, "account.get", { accountId: c.accountId })).not.toBeNull();
    expect(await res(request, "profile.get", { profileId: c.profileId })).not.toBeNull();
  });

  // case: SWHJ9-C-2586@v1
  test("[SWHJ9-C-2586] an account created with a status holds the status, a contact info and a credit card", async ({ request }) => {
    const r = await res(request, "account.create", { status: "Active" });
    const a = await res(request, "account.get", { accountId: r.accountId });
    expect(a.status).toBe("Active");
    expect(a.contactInfoId ?? a.contactInfo).toBeTruthy();
    expect(a.creditCardId ?? a.creditCard).toBeTruthy();
  });

  // case: SWHJ9-C-2587@v1
  test("[SWHJ9-C-2587] account creation fails with the contact info error when contact or card cannot be created", async ({ request }) => {
    const b = await failure(request, "account.create", { status: "Active", inject: { fail: "naming" } });
    expect(b.error).toBe("ContactInfoEJB error: naming exception looking up contact info or credit card");
  });

  // case: SWHJ9-C-2681@v1
  test("[SWHJ9-C-2681] a failed creation of customer, account and profile saves none of them", async ({ request }) => {
    const accounts = (await rows(request, "account")).length;
    const profiles = (await rows(request, "profile")).length;
    const userId = uid("fc");
    await failure(request, "customer.createFull", { userId, inject: { fail: "create", target: "profile" } });
    expect(await rows(request, "customer", { user_id: userId })).toHaveLength(0);
    expect(await rows(request, "account")).toHaveLength(accounts);
    expect(await rows(request, "profile")).toHaveLength(profiles);
  });

  // case: SWHJ9-C-2682@v1
  test("[SWHJ9-C-2682] a removal that fails part way leaves the customer data exactly as before", async ({ request }) => {
    const userId = uid("fr");
    await res(request, "customer.createFull", { userId });
    const before = await res(request, "customer.get", { userId });
    await failure(request, "customer.remove", { userId, inject: { fail: "midway" } });
    expect(await res(request, "customer.get", { userId })).toEqual(before);
  });

  // case: SWHJ9-C-2683@v1
  test("[SWHJ9-C-2683] a reader never sees a mix of old and new contact values", async ({ request }) => {
    const userId = uid("rd");
    const old = { givenName: "Old", familyName: "Old", city: "Old" };
    const nu = { givenName: "New", familyName: "New", city: "New" };
    await res(request, "customer.createFull", { userId, contactInfo: old });
    const reads: Array<Record<string, unknown>> = [];
    const readers = Array.from({ length: 20 }, async () => {
      const c = await res(request, "customer.get", { userId });
      reads.push(c.contactInfo);
    });
    await Promise.all([res(request, "customer.update", { userId, contactInfo: nu }), ...readers]);
    for (const r of reads) {
      const kinds = new Set([r.givenName, r.familyName, r.city]);
      expect(kinds.size, JSON.stringify(r)).toBe(1);
    }
  });

  // case: SWHJ9-C-2713@v1
  test("[SWHJ9-C-2713] an account created with contact info and a credit card shows exactly them", async ({ request }) => {
    const contactInfo = { givenName: "Ann", familyName: "Lee", city: "Sunville" };
    const creditCard = { number: "4111-1111", type: "Duke Express" };
    const r = await res(request, "account.create", { status: "Active", contactInfo, creditCard });
    const a = await res(request, "account.get", { accountId: r.accountId });
    expect(a.contactInfo).toMatchObject(contactInfo);
    expect(a.creditCard).toMatchObject(creditCard);
  });

  // case: SWHJ9-C-2831@v1
  test("[SWHJ9-C-2831] an account created with status, contact info and card holds the status and links to both", async ({ request }) => {
    const p = await parents(request);
    const r = await res(request, "account.create", { status: "Active", contactInfoId: p.contactId, creditCardId: p.cardId });
    const a = await res(request, "account.get", { accountId: r.accountId });
    expect(a).toMatchObject({ status: "Active", contactInfoId: p.contactId, creditCardId: p.cardId });
  });

  // case: SWHJ9-C-2832@v1
  test("[SWHJ9-C-2832] an account created with the status X is read back with the status X", async ({ request }) => {
    const r = await res(request, "account.create", { status: "X" });
    expect((await res(request, "account.get", { accountId: r.accountId })).status).toBe("X");
  });

  // case: SWHJ9-C-2833@v1
  test("[SWHJ9-C-2833] an account created with no status is read back with no status", async ({ request }) => {
    const r = await res(request, "account.create", { status: null });
    expect((await res(request, "account.get", { accountId: r.accountId })).status ?? null).toBeNull();
  });
});
