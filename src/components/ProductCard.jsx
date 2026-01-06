import { Link } from "react-router-dom";
import { useCartStore } from "../store/useCartStore";

export default function ProductCard({ product }) {
  const addToCart = useCartStore((state) => state.addToCart);

  return (
    <div className="card">
      <img src={product.image} alt={product.title} />
      <h4>{product.title.slice(0, 40)}...</h4>
      <p>${product.price}</p>
      <Link to={`/product/${product.id}`}>View</Link>
      <button onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  );
}
