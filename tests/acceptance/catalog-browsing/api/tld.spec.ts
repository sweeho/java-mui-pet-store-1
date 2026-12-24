import { expect, test } from "@playwright/test";
import { attr, res, tld } from "./harness";

// Written from the approved cases of catalog-browsing (the vendored JSTL tag descriptors); each test
// cites its case above it. A descriptor is read at GET /api/catalog/descriptors/tld/{c|c_rt|fmt|fmt_rt}/{tag}.

test.describe("catalog-browsing: tag descriptors", () => {
  // case: SWHJ9-C-1551@v1
  test("[SWHJ9-C-1551] otherwise runs its body when every when condition is false", async ({ request }) => {
    const r = await res(request, "tag.choose", { whens: [{ test: false, body: "A" }, { test: false, body: "B" }], otherwise: "OTHER" });
    expect(r.output).toBe("OTHER");
  });

  // case: SWHJ9-C-1578@v1
  test("[SWHJ9-C-1578] when inside choose includes its body only when the condition is true", async ({ request }) => {
    const yes = await res(request, "tag.choose", { whens: [{ test: true, body: "SHOWN" }], otherwise: "NO" });
    expect(yes.output).toBe("SHOWN");
    const no = await res(request, "tag.choose", { whens: [{ test: false, body: "SHOWN" }], otherwise: "NO" });
    expect(no.output).not.toContain("SHOWN");
  });

  // case: SWHJ9-C-1550@v1
  test("[SWHJ9-C-1550] out tag escapeXml attribute", async ({ request }) => {
    const d = await tld(request, "c_rt", "out");
    expect(d.name).toBe("out");
    attr(d, "escapeXml", { required: false, rtexprvalue: true });
  });

  // case: SWHJ9-C-1552@v1
  test("[SWHJ9-C-1552] param name required", async ({ request }) => {
    const d = await tld(request, "c_rt", "param");
    expect(d.name).toBe("param");
    attr(d, "name", { required: true, rtexprvalue: true });
  });

  // case: SWHJ9-C-1553@v1
  test("[SWHJ9-C-1553] param value optional", async ({ request }) => {
    const d = await tld(request, "c_rt", "param");
    expect(d.name).toBe("param");
    attr(d, "value", { required: false, rtexprvalue: true });
  });

  // case: SWHJ9-C-1554@v1
  test("[SWHJ9-C-1554] redirect tag", async ({ request }) => {
    const d = await tld(request, "c_rt", "redirect");
    expect(d.name).toBe("redirect");
    expect(d.description ?? "").toMatch(/redirect/i);
  });

  // case: SWHJ9-C-1555@v1
  test("[SWHJ9-C-1555] redirect var", async ({ request }) => {
    const d = await tld(request, "c_rt", "redirect");
    expect(d.name).toBe("redirect");
    attr(d, "var", { required: false, rtexprvalue: false });
  });

  // case: SWHJ9-C-1556@v1
  test("[SWHJ9-C-1556] redirect scope", async ({ request }) => {
    const d = await tld(request, "c_rt", "redirect");
    expect(d.name).toBe("redirect");
    attr(d, "scope", { required: false, rtexprvalue: false });
  });

  // case: SWHJ9-C-1557@v1
  test("[SWHJ9-C-1557] redirect url", async ({ request }) => {
    const d = await tld(request, "c_rt", "redirect");
    expect(d.name).toBe("redirect");
    attr(d, "url", { required: false, rtexprvalue: true });
  });

  // case: SWHJ9-C-1558@v1
  test("[SWHJ9-C-1558] redirect context", async ({ request }) => {
    const d = await tld(request, "c_rt", "redirect");
    expect(d.name).toBe("redirect");
    attr(d, "context", { required: false, rtexprvalue: true });
  });

  // case: SWHJ9-C-1559@v1
  test("[SWHJ9-C-1559] remove tag", async ({ request }) => {
    const d = await tld(request, "c_rt", "remove");
    expect(d.name).toBe("remove");
    expect((d.bodyContent ?? "").toLowerCase()).toBe("empty");
    expect(d.description ?? "").toMatch(/remove/i);
  });

  // case: SWHJ9-C-1560@v1
  test("[SWHJ9-C-1560] remove var required", async ({ request }) => {
    const d = await tld(request, "c_rt", "remove");
    expect(d.name).toBe("remove");
    attr(d, "var", { required: true, rtexprvalue: false });
  });

  // case: SWHJ9-C-1561@v1
  test("[SWHJ9-C-1561] remove scope optional", async ({ request }) => {
    const d = await tld(request, "c_rt", "remove");
    expect(d.name).toBe("remove");
    attr(d, "scope", { required: false, rtexprvalue: false });
  });

  // case: SWHJ9-C-1562@v1
  test("[SWHJ9-C-1562] set tag", async ({ request }) => {
    const d = await tld(request, "c_rt", "set");
    expect(d.name).toBe("set");
    expect((d.bodyContent ?? "").toLowerCase()).toBe("jsp");
    expect(d.description ?? "").toMatch(/set/i);
  });

  // case: SWHJ9-C-1563@v1
  test("[SWHJ9-C-1563] set var", async ({ request }) => {
    const d = await tld(request, "c_rt", "set");
    expect(d.name).toBe("set");
    attr(d, "var", { required: false, rtexprvalue: false });
  });

  // case: SWHJ9-C-1564@v1
  test("[SWHJ9-C-1564] set value", async ({ request }) => {
    const d = await tld(request, "c_rt", "set");
    expect(d.name).toBe("set");
    attr(d, "value", { required: false, rtexprvalue: true });
  });

  // case: SWHJ9-C-1565@v1
  test("[SWHJ9-C-1565] set target", async ({ request }) => {
    const d = await tld(request, "c_rt", "set");
    expect(d.name).toBe("set");
    attr(d, "target", { required: false, rtexprvalue: true });
  });

  // case: SWHJ9-C-1566@v1
  test("[SWHJ9-C-1566] set property", async ({ request }) => {
    const d = await tld(request, "c_rt", "set");
    expect(d.name).toBe("set");
    attr(d, "property", { required: false, rtexprvalue: true });
  });

  // case: SWHJ9-C-1567@v1
  test("[SWHJ9-C-1567] set scope", async ({ request }) => {
    const d = await tld(request, "c_rt", "set");
    expect(d.name).toBe("set");
    attr(d, "scope", { required: false, rtexprvalue: false });
  });

  // case: SWHJ9-C-1568@v1
  test("[SWHJ9-C-1568] url tag", async ({ request }) => {
    const d = await tld(request, "c_rt", "url");
    expect(d.name).toBe("url");
    expect((d.bodyContent ?? "").toLowerCase()).toBe("jsp");
    expect(d.description ?? "").toMatch(/url/i);
  });

  // case: SWHJ9-C-1569@v1
  test("[SWHJ9-C-1569] url var", async ({ request }) => {
    const d = await tld(request, "c_rt", "url");
    expect(d.name).toBe("url");
    attr(d, "var", { required: false, rtexprvalue: false });
  });

  // case: SWHJ9-C-1570@v1
  test("[SWHJ9-C-1570] url scope", async ({ request }) => {
    const d = await tld(request, "c_rt", "url");
    expect(d.name).toBe("url");
    attr(d, "scope", { required: false, rtexprvalue: false });
  });

  // case: SWHJ9-C-1571@v1
  test("[SWHJ9-C-1571] url value", async ({ request }) => {
    const d = await tld(request, "c_rt", "url");
    expect(d.name).toBe("url");
    attr(d, "value", { required: false, rtexprvalue: true });
  });

  // case: SWHJ9-C-1572@v1
  test("[SWHJ9-C-1572] url context", async ({ request }) => {
    const d = await tld(request, "c_rt", "url");
    expect(d.name).toBe("url");
    attr(d, "context", { required: false, rtexprvalue: true });
  });

  // case: SWHJ9-C-1573@v1
  test("[SWHJ9-C-1573] when test attribute", async ({ request }) => {
    const d = await tld(request, "c_rt", "when");
    expect(d.name).toBe("when");
    attr(d, "test", { required: true, rtexprvalue: true });
    expect((d.attributes.test as { type?: string }).type).toBe("boolean");
  });

  // case: SWHJ9-C-1574@v1
  test("[SWHJ9-C-1574] set tag (second descriptor)", async ({ request }) => {
    const d = await tld(request, "c", "set");
    expect(d.name).toBe("set");
    expect((d.bodyContent ?? "").toLowerCase()).toBe("jsp");
    expect(d.description ?? "").toMatch(/set/i);
  });

  // case: SWHJ9-C-1575@v1
  test("[SWHJ9-C-1575] set attributes", async ({ request }) => {
    const d = await tld(request, "c", "set");
    expect(d.name).toBe("set");
    attr(d, "var", { required: false, rtexprvalue: false });
    attr(d, "value", { required: false, rtexprvalue: false });
    attr(d, "target", { required: false, rtexprvalue: false });
    attr(d, "property", { required: false, rtexprvalue: false });
    attr(d, "scope", { required: false, rtexprvalue: false });
  });

  // case: SWHJ9-C-1576@v1
  test("[SWHJ9-C-1576] url tag (second descriptor)", async ({ request }) => {
    const d = await tld(request, "c", "url");
    expect(d.name).toBe("url");
    expect((d.bodyContent ?? "").toLowerCase()).toBe("jsp");
    expect(d.description ?? "").toMatch(/url/i);
  });

  // case: SWHJ9-C-1577@v1
  test("[SWHJ9-C-1577] url attributes", async ({ request }) => {
    const d = await tld(request, "c", "url");
    expect(d.name).toBe("url");
    attr(d, "var", { required: false, rtexprvalue: false });
    attr(d, "scope", { required: false, rtexprvalue: false });
    attr(d, "value", { required: false, rtexprvalue: false });
    attr(d, "context", { required: false, rtexprvalue: false });
  });

  // case: SWHJ9-C-1579@v1
  test("[SWHJ9-C-1579] when test required", async ({ request }) => {
    const d = await tld(request, "c", "when");
    expect(d.name).toBe("when");
    attr(d, "test", { required: true, rtexprvalue: false });
  });

  // case: SWHJ9-C-1580@v1
  test("[SWHJ9-C-1580] requestEncoding tag", async ({ request }) => {
    const d = await tld(request, "fmt_rt", "requestEncoding");
    expect(d.name).toBe("requestEncoding");
    expect((d.bodyContent ?? "").toLowerCase()).toBe("empty");
    expect(d.description ?? "").toMatch(/encoding/i);
  });

  // case: SWHJ9-C-1581@v1
  test("[SWHJ9-C-1581] requestEncoding value", async ({ request }) => {
    const d = await tld(request, "fmt_rt", "requestEncoding");
    expect(d.name).toBe("requestEncoding");
    attr(d, "value", { required: false, rtexprvalue: true });
  });

  // case: SWHJ9-C-1582@v1
  test("[SWHJ9-C-1582] setLocale tag", async ({ request }) => {
    const d = await tld(request, "fmt_rt", "setLocale");
    expect(d.name).toBe("setLocale");
    expect((d.bodyContent ?? "").toLowerCase()).toBe("empty");
    expect(d.description ?? "").toMatch(/locale/i);
  });

  // case: SWHJ9-C-1583@v1
  test("[SWHJ9-C-1583] setLocale value", async ({ request }) => {
    const d = await tld(request, "fmt_rt", "setLocale");
    expect(d.name).toBe("setLocale");
    attr(d, "value", { required: true, rtexprvalue: true });
  });

  // case: SWHJ9-C-1584@v1
  test("[SWHJ9-C-1584] setLocale variant", async ({ request }) => {
    const d = await tld(request, "fmt_rt", "setLocale");
    expect(d.name).toBe("setLocale");
    attr(d, "variant", { required: false, rtexprvalue: true });
  });

  // case: SWHJ9-C-1585@v1
  test("[SWHJ9-C-1585] setLocale scope", async ({ request }) => {
    const d = await tld(request, "fmt_rt", "setLocale");
    expect(d.name).toBe("setLocale");
    attr(d, "scope", { required: false, rtexprvalue: false });
  });

  // case: SWHJ9-C-1586@v1
  test("[SWHJ9-C-1586] timeZone tag", async ({ request }) => {
    const d = await tld(request, "fmt_rt", "timeZone");
    expect(d.name).toBe("timeZone");
    expect((d.bodyContent ?? "").toLowerCase()).toBe("jsp");
    expect(d.description ?? "").toMatch(/time zone/i);
  });

  // case: SWHJ9-C-1587@v1
  test("[SWHJ9-C-1587] timeZone value", async ({ request }) => {
    const d = await tld(request, "fmt_rt", "timeZone");
    expect(d.name).toBe("timeZone");
    attr(d, "value", { required: true, rtexprvalue: true });
  });

  // case: SWHJ9-C-1588@v1
  test("[SWHJ9-C-1588] setTimeZone tag", async ({ request }) => {
    const d = await tld(request, "fmt_rt", "setTimeZone");
    expect(d.name).toBe("setTimeZone");
    expect((d.bodyContent ?? "").toLowerCase()).toBe("empty");
    expect(d.description ?? "").toMatch(/time zone/i);
  });

  // case: SWHJ9-C-1589@v1
  test("[SWHJ9-C-1589] setTimeZone value", async ({ request }) => {
    const d = await tld(request, "fmt_rt", "setTimeZone");
    expect(d.name).toBe("setTimeZone");
    attr(d, "value", { required: true, rtexprvalue: true });
  });

  // case: SWHJ9-C-1590@v1
  test("[SWHJ9-C-1590] setTimeZone var", async ({ request }) => {
    const d = await tld(request, "fmt_rt", "setTimeZone");
    expect(d.name).toBe("setTimeZone");
    attr(d, "var", { required: false, rtexprvalue: false });
  });

  // case: SWHJ9-C-1591@v1
  test("[SWHJ9-C-1591] setTimeZone scope", async ({ request }) => {
    const d = await tld(request, "fmt_rt", "setTimeZone");
    expect(d.name).toBe("setTimeZone");
    attr(d, "scope", { required: false, rtexprvalue: false });
  });

  // case: SWHJ9-C-1592@v1
  test("[SWHJ9-C-1592] bundle tag", async ({ request }) => {
    const d = await tld(request, "fmt_rt", "bundle");
    expect(d.name).toBe("bundle");
    expect((d.bodyContent ?? "").toLowerCase()).toBe("jsp");
    expect(d.description ?? "").toMatch(/bundle/i);
  });

  // case: SWHJ9-C-1593@v1
  test("[SWHJ9-C-1593] bundle basename", async ({ request }) => {
    const d = await tld(request, "fmt_rt", "bundle");
    expect(d.name).toBe("bundle");
    attr(d, "basename", { required: true, rtexprvalue: true });
  });

  // case: SWHJ9-C-1594@v1
  test("[SWHJ9-C-1594] bundle prefix", async ({ request }) => {
    const d = await tld(request, "fmt_rt", "bundle");
    expect(d.name).toBe("bundle");
    attr(d, "prefix", { required: false, rtexprvalue: true });
  });

  // case: SWHJ9-C-1595@v1
  test("[SWHJ9-C-1595] setBundle tag", async ({ request }) => {
    const d = await tld(request, "fmt_rt", "setBundle");
    expect(d.name).toBe("setBundle");
    expect((d.bodyContent ?? "").toLowerCase()).toBe("empty");
    expect(d.description ?? "").toMatch(/bundle/i);
  });

  // case: SWHJ9-C-1596@v1
  test("[SWHJ9-C-1596] setBundle basename", async ({ request }) => {
    const d = await tld(request, "fmt_rt", "setBundle");
    expect(d.name).toBe("setBundle");
    attr(d, "basename", { required: true, rtexprvalue: true });
  });

  // case: SWHJ9-C-1597@v1
  test("[SWHJ9-C-1597] setBundle var", async ({ request }) => {
    const d = await tld(request, "fmt_rt", "setBundle");
    expect(d.name).toBe("setBundle");
    attr(d, "var", { required: false, rtexprvalue: false });
  });

  // case: SWHJ9-C-1598@v1
  test("[SWHJ9-C-1598] setBundle scope", async ({ request }) => {
    const d = await tld(request, "fmt_rt", "setBundle");
    expect(d.name).toBe("setBundle");
    attr(d, "scope", { required: false, rtexprvalue: false });
  });

  // case: SWHJ9-C-1599@v1
  test("[SWHJ9-C-1599] message tag", async ({ request }) => {
    const d = await tld(request, "fmt_rt", "message");
    expect(d.name).toBe("message");
    expect((d.bodyContent ?? "").toLowerCase()).toBe("jsp");
    expect(d.description ?? "").toMatch(/message/i);
  });

  // case: SWHJ9-C-1600@v1
  test("[SWHJ9-C-1600] message key", async ({ request }) => {
    const d = await tld(request, "fmt_rt", "message");
    expect(d.name).toBe("message");
    attr(d, "key", { required: false, rtexprvalue: true });
  });

  // case: SWHJ9-C-1601@v1
  test("[SWHJ9-C-1601] message bundle", async ({ request }) => {
    const d = await tld(request, "fmt_rt", "message");
    expect(d.name).toBe("message");
    attr(d, "bundle", { required: false, rtexprvalue: true });
  });

  // case: SWHJ9-C-1602@v1
  test("[SWHJ9-C-1602] message var", async ({ request }) => {
    const d = await tld(request, "fmt_rt", "message");
    expect(d.name).toBe("message");
    attr(d, "var", { required: false, rtexprvalue: false });
  });

  // case: SWHJ9-C-1603@v1
  test("[SWHJ9-C-1603] message scope", async ({ request }) => {
    const d = await tld(request, "fmt_rt", "message");
    expect(d.name).toBe("message");
    attr(d, "scope", { required: false, rtexprvalue: false });
  });

  // case: SWHJ9-C-1604@v1
  test("[SWHJ9-C-1604] message param tag", async ({ request }) => {
    const d = await tld(request, "fmt_rt", "param");
    expect(d.name).toBe("param");
    expect((d.bodyContent ?? "").toLowerCase()).toBe("jsp");
    expect(d.description ?? "").toMatch(/message/i);
  });

  // case: SWHJ9-C-1605@v1
  test("[SWHJ9-C-1605] message param value", async ({ request }) => {
    const d = await tld(request, "fmt_rt", "param");
    expect(d.name).toBe("param");
    attr(d, "value", { required: false, rtexprvalue: true });
  });

  // case: SWHJ9-C-1606@v1
  test("[SWHJ9-C-1606] formatNumber tag", async ({ request }) => {
    const d = await tld(request, "fmt_rt", "formatNumber");
    expect(d.name).toBe("formatNumber");
    expect((d.bodyContent ?? "").toLowerCase()).toBe("jsp");
    expect(d.description ?? "").toMatch(/number|currency|percent/i);
  });

  // case: SWHJ9-C-1607@v1
  test("[SWHJ9-C-1607] formatNumber value", async ({ request }) => {
    const d = await tld(request, "fmt_rt", "formatNumber");
    expect(d.name).toBe("formatNumber");
    attr(d, "value", { required: false, rtexprvalue: true });
  });

  // case: SWHJ9-C-1608@v1
  test("[SWHJ9-C-1608] formatNumber type", async ({ request }) => {
    const d = await tld(request, "fmt_rt", "formatNumber");
    expect(d.name).toBe("formatNumber");
    attr(d, "type", { required: false, rtexprvalue: true });
  });

  // case: SWHJ9-C-1609@v1
  test("[SWHJ9-C-1609] formatNumber pattern", async ({ request }) => {
    const d = await tld(request, "fmt_rt", "formatNumber");
    expect(d.name).toBe("formatNumber");
    attr(d, "pattern", { required: false, rtexprvalue: true });
  });

  // case: SWHJ9-C-1610@v1
  test("[SWHJ9-C-1610] formatNumber currencyCode", async ({ request }) => {
    const d = await tld(request, "fmt_rt", "formatNumber");
    expect(d.name).toBe("formatNumber");
    attr(d, "currencyCode", { required: false, rtexprvalue: true });
  });

  // case: SWHJ9-C-1611@v1
  test("[SWHJ9-C-1611] formatNumber currencySymbol", async ({ request }) => {
    const d = await tld(request, "fmt_rt", "formatNumber");
    expect(d.name).toBe("formatNumber");
    attr(d, "currencySymbol", { required: false, rtexprvalue: true });
  });

  // case: SWHJ9-C-1612@v1
  test("[SWHJ9-C-1612] formatNumber groupingUsed", async ({ request }) => {
    const d = await tld(request, "fmt_rt", "formatNumber");
    expect(d.name).toBe("formatNumber");
    attr(d, "groupingUsed", { required: false, rtexprvalue: true });
  });

  // case: SWHJ9-C-1613@v1
  test("[SWHJ9-C-1613] formatNumber maxIntegerDigits", async ({ request }) => {
    const d = await tld(request, "fmt_rt", "formatNumber");
    expect(d.name).toBe("formatNumber");
    attr(d, "maxIntegerDigits", { required: false, rtexprvalue: true });
  });

  // case: SWHJ9-C-1614@v1
  test("[SWHJ9-C-1614] formatNumber minIntegerDigits", async ({ request }) => {
    const d = await tld(request, "fmt_rt", "formatNumber");
    expect(d.name).toBe("formatNumber");
    attr(d, "minIntegerDigits", { required: false, rtexprvalue: true });
  });

  // case: SWHJ9-C-1615@v1
  test("[SWHJ9-C-1615] formatNumber maxFractionDigits", async ({ request }) => {
    const d = await tld(request, "fmt_rt", "formatNumber");
    expect(d.name).toBe("formatNumber");
    attr(d, "maxFractionDigits", { required: false, rtexprvalue: true });
  });

  // case: SWHJ9-C-1616@v1
  test("[SWHJ9-C-1616] formatNumber minFractionDigits", async ({ request }) => {
    const d = await tld(request, "fmt_rt", "formatNumber");
    expect(d.name).toBe("formatNumber");
    attr(d, "minFractionDigits", { required: false, rtexprvalue: true });
  });

  // case: SWHJ9-C-1617@v1
  test("[SWHJ9-C-1617] formatNumber var", async ({ request }) => {
    const d = await tld(request, "fmt_rt", "formatNumber");
    expect(d.name).toBe("formatNumber");
    attr(d, "var", { required: false, rtexprvalue: false });
  });

  // case: SWHJ9-C-1618@v1
  test("[SWHJ9-C-1618] formatNumber scope", async ({ request }) => {
    const d = await tld(request, "fmt_rt", "formatNumber");
    expect(d.name).toBe("formatNumber");
    attr(d, "scope", { required: false, rtexprvalue: false });
  });

  // case: SWHJ9-C-1619@v1
  test("[SWHJ9-C-1619] parseNumber tag", async ({ request }) => {
    const d = await tld(request, "fmt_rt", "parseNumber");
    expect(d.name).toBe("parseNumber");
    expect((d.bodyContent ?? "").toLowerCase()).toBe("jsp");
    expect(d.description ?? "").toMatch(/pars/i);
  });

  // case: SWHJ9-C-1620@v1
  test("[SWHJ9-C-1620] parseNumber value", async ({ request }) => {
    const d = await tld(request, "fmt_rt", "parseNumber");
    expect(d.name).toBe("parseNumber");
    attr(d, "value", { required: false, rtexprvalue: true });
  });

  // case: SWHJ9-C-1621@v1
  test("[SWHJ9-C-1621] parseNumber type", async ({ request }) => {
    const d = await tld(request, "fmt_rt", "parseNumber");
    expect(d.name).toBe("parseNumber");
    attr(d, "type", { required: false, rtexprvalue: true });
  });

  // case: SWHJ9-C-1622@v1
  test("[SWHJ9-C-1622] parseNumber pattern", async ({ request }) => {
    const d = await tld(request, "fmt_rt", "parseNumber");
    expect(d.name).toBe("parseNumber");
    attr(d, "pattern", { required: false, rtexprvalue: true });
  });

  // case: SWHJ9-C-1623@v1
  test("[SWHJ9-C-1623] parseNumber parseLocale", async ({ request }) => {
    const d = await tld(request, "fmt_rt", "parseNumber");
    expect(d.name).toBe("parseNumber");
    attr(d, "parseLocale", { required: false, rtexprvalue: true });
  });

  // case: SWHJ9-C-1624@v1
  test("[SWHJ9-C-1624] parseNumber integerOnly", async ({ request }) => {
    const d = await tld(request, "fmt_rt", "parseNumber");
    expect(d.name).toBe("parseNumber");
    attr(d, "integerOnly", { required: false, rtexprvalue: true });
  });

  // case: SWHJ9-C-1625@v1
  test("[SWHJ9-C-1625] parseNumber var", async ({ request }) => {
    const d = await tld(request, "fmt_rt", "parseNumber");
    expect(d.name).toBe("parseNumber");
    attr(d, "var", { required: false, rtexprvalue: false });
  });

  // case: SWHJ9-C-1626@v1
  test("[SWHJ9-C-1626] parseNumber scope", async ({ request }) => {
    const d = await tld(request, "fmt_rt", "parseNumber");
    expect(d.name).toBe("parseNumber");
    attr(d, "scope", { required: false, rtexprvalue: false });
  });

  // case: SWHJ9-C-1627@v1
  test("[SWHJ9-C-1627] formatDate value", async ({ request }) => {
    const d = await tld(request, "fmt_rt", "formatDate");
    expect(d.name).toBe("formatDate");
    attr(d, "value", { required: true, rtexprvalue: true });
  });

  // case: SWHJ9-C-1628@v1
  test("[SWHJ9-C-1628] formatDate type", async ({ request }) => {
    const d = await tld(request, "fmt_rt", "formatDate");
    expect(d.name).toBe("formatDate");
    attr(d, "type", { required: false, rtexprvalue: true });
  });

  // case: SWHJ9-C-1629@v1
  test("[SWHJ9-C-1629] formatDate dateStyle", async ({ request }) => {
    const d = await tld(request, "fmt_rt", "formatDate");
    expect(d.name).toBe("formatDate");
    attr(d, "dateStyle", { required: false, rtexprvalue: true });
  });

  // case: SWHJ9-C-1630@v1
  test("[SWHJ9-C-1630] setLocale value required", async ({ request }) => {
    const d = await tld(request, "fmt", "setLocale");
    expect(d.name).toBe("setLocale");
    attr(d, "value", { required: true });
  });

  // case: SWHJ9-C-1631@v1
  test("[SWHJ9-C-1631] setLocale variant optional", async ({ request }) => {
    const d = await tld(request, "fmt", "setLocale");
    expect(d.name).toBe("setLocale");
    attr(d, "variant", { required: false });
  });

  // case: SWHJ9-C-1632@v1
  test("[SWHJ9-C-1632] timeZone tag (JSP body)", async ({ request }) => {
    const d = await tld(request, "fmt", "timeZone");
    expect(d.name).toBe("timeZone");
    expect((d.bodyContent ?? "").toLowerCase()).toBe("jsp");
    expect(d.description ?? "").toMatch(/time zone/i);
  });

  // case: SWHJ9-C-1633@v1
  test("[SWHJ9-C-1633] timeZone value required", async ({ request }) => {
    const d = await tld(request, "fmt", "timeZone");
    expect(d.name).toBe("timeZone");
    attr(d, "value", { required: true });
  });

  // case: SWHJ9-C-1634@v1
  test("[SWHJ9-C-1634] setTimeZone tag (empty body)", async ({ request }) => {
    const d = await tld(request, "fmt", "setTimeZone");
    expect(d.name).toBe("setTimeZone");
    expect((d.bodyContent ?? "").toLowerCase()).toBe("empty");
    expect(d.description ?? "").toMatch(/time zone/i);
  });

  // case: SWHJ9-C-1635@v1
  test("[SWHJ9-C-1635] setTimeZone value required", async ({ request }) => {
    const d = await tld(request, "fmt", "setTimeZone");
    expect(d.name).toBe("setTimeZone");
    attr(d, "value", { required: true });
  });

  // case: SWHJ9-C-1636@v1
  test("[SWHJ9-C-1636] bundle tag (JSP body)", async ({ request }) => {
    const d = await tld(request, "fmt", "bundle");
    expect(d.name).toBe("bundle");
    expect((d.bodyContent ?? "").toLowerCase()).toBe("jsp");
    expect(d.description ?? "").toMatch(/bundle/i);
  });

  // case: SWHJ9-C-1637@v1
  test("[SWHJ9-C-1637] bundle basename required", async ({ request }) => {
    const d = await tld(request, "fmt", "bundle");
    expect(d.name).toBe("bundle");
    attr(d, "basename", { required: true });
  });

  // case: SWHJ9-C-1638@v1
  test("[SWHJ9-C-1638] bundle prefix optional", async ({ request }) => {
    const d = await tld(request, "fmt", "bundle");
    expect(d.name).toBe("bundle");
    attr(d, "prefix", { required: false });
  });

  // case: SWHJ9-C-1639@v1
  test("[SWHJ9-C-1639] setBundle tag", async ({ request }) => {
    const d = await tld(request, "fmt", "setBundle");
    expect(d.name).toBe("setBundle");
    expect((d.bodyContent ?? "").toLowerCase()).toBe("empty");
    expect(d.description ?? "").toMatch(/bundle/i);
  });

  // case: SWHJ9-C-1640@v1
  test("[SWHJ9-C-1640] setBundle basename required", async ({ request }) => {
    const d = await tld(request, "fmt", "setBundle");
    expect(d.name).toBe("setBundle");
    attr(d, "basename", { required: true });
  });

  // case: SWHJ9-C-1641@v1
  test("[SWHJ9-C-1641] message tag (second descriptor)", async ({ request }) => {
    const d = await tld(request, "fmt", "message");
    expect(d.name).toBe("message");
    expect((d.bodyContent ?? "").toLowerCase()).toBe("jsp");
    expect(d.description ?? "").toMatch(/message/i);
  });

  // case: SWHJ9-C-1642@v1
  test("[SWHJ9-C-1642] message key optional", async ({ request }) => {
    const d = await tld(request, "fmt", "message");
    expect(d.name).toBe("message");
    attr(d, "key", { required: false });
  });

  // case: SWHJ9-C-1643@v1
  test("[SWHJ9-C-1643] message bundle optional", async ({ request }) => {
    const d = await tld(request, "fmt", "message");
    expect(d.name).toBe("message");
    attr(d, "bundle", { required: false });
  });

  // case: SWHJ9-C-1644@v1
  test("[SWHJ9-C-1644] param tag (second descriptor)", async ({ request }) => {
    const d = await tld(request, "fmt", "param");
    expect(d.name).toBe("param");
    expect((d.bodyContent ?? "").toLowerCase()).toBe("jsp");
    expect(d.description ?? "").toMatch(/message/i);
  });

  // case: SWHJ9-C-1645@v1
  test("[SWHJ9-C-1645] param value optional", async ({ request }) => {
    const d = await tld(request, "fmt", "param");
    expect(d.name).toBe("param");
    attr(d, "value", { required: false });
  });

  // case: SWHJ9-C-1646@v1
  test("[SWHJ9-C-1646] formatNumber tag (second descriptor)", async ({ request }) => {
    const d = await tld(request, "fmt", "formatNumber");
    expect(d.name).toBe("formatNumber");
    expect((d.bodyContent ?? "").toLowerCase()).toBe("jsp");
    expect(d.description ?? "").toMatch(/number|currency|percent/i);
  });

  // case: SWHJ9-C-1647@v1
  test("[SWHJ9-C-1647] formatNumber optional attributes", async ({ request }) => {
    const d = await tld(request, "fmt", "formatNumber");
    expect(d.name).toBe("formatNumber");
    attr(d, "value", { required: false });
    attr(d, "type", { required: false });
    attr(d, "pattern", { required: false });
    attr(d, "currencyCode", { required: false });
    attr(d, "currencySymbol", { required: false });
    attr(d, "groupingUsed", { required: false });
    attr(d, "maxIntegerDigits", { required: false });
    attr(d, "minIntegerDigits", { required: false });
    attr(d, "maxFractionDigits", { required: false });
    attr(d, "minFractionDigits", { required: false });
    attr(d, "var", { required: false });
    attr(d, "scope", { required: false });
  });

  // case: SWHJ9-C-1648@v1
  test("[SWHJ9-C-1648] parseNumber tag (second descriptor)", async ({ request }) => {
    const d = await tld(request, "fmt", "parseNumber");
    expect(d.name).toBe("parseNumber");
    expect((d.bodyContent ?? "").toLowerCase()).toBe("jsp");
    expect(d.description ?? "").toMatch(/pars/i);
  });
});
