// src/components/CartItem.tsx
type Product = {
  id: number;
  name: string;
  price: number;
  description: string;
};

type CartItemProps = {
  product: Product;
  onRemove: (productId: number) => void;
};

export default function CartItem({ product, onRemove }: CartItemProps) {
  return (
    <div className="flex justify-between items-center border-b py-2">
      <div>
        <p className="font-semibold">{product.name}</p>
        <p>${product.price.toFixed(2)}</p>
      </div>
      <button
        onClick={() => onRemove(product.id)}
        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
      >
        Remove
      </button>
    </div>
  );
}
