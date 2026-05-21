import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Cart from "./pages/Cart";
import CartProvider from "./context/CartContext";

describe("Cart", () => {
  it("renders cart page", () => {
    render(
      <CartProvider>
        <Cart />
      </CartProvider>
    );

    expect(screen.getByText(/cart/i)).toBeInTheDocument();
  });
});