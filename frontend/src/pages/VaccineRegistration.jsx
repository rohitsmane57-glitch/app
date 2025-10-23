import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Syringe } from 'lucide-react';
import { Card } from '../components/ui/card';

const VaccineRegistration = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Load Chatling script
    const script = document.createElement('script');
    script.async = true;
    script.setAttribute('data-id', '5781451632');
    script.setAttribute('data-display', 'page_inline');
    script.id = 'chtl-script';
    script.type = 'text/javascript';
    script.src = 'https://chatling.ai/js/embed.js';
    document.body.appendChild(script);

    // Set config
    window.chtlConfig = { chatbotId: '5781451632', display: 'page_inline' };

    return () => {
      // Cleanup
      const scriptElement = document.getElementById('chtl-script');
      if (scriptElement) {
        scriptElement.remove();
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-6 shadow-lg">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center">
            <button onClick={() => navigate('/dashboard')} className="mr-4 hover:bg-white/20 p-2 rounded-lg transition-colors">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-2xl font-bold">Vaccine Registration</h1>
              <p className="text-green-100">Book your vaccination appointment</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Info Card */}
        <Card className="bg-gradient-to-r from-green-500 to-emerald-600 text-white border-0 mb-6 shadow-lg">
          <div className="p-6">
            <div className="flex items-center space-x-3">
              <Syringe className="w-8 h-8" />
              <div>
                <h3 className="font-bold text-lg">Register with our AI Assistant</h3>
                <p className="text-white/90">Get personalized help with vaccine registration</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Chatling Chatbot Container */}
        <Card className="border-0 shadow-lg overflow-hidden">
          <div className="bg-white">
            <div 
              id="chtl-inline-bot" 
              style={{ width: '100%', height: '600px', minHeight: '600px' }}
              className="rounded-lg"
            >
              {/* Chatling bot will be injected here */}
            </div>
          </div>
        </Card>

        {/* Help Text */}
        <div className="mt-6 text-center text-gray-600">
          <p className="text-sm">Having trouble? Contact our support team for assistance.</p>
        </div>
      </div>
    </div>
  );
};

export default VaccineRegistration;
