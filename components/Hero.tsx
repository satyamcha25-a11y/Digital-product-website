
import React from 'react';

interface HeroProps {
  onExplore: () => void;
}

const Hero: React.FC<HeroProps> = ({ onExplore }) => {
  return (
    <div className="relative overflow-hidden pt-20 pb-16 lg:pt-32 lg:pb-32">
      {/* Background Orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] -z-10 animate-pulse"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-sm font-medium mb-6">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          <span>New AI Tools & Templates for 2024</span>
        </div>
        
        <h1 className="font-heading text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6">
          Build the Future with <br />
          <span className="gradient-text">FutureGen</span>
        </h1>
        
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-400 mb-10 leading-relaxed">
          Premium courses, AI-powered tools, and high-conversion templates designed 
          for the next generation of digital builders and entrepreneurs.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
          <button 
            onClick={onExplore}
            className="w-full sm:w-auto px-8 py-4 rounded-full gradient-bg text-white font-bold text-lg shadow-xl shadow-blue-600/30 hover:shadow-blue-600/50 hover:scale-105 active:scale-95 transition-all flex items-center justify-center"
          >
            Get Instant Access
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
          
          <button 
            onClick={onExplore}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-gray-900/50 border border-white/10 text-white font-bold text-lg hover:bg-gray-800 transition-all flex items-center justify-center"
          >
            Explore Products
          </button>
        </div>

        {/* Trusted By Section */}
        <div className="mt-16 pt-8 border-t border-white/5">
          <p className="text-sm font-semibold text-gray-500 uppercase tracking-widest mb-6">Trusted by 10,000+ Students & Founders</p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-40 grayscale">
            <span className="text-2xl font-bold italic">STRIPE</span>
            <span className="text-2xl font-bold italic">MICROSOFT</span>
            <span className="text-2xl font-bold italic">META</span>
            <span className="text-2xl font-bold italic">GOOGLE</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
