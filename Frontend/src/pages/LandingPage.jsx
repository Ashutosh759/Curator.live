import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import museumBg from '../assets/British_Museum.jpg';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div 
      className="flex flex-col items-center justify-center min-h-screen bg-cover bg-center bg-no-repeat relative"
      style={{ backgroundImage: `url(${museumBg})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-slate-900/70"></div>

      <div className="relative z-10 flex flex-col items-center">
        <h1 className="text-6xl font-extrabold mb-4 text-amber-400 drop-shadow-lg tracking-wide font-serif">
          CuratorLive
        </h1>
        <p className="text-2xl mb-10 text-slate-100 font-light tracking-wider">Your Real-Time Interactive Museum Guide</p>
        
        <div className="space-y-4 w-full max-w-sm">
          <button 
            onClick={() => navigate('/map')}
            className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1"
          >
            Enter Museum
          </button>
          
          <button 
            onClick={() => navigate('/login')}
            className="w-full py-3 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white rounded-xl font-semibold transition-all border border-white/30"
          >
            Docent Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
