

import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import Products from "./Products";

global.fetch = vi.fn(() =>
  Promise.resolve({
    json: () => Promise.resolve([]),
  })
);

describe("Products", () => {
  it("renders products page", () => {
    render(<Products />);
    expect(screen.getByText(/products/i)).toBeInTheDocument();
  });
});