import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Building2, ExternalLink, Share2, Filter } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { governmentSchemes } from '../data/mock';
import { toast } from '../hooks/use-toast';

const GovernmentSchemes = () => {
  const navigate = useNavigate();
  const [selectedType, setSelectedType] = useState('All');
  const types = ['All', 'Health Insurance', 'Maternal Health', 'Child Health', 'Eye Care', 'Mental Health'];

  const filteredSchemes = selectedType === 'All' 
    ? governmentSchemes 
    : governmentSchemes.filter(scheme => scheme.type === selectedType);

  const handleShare = (scheme) => {
    const shareText = `Check out ${scheme.title} - ${scheme.description}`;
    if (navigator.share) {
      navigator.share({ title: scheme.title, text: shareText });
    } else {
      navigator.clipboard.writeText(shareText);
      toast({ title: 'Copied to clipboard', description: 'Share this scheme with others!' });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-teal-500 text-white px-6 py-6 shadow-lg">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center mb-4">
            <button onClick={() => navigate('/dashboard')} className="mr-4 hover:bg-white/20 p-2 rounded-lg transition-colors">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-2xl font-bold">Government Schemes</h1>
              <p className="text-blue-100">Discover health programs for you</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Pills */}
      <div className="max-w-6xl mx-auto px-6 py-6">
        <div className="flex items-center space-x-2 mb-4 overflow-x-auto pb-2">
          <Filter className="w-5 h-5 text-gray-600 flex-shrink-0" />
          {types.map((type) => (
            <Button
              key={type}
              variant={selectedType === type ? 'default' : 'outline'}
              onClick={() => setSelectedType(type)}
              className={`rounded-full whitespace-nowrap ${
                selectedType === type
                  ? 'bg-gradient-to-r from-blue-600 to-teal-500 text-white hover:from-blue-700 hover:to-teal-600'
                  : 'hover:bg-gray-100'
              }`}
            >
              {type}
            </Button>
          ))}
        </div>

        {/* Schemes List */}
        <div className="space-y-4">
          {filteredSchemes.map((scheme) => (
            <Card key={scheme.id} className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow">
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-start space-x-3 flex-1">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-teal-500 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Building2 className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-900 mb-2">{scheme.title}</h3>
                      <div className="flex flex-wrap gap-2 mb-3">
                        <Badge variant="secondary" className="bg-blue-100 text-blue-700">{scheme.type}</Badge>
                        <Badge variant="secondary" className="bg-teal-100 text-teal-700">{scheme.region}</Badge>
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-gray-600 mb-4 leading-relaxed">{scheme.description}</p>

                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <div className="text-sm font-semibold text-gray-700 mb-2">Key Benefits:</div>
                  <ul className="space-y-1">
                    {scheme.benefits.map((benefit, index) => (
                      <li key={index} className="text-sm text-gray-600 flex items-center">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2"></div>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="text-sm text-gray-600 mb-4">
                  <span className="font-semibold">Eligibility:</span> {scheme.eligibility}
                </div>

                <div className="flex space-x-3">
                  <Button
                    onClick={() => window.open(scheme.applyLink, '_blank')}
                    className="flex-1 bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white rounded-xl"
                  >
                    Apply Now <ExternalLink className="w-4 h-4 ml-2" />
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => handleShare(scheme)}
                    className="rounded-xl border-2"
                  >
                    <Share2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {filteredSchemes.length === 0 && (
          <div className="text-center py-12">
            <Building2 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No schemes found for this category</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default GovernmentSchemes;
