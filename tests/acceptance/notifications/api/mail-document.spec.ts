import { expect, test } from "@playwright/test";
import { DTD, PUBLIC_ID, fails, mailXml, res, reset } from "./harness";

const M = { address: "a@example.invalid", subject: "Hello", content: "<p>Body</p>" };

test.beforeEach(async ({ request }) => reset(request));

test.describe("notifications: mail data source", () => {


});

test.describe("notifications: Mail XML document", () => {
  // case: SWHJ9-C-0718@v1
  test("[SWHJ9-C-0718] an outgoing mail is a Mail document with address, subject and content", async ({ request }) => {
    const xml: string = await res(request, "mail.toXml", M);
    expect(xml).toMatch(/<Mail>\s*<Address>a@example\.invalid<\/Address>\s*<Subject>Hello<\/Subject>\s*<Content>/);
    expect(xml).toContain("Body");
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


  // case: SWHJ9-C-0745@v1
  test("[SWHJ9-C-0745] the elements are named Mail, Address, Subject and Content", async ({ request }) => {
    const c = await res(request, "mail.constants");
    expect(c.elements).toEqual({ mail: "Mail", address: "Address", subject: "Subject", content: "Content" });
    const xml: string = await res(request, "mail.toXml", M);
    for (const n of ["Mail", "Address", "Subject", "Content"]) expect(xml).toContain(`</${n}>`);
  });



  // case: SWHJ9-C-0748@v1
  test("[SWHJ9-C-0748] with no entity catalog URL the public id and default system id are used; with one, its URL", async ({ request }) => {
    const none: string = await res(request, "mail.toXml", M);
    expect(none).toContain(`PUBLIC "${PUBLIC_ID}" "${DTD}"`);
    const cat: string = await res(request, "mail.toXml", { ...M, catalogUrl: "http://localhost:8000/opc/EntityCatalog.jsp" });
    expect(cat).toContain("http://localhost:8000/opc/EntityCatalog.jsp");
  });



  // case: SWHJ9-C-0751@v1
  test("[SWHJ9-C-0751] an element named Mail is read; any other element is refused with 'Mail element expected.'", async ({ request }) => {
    const ok = await res(request, "mail.fromXml", { xml: "<Mail><Address>a</Address><Subject>s</Subject><Content>c</Content></Mail>", validate: false });
    expect(ok).toMatchObject({ address: "a", subject: "s", content: "c" });
    const e = await fails(request, "mail.fromXml", { xml: "<Letter/>", validate: false });
    expect(e.error).toContain("Mail element expected.");
  });

});
