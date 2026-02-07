// src/app/order-history/page.tsx
"use client";

import { useState } from "react";

type Product = {
  id: number;
  name: string;
  price: number;
};

type Order = {
  id: number;
  date: string;
  items: { product: Product; quantity: number }[];
  total: number;
};

// Mock orders for now
const mockOrders: Order[] = [
  {
    id: 101,
    date: "2026-02-01",
    items: [
      { product: { id: 1, name: "Empanadas", price: 2.5 }, quantity: 2 },
      { product: { id: 3, name: "Llapingachos", price: 4.0 }, quantity: 1 },
    ],
    total: 9.0,
  },
  {
    id: 102,
    date: "2026-01-28",
    items: [
      { product: { id: 2, name: "Ceviche", price: 5.0 }, quantity: 1 },
      { product: { id: 4, name: "Hornado", price: 6.0 }, quantity: 2 },
    ],
    total: 17.0,
  },
];

export default function OrderHistoryPage() {
  const [orders] = useState<Order[]>(mockOrders);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Order History</h2>

      {orders.length === 0 ? (
        <p>You have no orders yet.</p>
      ) : (
        <div className="flex flex-col gap-6">
          {orders.map((order) => (
            <div key={order.id} className="border p-4 rounded shadow">
              <div className="flex justify-between mb-2">
                <p className="font-semibold">Order #{order.id}</p>
                <p className="text-gray-500">{order.date}</p>
              </div>
              <ul className="mb-2">
                {order.items.map((item, idx) => (
                  <li key={idx}>
                    {item.product.name} x {item.quantity} - $
                    {(item.product.price * item.quantity).toFixed(2)}
                  </li>
                ))}
              </ul>
              <p className="font-bold">Total: ${order.total.toFixed(2)}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
