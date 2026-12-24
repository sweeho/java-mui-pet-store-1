import { render, screen, within } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";

import { LandingPage } from "./LandingPage";

const AREAS: [string, RegExp, string][] = [
  ["data-model", /reference data/i, "/data-model"],
  ["customer-account-signon", /^account/i, "/account"],
  ["catalog-browsing", /^catalog/i, "/catalog"],
  ["shopping-cart", /^cart/i, "/cart"],
  ["checkout-and-payment", /^checkout/i, "/checkout"],
  ["notifications", /^notifications/i, "/notifications"],
  ["supplier-fulfilment", /^suppliers/i, "/suppliers"],
  ["order-administration", /order administration/i, "/orders"],
  ["nightly-batch-operations", /^nightly jobs/i, "/nightly-jobs"],
];

function landing() {
  const router = createMemoryRouter([{ path: "/", element: <LandingPage /> }]);
  return render(<RouterProvider router={router} />);
}

describe("LandingPage", () => {
  it("[SWHJ9-C-2462] shows a heading and links to every primary area", () => {
    landing();
    expect(screen.getByRole("heading", { level: 1, name: "Pet Store" })).toBeDefined();
    for (const [key, name, href] of AREAS) {
      const link = screen.getByRole("link", { name });
      expect(`${key} ${String(link.getAttribute("href"))}`).toBe(`${key} ${href}`);
    }
  });

  it("[SWHJ9-C-2462] offers a call to action into the catalog", () => {
    landing();
    const link = screen.getByRole("link", { name: /browse the catalog/i });
    expect(link.getAttribute("href")).toBe("/catalog");
    expect(within(document.body).getAllByRole("heading", { level: 2 }).length).toBe(2);
  });
});
