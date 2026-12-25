import { expect, test } from "@playwright/test";
import { mapping } from "./harness";

const doc = (inner: string): string => `<?xml version="1.0"?><root>${inner}</root>`;

test.describe("nightly-batch-operations: URL mapping and mapping-file loader", () => {
















  // case: SWHJ9-C-0608@v1
  test("[SWHJ9-C-0608] a mapping file using every listed element name is loaded and each is recognised", async ({
    request,
  }) => {
    const xml = doc(
      `<url-mapping url="/a" screen="sa" isAction="true" requiresSignin="false" useFlowHandler="true" language="en" template="t">` +
        `<web-action-class class="W"/><flow-handler class="F"/><result handler-result="r" screen="sr"/>` +
        `</url-mapping>` +
        `<event-mapping><event-class>EV</event-class><ejb-action-class>EJB</ejb-action-class></event-mapping>` +
        `<exception-mapping exception-class="java.io.IOException" screen="err"/>` +
        `<default-screen>home</default-screen>`,
    );
    const urls = await mapping(request, "request-mappings", { xml });
    expect(urls.error ?? null).toBeNull();
    expect(urls.result["/a"].screen).toBe("sa");
    expect(urls.result["/a"].flowHandler).toBe("F");
    expect(urls.result["/a"].isAction).toBe(true);
    expect(urls.result["/a"].useFlowHandler).toBe(true);
    expect(urls.result["/a"].webActionClass).toBe("W");
    // the result element (handler-result, screen) is read
    expect(Object.keys(urls.result["/a"].resultMappings ?? {}).length).toBeGreaterThan(0);
    const events = await mapping(request, "event-mappings", { xml });
    expect(events.result).toEqual({ EV: "EJB" });
    const flow = await mapping(request, "screen-flow-data", { xml });
    expect(flow.result.exceptionMappings).toEqual({ "java.io.IOException": "err" });
    expect(flow.result.defaultScreen).toBe("home");
  });

  // case: SWHJ9-C-0609@v1
  test("[SWHJ9-C-0609] a mapping file using the additional names is loaded and each is recognised", async ({
    request,
  }) => {
    const xml = doc(
      `<url-mapping url="/b" screen="sb"><result key="k" value="v" direct="true" screen-name="sn"><parameter key="p" value="pv"/></result></url-mapping>`,
    );
    const urls = await mapping(request, "request-mappings", { xml });
    expect(urls.error ?? null).toBeNull();
    expect(urls.result["/b"].screen).toBe("sb");
    // the result element (key, value, direct, screen-name, parameter) is read: a result map is created only when results exist
    expect(urls.result["/b"].resultMappings).not.toBeNull();
    expect(Object.keys(urls.result["/b"].resultMappings ?? {}).length).toBeGreaterThan(0);
  });



});
