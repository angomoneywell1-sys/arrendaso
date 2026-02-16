import React, { useState } from 'react';
import { ChevronLeft, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';

interface Props {
  onLoginSuccess: () => void;
  onBack: () => void;
}

const ScreenLogin: React.FC<Props> = ({ onLoginSuccess, onBack }) => {
  const [phone, setPhone] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isShaking, setIsShaking] = useState(false);

  const triggerShake = () => {
    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 500);
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, '').slice(0, 9);
    if (val.length > 0 && val[0] !== '9') {
      triggerShake();
      setError("Em Angola, o número deve começar por 9.");
      return;
    }
    setError(null);
    setPhone(val);
  };

  const handleConfirm = () => {
    if (phone.length === 0) {
      setError("Preenchimento obrigatório.");
      triggerShake();
      return;
    }
    if (phone.length !== 9) {
      setError("O número deve ter exatamente 9 dígitos.");
      triggerShake();
      return;
    }
    if (phone[0] !== '9') {
      setError("O número deve começar por 9.");
      triggerShake();
      return;
    }
    onLoginSuccess();
  };

  const loginWithGoogle = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin, // volta para a mesma página
      },
    });

    if (error) console.error('Erro ao logar com Google:', error.message);
  };

  return (
    <div className="h-full w-full bg-transparent flex flex-col items-center justify-center p-8 overflow-hidden relative">
      <div className={`w-full max-w-sm flex flex-col items-center animate-fade-in ${isShaking ? 'animate-shake' : ''}`}>
        <div className="flex flex-col items-center gap-3 mb-12">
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

        <div className="w-full flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <div className="flex justify-between items-center px-4">
              <label className="text-[#5c6b8c] text-[10px] font-black uppercase tracking-widest">
                Telemóvel (+244)
              </label>
              {error && (
                <div className="flex items-center gap-1 text-red-500 animate-fade-in">
                  <AlertCircle size={10} />
                  <span className="text-[9px] font-bold uppercase">{error}</span>
                </div>
              )}
            </div>
            <div className={`w-full h-16 bg-[#141414]/90 backdrop-blur-md rounded-[20px] border flex items-center px-6 gap-4 transition-all shadow-inner ${error ? 'border-red-600' : 'border-white/5 focus-within:border-[#ffcc00]/50'}`}>
              <span className="text-white font-black text-lg opacity-40">+244</span>
              <div className="w-px h-6 bg-white/10" />
              <input 
                type="tel" 
                placeholder="9XX XXX XXX"
                value={phone}
                onChange={handlePhoneChange}
                maxLength={9}
                className="bg-transparent border-none outline-none text-white font-black text-lg placeholder-[#2d3a56] w-full"
              />
            </div>
          </div>

          <button 
            onClick={handleConfirm}
            className="w-full h-16 bg-gradient-to-r from-[#ffcc00] to-[#ff9900] rounded-[20px] text-black font-black text-lg shadow-xl shadow-yellow-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            Confirmar Acesso
          </button>
        </div>

        <div className="w-full flex items-center gap-4 my-8 opacity-20">
          <div className="flex-1 h-px bg-white" />
          <span className="text-white text-[10px] font-black uppercase">ou</span>
          <div className="flex-1 h-px bg-white" />
        </div>

        <button 
          onClick={loginWithGoogle}
          className="w-full h-16 bg-white rounded-[40px] flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg"
        >
          <img 
            src="https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png" 
            alt="Google" 
            className="w-6 h-6"
          />
          <span className="text-black font-extrabold text-sm">Continuar com o Google</span>
        </button>

        <button 
          onClick={onBack}
          className="mt-10 flex items-center gap-2 text-[#5c6b8c] hover:text-white transition-colors group"
        >
          <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          <span className="text-[10px] font-black uppercase tracking-widest">Voltar para o início</span>
        </button>
      </div>

      <div className="absolute bottom-10 left-0 w-full text-center opacity-30">
        <p className="text-gray-600 text-[8px] font-bold uppercase tracking-widest">
            © 2025 ArrendaSó Lda.
        </p>
      </div>
    </div>
  );
};

export default ScreenLogin;
