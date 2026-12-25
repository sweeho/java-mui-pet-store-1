import { expect, test } from "@playwright/test";
import { DTD, PUBLIC_ID, fails, mailXml, res, reset } from "./harness";

const M = { address: "a@example.invalid", subject: "Hello", content: "<p>Body</p>" };

test.beforeEach(async ({ request }) => reset(request));

test.describe("notifications: mail data source", () => {
  // case: SWHJ9-C-0697@v1
  test("[SWHJ9-C-0697] data source holds content and mime type as given", async ({ request }) => {
    const r = await res(request, "mail.dataSource", { content: "héllo wörld", mimeType: "text/plain" });
    expect(r.content).toBe("héllo wörld");
    expect(r.contentType).toBe("text/plain");
    expect(r.bytes).toEqual([...Buffer.from("héllo wörld", "utf8")]);
  });

  // case: SWHJ9-C-0698@v1
  test("[SWHJ9-C-0698] mime type is returned unchanged", async ({ request }) => {
    const r = await res(request, "mail.dataSource", { content: "x", mimeType: "text/html" });
    expect(r.contentType).toBe("text/html");
  });

  // case: SWHJ9-C-0730@v1
  test("[SWHJ9-C-0730] data source with no data fails with 'no data', otherwise streams the bytes", async ({ request }) => {
    const e = await fails(request, "mail.dataSource.read", { noData: true });
    expect(e.error).toContain("no data");
    const r = await res(request, "mail.dataSource.read", { content: "abc", mimeType: "text/plain" });
    expect(r.bytes).toEqual([97, 98, 99]);
  });
});

test.describe("notifications: Mail XML document", () => {
  // case: SWHJ9-C-0718@v1
  test("[SWHJ9-C-0718] an outgoing mail is a Mail document with address, subject and content", async ({ request }) => {
    const xml: string = await res(request, "mail.toXml", M);
    expect(xml).toMatch(/<Mail>\s*<Address>a@example\.invalid<\/Address>\s*<Subject>Hello<\/Subject>\s*<Content>/);
    expect(xml).toContain("Body");
  });

  // case: SWHJ9-C-0705@v1
  test("[SWHJ9-C-0705] a serialization failure is wrapped in an XML document exception", async ({ request }) => {
    const e = await fails(request, "mail.toXml", { ...M, inject: { fail: "serialize" } });
    expect(e.errorType).toBe("XMLDocumentException");
  });

  // case: SWHJ9-C-0706@v1
  test("[SWHJ9-C-0706] Mail children are in the order Address, Subject, Content", async ({ request }) => {
    const xml: string = await res(request, "mail.toXml", M);
    const a = xml.indexOf("<Address>");
    const s = xml.indexOf("<Subject>");
    const c = xml.indexOf("<Content>");
    expect(a).toBeGreaterThan(xml.indexOf("<Mail>"));
    expect(s).toBeGreaterThan(a);
    expect(c).toBeGreaterThan(s);
  });

  // case: SWHJ9-C-0723@v1
  test("[SWHJ9-C-0723] the DTD makes Mail the root element", async ({ request }) => {
    const ok = await res(request, "mail.fromXml", { xml: mailXml(M.address, M.subject, "c"), validate: true });
    expect(ok.address).toBe(M.address);
    const bad = `<?xml version="1.0"?><!DOCTYPE Mail PUBLIC "${PUBLIC_ID}" "${DTD}"><Letter><Address>a</Address><Subject>s</Subject><Content>c</Content></Letter>`;
    await fails(request, "mail.fromXml", { xml: bad, validate: true });
  });

  // case: SWHJ9-C-0742@v1
  test("[SWHJ9-C-0742] the declared DTD public id", async ({ request }) => {
    const c = await res(request, "mail.constants");
    expect(c.publicId).toBe("-//Sun Microsystems, Inc. - J2EE Blueprints Group//DTD OPC Mail 1.0//EN");
    const xml: string = await res(request, "mail.toXml", M);
    expect(xml).toContain(`PUBLIC "${PUBLIC_ID}"`);
  });

  // case: SWHJ9-C-0743@v1
  test("[SWHJ9-C-0743] the default DTD system id", async ({ request }) => {
    const c = await res(request, "mail.constants");
    expect(c.defaultSystemId).toBe("/com/sun/j2ee/blueprints/mailer/rsrc/schemas/Mail.dtd");
  });

  // case: SWHJ9-C-0744@v1
  test("[SWHJ9-C-0744] validation is on by default and an invalid document is rejected", async ({ request }) => {
    const c = await res(request, "mail.constants");
    expect(c.validateByDefault).toBe(true);
    const invalid = `<?xml version="1.0"?><!DOCTYPE Mail PUBLIC "${PUBLIC_ID}" "${DTD}"><Mail><Subject>s</Subject><Address>a</Address><Content>c</Content></Mail>`;
    await fails(request, "mail.fromXml", { xml: invalid });
  });

  // case: SWHJ9-C-0745@v1
  test("[SWHJ9-C-0745] the elements are named Mail, Address, Subject and Content", async ({ request }) => {
    const c = await res(request, "mail.constants");
    expect(c.elements).toEqual({ mail: "Mail", address: "Address", subject: "Subject", content: "Content" });
    const xml: string = await res(request, "mail.toXml", M);
    for (const n of ["Mail", "Address", "Subject", "Content"]) expect(xml).toContain(`</${n}>`);
  });

  // case: SWHJ9-C-0746@v1
  test("[SWHJ9-C-0746] a Mail stores address, subject and content as given", async ({ request }) => {
    const r = await res(request, "mail.build", M);
    expect(r).toMatchObject(M);
  });

  // case: SWHJ9-C-0747@v1
  test("[SWHJ9-C-0747] serialization without a catalog uses the default DTD system id", async ({ request }) => {
    const xml: string = await res(request, "mail.toXml", M);
    expect(xml).toContain(`"${DTD}"`);
  });

  // case: SWHJ9-C-0748@v1
  test("[SWHJ9-C-0748] with no entity catalog URL the public id and default system id are used; with one, its URL", async ({ request }) => {
    const none: string = await res(request, "mail.toXml", M);
    expect(none).toContain(`PUBLIC "${PUBLIC_ID}" "${DTD}"`);
    const cat: string = await res(request, "mail.toXml", { ...M, catalogUrl: "http://localhost:8000/opc/EntityCatalog.jsp" });
    expect(cat).toContain("http://localhost:8000/opc/EntityCatalog.jsp");
  });

  // case: SWHJ9-C-0749@v1
  test("[SWHJ9-C-0749] fromXML defaults to no catalog and validating", async ({ request }) => {
    const ok = await res(request, "mail.fromXml", { xml: mailXml(M.address, M.subject, "c") });
    expect(ok).toMatchObject({ address: M.address, subject: M.subject, content: "c" });
    const invalid = `<?xml version="1.0"?><!DOCTYPE Mail PUBLIC "${PUBLIC_ID}" "${DTD}"><Mail><Address>a</Address></Mail>`;
    await fails(request, "mail.fromXml", { xml: invalid });
  });

  // case: SWHJ9-C-0750@v1
  test("[SWHJ9-C-0750] a new document gets the Mail element appended as root", async ({ request }) => {
    const xml: string = await res(request, "mail.toXml", M);
    const body = xml.replace(/<\?xml[^>]*\?>/, "").replace(/<!DOCTYPE[^>]*>/, "").trim();
    expect(body.startsWith("<Mail>")).toBe(true);
    expect(body.endsWith("</Mail>")).toBe(true);
  });

  // case: SWHJ9-C-0751@v1
  test("[SWHJ9-C-0751] an element named Mail is read; any other element is refused with 'Mail element expected.'", async ({ request }) => {
    const ok = await res(request, "mail.fromXml", { xml: "<Mail><Address>a</Address><Subject>s</Subject><Content>c</Content></Mail>", validate: false });
    expect(ok).toMatchObject({ address: "a", subject: "s", content: "c" });
    const e = await fails(request, "mail.fromXml", { xml: "<Letter/>", validate: false });
    expect(e.error).toContain("Mail element expected.");
  });

  // case: SWHJ9-C-0774@v1
  test("[SWHJ9-C-0774] an XML document exception while parsing is rethrown wrapped, with the root cause on stderr", async ({ request }) => {
    const b = await fails(request, "mail.fromXml", { xml: "<Mail><Address>", validate: false });
    expect(b.errorType).toBe("XMLDocumentException");
    expect((b.stderr ?? []).join("\n").length).toBeGreaterThan(0);
  });
});
