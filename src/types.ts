// src/types.ts
export type Product = {
  id: number;
  name: string;
  price: number;
  description: string;
};

export type ProductInput = Omit<Product, 'id'>; // used for adding new products (no id yet)
