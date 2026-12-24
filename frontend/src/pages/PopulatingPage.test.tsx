import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import { PopulatingPage } from "./PopulatingPage";

function page(url = "/populating") {
  const router = createMemoryRouter(
    [
      { path: "/populating", element: <PopulatingPage /> },
      { path: "/", element: <p>Landing</p> },
    ],
    { initialEntries: [url] },
  );
  return render(
    <QueryClientProvider client={new QueryClient()}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  );
}

const loaded = { loaded: true, categories: 5, products: 16, items: 28 };

describe("PopulatingPage", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("[SWHJ9-C-1787] shows the banner, the link and the red please-wait message while loading", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() => new Promise<Response>(() => undefined)),
    );
    page();
    expect(screen.getByText("Java™ Pet Store Demo 1.3.2")).toBeDefined();
    const link = screen.getByRole("link", { name: "Java BluePrints for the Enterprise" });
    expect(link.getAttribute("href")).toBe("http://java.sun.com/j2ee/blueprints/");
    expect(
      screen.getByText(
        "Please wait while the Java Pet Store Supplier Application is being populated...",
      ),
    ).toBeDefined();
    expect(screen.getByRole("heading", { level: 1, name: "Loading the store data" })).toBeDefined();
    expect(screen.getByText("0 of 5 steps")).toBeDefined();
    expect(
      screen.getByRole("link", { name: /go to the landing page/i }).getAttribute("aria-disabled"),
    ).toBe("true");
  });

  it("[SWHJ9-C-1785] asks the backend to populate, then offers the landing page", async () => {
    const fetchMock = vi.fn<(url: string, init?: RequestInit) => Promise<Response>>(async () =>
      Response.json(loaded),
    );
    vi.stubGlobal("fetch", fetchMock);
    page("/populating?forcefully=true");
    expect(
      await screen.findByRole("heading", { level: 1, name: "Store data loaded" }),
    ).toBeDefined();
    expect(screen.getByText("5 of 5 steps")).toBeDefined();
    expect(String(fetchMock.mock.calls[0]?.[0])).toMatch(/api\/populate\?forcefully=true$/);
    expect(fetchMock.mock.calls[0]?.[1]?.method).toBe("POST");
    const go = screen.getByRole("link", { name: /go to the landing page/i });
    expect(go.getAttribute("aria-disabled")).toBeNull();
    expect(go.getAttribute("href")).toBe("/");
  });

  it("[SWHJ9-C-1786] does not force when the page is opened without the parameter", async () => {
    const fetchMock = vi.fn<(url: string, init?: RequestInit) => Promise<Response>>(async () =>
      Response.json({ ...loaded, loaded: false }),
    );
    vi.stubGlobal("fetch", fetchMock);
    page();
    expect(
      await screen.findByRole("heading", { level: 1, name: "Store data loaded" }),
    ).toBeDefined();
    expect(String(fetchMock.mock.calls[0]?.[0])).toMatch(/api\/populate\?forcefully=false$/);
  });

  it("[SWHJ9-C-1845] says so when the load fails and when the user may not populate", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response("", { status: 500 })),
    );
    page();
    expect(await screen.findByTestId("error-frame")).toBeDefined();
  });

  it("[SWHJ9-C-1844] shows the access denied frame when the server refuses", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response("", { status: 403 })),
    );
    page();
    expect(await screen.findByTestId("access-denied-frame")).toBeDefined();
  });
});
