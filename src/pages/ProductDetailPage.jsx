import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { menuItems } from '../data/menuData';
import { useOrder } from '../context/OrderContext';
import QuantitySelector from '../components/QuantitySelector';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, getAddonPrice } = useOrder();
  
  const product = menuItems.find(item => item.id === parseInt(id));
  const [quantity, setQuantity] = useState(1);
  const [selectedAddons, setSelectedAddons] = useState([]);

  if (!product) {
    return (
      <div className="min-h-screen bg-earth-50 flex items-center justify-center p-6">
        <div className="text-center">
          <div className="text-6xl mb-4">😕</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Product not found</h2>
          <button onClick={() => navigate('/menu')} className="btn-primary mt-4">
            Back to Menu
          </button>
        </div>
      </div>
    );
  }

  const toggleAddon = (addon) => {
    if (selectedAddons.includes(addon)) {
      setSelectedAddons(selectedAddons.filter(a => a !== addon));
    } else {
      setSelectedAddons([...selectedAddons, addon]);
    }
  };

  const calculateTotal = () => {
    const addonsPrice = selectedAddons.reduce((sum, addon) => {
      return sum + getAddonPrice(addon);
    }, 0);
    return (product.price + addonsPrice) * quantity;
  };

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedAddons);
    navigate('/menu');
  };

  return (
    <div className="min-h-screen bg-earth-50 pb-32">
      {/* Header with Back Button */}
      <div className="bg-white sticky top-0 z-10 shadow-sm">
        <div className="p-4 flex items-center gap-3">
          <button
            onClick={() => navigate('/menu')}
            className="w-10 h-10 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center hover:bg-primary-200 transition-colors"
          >
            ←
          </button>
          <h1 className="text-xl font-bold text-gray-900">Product Detail</h1>
        </div>
      </div>

      {/* Product Image */}
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-64 object-cover"
        />
        {!product.available && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <span className="bg-red-500 text-white text-lg font-bold px-6 py-3 rounded-xl">
              Sold Out
            </span>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-6">
        {/* Name and Price */}
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h2>
          <p className="text-2xl font-bold text-primary-600">
            Rp {product.price.toLocaleString('id-ID')}
          </p>
        </div>

        {/* Description */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-gray-700 uppercase mb-2">Description</h3>
          <p className="text-gray-600 leading-relaxed">{product.description}</p>
        </div>

        {/* Quantity Selector */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-gray-700 uppercase mb-3">Quantity</h3>
          <QuantitySelector
            quantity={quantity}
            onIncrease={() => setQuantity(quantity + 1)}
            onDecrease={() => quantity > 1 && setQuantity(quantity - 1)}
          />
        </div>

        {/* Add-ons */}
        {product.addons && product.addons.length > 0 && (
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-gray-700 uppercase mb-3">Add-ons</h3>
            <div className="grid grid-cols-2 gap-3">
              {product.addons.map(addon => {
                const addonPrice = getAddonPrice(addon);
                const isSelected = selectedAddons.includes(addon);
                return (
                  <button
                    key={addon}
                    onClick={() => toggleAddon(addon)}
                    className={`p-3 rounded-xl border-2 transition-all text-left ${
                      isSelected
                        ? 'border-primary-600 bg-primary-50'
                        : 'border-gray-200 bg-white hover:border-primary-300'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-sm text-gray-900 mb-1 truncate">
                          {addon}
                        </div>
                        <div className="text-xs font-semibold text-primary-600">
                          {addonPrice > 0 ? `+Rp ${addonPrice.toLocaleString('id-ID')}` : 'Free'}
                        </div>
                      </div>
                      <div className={`w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${
                        isSelected ? 'border-primary-600 bg-primary-600' : 'border-gray-300'
                      }`}>
                        {isSelected && (
                          <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Bar */}
      {product.available && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg">
          <div className="max-w-md mx-auto">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-gray-600">Total</span>
              <span className="text-2xl font-bold text-primary-600">
                Rp {calculateTotal().toLocaleString('id-ID')}
              </span>
            </div>
            <button onClick={handleAddToCart} className="btn-primary">
              Add to Order
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
