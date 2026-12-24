import { expect, test } from "@playwright/test";
import { insert, pad, res, rows, uid } from "./harness";

// Written from the approved cases of customer-account-signon (tables); each test cites its case
// above it. Tables: contact_info, credit_card, account, profile, signon_user, customer.
// db/insert answers { accepted, error? }; `db/new-contact` and `db/new-card` (ops) insert a valid
// contact_info / credit_card row and answer { contactId } / { cardId }.

const mkContact = async (r: Parameters<typeof res>[0]) => (await res(r, "db/new-contact")).contactId as string;
const mkCard = async (r: Parameters<typeof res>[0]) => (await res(r, "db/new-card")).cardId as string;
const mkAccount = async (r: Parameters<typeof res>[0]) => {
  const id = uid("ac");
  const out = await insert(r, "account", { account_id: id, status: "active", contact_id: await mkContact(r), card_id: await mkCard(r) });
  expect(out.accepted).toBe(true);
  return id;
};
const mkProfile = async (r: Parameters<typeof res>[0]) => {
  const id = uid("pr");
  expect((await insert(r, "profile", { profile_id: id, preferred_language: "en_US", favorite_category: "DOGS", my_list_preference: 1, banner_preference: 1 })).accepted).toBe(true);
  return id;
};
const mkUser = async (r: Parameters<typeof res>[0]) => {
  const id = uid("us");
  expect((await insert(r, "signon_user", { username: id, password: "pw" })).accepted).toBe(true);
  return id;
};

test.describe("customer-account-signon: data model", () => {
  // case: SWHJ9-C-0001@v1
  test("[SWHJ9-C-0001] an account needs account_id, status, contact_id and card_id, referencing contact_info and credit_card", async ({ request }) => {
    const contact_id = await mkContact(request);
    const card_id = await mkCard(request);
    const id = uid("ac");
    const ok = { account_id: id, status: "active", contact_id, card_id };
    for (const k of ["status", "contact_id", "card_id"]) {
      expect((await insert(request, "account", { ...ok, account_id: uid("ac"), [k]: null })).accepted, `null ${k}`).toBe(false);
    }
    expect((await insert(request, "account", { ...ok, account_id: uid("ac"), contact_id: "no-such-contact" })).accepted).toBe(false);
    expect((await insert(request, "account", { ...ok, account_id: uid("ac"), card_id: "no-such-card" })).accepted).toBe(false);
    expect((await insert(request, "account", { ...ok, account_id: pad(41) })).accepted).toBe(false);
    expect((await insert(request, "account", { ...ok, account_id: uid("ac"), status: pad(21) })).accepted).toBe(false);
    expect((await insert(request, "account", ok)).accepted).toBe(true);
    expect((await rows(request, "account", { account_id: id })).length).toBe(1);
  });

  // case: SWHJ9-C-0002@v1
  test("[SWHJ9-C-0002] a customer keyed by user_id references signon_user, account and profile", async ({ request }) => {
    const user = await mkUser(request);
    const account_id = await mkAccount(request);
    const profile_id = await mkProfile(request);
    expect((await insert(request, "customer", { user_id: uid("nouser"), account_id, profile_id })).accepted).toBe(false);
    expect((await insert(request, "customer", { user_id: user, account_id: "no-such", profile_id })).accepted).toBe(false);
    expect((await insert(request, "customer", { user_id: user, account_id, profile_id: "no-such" })).accepted).toBe(false);
    expect((await insert(request, "customer", { user_id: user, account_id: null, profile_id })).accepted).toBe(false);
    expect((await insert(request, "customer", { user_id: user, account_id, profile_id })).accepted).toBe(true);
    const long = pad(50, "u");
    expect((await insert(request, "signon_user", { username: long, password: "pw" })).accepted).toBe(true);
    expect((await insert(request, "customer", { user_id: long, account_id: await mkAccount(request), profile_id: await mkProfile(request) })).accepted).toBe(true);
  });

  // case: SWHJ9-C-0003@v1
  test("[SWHJ9-C-0003] a profile has a unique mandatory id, mandatory language and flags, optional favorite category", async ({ request }) => {
    const ok = (id: string) => ({ profile_id: id, preferred_language: "en_US", favorite_category: "CATS", my_list_preference: 1, banner_preference: 0 });
    for (const k of ["preferred_language", "my_list_preference", "banner_preference"]) {
      expect((await insert(request, "profile", { ...ok(uid("pr")), [k]: null })).accepted, `null ${k}`).toBe(false);
    }
    const id = uid("pr");
    expect((await insert(request, "profile", ok(id))).accepted).toBe(true);
    expect((await insert(request, "profile", ok(id))).accepted).toBe(false);
    expect((await insert(request, "profile", { ...ok(uid("pr")), favorite_category: null })).accepted).toBe(true);
    expect((await insert(request, "profile", ok(pad(41)))).accepted).toBe(false);
    expect((await insert(request, "profile", { ...ok(uid("pr")), preferred_language: pad(11) })).accepted).toBe(false);
    expect((await insert(request, "profile", { ...ok(uid("pr")), favorite_category: pad(11) })).accepted).toBe(false);
  });

  // case: SWHJ9-C-0004@v1
  test("[SWHJ9-C-0004] a sign-on user has a unique username and a password, each at most 50 characters", async ({ request }) => {
    const name = uid("alice");
    expect((await insert(request, "signon_user", { username: name, password: "pw" })).accepted).toBe(true);
    expect((await insert(request, "signon_user", { username: name, password: "pw" })).accepted).toBe(false);
    expect((await insert(request, "signon_user", { username: uid("n"), password: null })).accepted).toBe(false);
    expect((await insert(request, "signon_user", { username: pad(51), password: "pw" })).accepted).toBe(false);
    expect((await insert(request, "signon_user", { username: uid("n"), password: pad(51) })).accepted).toBe(false);
    expect((await rows(request, "signon_user", { username: name })).length).toBe(1);
  });
});
