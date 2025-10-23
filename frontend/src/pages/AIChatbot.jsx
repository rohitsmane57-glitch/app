import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, MessageCircle, Sparkles } from 'lucide-react';
import { Card } from '../components/ui/card';

const AIChatbot = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Initialize Chatbase with proper configuration
    const initChatbase = () => {
      if (!window.chatbase || window.chatbase('getState') !== 'initialized') {
        window.chatbase = function(...args) {
          if (!window.chatbase.q) { 
            window.chatbase.q = [] 
          }
          window.chatbase.q.push(args);
        };
        window.chatbase = new Proxy(window.chatbase, {
          get(target, prop) {
            if (prop === 'q') { 
              return target.q 
            }
            return (...args) => target(prop, ...args);
          }
        });
      }
      
      const loadScript = () => {
        // Remove existing script if any
        const existingScript = document.getElementById('Hvb0gl8-PjtpkMaZngrxA');
        if (existingScript) {
          existingScript.remove();
        }
        
        const script = document.createElement('script');
        script.src = 'https://www.chatbase.co/embed.min.js';
        script.id = 'Hvb0gl8-PjtpkMaZngrxA';
        script.setAttribute('chatbotId', 'Hvb0gl8-PjtpkMaZngrxA');
        script.setAttribute('domain', 'www.chatbase.co');
        script.defer = true;
        document.body.appendChild(script);
      };
      
      if (document.readyState === 'complete') {
        loadScript();
      } else {
        window.addEventListener('load', loadScript);
      }
    };
    
    initChatbase();

    return () => {
      // Cleanup
      const script = document.getElementById('Hvb0gl8-PjtpkMaZngrxA');
      if (script) {
        script.remove();
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-6 shadow-lg">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center">
            <button onClick={() => navigate('/dashboard')} className="mr-4 hover:bg-white/20 p-2 rounded-lg transition-colors">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-2xl font-bold">AI Health Assistant</h1>
              <p className="text-purple-100">Get instant answers to your health questions</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Info Card */}
        <Card className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0 mb-6 shadow-lg">
          <div className="p-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <MessageCircle className="w-7 h-7" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg flex items-center">
                  Meet CareBot <Sparkles className="w-5 h-5 ml-2" />
                </h3>
                <p className="text-white/90">Your 24/7 AI-powered health companion</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Quick Tips */}
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          <Card className="p-4 border-0 shadow-md">
            <h4 className="font-semibold text-gray-900 mb-2">Ask Symptoms</h4>
            <p className="text-sm text-gray-600">Describe your symptoms and get insights</p>
          </Card>
          <Card className="p-4 border-0 shadow-md">
            <h4 className="font-semibold text-gray-900 mb-2">Health Tips</h4>
            <p className="text-sm text-gray-600">Get personalized health recommendations</p>
          </Card>
          <Card className="p-4 border-0 shadow-md">
            <h4 className="font-semibold text-gray-900 mb-2">Medical Info</h4>
            <p className="text-sm text-gray-600">Learn about diseases and treatments</p>
          </Card>
        </div>

        {/* Chatbase will inject its chat widget here */}
        <Card className="border-0 shadow-lg p-6 min-h-[600px] bg-white">
          <div className="text-center text-gray-500 py-12">
            <MessageCircle className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <p>The chatbot will appear here. Start a conversation!</p>
            <p className="text-sm mt-2">Powered by Chatbase AI</p>
          </div>
        </Card>

        {/* Disclaimer */}
        <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <p className="text-sm text-yellow-800">
            <strong>Disclaimer:</strong> This AI assistant provides general health information only. 
            Always consult with qualified healthcare professionals for medical advice and diagnosis.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AIChatbot;
