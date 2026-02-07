// src/components/ProductCard.tsx
type Product = {
  id: number;
  name: string;
  price: number;
  description: string;
};

type ProductCardProps = {
  product: Product;
  onAddToCart?: (product: Product) => void;
};

export default function ProductCard({
  product,
  onAddToCart,
}: ProductCardProps) {
  return (
    <div className="border p-4 rounded shadow hover:shadow-lg transition flex flex-col justify-between">
      <div>
        <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
        <p className="mb-2">{product.description}</p>
        <p className="font-bold">${product.price.toFixed(2)}</p>
      </div>
      {onAddToCart && (
        <button
          onClick={() => onAddToCart(product)}
          className="mt-4 bg-green-500 text-white p-2 rounded hover:bg-green-600"
        >
          Add to Cart
        </button>
      )}
    </div>
  );
}
