
import React from 'react';
import { Screen } from '../types';
import { ChevronRight } from 'lucide-react';

interface Props {
  onStart: () => void;
}

const ScreenSplash: React.FC<Props> = ({ onStart }) => {
  return (
    <div className="h-full w-full flex flex-col items-center justify-center py-20 px-8 relative overflow-hidden">
      {/* Background Glows for Futuristic Look */}
      <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[80vw] h-[80vw] bg-red-600/20 blur-[120px] rounded-full z-0 pointer-events-none animate-float-1" />
      <div className="absolute bottom-[10%] left-1/4 w-[60vw] h-[60vw] bg-yellow-500/10 blur-[100px] rounded-full z-0 pointer-events-none animate-float-2" />

      {/* Main Content Container - Centralized */}
      <div className="flex flex-col items-center w-full z-10 gap-16">
        
        {/* Logo Section */}
        <div className="flex flex-col items-center gap-6 animate-fade-in">
          <div className="logo-shine-container w-32 h-32 rounded-[38px] bg-gradient-to-br from-[#d91b1b] via-[#f58220] to-[#ffcc00] flex items-center justify-center shadow-[0_0_40px_rgba(255,204,0,0.4)] border border-white/30 transform hover:scale-105 transition-transform duration-700">
            {/* The Shine Effect */}
            <div className="logo-shine-effect"></div>
            {/* White AS Logo */}
            <span className="text-white text-5xl font-black tracking-tighter drop-shadow-md">AS</span>
          </div>
          <div className="text-center">
              <h1 className="text-5xl font-black tracking-tighter text-white drop-shadow-2xl">
                  Arrenda<span className="text-[#ffcc00]">Só</span>
              </h1>
              <p className="text-gray-400 font-bold uppercase tracking-[0.4em] text-[10px] mt-3 opacity-80">Plataforma Imobiliária</p>
          </div>
        </div>

        {/* Welcome Text and Button Group - Moved slightly up for centralization */}
        <div className="flex flex-col items-center gap-12 w-full max-w-sm">
          <div className="text-center animate-fade-in [animation-delay:0.4s]">
            <h2 className="text-2xl font-black text-white/95 uppercase tracking-tighter mb-2 italic">O futuro do seu lar</h2>
            <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest leading-relaxed px-4">
              Encontre imóveis exclusivos com tecnologia e segurança integrada.
            </p>
          </div>

          <div className="w-full animate-fade-in [animation-delay:0.8s]">
            <button 
              onClick={onStart}
              className="w-full h-20 bg-red-600 rounded-[30px] flex items-center justify-center gap-4 text-white font-black text-xl uppercase tracking-tighter animate-neon-pulse shadow-2xl transition-all active:scale-95"
            >
              Iniciar Experiência <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>

      {/* Footer Branding - Translated */}
      <div className="absolute bottom-8 left-0 w-full text-center z-10 opacity-30">
        <p className="text-gray-600 text-[9px] font-black uppercase tracking-[0.4em]">
            Plataforma Imobiliária Digital • 2025
        </p>
      </div>
    </div>
  );
};

export default ScreenSplash;
