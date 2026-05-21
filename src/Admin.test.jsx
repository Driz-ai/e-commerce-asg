import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Admin from "./pages/Admin";

describe("Admin", () => {
  it("renders admin page", () => {
    render(<Admin />);
    expect(screen.getByText(/admin dashboard/i)).toBeInTheDocument();
  });
});