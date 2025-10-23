import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Heart, Eye, Activity, Target, Users, Award, Mail, Send } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { teamMembers } from '../data/mock';

const AboutUs = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-teal-500 text-white px-6 py-6 shadow-lg">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center">
            <button onClick={() => navigate('/dashboard')} className="mr-4 hover:bg-white/20 p-2 rounded-lg transition-colors">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-2xl font-bold">About CareVision</h1>
              <p className="text-blue-100">Your Health. Our Vision.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Mission Card */}
        <Card className="border-0 shadow-lg mb-8 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-teal-500 text-white p-8">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="relative">
                <Heart className="w-16 h-16 fill-white" />
                <Eye className="w-8 h-8 text-blue-600 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
              </div>
              <Activity className="w-14 h-14" />
            </div>
            <h2 className="text-3xl font-bold text-center mb-4">CareVision</h2>
            <p className="text-center text-lg text-white/90">Empowering communities with accessible healthcare information and AI-powered health assistance</p>
          </div>
        </Card>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6 border-0 shadow-lg">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-teal-500 rounded-xl flex items-center justify-center mb-4">
              <Target className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Our Mission</h3>
            <p className="text-gray-600">To make healthcare information accessible to everyone through technology and innovation.</p>
          </Card>

          <Card className="p-6 border-0 shadow-lg">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center mb-4">
              <Eye className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Our Vision</h3>
            <p className="text-gray-600">A world where everyone has the knowledge and tools to maintain their health proactively.</p>
          </Card>

          <Card className="p-6 border-0 shadow-lg">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center mb-4">
              <Award className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Our Values</h3>
            <p className="text-gray-600">Accessibility, accuracy, innovation, and compassion in everything we do.</p>
          </Card>
        </div>

        {/* What We Offer */}
        <Card className="border-0 shadow-lg mb-8 p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">What We Offer</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                <Activity className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Real-Time Disease Alerts</h4>
                <p className="text-sm text-gray-600">Stay informed about disease outbreaks in your region</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                <Users className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Government Schemes</h4>
                <p className="text-sm text-gray-600">Access verified health programs and benefits</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                <Heart className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">AI Health Assistant</h4>
                <p className="text-sm text-gray-600">24/7 intelligent chatbot for health queries</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                <Target className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">Vaccine Registration</h4>
                <p className="text-sm text-gray-600">Easy booking and appointment management</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Team Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Meet the Team</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {teamMembers.map((member) => (
              <Card key={member.id} className="border-0 shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="p-6 text-center">
                  <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-teal-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Users className="w-12 h-12 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-sm text-blue-600 font-semibold mb-3">{member.role}</p>
                  <p className="text-sm text-gray-600">{member.bio}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Contact & CTA */}
        <Card className="border-0 shadow-lg bg-gradient-to-r from-blue-600 to-teal-500 text-white">
          <div className="p-8 text-center">
            <h2 className="text-2xl font-bold mb-3">Join Our Health Network</h2>
            <p className="text-white/90 mb-6 max-w-2xl mx-auto">
              Be part of a community that prioritizes health and wellness. Connect with us for updates, support, and more.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                variant="secondary" 
                className="bg-white text-blue-600 hover:bg-blue-50 rounded-xl px-8 py-6 text-lg font-semibold"
                onClick={() => window.location.href = 'mailto:contact@carevision.health'}
              >
                <Mail className="w-5 h-5 mr-2" />
                Contact Us
              </Button>
              <Button 
                variant="outline" 
                className="border-2 border-white text-white hover:bg-white/10 rounded-xl px-8 py-6 text-lg font-semibold"
                onClick={() => window.open('https://t.me/CareVision_bot', '_blank')}
              >
                <Send className="w-5 h-5 mr-2" />
                Telegram Bot
              </Button>
            </div>
          </div>
        </Card>

        {/* Footer Links */}
        <div className="mt-8 text-center text-gray-600 space-y-2">
          <div className="flex justify-center space-x-6">
            <button className="hover:text-blue-600 transition-colors">Privacy Policy</button>
            <button className="hover:text-blue-600 transition-colors">Terms of Service</button>
            <button className="hover:text-blue-600 transition-colors">Contact</button>
          </div>
          <p className="text-sm">&copy; 2025 CareVision. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
