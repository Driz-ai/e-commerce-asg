
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "../index.css";

function Cart() {
  const { cart, removeFromCart } = useContext(CartContext);

  return (
    <div className="cart-container">
      <h1 className="cart-title">Shopping Cart</h1>

      {cart.length === 0 ? (
        <p className="empty-cart">Your cart is empty</p>
      ) : (
        <>
          {cart.map(item => (
            <div className="cart-item" key={item.id}>
              <div className="cart-info">
                <h3>{item.name}</h3>
                <p>${item.price}</p>
              </div>

              <button className="cart-delete-btn" onClick={() => removeFromCart(item.id)}>
                Delete
              </button>
            </div>
          ))}

          <div className="cart-total">
            <h2>
              Total: $
              {cart.reduce(
                (total, item) => total + Number(item.price),
                0
              )}
            </h2>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;