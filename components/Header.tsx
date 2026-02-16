
import React, { useState } from 'react';
import { User, Mail, Bell, CheckCircle2, X } from 'lucide-react';
import { Screen } from '../types';

interface HeaderProps {
  showBack?: boolean;
  onBack?: () => void;
  variant?: 'red' | 'yellow' | 'dark';
  onNavigate?: (s: Screen) => void;
  onProfileClick?: () => void;
  userRole?: 'CLIENT' | 'OWNER';
}

const Header: React.FC<HeaderProps> = ({ showBack, onBack, variant = 'dark', onProfileClick, userRole = 'CLIENT', onNavigate }) => {
  const [isMessagesOpen, setIsMessagesOpen] = useState(false);

  const clientMessages = [
    { id: 1, title: 'Bem-vindo!', text: 'Encontre o seu novo lar hoje no ArrendaSó.', type: 'info' },
    { id: 2, title: 'Imóvel Novo', text: 'T2 Mobiliado disponível agora no Morro Bento.', type: 'update' },
    { id: 3, title: 'Sugerido para si', text: 'Casa T3 no Gamek combina com o seu perfil.', type: 'update' }
  ];

  const ownerMessages = [
    { id: 1, title: 'Novo Interessado', text: 'Ricardo Alberto quer visitar o Apartamento T2.', type: 'alert' },
    { id: 2, title: 'Renda Recebida', text: 'Confirmamos o pagamento da Sandra Lemos.', type: 'info' },
    { id: 3, title: 'Anúncio Ativo', text: 'O seu imóvel no Lobito recebeu 50 visitas hoje.', type: 'update' }
  ];

  const personalizedMessages = userRole === 'OWNER' ? ownerMessages : clientMessages;

  const handleMessageClick = (msgTitle: string) => {
    setIsMessagesOpen(false);
    if (onNavigate) {
       onNavigate(Screen.MESSAGES);
    } else {
       alert(`A abrir aviso: ${msgTitle}`);
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto flex items-center justify-between p-6 pt-10 z-[60] relative">
      <div className="flex items-center gap-3">
        {showBack && (
           <button 
            onClick={onBack}
            className="w-10 h-10 flex items-center justify-center bg-white/10 backdrop-blur-md rounded-xl text-white border border-white/10 hover:bg-white/20 transition-all active:scale-90"
           >
             <span className="text-2xl">‹</span>
           </button>
        )}
        <div className="flex items-center">
            {/* Logo com brilho constante */}
            <div className="logo-shine-container w-9 h-9 rounded-xl bg-gradient-to-br from-[#d91b1b] via-[#f58220] to-[#ffcc00] mr-3 shadow-lg shadow-red-600/20 flex items-center justify-center border border-white/20">
                <div className="logo-shine-effect"></div>
                <span className="text-white text-[10px] font-black tracking-tighter drop-shadow-sm">AS</span>
            </div>
            <span className={`text-xl font-extrabold tracking-tighter ${variant === 'yellow' ? 'text-black' : 'text-white'}`}>
                Arrenda<span className="text-[#ffcc00]">Só</span>
            </span>
        </div>
      </div>
      
      <div className="flex gap-3 relative">
        <button 
          onClick={onProfileClick}
          className="relative w-11 h-11 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-colors cursor-pointer outline-none active:scale-95"
        >
          <User size={22} />
        </button>

        <button 
          onClick={() => setIsMessagesOpen(!isMessagesOpen)}
          className="relative w-11 h-11 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-colors cursor-pointer outline-none active:scale-95"
        >
          <Mail size={22} />
          <span className="absolute -top-1 -right-1 bg-red-600 text-[10px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-black font-black">3</span>
        </button>

        {isMessagesOpen && (
          <>
            <div 
              className="fixed inset-0 z-40 bg-black/20" 
              onClick={() => setIsMessagesOpen(false)}
            />
            <div className="absolute top-14 right-0 w-64 bg-[#141414] border border-white/10 rounded-3xl shadow-2xl z-50 animate-fade-in overflow-hidden">
              <div className="p-4 border-b border-white/5 flex justify-between items-center bg-white/5">
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                  {userRole === 'OWNER' ? 'Alertas Senhorio' : 'Mensagens Rápidas'}
                </span>
                <button onClick={() => setIsMessagesOpen(false)}>
                  <X size={14} className="text-gray-500 hover:text-white" />
                </button>
              </div>
              <div className="max-h-64 overflow-y-auto no-scrollbar">
                {personalizedMessages.map((msg) => (
                  <div 
                    key={msg.id} 
                    onClick={() => handleMessageClick(msg.title)}
                    className="p-4 border-b border-white/5 last:border-none hover:bg-white/5 transition-colors cursor-pointer active:bg-white/10"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <div className={`w-1.5 h-1.5 rounded-full ${msg.type === 'alert' ? 'bg-red-500' : 'bg-[#ffcc00]'}`} />
                      <h4 className="text-[11px] font-black text-white uppercase tracking-tight">{msg.title}</h4>
                    </div>
                    <p className="text-[10px] text-gray-500 font-medium leading-tight">{msg.text}</p>
                  </div>
                ))}
              </div>
              <button 
                onClick={() => handleMessageClick('Todas as notificações')}
                className="w-full p-3 bg-white/5 text-[9px] font-black text-gray-400 uppercase tracking-widest hover:text-white transition-colors"
              >
                Ver Todas
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Header;
