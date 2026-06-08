import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useOrder } from '../context/OrderContext';
import QRCode from 'qrcode';

export default function PaymentPage() {
  const navigate = useNavigate();
  const { qrCodeData, qrCodeExpiry, calculateSubtotal, completePayment, orderId } = useOrder();
  const [qrCodeImage, setQrCodeImage] = useState('');
  const [timeRemaining, setTimeRemaining] = useState(15 * 60); // 15 minutes in seconds
  const [isExpired, setIsExpired] = useState(false);
  const canvasRef = useRef(null);

  useEffect(() => {
    if (qrCodeData) {
      // Generate QR code
      QRCode.toDataURL(qrCodeData, {
        width: 300,
        margin: 2,
        color: {
          dark: '#166534',
          light: '#ffffff'
        }
      }).then(url => {
        setQrCodeImage(url);
      });
    }
  }, [qrCodeData]);

  useEffect(() => {
    if (!qrCodeExpiry) return;

    const interval = setInterval(() => {
      const now = new Date();
      const diff = Math.floor((qrCodeExpiry - now) / 1000);
      
      if (diff <= 0) {
        setIsExpired(true);
        setTimeRemaining(0);
        clearInterval(interval);
      } else {
        setTimeRemaining(diff);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [qrCodeExpiry]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleDownloadQR = () => {
    const link = document.createElement('a');
    link.download = `qris-payment-${orderId}.png`;
    link.href = qrCodeImage;
    link.click();
  };

  const handleSimulatePayment = () => {
    completePayment();
    navigate('/order-status');
  };

  const total = calculateSubtotal();

  if (isExpired) {
    return (
      <div className="min-h-screen bg-earth-50 flex items-center justify-center p-6">
        <div className="max-w-md w-full text-center">
          <div className="card p-8">
            <div className="text-6xl mb-4">⏰</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">QR Code Expired</h2>
            <p className="text-gray-600 mb-6">
              This QR Code is no longer valid. Please ask the cashier to generate a new QR Code.
            </p>
            <button
              onClick={() => navigate('/menu')}
              className="btn-primary"
            >
              Back to Menu
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-earth-50 pb-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white p-6 pb-8 rounded-b-3xl shadow-lg">
        <h1 className="text-2xl font-bold mb-1">Payment</h1>
        <p className="text-primary-100 text-sm">Scan QR code to pay</p>
      </div>

      <div className="p-4 -mt-4">
        {/* Payment Card */}
        <div className="card p-6 mb-4">
          <div className="text-center mb-6">
            <div className="inline-block bg-primary-100 rounded-full px-4 py-2 mb-2">
              <span className="text-sm font-semibold text-primary-700 uppercase">
                Order #{orderId?.slice(-6) || 'N/A'}
              </span>
            </div>
            <div className="text-sm text-gray-600 mb-2">Total Amount</div>
            <div className="text-4xl font-bold text-primary-600">
              Rp {total.toLocaleString('id-ID')}
            </div>
          </div>

          {/* QR Code */}
          <div className="bg-gradient-to-br from-primary-50 to-earth-50 p-6 rounded-2xl mb-4">
            <div className="bg-white p-4 rounded-xl inline-block mx-auto">
              {qrCodeImage ? (
                <img src={qrCodeImage} alt="Payment QR Code" className="w-64 h-64 mx-auto" />
              ) : (
                <div className="w-64 h-64 flex items-center justify-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary-200 border-t-primary-600"></div>
                </div>
              )}
            </div>
            <p className="text-center text-sm text-gray-600 mt-4">
              Scan this QR code with any QRIS-enabled app
            </p>
          </div>

          {/* Timer */}
          <div className="text-center mb-4">
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${
              timeRemaining < 300 ? 'bg-red-100' : 'bg-primary-100'
            }`}>
              <span className="text-2xl">⏱️</span>
              <span className={`font-bold text-lg ${
                timeRemaining < 300 ? 'text-red-600' : 'text-primary-700'
              }`}>
                {formatTime(timeRemaining)} remaining
              </span>
            </div>
            {timeRemaining < 300 && (
              <p className="text-sm text-red-600 mt-2 font-medium">
                QR Code will expire soon!
              </p>
            )}
          </div>

          {/* Payment Status */}
          <div className="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-4 mb-4">
            <div className="flex items-start gap-3">
              <div className="text-2xl">⏳</div>
              <div className="flex-1">
                <h3 className="font-semibold text-yellow-900 mb-1">Waiting for Payment</h3>
                <p className="text-sm text-yellow-800">
                  Complete the payment through your banking app
                </p>
              </div>
            </div>
          </div>

          {/* Download Button */}
          <button
            onClick={handleDownloadQR}
            className="btn-secondary mb-3"
            disabled={!qrCodeImage}
          >
            <span className="flex items-center justify-center gap-2">
              <span>📥</span>
              Download QR Code
            </span>
          </button>

          {/* Simulate Payment (for demo purposes) */}
          <div className="border-t border-gray-200 pt-4 mt-4">
            <button
              onClick={handleSimulatePayment}
              className="btn-primary bg-green-600 hover:bg-green-700"
            >
              ✓ Simulate Payment Complete (Demo)
            </button>
            <p className="text-xs text-center text-gray-500 mt-2">
              Click this button to simulate successful payment
            </p>
          </div>
        </div>

        {/* Payment Methods Info */}
        <div className="card p-6">
          <h3 className="font-semibold text-gray-900 mb-3">Supported Payment Methods</h3>
          <div className="flex flex-wrap gap-2">
            {['GoPay', 'OVO', 'Dana', 'ShopeePay', 'LinkAja', 'BCA Mobile', 'Mandiri'].map((method) => (
              <div key={method} className="bg-primary-50 text-primary-700 px-3 py-1 rounded-lg text-sm font-medium">
                {method}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
