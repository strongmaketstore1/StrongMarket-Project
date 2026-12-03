import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { items, itemCount, subtotal, removeFromCart, updateQuantity, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <main style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
        <h1>Your cart is empty.</h1>
        <p>Discover something useful from the CHILVO marketplace.</p>
        <Link to="/shop">Browse Products</Link>
      </main>
    );
  }

  return (
    <main style={{ padding: "16px", maxWidth: "900px", margin: "0 auto" }}>
      <h1>Your digital products</h1>
      <p>{itemCount} items in your cart.</p>
      <button type="button" onClick={clearCart}>Clear Cart</button>
      {items.map((item) => (
        <div key={item.product.id} style={{ border: "1px solid #ddd", padding: "12px", margin: "12px 0", borderRadius: "12px" }}>
          <h2>{item.product.name}</h2>
          <p>${item.product.price}</p>
          <p>Qty: {item.quantity}</p>
          <button type="button" onClick={() => updateQuantity(item.product.id, item.quantity - 1)}>−</button>
          <button type="button" onClick={() => updateQuantity(item.product.id, item.quantity + 1)}>+</button>
          <button type="button" onClick={() => removeFromCart(item.product.id)}>Remove</button>
        </div>
      ))}
      <h2>Total: ${subtotal}</h2>
      <Link to="/checkout">Proceed to Checkout</Link>
    </main>
  );
}
