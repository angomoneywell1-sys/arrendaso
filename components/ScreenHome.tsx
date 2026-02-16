
import React, { useState, useEffect } from 'react';
import Header from './Header';
import ProfileModal from './ProfileModal';
import { Screen, Property } from '../types';
import { PROPERTIES } from '../constants';
import { Home, Compass, Search, Filter, Star, MapPin, X, Navigation, Building2, Briefcase, ShoppingBag, BedDouble, MessageSquare } from 'lucide-react';

interface Props {
  onNavigate: (screen: Screen) => void;
  onSelectProperty: (id: string) => void;
  notifications: any[];
  onMarkRead: () => void;
}

const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon/2) * Math.sin(dLon/2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
};

const FilterModal = ({ isOpen, onClose, onApply, currentFilters }: { isOpen: boolean, onClose: () => void, onApply: (filters: any) => void, currentFilters: any }) => {
  const [selectedCategory, setSelectedCategory] = useState(currentFilters.category || 'Todos');
  const [selectedProvince, setSelectedProvince] = useState(currentFilters.province || '');

  const categories = [
    { label: 'Todos', value: 'Todos', icon: <Navigation size={14} /> },
    { label: 'Quartos', value: 'Quarto', icon: <BedDouble size={14} /> },
    { label: 'Casas', value: 'Casa', icon: <Home size={14} /> },
    { label: 'Apartamentos', value: 'Apartamento', icon: <Building2 size={14} /> },
    { label: 'Escritórios', value: 'Escritório', icon: <Briefcase size={14} /> },
    { label: 'Lojas', value: 'Loja', icon: <ShoppingBag size={14} /> }
  ];

  const provinces = ['Luanda', 'Benguela', 'Huambo', 'Huíla', 'Cabinda'];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-2xl flex items-center justify-center p-6">
      <div className="w-full max-sm bg-[#111] rounded-[45px] border border-white/10 overflow-hidden shadow-2xl animate-fade-in">
        <div className="p-8 flex justify-between items-center border-b border-white/5">
          <h3 className="text-xl font-black text-white">Refinar Pesquisa</h3>
          <button onClick={onClose} className="p-2 text-gray-500 hover:text-white"><X size={20} /></button>
        </div>
        
        <div className="p-8 space-y-8 max-h-[70vh] overflow-y-auto no-scrollbar">
          <div>
            <label className="text-gray-500 text-[10px] font-black uppercase tracking-[0.2em] block mb-4">Categoria do Imóvel</label>
            <div className="grid grid-cols-2 gap-2">
              {categories.map(cat => (
                <button 
                  key={cat.value}
                  onClick={() => setSelectedCategory(cat.value)}
                  className={`flex items-center gap-3 p-4 rounded-3xl transition-all border ${selectedCategory === cat.value ? 'bg-red-600 border-red-600 text-white shadow-lg shadow-red-600/20' : 'bg-white/5 border-white/5 text-gray-400'}`}
                >
                  {cat.icon}
                  <span className="text-[10px] font-black uppercase">{cat.label}</span>
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-gray-500 text-[10px] font-black uppercase tracking-[0.2em] block mb-4">Localização (Província)</label>
            <div className="flex flex-wrap gap-2">
              {provinces.map(p => (
                <button 
                  key={p}
                  onClick={() => setSelectedProvince(p === selectedProvince ? '' : p)}
                  className={`px-5 py-3 rounded-full text-[10px] font-black uppercase transition-all ${selectedProvince === p ? 'bg-yellow-500 text-black shadow-lg shadow-yellow-500/20' : 'bg-white/5 text-gray-500 border border-white/5'}`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="p-8 pt-0">
          <button 
            onClick={() => { onApply({ category: selectedCategory, province: selectedProvince }); onClose(); }}
            className="w-full py-5 bg-gradient-to-r from-red-600 to-red-800 rounded-3xl text-white font-black text-sm uppercase tracking-widest shadow-2xl hover:scale-[1.02] transition-transform"
          >
            Aplicar Filtros
          </button>
        </div>
      </div>
    </div>
  );
};

const ScreenHome: React.FC<Props> = ({ onNavigate, onSelectProperty }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<any>({ category: 'Todos', province: '' });
  const [userLocation, setUserLocation] = useState<{lat: number, lng: number} | null>(null);

  const priorityCategories = [
    { label: 'Todos', value: 'Todos' },
    { label: 'Quartos', value: 'Quarto' },
    { label: 'Casas', value: 'Casa' },
    { label: 'Apartamentos', value: 'Apartamento' },
    { label: 'Escritórios', value: 'Escritório' },
    { label: 'Lojas', value: 'Loja' }
  ];

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
          setIsLoading(false);
        },
        () => setIsLoading(false)
      );
    } else {
      setIsLoading(false);
    }
  }, []);

  const propertiesWithDistance = PROPERTIES.map(prop => ({
    ...prop,
    distance: userLocation ? calculateDistance(userLocation.lat, userLocation.lng, prop.latitude, prop.longitude) : -1
  }));

  const filteredProperties = propertiesWithDistance.filter(prop => {
    const matchesCategory = filters.category === 'Todos' || prop.type === filters.category;
    const matchesSearch = 
      prop.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      prop.neighborhood.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prop.type.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesProvince = !filters.province || prop.province === filters.province;
    
    return matchesCategory && matchesSearch && matchesProvince;
  }).sort((a, b) => {
    if (userLocation && (searchQuery || filters.category !== 'Todos')) {
      return a.distance - b.distance;
    }
    return b.agent.rating - a.agent.rating;
  });

  return (
    <div className="h-full w-full bg-transparent flex flex-col relative overflow-hidden">
      {/* Secção Fixa: Cabeçalho e Pesquisa */}
      <div className="bg-black/40 backdrop-blur-md z-30 pb-4">
        <Header onProfileClick={() => setIsProfileOpen(true)} userRole="CLIENT" />
        <div className="w-full max-w-3xl mx-auto px-6 mt-4">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-red-600 transition-colors" size={20} />
            <input 
              type="text" 
              placeholder="Ex: Quarto na Vila Alice ou Benfica..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-[20px] py-4.5 pl-12 pr-12 text-white focus:outline-none focus:border-red-600 transition-all font-medium placeholder-gray-600"
            />
            <button 
              onClick={() => setIsFilterOpen(true)}
              className={`absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl flex items-center justify-center transition-all ${filters.category !== 'Todos' || filters.province ? 'bg-red-600 text-white' : 'bg-white/10 text-gray-400 hover:bg-white/20'}`}
            >
              <Filter size={18} />
            </button>
          </div>
          {userLocation && (
            <div className="mt-2 flex items-center gap-2 px-1">
               <Navigation size={10} className="text-green-500 animate-pulse" />
               <span className="text-[8px] font-black uppercase tracking-[0.1em] text-green-500">A usar a sua localização em tempo real</span>
            </div>
          )}
        </div>
      </div>

      {/* Secção de Scroll Único: Sugestões, Categorias e Lista */}
      <div className="flex-1 overflow-y-auto no-scrollbar pb-32 pt-2">
        {userLocation && filters.category === 'Todos' && !searchQuery && (
          <div className="mt-4 animate-fade-in">
            <div className="px-6 flex justify-between items-center mb-4">
              <h2 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Sugeridos Perto de Si</h2>
            </div>
            <div className="flex overflow-x-auto px-6 gap-4 no-scrollbar">
              {propertiesWithDistance
                .filter(p => p.distance >= 0 && p.distance < 10)
                .sort((a,b) => a.distance - b.distance)
                .slice(0, 4)
                .map(prop => (
                  <div 
                    key={`near-${prop.id}`}
                    onClick={() => onSelectProperty(prop.id)}
                    className="flex-shrink-0 w-64 bg-white/5 border border-white/5 rounded-[28px] p-3 flex items-center gap-4 cursor-pointer hover:bg-white/10 transition-all border-b-2 border-b-transparent hover:border-b-red-600"
                  >
                    <div className="w-16 h-16 rounded-2xl overflow-hidden flex-shrink-0 shadow-lg">
                      <img src={prop.image} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-white font-bold text-xs truncate leading-tight">{prop.title}</h4>
                      <p className="text-gray-500 text-[10px] font-medium truncate mt-0.5">{prop.neighborhood}</p>
                      <div className="flex items-center gap-1 mt-1">
                         <span className="text-green-500 text-[9px] font-black uppercase tracking-widest">{prop.distance.toFixed(1)}km</span>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        <div className="mt-8">
          <div className="flex overflow-x-auto px-6 gap-2 no-scrollbar pb-2">
            {priorityCategories.map((cat) => (
              <button 
                  key={cat.label}
                  onClick={() => setFilters({ ...filters, category: cat.value })}
                  className={`whitespace-nowrap px-6 py-2.5 rounded-full font-black text-[9px] uppercase tracking-widest transition-all ${filters.category === cat.value ? 'bg-red-600 text-white shadow-lg shadow-red-600/30' : 'bg-white/5 text-gray-500 border border-white/5 hover:bg-white/10'}`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-6 px-1">
              <h2 className="text-xl font-black text-white tracking-tighter">
                {filters.category !== 'Todos' ? `${filters.category}s Disponíveis` : 'Explorar Arrendamentos'}
              </h2>
              <div className="text-[9px] font-black text-gray-600 uppercase tracking-widest">
                {filteredProperties.length} resultados
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {isLoading ? (
                Array.from({ length: 3 }).map((_, idx) => (
                  <div key={idx} className="bg-white/5 rounded-[35px] h-72 shimmer" />
                ))
              ) : filteredProperties.map(prop => (
                <div 
                  key={prop.id}
                  onClick={() => onSelectProperty(prop.id)}
                  className="group bg-[#111] border border-white/10 rounded-[35px] overflow-hidden flex flex-col shadow-2xl transition-all hover:translate-y-[-4px] cursor-pointer"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img src={prop.image} alt={prop.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    {prop.distance >= 0 && (
                      <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-xl flex items-center gap-2 z-10 border border-white/10">
                        <Navigation size={10} className="text-red-500 fill-red-500" />
                        <span className="text-[9px] font-black text-white uppercase tracking-wider">{prop.distance < 1 ? 'Muito Perto' : `${prop.distance.toFixed(1)} km`}</span>
                      </div>
                    )}
                    <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-2 py-1 rounded-lg flex items-center gap-1 z-10">
                      <Star size={10} className="text-yellow-500 fill-yellow-500" />
                      <span className="text-[9px] font-black text-white">{prop.agent.rating}</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start">
                      <div className="flex-1 min-w-0 mr-4">
                        <h3 className="text-lg font-black text-white leading-tight truncate group-hover:text-red-500 transition-colors uppercase tracking-tight">{prop.title}</h3>
                        <div className="flex items-center gap-1.5 text-gray-500 mt-2">
                          <MapPin size={12} className="text-red-500" />
                          <span className="text-[10px] font-black uppercase tracking-tight truncate">{prop.neighborhood}, {prop.municipality}</span>
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <span className="text-red-600 font-black text-lg block leading-none">{prop.price}</span>
                        <span className="text-[8px] text-gray-500 font-black uppercase tracking-widest mt-1 block">Kz / Mês</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Navegação Inferior Fixa */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-3rem)] max-w-md bg-black/80 backdrop-blur-2xl border border-white/10 rounded-[35px] p-4 flex justify-around items-center z-50 shadow-2xl">
        <button className="text-red-600 p-2"><Home size={26} /></button>
        <button className="text-gray-700 p-2 cursor-not-allowed" disabled><Compass size={26} /></button>
        <button onClick={() => onNavigate(Screen.MESSAGES)} className="text-gray-500 hover:text-white transition-colors relative p-2">
          <MessageSquare size={26} />
          <span className="absolute top-1.5 right-1.5 w-3.5 h-3.5 bg-red-600 rounded-full border-2 border-black" />
        </button>
      </div>

      <ProfileModal isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} onLogout={() => onNavigate(Screen.ROLE_SELECTION)} />
      <FilterModal isOpen={isFilterOpen} onClose={() => setIsFilterOpen(false)} currentFilters={filters} onApply={(f) => setFilters(f)} />
    </div>
  );
};

export default ScreenHome;
