import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "./components/ui/toaster";

// Import pages
import Splash from "./pages/Splash";
import Onboarding from "./pages/Onboarding";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import GovernmentSchemes from "./pages/GovernmentSchemes";
import DiseaseAlert from "./pages/DiseaseAlert";
import VaccineRegistration from "./pages/VaccineRegistration";
import AIChatbot from "./pages/AIChatbot";
import AboutUs from "./pages/AboutUs";
import Profile from "./pages/Profile";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Splash />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/schemes" element={<GovernmentSchemes />} />
          <Route path="/alerts" element={<DiseaseAlert />} />
          <Route path="/vaccine" element={<VaccineRegistration />} />
          <Route path="/chatbot" element={<AIChatbot />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
      <Toaster />
    </div>
  );
}

export default App;
