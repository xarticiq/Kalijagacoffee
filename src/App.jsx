import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { OrderProvider } from './context/OrderContext';
import SplashScreen from './pages/SplashScreen';
import OrderStartScreen from './pages/OrderStartScreen';
import MenuPage from './pages/MenuPage';
import ProductDetailPage from './pages/ProductDetailPage';
import OrderSummaryPage from './pages/OrderSummaryPage';
import PaymentPage from './pages/PaymentPage';
import OrderStatusPage from './pages/OrderStatusPage';

function App() {
  return (
    <Router>
      <OrderProvider>
        <div className="max-w-md mx-auto bg-white min-h-screen shadow-2xl">
          <Routes>
            <Route path="/" element={<SplashScreen />} />
            <Route path="/start" element={<OrderStartScreen />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/product/:id" element={<ProductDetailPage />} />
            <Route path="/cart" element={<OrderSummaryPage />} />
            <Route path="/payment" element={<PaymentPage />} />
            <Route path="/order-status" element={<OrderStatusPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </OrderProvider>
    </Router>
  );
}

export default App;
