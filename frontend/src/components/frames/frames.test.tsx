import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { EmptyFrame } from "./EmptyFrame";
import { ErrorFrame } from "./ErrorFrame";

describe("shared state frames", () => {
  it("[SWHJ9-C-2465] the empty frame carries its test id, a heading and its action", () => {
    render(
      <MemoryRouter>
        <EmptyFrame
          title="Your Shopping Cart is Empty."
          message="Add a pet."
          action={<a href="/x">Go</a>}
        />
      </MemoryRouter>,
    );
    expect(screen.getByTestId("empty-frame")).toBeDefined();
    expect(screen.getByRole("heading", { name: "Your Shopping Cart is Empty." })).toBeDefined();
    expect(screen.getByRole("link", { name: "Go" })).toBeDefined();
  });

  it("[SWHJ9-C-2466] the error frame is an alert with a Try again button that calls onRetry", () => {
    const onRetry = vi.fn<() => void>();
    render(
      <ErrorFrame
        title="We couldn't load Orders"
        message="Something went wrong."
        onRetry={onRetry}
      />,
    );
    const frame = screen.getByTestId("error-frame");
    expect(frame.getAttribute("role")).toBe("alert");
    fireEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});
