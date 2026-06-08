import { useNavigate } from 'react-router-dom';
import { useOrder } from '../context/OrderContext';

export default function OrderStartScreen() {
  const navigate = useNavigate();
  const { queueNumber } = useOrder();

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-earth-50 flex items-center justify-center p-6">
      <div className="max-w-md w-full">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-24 h-24 mx-auto bg-gradient-to-br from-primary-600 to-primary-700 rounded-3xl shadow-lg flex items-center justify-center mb-4">
            <div className="text-5xl">☕</div>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">
            Kalijaga Coffee & Bar
          </h1>
        </div>

        {/* Queue Number Card */}
        <div className="card mb-8 text-center p-8">
          <div className="mb-4">
            <div className="inline-block bg-primary-100 rounded-full px-6 py-2 mb-3">
              <span className="text-sm font-semibold text-primary-700 uppercase tracking-wide">
                Your Queue Number
              </span>
            </div>
            <div className="text-7xl font-bold text-primary-600 mb-2">
              #{queueNumber}
            </div>
          </div>
          
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Welcome! 👋
          </h2>
          <p className="text-gray-600 mb-6">
            You're number {queueNumber} in line. Start your order now!
          </p>
        </div>

        {/* Start Button */}
        <button
          onClick={() => navigate('/menu')}
          className="btn-primary text-lg py-4 shadow-lg hover:shadow-xl"
        >
          Order Now
        </button>

        {/* Info */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500">
            Scan the QR code at your table to get started
          </p>
        </div>
      </div>
    </div>
  );
}
