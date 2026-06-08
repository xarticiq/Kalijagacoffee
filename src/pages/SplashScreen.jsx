import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function SplashScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/start');
    }, 2500);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-600 via-primary-700 to-earth-700 flex items-center justify-center p-6">
      <div className="text-center animate-fade-in">
        {/* Coffee Cup Icon/Logo */}
        <div className="mb-8 relative">
          <div className="w-32 h-32 mx-auto bg-white rounded-3xl shadow-2xl flex items-center justify-center transform hover:scale-105 transition-transform">
            <div className="text-6xl">☕</div>
          </div>
          <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-2 bg-primary-900/20 rounded-full blur-sm"></div>
        </div>
        
        {/* Brand Name */}
        <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">
          Kalijaga
        </h1>
        <p className="text-xl text-primary-100 font-light tracking-wide">
          Coffee & Bar
        </p>
        
        {/* Loading Indicator */}
        <div className="mt-12">
          <div className="flex justify-center gap-2">
            <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
          </div>
        </div>
      </div>
    </div>
  );
}
