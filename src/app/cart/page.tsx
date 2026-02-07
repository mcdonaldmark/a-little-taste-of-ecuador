// src/app/cart/page.tsx
"use client";
import CartItem from "../../components/CartItem";
import { useCart } from "../../context/CartContext";

export default function CartPage() {
  const { cart, removeFromCart, clearCart, total } = useCart();

  const handleCheckout = () => {
    if (cart.length === 0) return alert("Cart is empty!");
    alert(`Order confirmed! Total: $${total.toFixed(2)}`);
    clearCart();
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Your Cart</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="border p-4 rounded">
          {cart.map((item) => (
            <CartItem key={item.id} product={item} onRemove={removeFromCart} />
          ))}
          <div className="mt-4 flex justify-between items-center">
            <p className="font-bold">Total: ${total.toFixed(2)}</p>
            <button
              onClick={handleCheckout}
              className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
            >
              Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
