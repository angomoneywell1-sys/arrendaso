
import React, { useState, useEffect } from 'react';
import Header from './Header';
import { Screen, BusPosition } from '../types';
import { PROPERTIES } from '../constants';
import { Heart, Key, Navigation, MapPin, Bus } from 'lucide-react';

interface Props {
  onNavigate: (screen: Screen) => void;
}

const ScreenTracking: React.FC<Props> = ({ onNavigate }) => {
  const property = PROPERTIES[1];
  const [busPos, setBusPos] = useState<BusPosition>({ lat: 40, lng: 50, id: 'B1', route: 'Rota Luanda Sul' });
  const [estimatedTime, setEstimatedTime] = useState(15);

  useEffect(() => {
    const interval = setInterval(() => {
      setBusPos(prev => ({
        ...prev,
        lat: Math.min(90, Math.max(10, prev.lat + (Math.random() - 0.5) * 5)),
        lng: Math.min(90, Math.max(10, prev.lng + (Math.random() - 0.5) * 5))
      }));
      setEstimatedTime(prev => Math.max(1, prev - (Math.random() > 0.8 ? 1 : 0)));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-full w-full bg-[#f8f9fa] flex flex-col relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full lg:h-[60%] yellow-gradient lg:rounded-b-[100px]" />
      
      <Header onBack={() => onNavigate(Screen.LISTING)} showBack variant="yellow" />

      <div className="flex-1 max-w-7xl mx-auto w-full flex flex-col lg:flex-row p-6 gap-6 z-20">
        
        {/* Mapa / Imagem com Tracking */}
        <div className="w-full lg:w-2/3 h-[40vh] lg:h-full relative rounded-[40px] overflow-hidden shadow-2xl border-4 border-white bg-gray-200">
            <img 
                src={property.image} 
                alt={property.title}
                className="w-full h-full object-cover opacity-60"
            />
            
            <div className="absolute inset-0 bg-black/5 flex items-center justify-center">
                <div className="relative w-full h-full">
                    {/* Linha de Rota Simulada */}
                    <svg className="absolute inset-0 w-full h-full opacity-30">
                        <path d="M 20 20 Q 50 80 80 20" stroke="red" strokeWidth="4" fill="none" strokeDasharray="10 5" />
                    </svg>

                    {/* Autocarro */}
                    <div 
                        className="absolute bg-white p-3 rounded-2xl shadow-2xl border-2 border-red-600 transition-all duration-1000 ease-in-out transform -translate-x-1/2 -translate-y-1/2"
                        style={{ top: `${busPos.lat}%`, left: `${busPos.lng}%` }}
                    >
                        <Bus size={24} className="text-red-600" />
                        <div className="absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap bg-red-600 text-white text-[10px] font-black px-3 py-1 rounded-full shadow-lg">
                            {busPos.route}
                        </div>
                    </div>

                    {/* Imóvel */}
                    <div className="absolute top-[30%] left-[80%] text-red-700 animate-bounce">
                        <MapPin size={48} fill="currentColor" />
                    </div>
                </div>
            </div>

            <div className="absolute bottom-6 left-6 flex gap-3">
                <div className="bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl shadow-xl flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-xs font-black text-black">TRÂNSITO MODERADO</span>
                </div>
            </div>
        </div>

        {/* Painel de Informações */}
        <div className="w-full lg:w-1/3 bg-white rounded-[40px] p-8 flex flex-col shadow-2xl border border-gray-100">
            <div className="mb-6">
                <h2 className="text-4xl font-black text-black leading-tight">{property.title}</h2>
                <p className="text-gray-400 text-lg font-bold mt-1">{property.location}</p>
            </div>

            <div className="flex items-center justify-between mt-4 pb-8 border-b border-gray-100">
                <div className="flex items-end">
                    <span className="text-3xl font-black text-black">{property.price}</span>
                    <span className="text-gray-400 font-bold ml-2 mb-1">Kz</span>
                </div>
                <div className="flex gap-3">
                    <button className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-black border border-gray-200 hover:bg-gray-100 transition-colors">
                        <Heart size={20} />
                    </button>
                    <button className="w-12 h-12 rounded-2xl bg-black flex items-center justify-center text-yellow-500 shadow-xl hover:scale-105 transition-transform">
                        <Key size={20} />
                    </button>
                </div>
            </div>

            <div className="mt-8 space-y-4 flex-1">
                <div className="p-5 bg-red-50 rounded-3xl flex items-center gap-4 border border-red-100">
                    <div className="w-14 h-14 bg-red-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-red-600/20">
                        <Bus size={28} />
                    </div>
                    <div>
                        <p className="text-[10px] text-red-600 font-black uppercase tracking-[2px]">Próximo Autocarro</p>
                        <p className="text-2xl font-black text-black">{estimatedTime} <span className="text-sm font-bold text-gray-400">minutos</span></p>
                    </div>
                </div>
                
                <p className="text-gray-500 text-sm font-medium leading-relaxed px-2">
                    Este imóvel tem acesso direto à linha de transporte público da empresa local, garantindo mobilidade total para o seu dia a dia.
                </p>
            </div>

            <button className="w-full py-5 bg-red-600 text-white font-black text-xl rounded-2xl shadow-2xl flex items-center justify-center gap-3 mt-8 hover:bg-red-700 transition-all hover:translate-y-[-2px] active:translate-y-[0px]">
                <Navigation size={24} />
                Iniciar Rota
            </button>
        </div>
      </div>
    </div>
  );
};

export default ScreenTracking;
