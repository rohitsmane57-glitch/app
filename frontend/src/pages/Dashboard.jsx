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
      {/* Header with animated gradient */}
      <div className="bg-gradient-to-r from-blue-600 via-blue-500 to-teal-500 text-white px-6 py-10 rounded-b-[3rem] shadow-2xl relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-teal-300 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>
        
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-3">
                <div className="relative">
                  <Heart className="w-8 h-8 fill-white animate-pulse" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-white"></div>
                </div>
                <div>
                  <h1 className="text-3xl font-bold">Hello, {user.name}!</h1>
                  <div className="text-blue-100 flex items-center mt-1">
                    <Shield className="w-4 h-4 mr-1" />
                    <span>Stay Healthy Today</span>
                  </div>
                </div>
              </div>
              
              {/* Health Tip Banner */}
              <div className="mt-4 bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Info className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold mb-1">Health Tip of the Day</p>
                    <p className="text-sm text-blue-100">Drink 8 glasses of water daily and maintain a balanced diet for optimal health.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <Link to="/profile">
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center hover:bg-white/30 transition-all duration-300 cursor-pointer hover:scale-110 backdrop-blur-sm">
                <User className="w-7 h-7" />
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Feature Grid */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
            <TrendingUp className="w-6 h-6 mr-2 text-blue-600" />
            Your Health Dashboard
          </h2>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="group cursor-pointer overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                onClick={() => navigate(feature.link)}
              >
                <div className={`bg-gradient-to-br ${feature.bgColor} p-8 text-white relative`}>
                  {/* Decorative elements */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16"></div>
                  <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full -ml-12 -mb-12"></div>
                  
                  <div className="flex items-start justify-between relative z-10">
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold mb-2">{feature.title}</h3>
                      <p className="text-white/90 mb-3">{feature.description}</p>
                      <div className="flex items-center space-x-2">
                        <div className="px-3 py-1 bg-white/20 rounded-full text-xs font-semibold backdrop-blur-sm">
                          {feature.stat}
                        </div>
                      </div>
                    </div>
                    <div className="ml-4">
                      <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 backdrop-blur-sm">
                        <Icon className="w-9 h-9" />
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Quick Stats with better design */}
        <div className="bg-gradient-to-br from-white to-blue-50 rounded-3xl shadow-xl p-8 mb-8 border border-blue-100">
          <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
            <TrendingUp className="w-5 h-5 mr-2 text-blue-600" />
            Quick Stats & Insights
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <Building2 className="w-8 h-8 text-blue-600" />
                <div className="text-3xl font-bold text-blue-600">5+</div>
              </div>
              <div className="text-sm font-semibold text-gray-900">Active Schemes</div>
              <div className="text-xs text-gray-600 mt-1">Available for you</div>
            </div>
            
            <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <AlertTriangle className="w-8 h-8 text-orange-600" />
                <div className="text-3xl font-bold text-orange-600">5</div>
              </div>
              <div className="text-sm font-semibold text-gray-900">Active Alerts</div>
              <div className="text-xs text-gray-600 mt-1">In your region</div>
            </div>
            
            <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <MessageCircle className="w-8 h-8 text-green-600" />
                <div className="text-3xl font-bold text-green-600">24/7</div>
              </div>
              <div className="text-sm font-semibold text-gray-900">AI Support</div>
              <div className="text-xs text-gray-600 mt-1">Always available</div>
            </div>
          </div>
        </div>

        {/* About Section */}
        <Card className="bg-gradient-to-r from-purple-500 to-pink-500 border-0 shadow-xl mb-8 overflow-hidden">
          <div className="p-6 text-white relative">
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20"></div>
            <div className="relative z-10">
              <h3 className="text-xl font-bold mb-2">Learn More About CareVision</h3>
              <p className="text-white/90 mb-4">Discover our mission, team, and how we're making healthcare accessible.</p>
              <Button 
                onClick={() => navigate('/about')}
                className="bg-white text-purple-600 hover:bg-purple-50 font-semibold rounded-xl"
              >
                About Us
              </Button>
            </div>
          </div>
        </Card>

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
