








import "../index.css";
import { useEffect, useState } from "react"

function Admin() {
  const [products, setProducts] = useState([])
  const [name, setName] = useState("")
  const [price, setPrice] = useState("")

  useEffect(() => {
    fetchProducts()
  }, [])

  // GET coffee
  function fetchProducts() {
    fetch("http://localhost:3000/coffee")
      .then(res => res.json())
      .then(data => setProducts(data))
  }

  // ADD coffee
  function addProduct(e) {
    e.preventDefault()

    const newProduct = {
      name,
      price: Number(price)
    }

    fetch("http://localhost:3000/coffee", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newProduct)
    })
      .then(res => res.json())
      .then(() => {
        fetchProducts()
        setName("")
        setPrice("")
      })
  }

  // DELETE coffee
  function deleteProduct(id) {
    fetch(`http://localhost:3000/coffee/${id}`, {
      method: "DELETE"
    })
      .then(() => fetchProducts())
  }

  return (
    <div className="admin-container">
      <h1 className="admin-title"  >Admin Dashboard</h1>

      <form className="admin-form"  onSubmit={addProduct}>
        <input
          placeholder="Coffee name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <button  
   >Add Product</button>
      </form>

      {products.map(product => (
        <div  className="admin-product" key={product.id}>
          <h2>{product.name}</h2>
          <p>${product.price}</p>

          <button className="delete-btn" onClick={() => deleteProduct(product.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  )
}

export default Admin