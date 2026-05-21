import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function ProductDetails() {
  const [product, setProduct] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    fetch(`http://localhost:3000/coffee/${id}`)
      .then((r) => r.json())
      .then((data) => setProduct(data));
  }, [id]);

  if (!product) return <h1>Loading....</h1>;

  return (
    <div className="product-details" >
        <div className="product-card" >
             <img src={product.image || "https://via.placeholder.com/300"} width="300"  />
            <h1>{product.name}</h1>
            <p>{product.description}</p>
            <h3>{product.price}</h3>
        </div>
    </div>
  );
}

export default ProductDetails;