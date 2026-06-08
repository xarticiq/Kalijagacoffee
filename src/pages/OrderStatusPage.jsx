import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useOrder } from '../context/OrderContext';

export default function OrderStatusPage() {
  const navigate = useNavigate();
  const { orderId, calculateSubtotal, orderStatus, setOrderStatus, resetOrder } = useOrder();
  const [currentStep, setCurrentStep] = useState(0);

  const statusSteps = [
    { 
      key: 'waiting_payment', 
      label: 'Waiting for Payment',
      icon: '⏳',
      description: 'Please complete your payment',
      color: 'yellow'
    },
    { 
      key: 'in_progress', 
      label: 'In Progress',
      icon: '👨‍🍳',
      description: 'Your order is being prepared',
      color: 'blue'
    },
    { 
      key: 'ready', 
      label: 'Ready',
      icon: '✅',
      description: 'Your order is ready for pickup',
      color: 'green'
    },
    { 
      key: 'completed', 
      label: 'Completed',
      icon: '🎉',
      description: 'Enjoy your order!',
      color: 'primary'
    }
  ];

  useEffect(() => {
    const statusIndex = statusSteps.findIndex(step => step.key === orderStatus);
    setCurrentStep(statusIndex);

    // Auto-progress simulation for demo
    if (orderStatus === 'in_progress') {
      const timer = setTimeout(() => {
        setOrderStatus('ready');
      }, 8000);
      return () => clearTimeout(timer);
    } else if (orderStatus === 'ready') {
      const timer = setTimeout(() => {
        setOrderStatus('completed');
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [orderStatus]);

  const handleNewOrder = () => {
    resetOrder();
    navigate('/menu');
  };

  const total = calculateSubtotal();

  const getStatusColor = (step) => {
    const colors = {
      yellow: 'bg-yellow-50 border-yellow-200 text-yellow-900',
      blue: 'bg-blue-50 border-blue-200 text-blue-900',
      green: 'bg-green-50 border-green-200 text-green-900',
      primary: 'bg-primary-50 border-primary-200 text-primary-900'
    };
    return colors[step.color] || colors.primary;
  };

  const currentStatusStep = statusSteps[currentStep] || statusSteps[0];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-earth-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white p-6 pb-8 rounded-b-3xl shadow-lg">
        <h1 className="text-2xl font-bold mb-1">Order Status</h1>
        <p className="text-primary-100 text-sm">Track your order in real-time</p>
      </div>

      <div className="p-4 -mt-4">
        {/* Order Info Card */}
        <div className="card p-6 mb-4">
          <div className="text-center mb-6">
            <div className="inline-block bg-primary-100 rounded-full px-6 py-2 mb-3">
              <span className="text-lg font-bold text-primary-700">
                Order #{orderId?.slice(-6) || 'N/A'}
              </span>
            </div>
            <div className="text-sm text-gray-600 mb-1">Total Payment</div>
            <div className="text-3xl font-bold text-primary-600">
              Rp {total.toLocaleString('id-ID')}
            </div>
            <div className="text-sm text-gray-500 mt-2">
              Payment Method: <span className="font-semibold">QRIS</span>
            </div>
          </div>
        </div>

        {/* Current Status */}
        <div className={`card p-8 mb-6 border-2 ${getStatusColor(currentStatusStep)}`}>
          <div className="text-center">
            <div className="text-7xl mb-4 animate-bounce">{currentStatusStep.icon}</div>
            <h2 className="text-2xl font-bold mb-2">{currentStatusStep.label}</h2>
            <p className="text-lg">{currentStatusStep.description}</p>
          </div>
        </div>

        {/* Status Timeline */}
        <div className="card p-6 mb-4">
          <h3 className="font-bold text-gray-900 mb-6">Order Progress</h3>
          <div className="space-y-4">
            {statusSteps.map((step, index) => {
              const isCompleted = index < currentStep;
              const isCurrent = index === currentStep;
              const isPending = index > currentStep;

              return (
                <div key={step.key} className="flex items-start gap-4">
                  {/* Icon */}
                  <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-xl ${
                    isCompleted ? 'bg-green-500 text-white' :
                    isCurrent ? 'bg-primary-600 text-white animate-pulse' :
                    'bg-gray-200 text-gray-400'
                  }`}>
                    {isCompleted ? '✓' : step.icon}
                  </div>

                  {/* Content */}
                  <div className="flex-1 pt-2">
                    <h4 className={`font-semibold mb-1 ${
                      isCurrent ? 'text-primary-700' : 
                      isCompleted ? 'text-gray-700' : 
                      'text-gray-400'
                    }`}>
                      {step.label}
                    </h4>
                    <p className={`text-sm ${
                      isCurrent ? 'text-primary-600' : 
                      isCompleted ? 'text-gray-600' : 
                      'text-gray-400'
                    }`}>
                      {step.description}
                    </p>
                  </div>

                  {/* Status Badge */}
                  {isCurrent && (
                    <div className="flex-shrink-0">
                      <span className="inline-block bg-primary-100 text-primary-700 text-xs font-bold px-3 py-1 rounded-full">
                        Current
                      </span>
                    </div>
                  )}
                  {isCompleted && (
                    <div className="flex-shrink-0">
                      <span className="inline-block bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full">
                        Done
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Buttons */}
        {orderStatus === 'completed' && (
          <div className="space-y-3">
            <div className="card p-6 text-center bg-gradient-to-r from-primary-50 to-green-50 border-2 border-primary-200">
              <div className="text-5xl mb-3">🎉</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Thank you for your order!
              </h3>
              <p className="text-gray-600 mb-4">
                We hope you enjoy your meal at Kalijaga Coffee & Bar
              </p>
            </div>
            <button onClick={handleNewOrder} className="btn-primary">
              Start New Order
            </button>
          </div>
        )}

        {orderStatus === 'ready' && (
          <div className="card p-6 bg-green-50 border-2 border-green-200">
            <div className="text-center">
              <h3 className="text-lg font-bold text-green-900 mb-2">
                🔔 Your order is ready!
              </h3>
              <p className="text-green-800">
                Please pick up your order at the counter
              </p>
            </div>
          </div>
        )}

        {(orderStatus === 'waiting_payment' || orderStatus === 'in_progress') && (
          <div className="card p-6 bg-blue-50 border-2 border-blue-200">
            <div className="flex items-center gap-3">
              <div className="text-2xl">ℹ️</div>
              <div className="flex-1">
                <h3 className="font-semibold text-blue-900 mb-1">Please wait</h3>
                <p className="text-sm text-blue-800">
                  We'll notify you when your order status changes
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
