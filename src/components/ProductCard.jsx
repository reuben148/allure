import { ShoppingCart } from 'lucide-react';
import { useState } from 'react';

export default function ProductCard({ product, onAddToCart }) {
  const [selectedSize, setSelectedSize] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Please select a size');
      return;
    }

    setIsAdding(true);
    onAddToCart(product, selectedSize);

    setTimeout(() => {
      setIsAdding(false);
      setSelectedSize('');
    }, 600);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl">
      <div className="relative overflow-hidden bg-gray-100 aspect-[3/4]">
        <img
          src={product.image_url}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />
      </div>

      <div className="p-6">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">{product.name}</h3>
        <p className="text-gray-600 mb-4 text-sm">{product.description}</p>

        <div className="flex items-center justify-between mb-4">
          <span className="text-3xl font-bold text-gray-900">${product.price}</span>
          <span className="text-sm text-gray-500">{product.stock} in stock</span>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select Size
          </label>
          <div className="flex gap-2 flex-wrap">
            {product.sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`px-4 py-2 border rounded-lg font-medium transition-all duration-200 ${
                  selectedSize === size
                    ? 'bg-gray-900 text-white border-gray-900'
                    : 'bg-white text-gray-700 border-gray-300 hover:border-gray-900'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleAddToCart}
          disabled={isAdding}
          className={`w-full bg-gray-900 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all duration-300 ${
            isAdding
              ? 'bg-green-600 scale-95'
              : 'hover:bg-gray-800 active:scale-95'
          }`}
        >
          <ShoppingCart size={20} />
          {isAdding ? 'Added!' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
}
