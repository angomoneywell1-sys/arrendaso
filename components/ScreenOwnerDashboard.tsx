
import React, { useState, useRef } from 'react';
import Header from './Header';
import ProfileModal from './ProfileModal';
import { Screen, AppNotification } from '../types';
import { 
  Plus, 
  BarChart3, 
  Settings, 
  Home, 
  Camera, 
  Check, 
  X,
  Building,
  Home as HomeIcon,
  Briefcase,
  ShoppingBag,
  BedDouble,
  MessageSquare,
  TrendingUp,
  Eye,
  MousePointer2,
  DollarSign,
  Users,
  User,
  ChevronRight,
  ArrowRight,
  Upload,
  Image as ImageIcon
} from 'lucide-react';

interface Props {
  onNavigate: (screen: Screen) => void;
  notifications: AppNotification[];
  onMarkRead: (id?: string) => void;
}

const formatCurrency = (value: string) => {
  const cleanValue = value.replace(/\D/g, '');
  if (!cleanValue) return '';
  const numberValue = parseInt(cleanValue);
  return numberValue.toLocaleString('pt-AO');
};

interface NewPropertyData {
  title: string;
  category: string;
  price: string;
  photos: Record<string, string>;
}

const NewListingModal = ({ isOpen, onClose, onPublish }: { isOpen: boolean, onClose: () => void, onPublish: (data: NewPropertyData) => void }) => {
  const [step, setStep] = useState(1);
  const [price, setPrice] = useState('');
  const [title, setTitle] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [photos, setPhotos] = useState<Record<string, string>>({});
  const [selectingKey, setSelectingKey] = useState<string | null>(null);
  const [showCamera, setShowCamera] = useState(false);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const categories = [
    { id: 'Apartamento', icon: <Building size={20} /> },
    { id: 'Casa', icon: <HomeIcon size={20} /> },
    { id: 'Escritório', icon: <Briefcase size={20} /> },
    { id: 'Loja', icon: <ShoppingBag size={20} /> },
    { id: 'Quarto', icon: <BedDouble size={20} /> }
  ];

  const getPhotoFields = (category: string) => {
    switch (category) {
      case 'Loja':
        return [
          { label: 'Fachada / Montra', key: 'fachada' },
          { label: 'Interior da Loja', key: 'interior' },
          { label: 'Armazém / Stock', key: 'armazem' }
        ];
      case 'Escritório':
        return [
          { label: 'Fachada / Entrada', key: 'entrada' },
          { label: 'Área de Trabalho', key: 'workspace' },
          { label: 'Sala de Reuniões', key: 'reuniao' }
        ];
      case 'Quarto':
        return [
          { label: 'Interior do Quarto', key: 'quarto' },
          { label: 'Casa de Banho / Suíte', key: 'suite' }
        ];
      case 'Casa':
        return [
          { label: 'Fachada Exterior', key: 'fachada' },
          { label: 'Sala de Estar', key: 'sala' },
          { label: 'Cozinha', key: 'cozinha' },
          { label: 'Quarto Principal', key: 'quarto_p' },
          { label: 'Quintal / Garagem', key: 'quintal' }
        ];
      case 'Apartamento':
      default:
        return [
          { label: 'Fachada do Prédio', key: 'fachada' },
          { label: 'Sala de Estar', key: 'sala' },
          { label: 'Cozinha', key: 'cozinha' },
          { label: 'Quarto Principal', key: 'quarto_p' }
        ];
    }
  };

  const photoFields = getPhotoFields(selectedCategory);

  if (!isOpen) return null;

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPrice(formatCurrency(e.target.value));
  };

  const isStep1Valid = title.trim() !== '' && price.trim() !== '' && selectedCategory !== '';
  const isStep2Valid = photoFields.every(field => photos[field.key]);

  const handleStartCamera = async (key: string) => {
    setSelectingKey(key);
    setShowCamera(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Erro ao aceder à câmara:", err);
      setShowCamera(false);
      alert("Não foi possível aceder à câmara.");
    }
  };

  const takePhoto = () => {
    if (videoRef.current && selectingKey) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext('2d');
      ctx?.drawImage(videoRef.current, 0, 0);
      const dataUrl = canvas.toDataURL('image/jpeg');
      
      setPhotos(prev => ({ ...prev, [selectingKey]: dataUrl }));
      stopCamera();
    }
  };

  const stopCamera = () => {
    const stream = videoRef.current?.srcObject as MediaStream;
    stream?.getTracks().forEach(track => track.stop());
    setShowCamera(false);
    setSelectingKey(null);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && selectingKey) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotos(prev => ({ ...prev, [selectingKey]: reader.result as string }));
        setSelectingKey(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFinalPublish = () => {
    onPublish({ title, category: selectedCategory, price, photos });
    setStep(1);
    setTitle('');
    setPrice('');
    setSelectedCategory('');
    setPhotos({});
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[150] bg-black/95 backdrop-blur-xl flex items-center justify-center p-6">
      <div className="w-full max-w-xl bg-[#141414] rounded-[45px] border border-white/10 flex flex-col overflow-hidden max-h-[90vh] shadow-2xl relative">
        
        {selectingKey && !showCamera && (
          <div className="absolute inset-0 z-[160] bg-black/80 backdrop-blur-md flex items-center justify-center p-10 animate-fade-in">
            <div className="w-full max-w-xs space-y-4">
              <h4 className="text-white font-black text-center uppercase tracking-widest text-xs mb-6">Adicionar {photoFields.find(f => f.key === selectingKey)?.label}</h4>
              <button 
                onClick={() => handleStartCamera(selectingKey)}
                className="w-full py-6 bg-yellow-500 rounded-[30px] text-black font-black uppercase tracking-widest flex items-center justify-center gap-3"
              >
                <Camera size={24} /> Tirar Foto
              </button>
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="w-full py-6 bg-white/10 border border-white/10 rounded-[30px] text-white font-black uppercase tracking-widest flex items-center justify-center gap-3"
              >
                <Upload size={24} /> Carregar da Galeria
              </button>
              <button onClick={() => setSelectingKey(null)} className="w-full py-4 text-gray-500 font-black uppercase text-[10px] tracking-widest">Cancelar</button>
              <input type="file" ref={fileInputRef} hidden accept="image/*" onChange={handleFileUpload} />
            </div>
          </div>
        )}

        {showCamera && (
          <div className="absolute inset-0 z-[170] bg-black flex flex-col">
            <video ref={videoRef} autoPlay playsInline className="flex-1 object-cover" />
            <div className="p-10 flex justify-between items-center bg-black/80 backdrop-blur-xl">
              <button onClick={stopCamera} className="text-white/50 font-black uppercase text-xs tracking-widest">Sair</button>
              <button onClick={takePhoto} className="w-20 h-20 bg-white rounded-full border-[6px] border-white/20 active:scale-90 transition-all" />
              <div className="w-10" />
            </div>
          </div>
        )}

        <div className="p-10 pb-4 flex justify-between items-center bg-gradient-to-b from-white/5 to-transparent">
          <div>
            <h3 className="text-3xl font-black text-white tracking-tighter uppercase">Novo Anúncio</h3>
            <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest mt-1">Etapa {step} de 3</p>
          </div>
          <button onClick={onClose} className="p-2 text-gray-500 hover:text-white transition-colors"><X size={28} /></button>
        </div>

        <div className="flex-1 overflow-y-auto p-10 no-scrollbar space-y-10">
          <div className="flex gap-2">
            {[1, 2, 3].map(i => (
              <div key={i} className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${i <= step ? 'bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.5)]' : 'bg-white/5'}`} />
            ))}
          </div>

          {step === 1 && (
            <div className="space-y-8 animate-fade-in">
              <div className="space-y-4">
                <label className="text-gray-500 text-[10px] font-black uppercase tracking-widest ml-2">Título (Obrigatório)</label>
                <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Ex: Apartamento T2 no Morro Bento" className="w-full bg-white/5 border border-white/10 p-6 rounded-3xl text-white outline-none focus:border-yellow-500 transition-all font-bold text-lg" />
              </div>
              <div>
                <label className="text-gray-500 text-[10px] font-black uppercase tracking-widest block mb-4 ml-2">Categoria (Obrigatória)</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {categories.map(c => (
                    <button key={c.id} onClick={() => { setSelectedCategory(c.id); setPhotos({}); }} className={`p-5 rounded-[28px] border flex flex-col items-center gap-3 transition-all ${selectedCategory === c.id ? 'bg-yellow-500 border-yellow-500 text-black shadow-lg' : 'bg-white/5 border-white/5 text-gray-400 hover:bg-white/10'}`}>
                      {c.icon} <span className="text-[10px] font-black uppercase tracking-tight">{c.id}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-4">
                <label className="text-gray-500 text-[10px] font-black uppercase tracking-widest ml-2">Preço Mensal (Obrigatório)</label>
                <div className="relative">
                  <input value={price} onChange={handlePriceChange} placeholder="0" className="w-full bg-white/5 border border-white/10 p-6 rounded-3xl text-white outline-none focus:border-yellow-500 transition-all font-black text-2xl" />
                  <span className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-500 font-black">Kz</span>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-8 animate-fade-in">
              <div className="text-center space-y-2">
                <h4 className="text-white font-black text-xl uppercase">Fotos: {selectedCategory}</h4>
                <p className="text-gray-500 text-sm">Adicione as fotos obrigatórias para este tipo de imóvel.</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {photoFields.map(field => (
                  <div 
                    key={field.key} 
                    onClick={() => setSelectingKey(field.key)}
                    className={`aspect-square relative overflow-hidden bg-white/5 border-2 border-dashed rounded-[35px] flex flex-col items-center justify-center gap-3 transition-all group cursor-pointer ${photos[field.key] ? 'border-green-500/50' : 'border-white/10 hover:border-yellow-500/50'}`}
                  >
                    {photos[field.key] ? (
                      <img src={photos[field.key]} className="w-full h-full object-cover" />
                    ) : (
                      <>
                        <div className="p-4 bg-white/5 rounded-2xl group-hover:scale-110 transition-transform"><Camera size={24} className="text-gray-500 group-hover:text-yellow-500" /></div>
                        <span className="text-[9px] font-black uppercase tracking-widest text-center px-4">{field.label}</span>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-8 animate-fade-in text-center py-10">
              <div className="w-24 h-24 bg-green-500/20 text-green-500 rounded-[35px] flex items-center justify-center mx-auto mb-6 shadow-xl"><Check size={48} strokeWidth={3} /></div>
              <h4 className="text-3xl font-black text-white tracking-tighter uppercase">Tudo Pronto!</h4>
              <p className="text-gray-500 text-sm max-w-xs mx-auto">O seu anúncio de {selectedCategory} está completo com todas as fotos obrigatórias.</p>
            </div>
          )}
        </div>

        <div className="p-10 border-t border-white/10 bg-black/40">
          <div className="flex gap-4">
            {step > 1 && <button onClick={() => setStep(step - 1)} className="px-8 py-6 rounded-3xl bg-white/5 text-white font-black uppercase tracking-widest border border-white/10 hover:bg-white/10 transition-all">Voltar</button>}
            {step < 3 ? (
              <button 
                onClick={() => ((step === 1 && isStep1Valid) || (step === 2 && isStep2Valid)) && setStep(step + 1)} 
                disabled={(step === 1 && !isStep1Valid) || (step === 2 && !isStep2Valid)}
                className={`flex-1 py-6 rounded-3xl font-black text-lg uppercase tracking-widest transition-all flex items-center justify-center gap-3 ${(step === 1 && !isStep1Valid) || (step === 2 && !isStep2Valid) ? 'bg-white/5 text-gray-600' : 'bg-yellow-500 text-black shadow-xl'}`}
              >
                Continuar <ArrowRight size={20} />
              </button>
            ) : (
              <button onClick={handleFinalPublish} className="flex-1 py-6 bg-white text-black font-black text-lg rounded-3xl shadow-2xl hover:scale-[1.02] uppercase tracking-widest">Publicar Anúncio</button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const ScreenOwnerDashboard: React.FC<Props> = ({ onNavigate, notifications, onMarkRead }) => {
  const [activeTab, setActiveTab] = useState<'HOME' | 'STATS' | 'MESSAGES' | 'SETTINGS'>('HOME');
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isListingModalOpen, setIsListingModalOpen] = useState(false);
  
  // Estado para os botões de configuração (Toggle Lógico)
  const [settingsState, setSettingsState] = useState({
    visibility: true,
    calls: true,
    reports: false
  });

  const toggleSetting = (key: keyof typeof settingsState) => {
    setSettingsState(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const [myProperties, setMyProperties] = useState([
    { title: 'Apartamento T2 Luxo', loc: 'Morro Bento', price: '120.000', status: 'Ocupado', img: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=200' },
    { title: 'Casa T3 Ampla', loc: 'Gamek', price: '90.000', status: 'Ocupado', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=200' }
  ]);

  const CHATS = [
    { id: '1', name: 'Ricardo Alberto', msg: 'Estou interessado no T2.', time: '14:20', unread: 1 },
    { id: '2', name: 'Sandra Lemos', msg: 'Pode confirmar a visita?', time: 'Ontem', unread: 0 }
  ];

  const handlePublishNewProperty = (data: NewPropertyData) => {
    const previewImg = data.photos['fachada'] || data.photos['entrada'] || data.photos['quarto'] || Object.values(data.photos)[0] || 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=200';
    
    const newProp = {
      title: data.title,
      loc: 'Luanda (A definir)',
      price: data.price,
      status: 'Pendente',
      img: previewImg
    };
    setMyProperties([newProp, ...myProperties]);
  };

  const handleOpenChat = (chatName: string) => {
    alert(`A abrir portal de mensagens para ${chatName}...`);
  };

  return (
    <div className="h-full w-full bg-[#0a0a0a] flex flex-col relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-600/10 blur-[150px] rounded-full" />
      <Header onBack={() => onNavigate(Screen.ROLE_SELECTION)} showBack variant="dark" onProfileClick={() => setIsProfileOpen(true)} userRole="OWNER" />

      <div className="flex-1 px-6 mt-6 overflow-y-auto no-scrollbar pb-32 max-w-4xl mx-auto w-full z-10">
        {activeTab === 'HOME' && (
          <div className="animate-fade-in space-y-10">
            <div className="space-y-2">
              <h1 className="text-4xl font-black text-white tracking-tighter">Painel do <span className="text-yellow-500">Senhorio</span></h1>
              <p className="text-gray-500 font-bold uppercase tracking-widest text-[10px]">Gestão de Imóveis e Rendas • Angola</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/5 border border-white/10 p-6 rounded-[35px] flex flex-col gap-2 group hover:bg-white/10 transition-all cursor-pointer" onClick={() => setActiveTab('STATS')}>
                <TrendingUp className="text-green-500" size={20} />
                <span className="text-3xl font-black text-white">450k</span>
                <span className="text-[9px] text-gray-500 font-black uppercase tracking-widest">Rendimento Mensal (Kz)</span>
              </div>
              <div className="bg-white/5 border border-white/10 p-6 rounded-[35px] flex flex-col gap-2 group hover:bg-white/10 transition-all">
                <Users className="text-blue-500" size={20} />
                <span className="text-3xl font-black text-white">{myProperties.filter(p => p.status === 'Ocupado').length}</span>
                <span className="text-[9px] text-gray-500 font-black uppercase tracking-widest">Inquilinos Ativos</span>
              </div>
            </div>
            <button onClick={() => setIsListingModalOpen(true)} className="w-full bg-yellow-500 p-8 rounded-[40px] flex items-center justify-between shadow-2xl shadow-yellow-500/20 group active:scale-[0.98] transition-all">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-black rounded-3xl flex items-center justify-center text-yellow-500 shadow-xl group-hover:rotate-90 transition-transform"><Plus size={32} strokeWidth={3} /></div>
                <div className="text-left">
                  <span className="text-black font-black text-2xl uppercase tracking-tighter block leading-none">Anunciar Imóvel</span>
                  <span className="text-black/50 text-[10px] font-black uppercase tracking-widest mt-1 block">Fotos Obrigatórias Por Categoria</span>
                </div>
              </div>
              <ChevronRight size={32} className="text-black/30 group-hover:translate-x-2 transition-transform" />
            </button>
            <div>
              <div className="flex justify-between items-center mb-6 px-1">
                <h2 className="text-xs font-black text-white uppercase tracking-[0.2em]">Os Meus Anúncios</h2>
                <button className="text-[9px] text-gray-600 font-black uppercase tracking-widest">Ver todos</button>
              </div>
              <div className="space-y-4">
                {myProperties.map((item, i) => (
                  <div key={i} className="bg-[#141414] border border-white/5 p-5 rounded-[35px] flex items-center gap-5 group hover:bg-white/5 transition-all cursor-pointer active:scale-[0.98]">
                    <div className="w-20 h-20 bg-gray-900 rounded-2xl overflow-hidden shadow-xl flex-shrink-0">
                      <img src={item.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-black text-white text-lg leading-tight uppercase tracking-tight">{item.title}</h4>
                      <p className="text-[10px] text-gray-500 font-black uppercase mt-1">{item.loc} • <span className={item.status === 'Ocupado' ? 'text-green-500' : 'text-yellow-500 animate-pulse'}>{item.status}</span></p>
                    </div>
                    <div className="text-right">
                      <span className="text-yellow-500 font-black text-xl">{item.price}</span>
                      <p className="text-[8px] text-gray-600 font-bold uppercase mt-0.5">Kz / Mês</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'STATS' && (
          <div className="animate-fade-in space-y-8">
            <h2 className="text-4xl font-black text-white tracking-tighter uppercase mb-8">Performance <span className="text-yellow-500">Global</span></h2>
            <div className="grid grid-cols-1 gap-4">
               {[
                 { label: 'Total de Visualizações', val: '1.458', icon: <Eye className="text-blue-500" />, perc: '+12% este mês' },
                 { label: 'Interessados (Cliques)', val: '84', icon: <MousePointer2 className="text-purple-500" />, perc: '+5% este mês' },
                 { label: 'Renda Mensal Prevista', val: '450.000 Kz', icon: <DollarSign className="text-green-500" />, perc: 'Estável' }
               ].map((stat, i) => (
                 <div key={i} className="bg-white/5 border border-white/5 p-8 rounded-[40px] flex items-center justify-between group hover:bg-white/10 transition-all">
                    <div className="flex items-center gap-6">
                       <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">{stat.icon}</div>
                       <div><p className="text-[10px] text-gray-500 font-black uppercase mb-1">{stat.label}</p><p className="text-2xl font-black text-white">{stat.val}</p></div>
                    </div>
                    <span className="text-[9px] text-green-500 font-black uppercase">{stat.perc}</span>
                 </div>
               ))}
            </div>
          </div>
        )}

        {activeTab === 'MESSAGES' && (
          <div className="animate-fade-in space-y-6">
            <h2 className="text-4xl font-black text-white tracking-tighter uppercase mb-6">Caixa de <span className="text-yellow-500">Interessados</span></h2>
            <div className="space-y-3">
              {CHATS.map(chat => (
                <div 
                  key={chat.id} 
                  onClick={() => handleOpenChat(chat.name)}
                  className="bg-white/5 border border-white/5 p-6 rounded-[35px] flex items-center gap-5 hover:bg-white/10 transition-all cursor-pointer active:scale-[0.98]"
                >
                  <div className="w-14 h-14 bg-yellow-500/10 text-yellow-500 rounded-2xl flex items-center justify-center flex-shrink-0"><User size={28} /></div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start mb-1"><h4 className="font-black text-white uppercase text-sm">{chat.name}</h4><span className="text-[9px] text-gray-600 font-bold">{chat.time}</span></div>
                    <p className="text-xs text-gray-400 font-medium truncate italic">"{chat.msg}"</p>
                  </div>
                  {chat.unread > 0 && <div className="w-6 h-6 bg-red-600 rounded-full flex items-center justify-center text-[10px] font-black text-white">{chat.unread}</div>}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'SETTINGS' && (
          <div className="animate-fade-in space-y-8">
            <h2 className="text-4xl font-black text-white tracking-tighter uppercase mb-8">Configurações do <span className="text-yellow-500">Senhorio</span></h2>
            <div className="bg-white/5 border border-white/5 rounded-[40px] p-2 overflow-hidden">
               {[
                 { id: 'visibility' as const, label: 'Visibilidade Pública', desc: 'Mostrar anúncios na busca', val: settingsState.visibility },
                 { id: 'calls' as const, label: 'Receber Chamadas', desc: 'Permitir contacto direto', val: settingsState.calls },
                 { id: 'reports' as const, label: 'Relatórios Mensais', desc: 'Enviar resumo de rendas via email', val: settingsState.reports }
               ].map((set) => (
                 <div key={set.id} className="p-6 flex justify-between items-center border-b border-white/5 last:border-none">
                    <div><p className="text-white font-black text-sm uppercase tracking-tight">{set.label}</p><p className="text-[9px] text-gray-500 font-bold uppercase mt-1">{set.desc}</p></div>
                    <div 
                      onClick={() => toggleSetting(set.id)}
                      className={`w-12 h-6 rounded-full relative p-1 transition-colors cursor-pointer flex items-center ${set.val ? 'bg-yellow-500' : 'bg-gray-700'}`}
                    >
                      <div className={`w-4 h-4 bg-white rounded-full transition-all ${set.val ? 'translate-x-6 shadow-md' : 'translate-x-0'}`} />
                    </div>
                 </div>
               ))}
            </div>
          </div>
        )}
      </div>

      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-3rem)] max-w-md bg-black/80 backdrop-blur-2xl border border-white/10 rounded-[45px] p-4 flex justify-around items-center z-50 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
        <button onClick={() => setActiveTab('HOME')} className={`p-4 transition-all rounded-3xl ${activeTab === 'HOME' ? 'bg-yellow-500 text-black shadow-lg shadow-yellow-500/20' : 'text-gray-500 hover:text-white'}`}><Home size={24} /></button>
        <button onClick={() => setActiveTab('STATS')} className={`p-4 transition-all rounded-3xl ${activeTab === 'STATS' ? 'bg-yellow-500 text-black shadow-lg shadow-yellow-500/20' : 'text-gray-500 hover:text-white'}`}><BarChart3 size={24} /></button>
        <button onClick={() => setActiveTab('MESSAGES')} className={`p-4 transition-all rounded-3xl relative ${activeTab === 'MESSAGES' ? 'bg-yellow-500 text-black shadow-lg shadow-yellow-500/20' : 'text-gray-500 hover:text-white'}`}><MessageSquare size={24} />{CHATS.some(c => c.unread > 0) && activeTab !== 'MESSAGES' && <span className="absolute top-2 right-2 w-3 h-3 bg-red-600 rounded-full border-2 border-black" />}</button>
        <button onClick={() => setActiveTab('SETTINGS')} className={`p-4 transition-all rounded-3xl ${activeTab === 'SETTINGS' ? 'bg-yellow-500 text-black shadow-lg shadow-yellow-500/20' : 'text-gray-500 hover:text-white'}`}><Settings size={24} /></button>
      </div>

      <ProfileModal isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} onLogout={() => onNavigate(Screen.ROLE_SELECTION)} userRole="OWNER" />
      <NewListingModal isOpen={isListingModalOpen} onClose={() => setIsListingModalOpen(false)} onPublish={handlePublishNewProperty} />
    </div>
  );
};

export default ScreenOwnerDashboard;
