export default function Checkout() {
  return (
    <form className="center">
      <h2>Checkout</h2>
      <input required placeholder="Name" />
      <input required placeholder="Address" />
      <input required placeholder="Card Number" />
      <button>Place Order</button>
    </form>
  );
}
