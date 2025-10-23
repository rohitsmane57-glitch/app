import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Building2, AlertTriangle, Syringe, MessageCircle, User, Send, Heart, TrendingUp, Shield, Info } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState({ name: 'User' });

  useEffect(() => {
    const userData = localStorage.getItem('careVisionUser');
    if (userData) {
      setUser(JSON.parse(userData));
    } else {
      navigate('/login');
    }
  }, [navigate]);

  const features = [
    {
      title: 'Government Schemes',
      description: 'Discover health programs',
      icon: Building2,
      bgColor: 'from-blue-500 to-blue-600',
      link: '/schemes',
      stat: '5+ Schemes'
    },
    {
      title: 'Disease Alert',
      description: 'Stay informed & safe',
      icon: AlertTriangle,
      bgColor: 'from-orange-500 to-red-500',
      link: '/alerts',
      stat: '5 Active Alerts'
    },
    {
      title: 'Vaccine Registration',
      description: 'Book your vaccination',
      icon: Syringe,
      bgColor: 'from-green-500 to-emerald-600',
      link: '/vaccine',
      stat: 'AI Assisted'
    },
    {
      title: 'AI Chatbot',
      description: 'Ask health questions',
      icon: MessageCircle,
      bgColor: 'from-purple-500 to-pink-500',
      link: '/chatbot',
      stat: '24/7 Available'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-teal-500 text-white px-6 py-8 rounded-b-3xl shadow-lg">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold mb-1">Hello, {user.name}!</h1>
              <p className="text-blue-100">Stay Healthy Today</p>
            </div>
            <Link to="/profile">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors cursor-pointer">
                <User className="w-6 h-6" />
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Feature Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="group cursor-pointer overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                onClick={() => navigate(feature.link)}
              >
                <div className={`bg-gradient-to-br ${feature.bgColor} p-6 text-white`}>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                      <p className="text-white/90">{feature.description}</p>
                    </div>
                    <div className="ml-4">
                      <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Icon className="w-8 h-8" />
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Quick Stats */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Stats</h3>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">5+</div>
              <div className="text-sm text-gray-600">Active Schemes</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600">5</div>
              <div className="text-sm text-gray-600">Active Alerts</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">24/7</div>
              <div className="text-sm text-gray-600">AI Support</div>
            </div>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="bg-white rounded-2xl shadow-lg p-4">
          <div className="flex justify-around">
            <Link to="/dashboard" className="flex flex-col items-center py-2 px-4 text-blue-600">
              <Building2 className="w-6 h-6 mb-1" />
              <span className="text-xs font-medium">Home</span>
            </Link>
            <Link to="/alerts" className="flex flex-col items-center py-2 px-4 text-gray-400 hover:text-gray-600">
              <AlertTriangle className="w-6 h-6 mb-1" />
              <span className="text-xs font-medium">Alerts</span>
            </Link>
            <Link to="/chatbot" className="flex flex-col items-center py-2 px-4 text-gray-400 hover:text-gray-600">
              <MessageCircle className="w-6 h-6 mb-1" />
              <span className="text-xs font-medium">Chatbot</span>
            </Link>
            <Link to="/profile" className="flex flex-col items-center py-2 px-4 text-gray-400 hover:text-gray-600">
              <User className="w-6 h-6 mb-1" />
              <span className="text-xs font-medium">Profile</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Telegram Floating Button */}
      <a
        href="https://t.me/CareVision_bot"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-gradient-to-r from-blue-500 to-teal-500 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 flex items-center space-x-2 group z-50"
      >
        <Send className="w-6 h-6" />
        <span className="hidden group-hover:inline-block font-semibold pr-2 transition-all">Telegram Bot</span>
      </a>
    </div>
  );
};

export default Dashboard;
