




import ProductCard from "../components/ProductCard";
import useFetch from "../hooks/useFetch";
import { useState } from "react";
// import "./products.css"
import "../index.css";

function Products() {
  const [search, setSearch] = useState("");

  const {
    data: products,
    loading,
    error
  } = useFetch("http://localhost:3000/coffee");

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <h2>Loading products...</h2>;
  if (error) return <h2>Error: {error}</h2>;

  return (
    <div  className="container">
      <h1 className="title">Products</h1>

      <input
        placeholder="Search..."
        className="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="grid">
         {filteredProducts.map((product) => (
             <ProductCard key={product.id} product={product} />
         ))}
        </div>        
    </div>
  );
}

export default Products;