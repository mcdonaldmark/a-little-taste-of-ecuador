// src/app/products/page.tsx
import ProductCard from "../../components/ProductCard";

const mockProducts = [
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
];

export default function ProductsPage() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Ecuadorian Products</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
