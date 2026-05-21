import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom"

import Navbar from "./components/Navbar.jsx";

import Home from "./pages/Home"
import Login from "./pages/Login"
import Products from "./pages/Products"
import ProductDetails from "./pages/ProductDetails"
import Cart from "./pages/Cart";
import Admin from "./pages/Admin"


function App() {

  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />}/>

        <Route  path="/products" element={<Products />}/>

        <Route  path="/products/:id" element={<ProductDetails />}/>

        <Route path="/cart" element={<Cart />} />

        <Route path="/admin"  element={<Admin />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
