
import React from 'react';
import { Screen } from '../types';
import { ArrowLeft, User, Building, CheckCircle2 } from 'lucide-react';

interface Props {
  onNavigate: (screen: Screen) => void;
}

const ScreenAboutUs: React.FC<Props> = ({ onNavigate }) => {
  return (
    <div className="h-full w-full bg-transparent flex flex-col relative overflow-hidden">
      {/* Header */}
      <div className="p-6 pt-12 flex items-center gap-4 z-10">
        <button 
          onClick={() => onNavigate(Screen.ROLE_SELECTION)}
          className="w-10 h-10 bg-white/5 backdrop-blur-md rounded-xl flex items-center justify-center text-white border border-white/10 hover:bg-white/10 transition-all"
        >
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-2xl font-black text-white">Saber <span className="text-yellow-500">Mais</span></h1>
      </div>

      <div className="flex-1 overflow-y-auto p-6 no-scrollbar pb-32 z-10">
        <div className="space-y-6 max-w-md mx-auto">
          
          {/* Card: Para o Cliente */}
          <section className="bg-[#1a1a1a]/80 backdrop-blur-xl border border-white/10 rounded-[40px] p-8 shadow-2xl animate-fade-in">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-red-600/20 rounded-2xl flex items-center justify-center text-red-500">
                <User size={28} />
              </div>
              <h3 className="text-2xl font-black text-white">Para o <span className="text-red-500">Cliente</span></h3>
            </div>
            
            <ul className="space-y-5">
              {[
                "Procure imóveis por província ou preço",
                "Marque visitas via Chat integrado",
                "Analise contratos digitais seguros",
                "Pague a sua renda com transparência"
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-4 group">
                  <div className="mt-1">
                    <CheckCircle2 size={18} className="text-green-500 group-hover:scale-110 transition-transform" />
                  </div>
                  <p className="text-gray-300 font-bold text-sm leading-tight">{item}</p>
                </li>
              ))}
            </ul>
          </section>

          {/* Card: Para o Proprietário */}
          <section className="bg-[#1a1a1a]/80 backdrop-blur-xl border border-white/10 rounded-[40px] p-8 shadow-2xl animate-fade-in [animation-delay:0.2s]">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-yellow-500/10 rounded-2xl flex items-center justify-center text-yellow-500">
                <Building size={28} />
              </div>
              <h3 className="text-2xl font-black text-white">Para o <span className="text-yellow-500">Proprietário</span></h3>
            </div>
            
            <ul className="space-y-5">
              {[
                "Registe o seu imóvel em 2 minutos",
                "Seja visto por milhares de clientes",
                "Gira as suas propostas no Dashboard",
                "Receba pagamentos diretos e seguros"
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-4 group">
                  <div className="mt-1">
                    <CheckCircle2 size={18} className="text-green-500 group-hover:scale-110 transition-transform" />
                  </div>
                  <p className="text-gray-300 font-bold text-sm leading-tight">{item}</p>
                </li>
              ))}
            </ul>
          </section>

          {/* CTA Footer */}
          <div className="pt-6 pb-10 text-center">
            <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-6">
              ArrendaSó • Conectando Pessoas a Lares
            </p>
            <button 
              onClick={() => onNavigate(Screen.ROLE_SELECTION)}
              className="w-full py-5 bg-gradient-to-r from-red-600 to-red-800 rounded-[24px] text-white font-black text-lg shadow-xl shadow-red-600/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              Começar Agora
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ScreenAboutUs;
