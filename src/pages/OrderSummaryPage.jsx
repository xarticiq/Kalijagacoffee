import { useNavigate } from 'react-router-dom';
import { useOrder } from '../context/OrderContext';
import QuantitySelector from '../components/QuantitySelector';

export default function OrderSummaryPage() {
  const navigate = useNavigate();
  const { cart, updateCartItemQuantity, removeFromCart, calculateSubtotal, proceedToPayment, getAddonPrice } = useOrder();

  const handleProceedToPayment = () => {
    proceedToPayment();
    navigate('/payment');
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-earth-50 flex items-center justify-center p-6">
        <div className="text-center">
          <div className="text-6xl mb-4">🛒</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
          <p className="text-gray-600 mb-6">Add some items to get started!</p>
          <button onClick={() => navigate('/menu')} className="btn-primary">
            Browse Menu
          </button>
        </div>
      </div>
    );
  }

  const subtotal = calculateSubtotal();
  const total = subtotal;

  return (
    <div className="min-h-screen bg-earth-50 pb-48">
      {/* Header */}
      <div className="bg-white sticky top-0 z-10 shadow-sm">
        <div className="p-4 flex items-center gap-3">
          <button
            onClick={() => navigate('/menu')}
            className="w-10 h-10 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center hover:bg-primary-200 transition-colors"
          >
            ←
          </button>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Order Summary</h1>
            <p className="text-sm text-gray-500">Review your order</p>
          </div>
        </div>
      </div>

      {/* Order Items */}
      <div className="p-4">
        <div className="card p-6 mb-4">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Your Order</h2>
          
          <div className="space-y-4">
            {cart.map((item) => {
              const itemAddonsPrice = item.selectedAddons?.reduce((sum, addon) => {
                return sum + getAddonPrice(addon);
              }, 0) || 0;
              const itemTotal = (item.price + itemAddonsPrice) * item.quantity;

              return (
                <div key={item.cartItemId} className="pb-4 border-b border-gray-100 last:border-0 last:pb-0">
                  <div className="flex gap-3 mb-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-xl flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 mb-1">{item.name}</h3>
                      <p className="text-sm font-semibold text-primary-600 mb-2">
                        Rp {item.price.toLocaleString('id-ID')}
                      </p>
                      {item.selectedAddons && item.selectedAddons.length > 0 && (
                        <div className="mb-2">
                          {item.selectedAddons.map((addon, idx) => {
                            const addonPrice = getAddonPrice(addon);
                            return (
                              <div key={idx} className="text-xs text-gray-600">
                                + {addon}
                                {addonPrice > 0 && ` (Rp ${addonPrice.toLocaleString('id-ID')})`}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <QuantitySelector
                      quantity={item.quantity}
                      onIncrease={() => updateCartItemQuantity(item.cartItemId, item.quantity + 1)}
                      onDecrease={() => updateCartItemQuantity(item.cartItemId, item.quantity - 1)}
                      size="small"
                    />
                    <div className="text-right">
                      <div className="text-sm font-bold text-gray-900">
                        Rp {itemTotal.toLocaleString('id-ID')}
                      </div>
                      <button
                        onClick={() => removeFromCart(item.cartItemId)}
                        className="text-xs text-red-500 hover:text-red-700 font-medium mt-1"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Price Summary */}
        <div className="card p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Price Summary</h2>
          
          <div className="space-y-3">
            <div className="flex justify-between text-gray-700">
              <span>Subtotal</span>
              <span className="font-semibold">Rp {subtotal.toLocaleString('id-ID')}</span>
            </div>
            
            <div className="pt-3 border-t border-gray-200">
              <div className="flex justify-between text-lg font-bold text-gray-900">
                <span>Total</span>
                <span className="text-primary-600">Rp {total.toLocaleString('id-ID')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg">
        <div className="max-w-md mx-auto space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-gray-700 font-medium">Total Payment</span>
            <span className="text-2xl font-bold text-primary-600">
              Rp {total.toLocaleString('id-ID')}
            </span>
          </div>
          <button onClick={handleProceedToPayment} className="btn-primary">
            Continue to Payment
          </button>
          <button
            onClick={() => navigate('/menu')}
            className="btn-secondary"
          >
            Add More Items
          </button>
        </div>
      </div>
    </div>
  );
}
