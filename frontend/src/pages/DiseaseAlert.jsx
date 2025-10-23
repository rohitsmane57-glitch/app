import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, AlertTriangle, MapPin, Calendar, Info, Bell } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { diseaseAlerts } from '../data/mock';
import { toast } from '../hooks/use-toast';

const DiseaseAlert = () => {
  const navigate = useNavigate();
  const [showRegistration, setShowRegistration] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    city: '',
    email: '',
    disease: ''
  });

  const getRiskColor = (level) => {
    switch (level) {
      case 'High':
        return 'bg-red-100 text-red-700 border-red-200';
      case 'Medium':
        return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'Low':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const handleRegister = (e) => {
    e.preventDefault();
    toast({
      title: 'Registration Successful',
      description: 'You will receive alerts for ' + formData.disease,
    });
    setShowRegistration(false);
    setFormData({ name: '', city: '', email: '', disease: '' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-6 shadow-lg">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center mb-4">
            <button onClick={() => navigate('/dashboard')} className="mr-4 hover:bg-white/20 p-2 rounded-lg transition-colors">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-2xl font-bold">Disease Alerts</h1>
              <p className="text-orange-100">Stay informed and protected</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Alert Banner */}
        <Card className="bg-gradient-to-r from-orange-500 to-red-500 text-white border-0 mb-6 shadow-lg">
          <div className="p-6">
            <div className="flex items-center space-x-3">
              <AlertTriangle className="w-8 h-8" />
              <div>
                <h3 className="font-bold text-lg">Active Health Alerts</h3>
                <p className="text-white/90">Stay updated with real-time disease information in your region</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Alerts List */}
        <div className="space-y-4 mb-8">
          {diseaseAlerts.map((alert) => (
            <Card key={alert.id} className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start space-x-3 flex-1">
                    <div className={`w-12 h-12 ${alert.riskLevel === 'High' ? 'bg-red-500' : alert.riskLevel === 'Medium' ? 'bg-orange-500' : 'bg-yellow-500'} rounded-xl flex items-center justify-center flex-shrink-0`}>
                      <AlertTriangle className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{alert.disease}</h3>
                      <Badge className={`${getRiskColor(alert.riskLevel)} border`}>
                        {alert.riskLevel} Risk
                      </Badge>
                    </div>
                  </div>
                </div>

                <p className="text-gray-600 mb-4">{alert.description}</p>

                <div className="grid md:grid-cols-2 gap-3 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPin className="w-4 h-4 mr-2 text-blue-600" />
                    <span>{alert.region}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Calendar className="w-4 h-4 mr-2 text-teal-600" />
                    <span>Updated: {alert.updatedDate}</span>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-lg p-4 mb-4">
                  <div className="flex items-center text-sm font-semibold text-blue-900 mb-2">
                    <Info className="w-4 h-4 mr-2" />
                    Common Symptoms
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {alert.symptoms.map((symptom, index) => (
                      <Badge key={index} variant="secondary" className="bg-white text-blue-700">
                        {symptom}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-4 mb-4">
                  <div className="text-sm font-semibold text-green-900 mb-2">Prevention Tips:</div>
                  <ul className="space-y-1">
                    {alert.prevention.map((tip, index) => (
                      <li key={index} className="text-sm text-green-800 flex items-center">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2"></div>
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  onClick={() => {
                    setFormData({ ...formData, disease: alert.disease });
                    setShowRegistration(true);
                  }}
                  className="w-full bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white rounded-xl"
                >
                  <Bell className="w-4 h-4 mr-2" />
                  Register for Alerts
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Registration Form Modal */}
        {showRegistration && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <Card className="w-full max-w-md">
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Register for Health Alerts</h3>
                <form onSubmit={handleRegister} className="space-y-4">
                  <div>
                    <Label>Full Name</Label>
                    <Input
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your name"
                      required
                      className="rounded-xl"
                    />
                  </div>
                  <div>
                    <Label>City</Label>
                    <Input
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      placeholder="Your city"
                      required
                      className="rounded-xl"
                    />
                  </div>
                  <div>
                    <Label>Email</Label>
                    <Input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="your@email.com"
                      required
                      className="rounded-xl"
                    />
                  </div>
                  <div>
                    <Label>Disease Type</Label>
                    <Input
                      value={formData.disease}
                      onChange={(e) => setFormData({ ...formData, disease: e.target.value })}
                      placeholder="Disease name"
                      required
                      className="rounded-xl"
                    />
                  </div>
                  <div className="flex space-x-3 pt-2">
                    <Button type="submit" className="flex-1 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 rounded-xl">
                      Register
                    </Button>
                    <Button type="button" variant="outline" onClick={() => setShowRegistration(false)} className="flex-1 rounded-xl">
                      Cancel
                    </Button>
                  </div>
                </form>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default DiseaseAlert;
