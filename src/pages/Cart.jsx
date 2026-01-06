import { useCartStore } from "../store/useCartStore";
import { Link } from "react-router-dom";

export default function Cart() {
  const { cart, removeFromCart, updateQty } = useCartStore();

  return (
    <div className="center">
      <h2>Cart</h2>
      {cart.map((item) => (
        <div key={item.id}>
          <p>{item.title}</p>
          <input
            type="number"
            min="1"
            value={item.qty}
            onChange={(e) => updateQty(item.id, +e.target.value)}
          />
          <button onClick={() => removeFromCart(item.id)}>Remove</button>
        </div>
      ))}
      {cart.length > 0 && <Link to="/checkout">Checkout</Link>}
    </div>
  );
}
