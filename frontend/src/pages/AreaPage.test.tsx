import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import { AreaPage } from "./AreaPage";

function page(area = "catalog") {
  const client = new QueryClient();
  const router = createMemoryRouter([{ path: `/${area}`, element: <AreaPage area={area} /> }], {
    initialEntries: [`/${area}`],
  });
  return render(
    <QueryClientProvider client={client}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  );
}

describe("AreaPage", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("[SWHJ9-C-2465] renders the shared empty frame when the area has no data", async () => {
    const fetchMock = vi.fn<(url: string) => Promise<Response>>(async () => Response.json([]));
    vi.stubGlobal("fetch", fetchMock);
    page();
    expect(await screen.findByTestId("empty-frame")).toBeDefined();
    expect(String(fetchMock.mock.calls[0]?.[0])).toMatch(/api\/catalog$/);
  });

  it("[SWHJ9-C-2465] treats a 404 as coming soon", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response("", { status: 404 })),
    );
    page();
    expect(await screen.findByTestId("empty-frame")).toBeDefined();
  });

  it("[SWHJ9-C-2466] renders the shared error frame and Try again refetches the same request", async () => {
    let calls = 0;
    const fetchMock = vi.fn<(url: string) => Promise<Response>>(async () => {
      calls += 1;
      return calls === 1
        ? new Response("{}", { status: 500 })
        : Response.json([{ name: "Angelfish" }]);
    });
    vi.stubGlobal("fetch", fetchMock);
    page();
    expect(await screen.findByTestId("error-frame")).toBeDefined();
    fireEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(await screen.findByText("Angelfish")).toBeDefined();
    expect(screen.queryByTestId("error-frame")).toBeNull();
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("shows the access-denied frame, with no retry, when an operations page is refused", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response("", { status: 401 })),
    );
    page("orders");
    expect(await screen.findByTestId("access-denied-frame")).toBeDefined();
    expect(screen.queryByRole("button", { name: "Try again" })).toBeNull();
  });

  it("shows the error frame when a store page is refused", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response("", { status: 401 })),
    );
    page("catalog");
    expect(await screen.findByTestId("error-frame")).toBeDefined();
  });

  it("lists the name or title of each item", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => Response.json([{ name: "Angelfish" }, { title: "Bulldog" }])),
    );
    page();
    expect(await screen.findByText("Angelfish")).toBeDefined();
    expect(screen.getByText("Bulldog")).toBeDefined();
  });
});
