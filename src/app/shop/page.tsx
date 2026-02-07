// src/app/shop/page.tsx
"use client";
import ProductCard from "../../components/ProductCard";
import { useCart } from "../../context/CartContext";
import { Product } from "../../types";

const mockProducts: Product[] = [
  {
    id: 1,
    name: "Empanadas",
    price: 2.5,
    description: "Delicious stuffed pastries",
  },
  {
    id: 2,
    name: "Ceviche",
    price: 5.0,
    description: "Fresh seafood marinated in citrus",
  },
  {
    id: 3,
    name: "Llapingachos",
    price: 4.0,
    description: "Potato pancakes with cheese",
  },
  {
    id: 4,
    name: "Hornado",
    price: 6.0,
    description: "Roast pork with corn and potatoes",
  },
];

export default function ShopPage() {
  const { addToCart, cart } = useCart();

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Shop Products</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={addToCart}
          />
        ))}
      </div>

      {cart.length > 0 && (
        <div className="mt-8 p-4 border rounded bg-gray-50">
          <h3 className="text-xl font-bold mb-2">Cart Summary</h3>
          <ul className="mb-2">
            {cart.map((item, index) => (
              <li key={index}>
                {item.name} - ${item.price.toFixed(2)}
              </li>
            ))}
          </ul>
          <p className="font-bold">
            Total: ${cart.reduce((sum, item) => sum + item.price, 0).toFixed(2)}
          </p>
        </div>
      )}
    </div>
  );
}
