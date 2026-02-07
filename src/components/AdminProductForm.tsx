// src/components/AdminProductForm.tsx
"use client";
import { useState, FormEvent, useEffect } from "react";
import { Product, ProductInput } from "../types";

type AdminProductFormProps = {
  product?: Product;
  onSubmit: (product: Product | ProductInput) => void;
};

export default function AdminProductForm({
  product,
  onSubmit,
}: AdminProductFormProps) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState<number>(0);
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (product) {
      setName(product.name);
      setPrice(product.price);
      setDescription(product.description);
    }
  }, [product]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (product?.id) {
      // Editing existing product
      onSubmit({ id: product.id, name, price, description });
    } else {
      // Adding new product
      onSubmit({ name, price, description });
    }
    setName("");
    setPrice(0);
    setDescription("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 border p-4 rounded mb-6"
    >
      <h3 className="text-xl font-bold">
        {product ? "Edit Product" : "Add Product"}
      </h3>
      <input
        type="text"
        placeholder="Product Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border p-2 rounded"
        required
      />
      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(parseFloat(e.target.value))}
        className="border p-2 rounded"
        required
      />
      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="border p-2 rounded"
        required
      />
      <button
        type="submit"
        className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
      >
        {product ? "Update Product" : "Add Product"}
      </button>
    </form>
  );
}
