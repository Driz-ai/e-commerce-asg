import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <div>
      <h1>E-COMMERCE</h1>

      <Link to="/">Home</Link> |{" "}
      <Link to="/products">Products</Link> |{" "}
      <Link to="/cart">Cart</Link> |{" "}
      <Link to="/admin">Admin</Link>

      <p>Welcome: {user || "user"}</p>

      {user && <button onClick={logout}>Logout</button>}
    </div>
  );
}

export default Navbar;