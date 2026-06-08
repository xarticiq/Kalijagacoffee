import { createContext, useContext, useState, useEffect } from 'react';

const OrderContext = createContext();

export const useOrder = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrder must be used within OrderProvider');
  }
  return context;
};

export const OrderProvider = ({ children }) => {
  const [queueNumber, setQueueNumber] = useState(3);
  const [orderId, setOrderId] = useState(null);
  const [cart, setCart] = useState([]);
  const [orderStatus, setOrderStatus] = useState('pending'); // pending, waiting_payment, in_progress, ready, completed
  const [qrCodeExpiry, setQrCodeExpiry] = useState(null);
  const [qrCodeData, setQrCodeData] = useState(null);
  const [sessionExpired, setSessionExpired] = useState(false);

  // Generate unique order ID
  const generateOrderId = () => {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 1000);
    return `ORD${timestamp}${random}`;
  };

  // Add item to cart
  const addToCart = (item, quantity, selectedAddons = []) => {
    const existingItemIndex = cart.findIndex(
      cartItem => 
        cartItem.id === item.id && 
        JSON.stringify(cartItem.selectedAddons) === JSON.stringify(selectedAddons)
    );

    if (existingItemIndex !== -1) {
      const updatedCart = [...cart];
      updatedCart[existingItemIndex].quantity += quantity;
      setCart(updatedCart);
    } else {
      setCart([...cart, { 
        ...item, 
        quantity, 
        selectedAddons,
        cartItemId: Date.now() + Math.random()
      }]);
    }
  };

  // Update cart item quantity
  const updateCartItemQuantity = (cartItemId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(cartItemId);
    } else {
      const updatedCart = cart.map(item =>
        item.cartItemId === cartItemId ? { ...item, quantity: newQuantity } : item
      );
      setCart(updatedCart);
    }
  };

  // Remove item from cart
  const removeFromCart = (cartItemId) => {
    setCart(cart.filter(item => item.cartItemId !== cartItemId));
  };

  // Calculate subtotal
  const calculateSubtotal = () => {
    return cart.reduce((total, item) => {
      const addonsPrice = item.selectedAddons?.reduce((sum, addon) => {
        const addonPrice = getAddonPrice(addon);
        return sum + addonPrice;
      }, 0) || 0;
      return total + (item.price + addonsPrice) * item.quantity;
    }, 0);
  };

  // Get addon price (imported from menuData)
  const getAddonPrice = (addonName) => {
    const addonPrices = {
      "Extra Shot": 8000,
      "Less Sugar": 0,
      "No Ice": 0,
      "Extra Ice": 0,
      "Oat Milk": 5000,
      "Extra Caramel": 5000,
      "Extra Chocolate": 5000,
      "Extra Lemon": 3000,
      "Extra Cheese": 8000,
      "No Tomato": 0,
      "Extra Chicken": 15000,
      "No Croutons": 0
    };
    return addonPrices[addonName] || 0;
  };

  // Proceed to payment
  const proceedToPayment = () => {
    if (!orderId) {
      setOrderId(generateOrderId());
    }
    // Generate QR code expiry (15 minutes from now)
    const expiryTime = new Date();
    expiryTime.setMinutes(expiryTime.getMinutes() + 15);
    setQrCodeExpiry(expiryTime);
    
    // Generate dummy QR code data
    const qrData = `QRIS-KALIJAGA-${generateOrderId()}-${Date.now()}`;
    setQrCodeData(qrData);
    
    setOrderStatus('waiting_payment');
  };

  // Simulate payment completion
  const completePayment = () => {
    setOrderStatus('in_progress');
  };

  // Clear cart
  const clearCart = () => {
    setCart([]);
  };

  // Reset order
  const resetOrder = () => {
    setCart([]);
    setOrderId(null);
    setOrderStatus('pending');
    setQrCodeExpiry(null);
    setQrCodeData(null);
    setSessionExpired(false);
  };

  const value = {
    queueNumber,
    orderId,
    cart,
    orderStatus,
    qrCodeExpiry,
    qrCodeData,
    sessionExpired,
    addToCart,
    updateCartItemQuantity,
    removeFromCart,
    calculateSubtotal,
    getAddonPrice,
    proceedToPayment,
    completePayment,
    clearCart,
    resetOrder,
    setOrderStatus,
    setSessionExpired
  };

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
};
