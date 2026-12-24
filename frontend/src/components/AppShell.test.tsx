import { fireEvent, render, screen, within } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { AppShell } from "./AppShell";

const signIn = vi.hoisted(() => ({
  state: {
    enabled: true,
    isLoading: false,
    isSignedIn: false,
    error: null as string | null,
    signIn: vi.fn<() => void>(),
    signOut: vi.fn<() => void>(),
  },
}));
vi.mock("../auth/session", () => ({ useSignIn: () => signIn.state }));

let narrow = false;
beforeEach(() => {
  narrow = false;
  vi.stubGlobal("matchMedia", (query: string) => ({
    // MUI asks "(min-width:900px)" for the desktop rail.
    matches: query.includes("min-width") ? !narrow : false,
    media: query,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
    addListener: () => undefined,
    removeListener: () => undefined,
  }));
});
afterEach(() => vi.unstubAllGlobals());

function shell() {
  const router = createMemoryRouter([
    {
      element: <AppShell />,
      children: [
        { path: "/", element: <p>Home page</p> },
        { path: "/catalog", element: <p>Catalog page</p> },
      ],
    },
  ]);
  return render(<RouterProvider router={router} />);
}

describe("AppShell", () => {
  it("offers the provider when there is no session", async () => {
    signIn.state = { ...signIn.state, enabled: true, isSignedIn: false, isLoading: false };
    shell();
    expect(screen.getByText("Home page")).toBeDefined();
    expect(screen.queryByRole("button", { name: "Account menu" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Sign in" }));
    expect(signIn.state.signIn).toHaveBeenCalled();
  });

  it("offers to leave during a session", async () => {
    signIn.state = { ...signIn.state, enabled: true, isSignedIn: true };
    shell();
    expect(screen.queryByRole("button", { name: "Sign in" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Account menu" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Sign out" }));
    expect(signIn.state.signOut).toHaveBeenCalled();
  });

  it("offers neither while the answer is read, or with no provider", () => {
    signIn.state = { ...signIn.state, enabled: true, isSignedIn: false, isLoading: true };
    const { unmount } = shell();
    expect(screen.queryByRole("button", { name: "Sign in" })).toBeNull();
    unmount();
    signIn.state = { ...signIn.state, enabled: false, isLoading: false, isSignedIn: true };
    shell();
    expect(screen.queryByRole("button", { name: /Sign in|Account menu/ })).toBeNull();
    expect(screen.getAllByRole("link", { name: "Account" }).length).toBeGreaterThan(0);
  });

  it("[SWHJ9-C-2463] puts the global navigation, with a Home link, on every page", () => {
    shell();
    const nav = screen.getByRole("navigation", { name: "Main" });
    expect(within(nav).getByRole("link", { name: "Home" }).getAttribute("href")).toBe("/");
    expect(within(nav).getByText("Store")).toBeDefined();
    expect(within(nav).getByText("Operations")).toBeDefined();
    for (const label of [
      "Catalog",
      "Cart",
      "Checkout",
      "Account",
      "Orders",
      "Suppliers",
      "Notifications",
      "Nightly jobs",
      "Reference data",
    ]) {
      expect(within(nav).getByRole("link", { name: label }), label).toBeDefined();
    }
  });

  it("[SWHJ9-C-2464] renders page content between the header and the footer", () => {
    shell();
    const banner = screen.getByRole("banner");
    const main = screen.getByRole("main");
    const footer = screen.getByRole("contentinfo");
    expect(within(main).getByText("Home page")).toBeDefined();
    expect(banner.compareDocumentPosition(main) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(main.compareDocumentPosition(footer) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("marks the current page in the rail", () => {
    shell();
    expect(
      within(screen.getByRole("navigation", { name: "Main" }))
        .getByRole("link", { name: "Home" })
        .getAttribute("aria-current"),
    ).toBe("page");
  });

  it("keeps the language choice from the header menu", () => {
    shell();
    fireEvent.click(screen.getByRole("button", { name: "Language: English" }));
    fireEvent.click(screen.getByRole("menuitem", { name: /日本語/ }));
    expect(screen.getByRole("button", { name: "Language: 日本語" })).toBeDefined();
  });

  it("shows the cart in the header with no count until the cart exists", () => {
    shell();
    const cart = within(screen.getByRole("banner")).getByRole("link", { name: "Cart" });
    expect(cart.getAttribute("href")).toBe("/cart");
  });

  it("opens the rail as a drawer on a narrow screen", () => {
    narrow = true;
    shell();
    expect(screen.queryByRole("navigation", { name: "Main" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Open navigation" }));
    const nav = screen.getByRole("navigation", { name: "Main" });
    expect(within(nav).getByRole("link", { name: "Home" })).toBeDefined();
    expect(screen.getByRole("button", { name: "Language: English" })).toBeDefined();
  });

  it("offers an account menu with Sign out to a signed-in user", () => {
    signIn.state = { ...signIn.state, enabled: true, isSignedIn: true, isLoading: false };
    shell();
    fireEvent.click(screen.getByRole("button", { name: "Account menu" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Sign out" }));
    expect(signIn.state.signOut).toHaveBeenCalled();
  });
});
