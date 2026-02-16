
import React from 'react';
import { Screen } from '../types';
import { UserCheck, Building2, HelpCircle, ChevronRight, MessageCircle } from 'lucide-react';

interface Props {
  onNavigate: (screen: Screen) => void;
  onNavigateDirect: (screen: Screen) => void;
}

const ScreenRoleSelection: React.FC<Props> = ({ onNavigate, onNavigateDirect }) => {
  return (
    <div className="h-full w-full bg-transparent flex flex-col items-center justify-start p-6 overflow-hidden relative">
      
      {/* Top Logo Section - Positioned at the very top */}
      <div className="flex flex-col items-center gap-3 animate-fade-in mt-12 mb-10 z-10">
        <div className="logo-shine-container w-20 h-20 rounded-[28px] bg-gradient-to-br from-[#d91b1b] via-[#f58220] to-[#ffcc00] flex items-center justify-center shadow-[0_15px_35px_rgba(217,27,27,0.3)] border border-white/20">
          <div className="logo-shine-effect"></div>
          <span className="text-white text-3xl font-black tracking-tighter drop-shadow-md">AS</span>
        </div>
        <div className="text-center">
            <h1 className="text-3xl font-black tracking-tighter text-white">
                Arrenda<span className="text-[#ffcc00]">Só</span>
            </h1>
            <p className="text-gray-400 font-bold uppercase tracking-[0.2em] text-[8px] mt-1">Plataforma Imobiliária</p>
        </div>
      </div>

      <div className="w-full max-w-sm flex flex-col gap-4 z-10">
        {/* Selection Title - Subtle helper text */}
        <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest text-center mb-2 opacity-50">Escolha o seu perfil</p>

        {/* Client Option Card */}
        <button 
          onClick={() => onNavigate(Screen.HOME)}
          className="w-full bg-[#141414]/80 backdrop-blur-md rounded-[32px] p-5 flex items-center text-left gap-4 border border-white/5 hover:border-red-600/30 hover:bg-[#1a1a1a] transition-all hover:scale-[1.02] shadow-xl group"
        >
          <div className="w-12 h-12 flex-shrink-0 rounded-2xl bg-red-600 flex items-center justify-center text-white shadow-lg shadow-red-600/20 group-hover:scale-110 transition-transform">
            <UserCheck size={24} />
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-black text-white leading-tight">Quero Arrendar</h2>
            <p className="text-gray-500 font-bold tracking-widest text-[8px] mt-0.5 uppercase">Sou Cliente</p>
          </div>
          <ChevronRight size={20} className="text-gray-700 group-hover:text-red-600 transition-colors" />
        </button>

        {/* Owner Option Card */}
        <button 
          onClick={() => onNavigate(Screen.OWNER_DASHBOARD)}
          className="w-full bg-[#141414]/80 backdrop-blur-md rounded-[32px] p-5 flex items-center text-left gap-4 border border-white/5 hover:border-yellow-500/30 hover:bg-[#1a1a1a] transition-all hover:scale-[1.02] shadow-xl group"
        >
          <div className="w-12 h-12 flex-shrink-0 rounded-2xl bg-[#2a2412] border border-yellow-500/30 flex items-center justify-center text-yellow-500 group-hover:scale-110 transition-transform">
            <Building2 size={24} />
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-black text-white leading-tight">Quero Anunciar</h2>
            <p className="text-gray-500 font-bold tracking-widest text-[8px] mt-0.5 uppercase">Sou Proprietário</p>
          </div>
          <ChevronRight size={20} className="text-gray-700 group-hover:text-yellow-500 transition-colors" />
        </button>
      </div>

      {/* Learn More Option */}
      <button 
        onClick={() => onNavigateDirect(Screen.ABOUT_US)}
        className="mt-10 px-6 py-3 bg-white/5 backdrop-blur-md border border-white/10 rounded-full flex items-center gap-3 hover:bg-white/10 transition-all group z-10"
      >
        <HelpCircle size={16} className="text-yellow-500" />
        <span className="text-white text-xs font-bold">Saber Mais</span>
      </button>

      {/* Footer Text */}
      <div className="absolute bottom-10 left-0 w-full text-center z-10">
        <p className="text-gray-600 text-[8px] font-bold uppercase tracking-widest">
            © 2025 ArrendaSó Lda. • Angola
        </p>
      </div>

      {/* Floating Action Button (FAB) */}
      <button className="absolute bottom-8 right-8 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center text-white shadow-[0_10px_30px_rgba(34,197,94,0.3)] hover:scale-110 active:scale-95 transition-all z-50">
        <MessageCircle size={28} />
      </button>
    </div>
  );
};

export default ScreenRoleSelection;
