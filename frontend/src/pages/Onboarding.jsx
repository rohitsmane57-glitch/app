import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, AlertCircle, Gift, MessageCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { onboardingData } from '../data/mock';

const Onboarding = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();

  const icons = [AlertCircle, Gift, MessageCircle];
  const Icon = icons[currentSlide];

  const handleNext = () => {
    if (currentSlide < onboardingData.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      navigate('/login');
    }
  };

  const handleSkip = () => {
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-teal-50 flex flex-col">
      {/* Skip button */}
      <div className="absolute top-6 right-6 z-10">
        <Button variant="ghost" onClick={handleSkip} className="text-gray-600 hover:text-gray-900">
          Skip
        </Button>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        {/* Icon illustration */}
        <div className="mb-12 relative">
          <div className="w-64 h-64 bg-gradient-to-br from-blue-400 to-teal-400 rounded-full flex items-center justify-center animate-fade-in">
            <Icon className="w-32 h-32 text-white" strokeWidth={1.5} />
          </div>
          <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-teal-400/20 rounded-full blur-2xl"></div>
        </div>

        {/* Text content */}
        <div className="text-center max-w-md space-y-4 animate-slide-up">
          <h2 className="text-3xl font-bold text-gray-900">{onboardingData[currentSlide].title}</h2>
          <p className="text-xl text-blue-600 font-semibold">{onboardingData[currentSlide].subtitle}</p>
          <p className="text-gray-600 leading-relaxed">{onboardingData[currentSlide].description}</p>
        </div>

        {/* Dots indicator */}
        <div className="flex space-x-2 mt-12">
          {onboardingData.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentSlide ? 'w-8 bg-blue-600' : 'w-2 bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Bottom navigation */}
      <div className="p-6">
        <Button
          onClick={handleNext}
          className="w-full bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white py-6 text-lg font-semibold rounded-full shadow-lg transition-all duration-300 hover:shadow-xl"
        >
          {currentSlide < onboardingData.length - 1 ? (
            <span className="flex items-center justify-center">
              Next <ChevronRight className="ml-2" />
            </span>
          ) : (
            'Get Started'
          )}
        </Button>
      </div>
    </div>
  );
};

export default Onboarding;
