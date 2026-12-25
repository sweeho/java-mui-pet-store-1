import { expect, test } from "@playwright/test";
import { descriptor } from "./harness";

test.describe("order-administration: deployment descriptors", () => {
  // case: SWHJ9-C-0368@v1
  test("[SWHJ9-C-0368] the application includes a web module with context root admin", async ({
    request,
  }) => {
    const d = await descriptor(request, "application");
    expect(d.webModules).toEqual(
      expect.arrayContaining([expect.objectContaining({ contextRoot: "admin" })]),
    );
  });
});
