// Mock Data for CareVision Health App

export const governmentSchemes = [
  {
    id: 1,
    title: "Ayushman Bharat - Pradhan Mantri Jan Arogya Yojana",
    description: "Free health insurance coverage up to ₹5 lakhs per family per year for secondary and tertiary care hospitalization.",
    region: "Pan India",
    eligibility: "Low-income families",
    type: "Health Insurance",
    applyLink: "https://pmjay.gov.in/",
    benefits: ["Free treatment", "Cashless facility", "No cap on family size"]
  },
  {
    id: 2,
    title: "Janani Suraksha Yojana (JSY)",
    description: "Cash assistance for pregnant women to promote institutional delivery and reduce maternal mortality.",
    region: "Pan India",
    eligibility: "Pregnant women below poverty line",
    type: "Maternal Health",
    applyLink: "https://nhm.gov.in/",
    benefits: ["Cash incentive", "Free delivery", "Post-natal care"]
  },
  {
    id: 3,
    title: "Rashtriya Bal Swasthya Karyakram (RBSK)",
    description: "Early detection and management of birth defects, diseases, and developmental delays among children.",
    region: "Pan India",
    eligibility: "Children 0-18 years",
    type: "Child Health",
    applyLink: "https://nhm.gov.in/",
    benefits: ["Free screening", "Treatment support", "Regular check-ups"]
  },
  {
    id: 4,
    title: "National Programme for Prevention of Blindness",
    description: "Comprehensive eye care services including cataract surgery and distribution of spectacles.",
    region: "Pan India",
    eligibility: "All citizens",
    type: "Eye Care",
    applyLink: "https://main.mohfw.gov.in/",
    benefits: ["Free cataract surgery", "Free spectacles", "Eye screening camps"]
  },
  {
    id: 5,
    title: "National Mental Health Programme",
    description: "Provides community-based mental health services and promotes mental health awareness.",
    region: "Pan India",
    eligibility: "All citizens",
    type: "Mental Health",
    applyLink: "https://main.mohfw.gov.in/",
    benefits: ["Free counseling", "Treatment support", "Awareness programs"]
  }
];

export const diseaseAlerts = [
  {
    id: 1,
    disease: "Dengue Fever",
    riskLevel: "High",
    region: "Bangalore, Karnataka",
    updatedDate: "2025-07-15",
    description: "Increased cases of dengue reported in urban areas. Take preventive measures.",
    symptoms: ["High fever", "Severe headache", "Joint pain", "Rash"],
    prevention: ["Use mosquito repellent", "Eliminate stagnant water", "Wear protective clothing"]
  },
  {
    id: 2,
    disease: "Malaria",
    riskLevel: "Medium",
    region: "Mumbai, Maharashtra",
    updatedDate: "2025-07-14",
    description: "Moderate increase in malaria cases during monsoon season.",
    symptoms: ["Fever with chills", "Sweating", "Headache", "Nausea"],
    prevention: ["Sleep under mosquito nets", "Keep surroundings clean", "Seek early treatment"]
  },
  {
    id: 3,
    disease: "Chikungunya",
    riskLevel: "Low",
    region: "Delhi NCR",
    updatedDate: "2025-07-13",
    description: "Few isolated cases reported. Remain vigilant.",
    symptoms: ["Sudden fever", "Joint pain", "Muscle pain", "Headache"],
    prevention: ["Avoid mosquito bites", "Use screens on windows", "Dispose waste properly"]
  },
  {
    id: 4,
    disease: "Influenza (Flu)",
    riskLevel: "Medium",
    region: "Kolkata, West Bengal",
    updatedDate: "2025-07-12",
    description: "Seasonal flu outbreak in schools and public spaces.",
    symptoms: ["Fever", "Cough", "Sore throat", "Body aches"],
    prevention: ["Get vaccinated", "Wash hands frequently", "Avoid crowded places"]
  },
  {
    id: 5,
    disease: "Typhoid",
    riskLevel: "High",
    region: "Chennai, Tamil Nadu",
    updatedDate: "2025-07-11",
    description: "Water contamination leading to typhoid cases. Drink boiled water.",
    symptoms: ["Prolonged fever", "Weakness", "Stomach pain", "Loss of appetite"],
    prevention: ["Drink clean water", "Maintain hygiene", "Get vaccinated"]
  }
];

export const onboardingData = [
  {
    id: 1,
    title: "Stay Informed",
    subtitle: "Get Real-Time Disease Alerts",
    description: "Receive instant notifications about disease outbreaks in your area and stay protected."
  },
  {
    id: 2,
    title: "Discover Benefits",
    subtitle: "Health Programs That Help You",
    description: "Access verified government health schemes tailored to your needs and eligibility."
  },
  {
    id: 3,
    title: "Meet CareBot",
    subtitle: "Your 24/7 AI Health Assistant",
    description: "Get instant answers to your health queries from our intelligent AI assistant."
  }
];

export const teamMembers = [
  {
    id: 1,
    name: "Dr. Priya Sharma",
    role: "Chief Medical Officer",
    bio: "15+ years in public health with expertise in preventive medicine."
  },
  {
    id: 2,
    name: "Rajesh Kumar",
    role: "Technical Lead",
    bio: "Healthcare tech innovator focused on accessible health solutions."
  },
  {
    id: 3,
    name: "Ananya Desai",
    role: "Health Policy Advisor",
    bio: "Expert in government health schemes and community outreach programs."
  }
];
