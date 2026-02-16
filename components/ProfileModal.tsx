
import React, { useState } from 'react';
import { 
  X, 
  Settings, 
  Shield, 
  Bell, 
  CreditCard, 
  LogOut, 
  User, 
  ChevronRight, 
  ArrowLeft,
  CheckCircle2,
  Clock,
  RefreshCw,
  UserCheck,
  TrendingUp,
  Users,
  Wallet,
  Building2
} from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onLogout: () => void;
  userRole?: 'CLIENT' | 'OWNER';
}

type ProfileSubScreen = 'MAIN' | 'SETTINGS' | 'SECURITY' | 'NOTIFICATIONS' | 'PAYMENTS';

const ProfileModal: React.FC<Props> = ({ isOpen, onClose, onLogout, userRole = 'CLIENT' }) => {
  const [activeScreen, setActiveScreen] = useState<ProfileSubScreen>('MAIN');

  if (!isOpen) return null;

  const renderPayments = () => {
    if (userRole === 'OWNER') {
      return (
        <div className="space-y-8 animate-fade-in">
          {/* Painel de Recebimentos Card */}
          <div className="bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] rounded-[35px] p-6 border border-white/10 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/5 blur-3xl rounded-full" />
            <div className="flex justify-between items-start mb-6">
              <div className="bg-yellow-500/10 p-3 rounded-2xl text-yellow-500">
                <Wallet size={24} />
              </div>
              <span className="bg-yellow-500/10 text-yellow-500 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full border border-yellow-500/20">
                Controlo de Rendas
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-[9px] text-gray-500 font-black uppercase tracking-widest mb-1">Rendimento Mensal</p>
                <p className="text-white font-black text-xl">450.000 Kz</p>
              </div>
              <div>
                <p className="text-[9px] text-gray-500 font-black uppercase tracking-widest mb-1">Total de Inquilinos</p>
                <p className="text-white font-black text-xl">3</p>
              </div>
              <div>
                <p className="text-[9px] text-gray-500 font-black uppercase tracking-widest mb-1">Rendas em Atraso</p>
                <p className="text-red-500 font-black text-xl">0</p>
              </div>
              <div>
                <p className="text-[9px] text-gray-500 font-black uppercase tracking-widest mb-1">Ocupação</p>
                <p className="text-green-500 font-black text-xl">100%</p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-[10px] font-black text-white uppercase tracking-[0.2em] mb-4 ml-2">Histórico de Recebimentos</h4>
            <div className="space-y-3">
              {[
                { inquilino: 'Ricardo Alberto', imovel: 'Apartamento T2', valor: '120.000 Kz', data: '05/02/2025' },
                { inquilino: 'Sandra Lemos', imovel: 'Quarto Vila Alice', valor: '35.000 Kz', data: '01/02/2025' },
                { inquilino: 'Maria Bento', imovel: 'Casa T3 Gamek', valor: '90.000 Kz', data: '28/01/2025' }
              ].map((item, idx) => (
                <div key={idx} className="bg-white/5 border border-white/5 rounded-3xl p-5 flex justify-between items-center group hover:bg-white/10 transition-all">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white/5 text-gray-400 rounded-xl flex items-center justify-center">
                      <Users size={20} />
                    </div>
                    <div>
                      <p className="text-white font-bold text-sm">{item.inquilino}</p>
                      <p className="text-[9px] text-gray-500 font-black uppercase tracking-widest">{item.imovel}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-black text-sm">{item.valor}</p>
                    <p className="text-[9px] text-green-500 font-black uppercase tracking-widest">{item.data}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-8 animate-fade-in">
        <div className="bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] rounded-[35px] p-6 border border-white/10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/5 blur-3xl rounded-full" />
          <div className="flex justify-between items-start mb-6">
            <div className="bg-yellow-500/10 p-3 rounded-2xl text-yellow-500">
              <UserCheck size={24} />
            </div>
            <span className="bg-green-500/10 text-green-500 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full border border-green-500/20">
              Contrato Ativo
            </span>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-[9px] text-gray-500 font-black uppercase tracking-widest mb-1">Senhorio</p>
              <p className="text-white font-bold truncate">Joaquim Santos</p>
            </div>
            <div>
              <p className="text-[9px] text-gray-500 font-black uppercase tracking-widest mb-1">Início</p>
              <p className="text-white font-bold">01/01/2025</p>
            </div>
          </div>
          <div className="mt-8">
            <div className="flex justify-between text-[10px] font-black uppercase tracking-widest mb-3">
              <span className="text-gray-400">Progresso</span>
              <span className="text-white">2 de 12 Meses</span>
            </div>
            <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-yellow-500 w-[16%] rounded-full shadow-[0_0_15px_rgba(234,179,8,0.5)]" />
            </div>
          </div>
        </div>
        <button className="w-full py-5 bg-white text-black font-black rounded-[28px] flex items-center justify-center gap-3 hover:scale-[1.02] transition-all shadow-xl">
          <RefreshCw size={20} />
          Renovar Contrato
        </button>
      </div>
    );
  };

  const renderSettings = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-white/5 border border-white/5 rounded-[35px] p-8 space-y-6">
        <div className="space-y-2">
          <label className="text-[9px] text-gray-500 font-black uppercase tracking-widest ml-2">Nome Completo</label>
          <input type="text" defaultValue="Utilizador ArrendaSó" className="w-full bg-black/40 border border-white/10 rounded-2xl p-4 text-white font-bold outline-none focus:border-red-600 transition-all" />
        </div>
        <div className="space-y-2">
          <label className="text-[9px] text-gray-500 font-black uppercase tracking-widest ml-2">Email de Contacto</label>
          <input type="email" defaultValue="utilizador@email.ao" className="w-full bg-black/40 border border-white/10 rounded-2xl p-4 text-white font-bold outline-none focus:border-red-600 transition-all" />
        </div>
      </div>
      <button className="w-full py-5 bg-red-600 text-white font-black rounded-[28px] shadow-xl shadow-red-600/20">Guardar Alterações</button>
    </div>
  );

  const renderSecurity = () => (
    <div className="space-y-6 animate-fade-in text-center py-4">
      <div className="w-20 h-20 bg-red-600/10 text-red-600 rounded-[30px] flex items-center justify-center mx-auto mb-6">
        <Shield size={40} />
      </div>
      <p className="text-gray-400 font-medium mb-8">Gerencie o acesso à sua conta ArrendaSó.</p>
      <button className="w-full py-5 bg-white/5 border border-white/10 text-white font-black rounded-3xl hover:bg-white/10 transition-all">Alterar Palavra-passe</button>
    </div>
  );

  const renderNotifications = () => (
    <div className="space-y-4 animate-fade-in">
      {[
        { title: userRole === 'OWNER' ? 'Avisos de Renda' : 'Lembretes de Pagamento', desc: 'Receber avisos por SMS', active: true },
        { title: 'Chat ArrendaSó', desc: 'Mensagens de interessados', active: true },
        { title: 'Ofertas e Promoções', desc: 'Novidades da plataforma', active: false }
      ].map((notif, idx) => (
        <div key={idx} className="bg-white/5 p-5 rounded-3xl flex justify-between items-center border border-white/5">
           <div>
            <p className="text-white font-bold text-sm">{notif.title}</p>
            <p className="text-[9px] text-gray-500 font-black uppercase tracking-widest">{notif.desc}</p>
          </div>
          <div className={`w-12 h-6 rounded-full relative p-1 cursor-pointer transition-colors ${notif.active ? 'bg-green-600' : 'bg-gray-700'}`}>
            <div className={`w-4 h-4 bg-white rounded-full transition-all ${notif.active ? 'ml-auto' : 'ml-0'}`} />
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="fixed inset-0 z-[110] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-[#121212] rounded-[45px] border border-white/10 overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        <div className="p-8 pb-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            {activeScreen !== 'MAIN' && (
              <button 
                onClick={() => setActiveScreen('MAIN')}
                className="w-10 h-10 bg-white/5 rounded-2xl flex items-center justify-center text-white hover:bg-white/10 transition-colors"
              >
                <ArrowLeft size={20} />
              </button>
            )}
            <h2 className="text-2xl font-black text-white tracking-tighter uppercase">
              {activeScreen === 'MAIN' && 'Meu Perfil'}
              {activeScreen === 'PAYMENTS' && (userRole === 'OWNER' ? 'Rendas' : 'Pagamentos')}
              {activeScreen === 'SETTINGS' && 'Dados'}
              {activeScreen === 'SECURITY' && 'Segurança'}
              {activeScreen === 'NOTIFICATIONS' && 'Alertas'}
            </h2>
          </div>
          <button onClick={() => { setActiveScreen('MAIN'); onClose(); }} className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-white">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar p-8 pt-4">
          {activeScreen === 'MAIN' && (
            <div className="space-y-8 animate-fade-in">
              <div className="flex items-center gap-5 p-2">
                <div className={`w-20 h-20 rounded-[30px] flex items-center justify-center text-black shadow-xl ${userRole === 'OWNER' ? 'bg-yellow-500 shadow-yellow-500/20' : 'bg-gradient-to-br from-[#d91b1b] via-[#f58220] to-[#ffcc00]'}`}>
                  <User size={40} strokeWidth={3} />
                </div>
                <div>
                  <h3 className="text-2xl font-black text-white tracking-tight">Utilizador ArrendaSó</h3>
                  <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.2em] mt-1">{userRole === 'OWNER' ? 'Proprietário Angola' : 'Cliente Verificado'}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {[
                  { id: 'PAYMENTS', label: userRole === 'OWNER' ? 'Gestão de Rendas' : 'Pagamentos', sub: userRole === 'OWNER' ? 'Controlo de recebimentos' : 'Minhas rendas e faturas', icon: <CreditCard size={20} />, color: 'text-yellow-500' },
                  { id: 'SETTINGS', label: 'Dados Pessoais', sub: 'Nome, email e telefone', icon: <Settings size={20} />, color: 'text-blue-500' },
                  { id: 'SECURITY', label: 'Privacidade', sub: 'Segurança da conta', icon: <Shield size={20} />, color: 'text-red-500' },
                  { id: 'NOTIFICATIONS', label: 'Notificações', sub: 'Alertas e mensagens', icon: <Bell size={20} />, color: 'text-green-500' }
                ].map((item) => (
                  <button 
                    key={item.id}
                    onClick={() => setActiveScreen(item.id as ProfileSubScreen)}
                    className="w-full flex items-center gap-5 p-5 rounded-[30px] bg-white/5 border border-white/5 hover:border-white/10 hover:bg-white/10 transition-all group"
                  >
                    <div className={`w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center ${item.color} group-hover:scale-110 transition-transform`}>
                      {item.icon}
                    </div>
                    <div className="flex-1 text-left">
                      <span className="block font-black text-white text-sm uppercase tracking-tight">{item.label}</span>
                      <span className="block text-[9px] text-gray-500 font-bold uppercase tracking-widest mt-0.5">{item.sub}</span>
                    </div>
                    <ChevronRight size={18} className="text-gray-700 group-hover:text-white" />
                  </button>
                ))}
              </div>

              <button onClick={onLogout} className="w-full py-5 bg-red-600/10 border border-red-600/20 rounded-[30px] flex items-center justify-center gap-3 text-red-500 font-black hover:bg-red-600 hover:text-white transition-all shadow-xl mt-4">
                <LogOut size={20} />
                Encerrar Sessão
              </button>
            </div>
          )}

          {activeScreen === 'PAYMENTS' && renderPayments()}
          {activeScreen === 'SETTINGS' && renderSettings()}
          {activeScreen === 'SECURITY' && renderSecurity()}
          {activeScreen === 'NOTIFICATIONS' && renderNotifications()}
        </div>
      </div>
    </div>
  );
};

export default ProfileModal;
