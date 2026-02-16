import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, PenTool, Code2, ArrowRight } from 'lucide-react';

const Hero = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(0);
  
  // Tabs for the animated sliding pill (using text from the image)
  const tabs = [
    { id: 0, name: 'Ask AI', icon: Sparkles },
    { id: 1, name: 'Design', icon: PenTool },
    { id: 2, name: 'Code', icon: Code2 },
  ];

  // Auto-slide animation logic
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % tabs.length);
    }, 2500); // Slides every 2.5 seconds
    return () => clearInterval(interval);
  }, [tabs.length]);

  return (
    <div className="max-w-4xl mx-auto px-4 flex flex-col items-center text-center">
      
      {/* Animated Sliding Pill */}
      <div className="bg-[#1C1C1E] rounded-full p-1.5 mb-10 flex items-center shadow-2xl shadow-black/20 border border-gray-700/50">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative px-6 py-2 rounded-full flex items-center gap-2 text-sm font-semibold transition-colors duration-300 z-10 ${
                isActive ? 'text-white' : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="active-pill"
                  className="absolute inset-0 bg-[#323235] rounded-full shadow-inner border border-gray-500/30 -z-10"
                  transition={{ type: "spring", stiffness: 400, damping: 35 }}
                />
              )}
              <Icon size={16} strokeWidth={2.5} />
              {tab.name}
            </button>
          );
        })}
      </div>

      {/* Hero Text */}
      <h1 className="text-5xl md:text-[5.5rem] font-bold tracking-tight text-[#111111] mb-6 leading-[1.05]">
        Building the Future of <br className="hidden md:block" /> Insurance Technology in India
      </h1>

      <p className="text-xl md:text-2xl text-gray-500 mb-12 max-w-3xl leading-snug">
        We're developing an intelligent platform that connects insurance professionals with their clients through modern technology. Join us on our journey to transform insurance distribution.
      </p>

      {/* CTA Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        {/* Redirects to contact */}
        <button
          onClick={() => navigate('/contact')}
          className="bg-[#1C1C1E] hover:bg-black text-white px-6 py-3.5 rounded-xl font-medium transition-all flex items-center gap-2 shadow-lg hover:shadow-xl"
        >
          Join Beta Program <ArrowRight size={18} />
        </button>
        
        {/* Redirects to about */}
        <button
          onClick={() => navigate('/about')}
          className="bg-gray-200/80 hover:bg-gray-300 text-gray-900 px-6 py-3.5 rounded-xl font-medium transition-all"
        >
          See What We're Building
        </button>
        
        {/* Redirects to contact */}
        <button
          onClick={() => navigate('/contact')}
          className="bg-gray-200/80 hover:bg-gray-300 text-gray-900 px-6 py-3.5 rounded-xl font-medium transition-all"
        >
          Connect With Us
        </button>
      </div>
    </div>
  );
};

export default Hero;