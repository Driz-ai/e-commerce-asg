// import { render, screen } from "@testing-library/react";
// import { describe, it, expect } from "vitest";
// import ProductDetails from "./ProductDetails";
// import { MemoryRouter } from "react-router-dom";

// describe("Product Details Page", () => {
//   it("shows loading text initially", () => {
//     render(
//       <MemoryRouter>
//         <ProductDetails />
//       </MemoryRouter>
//     );

//     expect(screen.getByText(/loading/i)).toBeInTheDocument();
//   });
// });


import { render, screen, waitFor } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import ProductDetails from "./pages/ProductDetails";

// mock fetch
global.fetch = vi.fn(() =>
  Promise.resolve({
    json: () =>
      Promise.resolve({
        image: "test.jpg",
        name: "Test Coffee",
        description: "Nice coffee",
        price: 10,
      }),
  })
);

describe("ProductDetails", () => {
  it("renders product details after fetch", async () => {
    render(
      <MemoryRouter initialEntries={["/product/1"]}>
        <Routes>
          <Route path="/product/:id" element={<ProductDetails />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText(/loading/i)).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText("Test Coffee")).toBeInTheDocument();
    });
  });
});