
import React, { useState, useEffect } from 'react';
import Header from './Header';
import AIChatModal from './AIChatModal';
import ProfileModal from './ProfileModal';
import { Screen, Property } from '../types';
import { PROPERTIES } from '../constants';
import { 
  Calendar, 
  ChevronRight, 
  MessageSquare, 
  Heart, 
  Map as MapIcon, 
  CheckCircle,
  Image as ImageIcon,
  Clock,
  Navigation,
  X,
  Smartphone,
  Check,
  Loader2,
  MapPin,
  Maximize2,
  ChevronLeft,
  ShieldCheck,
  User as UserIcon
} from 'lucide-react';

interface Props {
  propertyId: string | null;
  onNavigate: (screen: Screen) => void;
  onRentSuccess: (notif: any) => void;
}

const ImageZoomModal = ({ isOpen, onClose, images, initialIndex }: { isOpen: boolean, onClose: () => void, images: {name: string, image: string}[], initialIndex: number }) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  useEffect(() => {
    setCurrentIndex(initialIndex);
  }, [initialIndex]);

  if (!isOpen) return null;

  const next = () => setCurrentIndex((currentIndex + 1) % images.length);
  const prev = () => setCurrentIndex((currentIndex - 1 + images.length) % images.length);

  return (
    <div className="fixed inset-0 z-[300] bg-black flex flex-col items-center justify-center animate-fade-in">
      <div className="absolute top-0 w-full p-8 flex justify-between items-center z-10 bg-gradient-to-b from-black/80 to-transparent">
        <div className="flex flex-col">
          <h3 className="text-white font-black text-xl uppercase tracking-tighter">{images[currentIndex].name}</h3>
          <span className="text-gray-400 text-[10px] font-black uppercase tracking-widest">{currentIndex + 1} de {images.length}</span>
        </div>
        <button onClick={onClose} className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center text-white border border-white/20 hover:bg-white/20 transition-all">
          <X size={24} />
        </button>
      </div>

      <div className="relative w-full h-full flex items-center justify-center p-4">
        <button onClick={prev} className="absolute left-6 w-14 h-14 bg-black/50 backdrop-blur-md rounded-2xl flex items-center justify-center text-white border border-white/10 z-20 hover:bg-black/80">
          <ChevronLeft size={24} />
        </button>
        
        <img 
          src={images[currentIndex].image} 
          className="max-w-full max-h-[80vh] object-contain rounded-2xl shadow-2xl animate-fade-in"
          key={currentIndex}
        />

        <button onClick={next} className="absolute right-6 w-14 h-14 bg-black/50 backdrop-blur-md rounded-2xl flex items-center justify-center text-white border border-white/10 z-20 hover:bg-black/80">
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  );
};

const PaymentModal = ({ isOpen, onClose, total, propertyName, onConfirm }: { isOpen: boolean, onClose: () => void, total: string, propertyName: string, onConfirm: () => void }) => {
  const [phone, setPhone] = useState('');
  const [status, setStatus] = useState<'IDLE' | 'SENDING' | 'WAITING' | 'SUCCESS'>('IDLE');
  const [error, setError] = useState<string | null>(null);
  const [isShaking, setIsShaking] = useState(false);

  if (!isOpen) return null;

  const triggerShake = () => {
    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 500);
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, '').slice(0, 9);
    
    if (val.length > 0 && val[0] !== '9') {
      triggerShake();
      setError("O número deve começar por 9.");
      return;
    }

    setError(null);
    setPhone(val);
  };

  const handleSimulatePayment = () => {
    if (phone.length !== 9) {
      setError("Introduza 9 dígitos.");
      triggerShake();
      return;
    }
    
    setStatus('SENDING');
    setTimeout(() => {
      setStatus('WAITING');
      setTimeout(() => {
        setStatus('SUCCESS');
        setTimeout(() => {
          onConfirm();
          onClose();
        }, 2000);
      }, 3000);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-2xl flex items-center justify-center p-6">
      <div className={`w-full max-w-sm bg-[#111] rounded-[45px] border border-white/10 overflow-hidden shadow-2xl animate-fade-in relative ${isShaking ? 'animate-shake' : ''}`}>
        <div className="p-8 flex justify-between items-center border-b border-white/5">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg font-black">MCX</div>
             <h3 className="text-xl font-black text-white uppercase tracking-tighter">Express</h3>
          </div>
          <button onClick={onClose} className="p-2 text-gray-500 hover:text-white"><X size={24} /></button>
        </div>

        <div className="p-8 space-y-8">
          {status === 'IDLE' && (
            <div className="animate-fade-in space-y-6">
               <div className="text-center">
                  <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest mb-2">Total a Pagar</p>
                  <h4 className="text-4xl font-black text-white">{total} <span className="text-sm text-yellow-500">Kz</span></h4>
                  <p className="text-[10px] text-gray-600 font-bold uppercase mt-2">{propertyName}</p>
               </div>
               <div className="space-y-3">
                  <div className="flex justify-between items-center px-1">
                    <label className="text-gray-500 text-[10px] font-black uppercase tracking-widest">Telemóvel Express</label>
                    {error && <span className="text-[9px] text-red-500 font-black uppercase">{error}</span>}
                  </div>
                  <div className={`flex items-center bg-white/5 border rounded-2xl p-4 gap-4 transition-all ${error ? 'border-red-600' : 'border-white/10 focus-within:border-blue-600'}`}>
                     <span className="text-gray-600 font-black">+244</span>
                     <input 
                      type="tel" 
                      placeholder="9XX XXX XXX" 
                      value={phone}
                      onChange={handlePhoneChange}
                      maxLength={9}
                      className="bg-transparent border-none outline-none text-white font-black text-lg w-full"
                     />
                  </div>
               </div>
               <button 
                onClick={handleSimulatePayment} 
                className="w-full py-5 bg-blue-600 text-white font-black text-lg rounded-3xl shadow-2xl shadow-blue-600/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
               >
                Pagar Agora
               </button>
            </div>
          )}
          {status === 'SENDING' && (
            <div className="py-12 flex flex-col items-center gap-6 animate-fade-in">
               <Loader2 size={48} className="text-blue-500 animate-spin" />
               <p className="text-white font-black text-center uppercase tracking-widest text-xs">Processando Compra...</p>
            </div>
          )}
          {status === 'WAITING' && (
            <div className="py-12 flex flex-col items-center gap-6 animate-pulse">
               <div className="w-20 h-20 bg-blue-600/20 rounded-full flex items-center justify-center text-blue-500"><Smartphone size={40} /></div>
               <div className="text-center">
                  <p className="text-white font-black uppercase tracking-widest text-sm">Validando Operação</p>
                  <p className="text-gray-500 text-[10px] mt-2 px-8">Confirme o pagamento no seu Multicaixa Express agora.</p>
               </div>
            </div>
          )}
          {status === 'SUCCESS' && (
            <div className="py-12 flex flex-col items-center gap-6 animate-fade-in">
               <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center text-white shadow-xl shadow-green-500/20"><Check size={40} strokeWidth={4} /></div>
               <div className="text-center">
                  <p className="text-green-500 font-black uppercase tracking-widest text-lg">Sincronizado!</p>
                  <p className="text-gray-500 text-[10px] mt-2">Pagamento aprovado. O sistema notificou o senhorio.</p>
               </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const ScreenListing: React.FC<Props> = ({ propertyId, onNavigate, onRentSuccess }) => {
  const activeProperty = PROPERTIES.find(p => p.id === propertyId) || PROPERTIES[0];
  const [activeCompartment, setActiveCompartment] = useState(0);
  const [selectedDuration, setSelectedDuration] = useState(activeProperty.minDuration);
  const [showAIChat, setShowAIChat] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);

  const calculateTotalStr = () => {
    const numericPrice = parseFloat(activeProperty.price.replace('.', ''));
    return (numericPrice * selectedDuration).toLocaleString('pt-AO');
  };

  const handleConfirmRent = () => {
    onRentSuccess({
      type: 'PAYMENT',
      title: 'Pagamento Confirmado',
      description: `O seu arrendamento de "${activeProperty.title}" foi processado e sincronizado com o sistema ArrendaSó.`,
      propertyId: activeProperty.id
    });
    onNavigate(Screen.HOME);
  };

  return (
    <div className="h-full w-full bg-[#0a0a0a] flex flex-col relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[50%] red-gradient opacity-20 blur-3xl pointer-events-none" />
      <Header onBack={() => onNavigate(Screen.HOME)} showBack onProfileClick={() => setIsProfileOpen(true)} userRole="CLIENT" />

      <div className="flex-1 overflow-y-auto no-scrollbar pb-40 z-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-10 mt-4">
          
          <div className="flex flex-col gap-5">
            <div className="relative w-full aspect-[16/10] md:aspect-[21/9] rounded-[45px] overflow-hidden border-4 border-white/5 shadow-2xl group cursor-pointer" onClick={() => setIsZoomOpen(true)}>
              <img 
                src={activeProperty.compartments[activeCompartment].image} 
                className="w-full h-full object-cover fade-in scale-100 group-hover:scale-105 transition-transform duration-1000"
                key={activeCompartment}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-8 left-8 flex gap-4 pointer-events-none">
                <span className="bg-red-600 px-5 py-3 rounded-2xl text-[10px] font-black text-white uppercase tracking-widest flex items-center gap-2 shadow-xl">
                  <ImageIcon size={14} /> {activeProperty.compartments[activeCompartment].name}
                </span>
                <span className="bg-white/10 backdrop-blur-md px-5 py-3 rounded-2xl text-[10px] font-black text-white uppercase tracking-widest flex items-center gap-2 border border-white/10 shadow-xl">
                  <ShieldCheck size={14} className="text-green-500" /> Verificado ArrendaSó
                </span>
              </div>
            </div>

            <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
              {activeProperty.compartments.map((comp, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveCompartment(idx)}
                  className={`relative flex-shrink-0 w-32 h-20 rounded-[28px] overflow-hidden border-4 transition-all ${
                    activeCompartment === idx ? 'border-red-600 scale-105 shadow-xl' : 'border-white/10 opacity-40'
                  }`}
                >
                  <img src={comp.image} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-12">
            <div className="flex-1 space-y-12">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                <div>
                  <h2 className="text-5xl font-black text-white tracking-tighter leading-tight uppercase">{activeProperty.title}</h2>
                  <div className="flex items-center gap-2 text-gray-500 mt-2">
                    <MapPin size={18} className="text-red-600" />
                    <p className="text-xl font-bold">{activeProperty.neighborhood}, {activeProperty.municipality}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-white/5 p-6 rounded-[35px] border border-white/5">
                   <p className="text-[10px] text-red-600 font-black uppercase tracking-widest mb-3">Duração do Arrendamento</p>
                   <div className="flex items-center gap-3">
                      <Clock size={20} className="text-yellow-500" />
                      <span className="text-xl font-black text-white">Mínimo {activeProperty.minDuration} Meses</span>
                   </div>
                </div>
                <div className="bg-white/5 p-6 rounded-[35px] border border-white/5">
                   <p className="text-[10px] text-red-600 font-black uppercase tracking-widest mb-3">Responsável pelo Imóvel</p>
                   <div className="flex items-center gap-3">
                      <UserIcon size={20} className="text-blue-500" />
                      <span className="text-xl font-black text-white">{activeProperty.agent.name}</span>
                   </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.3em]">Descrição Detalhada</h3>
                <p className="text-gray-400 font-medium leading-relaxed text-xl lg:pr-10 italic">"{activeProperty.description}"</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {activeProperty.amenities.map(a => (
                  <div key={a.label} className="bg-white/5 border border-white/10 p-6 rounded-[35px] flex items-center gap-5">
                    <div className="text-green-500 bg-green-500/10 p-3 rounded-2xl"><CheckCircle size={22} /></div>
                    <span className="text-xs text-gray-400 font-black uppercase tracking-widest">{a.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="w-full lg:w-[420px] space-y-8">
              <div className="bg-[#141414]/90 backdrop-blur-xl border border-white/10 rounded-[50px] p-10 shadow-2xl">
                <h4 className="text-white font-black text-2xl mb-8">Personalizar Plano</h4>
                <div className="grid grid-cols-2 gap-4 mb-10">
                  {[6, 12, 18, 24].map((v) => (
                    <button
                      key={v}
                      onClick={() => setSelectedDuration(v)}
                      className={`py-5 rounded-[28px] font-black text-[11px] uppercase tracking-widest transition-all border-2 ${
                        selectedDuration === v ? 'bg-red-600 border-red-600 text-white shadow-xl' : 'bg-white/5 border-white/5 text-gray-500'
                      }`}
                    >
                      {v >= 12 ? `${v/12} ${v === 12 ? 'Ano' : 'Anos'}` : `${v} Meses`}
                    </button>
                  ))}
                </div>

                <div className="space-y-6 pt-8 border-t border-white/10">
                  <div className="flex justify-between items-center px-2">
                    <span className="text-gray-500 font-black uppercase tracking-widest text-[9px]">Mensalidade</span>
                    <span className="text-white font-black text-xl">{activeProperty.price} Kz</span>
                  </div>
                  <div className="flex justify-between items-end p-6 bg-black/40 rounded-[32px] border border-white/5">
                    <span className="text-gray-500 font-black text-[9px] uppercase tracking-widest mb-1">Total Contrato</span>
                    <div className="text-right">
                       <span className="text-4xl font-black text-yellow-500 block">{calculateTotalStr()}</span>
                       <span className="text-[9px] text-gray-600 font-bold uppercase tracking-widest">AOA</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[#141414]/80 backdrop-blur-xl border border-white/10 rounded-[40px] p-6 flex items-center justify-between group">
                <div className="flex items-center gap-5">
                  <div className="relative">
                    <img src={activeProperty.agent.avatar} className="w-16 h-16 rounded-[24px] border-2 border-red-600 p-0.5 object-cover" />
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 border-4 border-[#141414] rounded-full" />
                  </div>
                  <div>
                    <p className="text-white font-black text-xl leading-tight uppercase tracking-tighter">{activeProperty.agent.name}</p>
                    <p className="text-[9px] text-gray-500 font-black uppercase tracking-widest mt-1">Portal de Segurança Ativo</p>
                  </div>
                </div>
                <button onClick={() => setShowAIChat(true)} className="w-14 h-14 bg-red-600 rounded-[22px] flex items-center justify-center text-white shadow-xl hover:scale-110 transition-transform">
                  <MessageSquare size={26} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="fixed bottom-10 left-0 w-full px-8 z-50">
        <div className="max-w-4xl mx-auto flex gap-6">
          <button className="w-20 h-20 bg-black/80 backdrop-blur-3xl rounded-[30px] border border-white/10 flex items-center justify-center text-white hover:text-red-500 transition-all shadow-2xl">
            <Heart size={32} />
          </button>
          <button 
            onClick={() => setIsPaymentOpen(true)}
            className="flex-1 h-20 bg-gradient-to-r from-red-600 to-red-800 text-white font-black text-2xl rounded-[30px] shadow-[0_15px_45px_rgba(217,27,27,0.4)] flex items-center justify-center gap-5 hover:scale-[1.02] active:scale-[0.98] transition-all uppercase tracking-tighter"
          >
            Arrendar Agora <ChevronRight size={32} />
          </button>
        </div>
      </div>

      <ImageZoomModal isOpen={isZoomOpen} onClose={() => setIsZoomOpen(false)} images={activeProperty.compartments} initialIndex={activeCompartment} />
      <PaymentModal isOpen={isPaymentOpen} onClose={() => setIsPaymentOpen(false)} total={calculateTotalStr()} propertyName={activeProperty.title} onConfirm={handleConfirmRent} />
      <AIChatModal isOpen={showAIChat} onClose={() => setShowAIChat(false)} propertyName={activeProperty.title} />
      <ProfileModal isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} onLogout={() => onNavigate(Screen.ROLE_SELECTION)} />
    </div>
  );
};

export default ScreenListing;
