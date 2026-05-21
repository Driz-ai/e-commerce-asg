import { Link } from "react-router-dom"
import { useContext } from "react"
import { CartContext } from "../context/CartContext";
import "../index.css";


function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext)

  return (
    <div className="card">
      <img src={product.image} width="200" />
      <h2>{product.name}</h2>
      <p className="price">${product.price}</p>

      <button className="btn" onClick={() => addToCart(product)}>
        Add To Cart
      </button>

      <Link to={`/products/${product.id}`}>
        View Product
      </Link>
    </div>
  )
}

export default ProductCard;