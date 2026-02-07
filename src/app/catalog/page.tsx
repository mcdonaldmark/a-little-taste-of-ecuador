// src/app/catalog/page.tsx
"use client";
import { useState } from "react";
import AdminProductForm from "../../components/AdminProductForm";
import ProductCard from "../../components/ProductCard";
import { Product, ProductInput } from "../../types";

// Initial mock products
const initialProducts: Product[] = [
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
];

export default function CatalogPage() {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const handleAddOrUpdate = (product: Product | ProductInput) => {
    if ("id" in product && product.id) {
      // Edit product
      setProducts(
        products.map((p) => (p.id === product.id ? (product as Product) : p)),
      );
      setEditingProduct(null);
    } else {
      // Add product
      const newProduct: Product = {
        ...(product as ProductInput),
        id: Date.now(),
      };
      setProducts([...products, newProduct]);
    }
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (id: number) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <div>
      <AdminProductForm
        product={editingProduct || undefined}
        onSubmit={handleAddOrUpdate}
      />

      <h2 className="text-2xl font-bold mb-6">Catalog</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product.id} className="relative">
            <ProductCard product={product} />
            <div className="flex gap-2 mt-2">
              <button
                onClick={() => handleEdit(product)}
                className="bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-500"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(product.id)}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
