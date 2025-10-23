import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Eye, Activity } from 'lucide-react';

const Splash = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/onboarding');
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-teal-500 via-teal-400 to-blue-500 relative overflow-hidden">
      {/* Animated background circles */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Logo with pulse animation */}
      <div className="relative z-10 flex flex-col items-center space-y-6">
        <div className="flex items-center space-x-2 animate-bounce">
          <div className="relative">
            <Heart className="w-20 h-20 text-white fill-white animate-pulse" />
            <Eye className="w-10 h-10 text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
          </div>
          <Activity className="w-16 h-16 text-white animate-pulse" style={{ animationDelay: '0.5s' }} />
        </div>
        
        <div className="text-center">
          <h1 className="text-5xl font-bold text-white tracking-wide mb-2">CareVision</h1>
          <p className="text-xl text-white/90 font-light">Your Health. Our Vision.</p>
        </div>

        {/* Loading indicator */}
        <div className="flex space-x-2 mt-8">
          <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
          <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
        </div>
      </div>
    </div>
  );
};

export default Splash;
