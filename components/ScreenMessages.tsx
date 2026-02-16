
import React, { useState } from 'react';
import Header from './Header';
import { Screen, AppNotification } from '../types';
import { MessageSquare, Search, Home, Compass, Bell, Shield, Info, CheckCircle2, ChevronRight, X } from 'lucide-react';

interface Props {
  onNavigate: (screen: Screen) => void;
  notifications: AppNotification[];
  onMarkRead: (id?: string) => void;
}

const CHATS = [
  { id: '1', name: 'Joaquim Santos', lastMsg: 'O imóvel está disponível para visita amanhã?', time: '12:30', unread: 2, avatar: 'https://i.pravatar.cc/150?u=joaquim' },
  { id: '2', name: 'Maria Bento', lastMsg: 'Pagamento recebido com sucesso!', time: 'Ontem', unread: 0, avatar: 'https://i.pravatar.cc/150?u=maria' },
  { id: '3', name: 'Sandra Lemos', lastMsg: 'Pode confirmar o horário?', time: '02 Jan', unread: 0, avatar: 'https://i.pravatar.cc/150?u=6' },
];

const NotificationDetailModal = ({ notif, onClose }: { notif: AppNotification | null, onClose: () => void }) => {
  if (!notif) return null;
  return (
    <div className="fixed inset-0 z-[120] bg-black/90 backdrop-blur-xl flex items-center justify-center p-6 animate-fade-in">
      <div className="w-full max-w-sm bg-[#111] rounded-[40px] border border-white/10 overflow-hidden shadow-2xl">
        <div className="p-8 flex flex-col items-center text-center space-y-6">
          <div className={`w-20 h-20 rounded-[30px] flex items-center justify-center ${
            notif.type === 'PAYMENT' ? 'bg-green-500/20 text-green-500' : 
            notif.type === 'SYSTEM' ? 'bg-blue-500/20 text-blue-500' : 'bg-red-500/20 text-red-500'
          }`}>
            {notif.type === 'PAYMENT' ? <CheckCircle2 size={40} /> : 
             notif.type === 'SYSTEM' ? <Shield size={40} /> : <Info size={40} />}
          </div>
          <div>
            <h3 className="text-2xl font-black text-white uppercase tracking-tighter">{notif.title}</h3>
            <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest mt-1">{notif.time}</p>
          </div>
          <p className="text-gray-400 font-medium leading-relaxed italic">"{notif.description}"</p>
          <button 
            onClick={onClose}
            className="w-full py-5 bg-white text-black font-black rounded-3xl uppercase tracking-widest text-xs mt-4"
          >
            Fechar Detalhes
          </button>
        </div>
      </div>
    </div>
  );
};

const ScreenMessages: React.FC<Props> = ({ onNavigate, notifications, onMarkRead }) => {
  const [activeTab, setActiveTab] = useState<'CHATS' | 'SYSTEM'>('CHATS');
  const [selectedNotif, setSelectedNotif] = useState<AppNotification | null>(null);

  const unreadSystemCount = notifications.filter(n => !n.read).length;

  const handleSystemTab = () => {
    setActiveTab('SYSTEM');
    // Não marcamos todas como lidas aqui para permitir que o usuário abra individualmente se desejar
  };

  const handleOpenNotification = (notif: AppNotification) => {
    setSelectedNotif(notif);
    onMarkRead(notif.id);
  };

  return (
    <div className="h-full w-full bg-[#0a0a0a] flex flex-col relative">
      <div className="absolute top-0 right-0 w-80 h-80 bg-red-600/10 blur-[120px] rounded-full" />
      <Header onBack={() => onNavigate(Screen.HOME)} showBack />

      <div className="px-6 mb-4">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-4xl font-black text-white uppercase tracking-tighter">Centro de <span className="text-red-600">Avisos</span></h1>
          <button className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-white hover:bg-white/10 transition-colors">
            <Search size={20} />
          </button>
        </div>

        <div className="flex bg-white/5 p-1.5 rounded-[24px] border border-white/5 mb-6">
          <button 
            onClick={() => setActiveTab('CHATS')}
            className={`flex-1 py-3.5 rounded-[20px] font-black text-[10px] uppercase tracking-widest transition-all ${activeTab === 'CHATS' ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' : 'text-gray-500 hover:text-white'}`}
          >
            Directo
          </button>
          <button 
            onClick={handleSystemTab}
            className={`flex-1 py-3.5 rounded-[20px] font-black text-[10px] uppercase tracking-widest transition-all relative ${activeTab === 'SYSTEM' ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' : 'text-gray-500 hover:text-white'}`}
          >
            Sistema
            {unreadSystemCount > 0 && activeTab !== 'SYSTEM' && (
              <span className="absolute top-2 right-4 w-2 h-2 bg-yellow-500 rounded-full animate-pulse" />
            )}
          </button>
        </div>
      </div>

      <div className="flex-1 bg-white/[0.02] rounded-t-[45px] border-t border-white/5 overflow-y-auto no-scrollbar pb-32">
        <div className="p-6">
          {activeTab === 'CHATS' ? (
            <div className="space-y-2 animate-fade-in">
              {CHATS.map(chat => (
                <div 
                  key={chat.id} 
                  onClick={() => alert(`A abrir conversa com ${chat.name}...`)}
                  className="group p-5 rounded-[32px] hover:bg-white/5 transition-all flex items-center gap-4 cursor-pointer border border-transparent hover:border-white/5 active:scale-[0.98]"
                >
                  <div className="relative">
                    <img src={chat.avatar} className="w-14 h-14 rounded-2xl object-cover" />
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-black rounded-full" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="font-black text-white text-base uppercase tracking-tight">{chat.name}</h4>
                      <span className="text-[9px] text-gray-600 font-bold uppercase">{chat.time}</span>
                    </div>
                    <p className="text-xs text-gray-500 line-clamp-1 font-medium">{chat.lastMsg}</p>
                  </div>
                  {chat.unread > 0 && (
                    <div className="w-6 h-6 bg-red-600 rounded-full flex items-center justify-center text-[9px] font-black text-white shadow-lg shadow-red-600/30">
                      {chat.unread}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4 animate-fade-in">
              {notifications.length === 0 ? (
                <div className="py-20 text-center opacity-30">
                  <Bell size={48} className="mx-auto mb-4" />
                  <p className="font-black uppercase tracking-widest text-[10px]">Sem notificações novas</p>
                </div>
              ) : (
                notifications.map(notif => (
                  <div 
                    key={notif.id} 
                    onClick={() => handleOpenNotification(notif)}
                    className={`p-6 rounded-[35px] border flex items-start gap-5 transition-all cursor-pointer active:scale-[0.98] ${notif.read ? 'bg-white/[0.02] border-white/5 opacity-60' : 'bg-white/5 border-red-600/30 shadow-xl'}`}
                  >
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                      notif.type === 'PAYMENT' ? 'bg-green-500/10 text-green-500' : 
                      notif.type === 'SYSTEM' ? 'bg-blue-500/10 text-blue-500' : 'bg-red-500/10 text-red-500'
                    }`}>
                      {notif.type === 'PAYMENT' ? <CheckCircle2 size={24} /> : 
                       notif.type === 'SYSTEM' ? <Shield size={24} /> : <Info size={24} />}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-black text-white text-sm uppercase tracking-tight">{notif.title}</h4>
                        <span className="text-[8px] text-gray-600 font-black uppercase">{notif.time}</span>
                      </div>
                      <p className="text-xs text-gray-400 font-medium leading-relaxed mt-1 line-clamp-2">
                        {notif.description}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>

      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-3rem)] max-w-md bg-black/80 backdrop-blur-2xl border border-white/10 rounded-[40px] p-4 flex justify-around items-center z-50 shadow-2xl">
        <button onClick={() => onNavigate(Screen.HOME)} className="text-gray-500 hover:text-white transition-colors p-2"><Home size={26} /></button>
        <button className="text-gray-700 p-2 cursor-not-allowed" disabled><Compass size={26} /></button>
        <button className="text-red-600 relative p-2">
          <MessageSquare size={26} />
          {unreadSystemCount > 0 && (
            <span className="absolute top-1.5 right-1.5 w-3.5 h-3.5 bg-red-600 rounded-full border-2 border-black" />
          )}
        </button>
      </div>

      <NotificationDetailModal notif={selectedNotif} onClose={() => setSelectedNotif(null)} />
    </div>
  );
};

export default ScreenMessages;
