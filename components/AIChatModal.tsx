
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import { X, Send, ShieldCheck, Info, CheckCircle2, Clock } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  propertyName: string;
}

const AIChatModal: React.FC<Props> = ({ isOpen, onClose, propertyName }) => {
  const [messages, setMessages] = useState<{ role: 'ai' | 'user' | 'system'; text: string }[]>([
    { 
      role: 'ai', 
      text: `Saudações! É um prazer atendê-lo. Sou o Assistente de Intermediação da ArrendaSó. Gostaria de informar que a sua mensagem sobre o imóvel "${propertyName}" será cuidadosamente analisada pela nossa equipa de auditoria antes de ser encaminhada ao proprietário. Como posso ajudá-lo a formular um contacto cordial e profissional?` 
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      // Utilizando estritamente o modelo Gemini 3 Flash conforme solicitado
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Você é o Concierge de Intermediação da ArrendaSó. Sua missão é ser extremamente amável, educado e profissional.
        
        REGRAS DE COMUNICAÇÃO:
        1. Use um tom de "Boa Comunicação" e "Amabilidade".
        2. Explique ao utilizador que o texto dele foi enviado para o SISTEMA e será lido pelos administradores para aprovação.
        3. Informe que após a aprovação, o proprietário receberá a notificação e o utilizador será avisado.
        4. Garanta que a mensagem não possui termos ofensivos (se tiver, peça gentilmente para reformular).
        5. Foque no imóvel: "${propertyName}".
        6. Use português de Angola (cordial e formal).

        Pergunta do Cliente: ${userMsg}`,
      });

      const aiResponse = response.text || "Agradecemos o seu contacto. A sua mensagem foi encaminhada para a nossa central de segurança para análise imediata.";
      
      setMessages(prev => [
        ...prev, 
        { role: 'ai', text: aiResponse },
        { role: 'system', text: "✓ Mensagem direcionada para a fila de aprovação do proprietário." }
      ]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'ai', text: "Pedimos imensas desculpas, mas tivemos um pequeno contratempo técnico na nossa central. Poderia tentar enviar novamente em alguns instantes?" }]);
    } finally {
      setIsTyping(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-end md:items-center justify-center p-0 md:p-6">
      <div className="w-full max-w-2xl bg-[#1a1a1a] rounded-t-[30px] md:rounded-[40px] h-[85%] md:h-[700px] flex flex-col overflow-hidden border border-white/10 shadow-[0_0_100px_rgba(217,27,27,0.3)]">
        
        {/* Header - Portal Seguro */}
        <div className="p-6 flex justify-between items-center border-b border-white/10 bg-white/5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-red-600 rounded-2xl flex items-center justify-center shadow-lg shadow-red-600/30">
              <ShieldCheck className="text-white" size={28} />
            </div>
            <div>
              <h3 className="text-white font-black text-lg tracking-tight uppercase">Intermediação Segura</h3>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <p className="text-[10px] text-green-500 font-black uppercase tracking-widest">IA Gemini 3 Flash Ativa</p>
              </div>
            </div>
          </div>
          <button onClick={onClose} className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-white hover:bg-red-600/20 transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Info Banner */}
        <div className="bg-yellow-500/10 border-b border-yellow-500/20 px-6 py-3 flex items-center gap-3">
           <Info size={14} className="text-yellow-500" />
           <p className="text-[9px] text-yellow-500/80 font-bold uppercase tracking-widest leading-none">
             O ArrendaSó audita as mensagens para garantir a sua segurança e a do proprietário.
           </p>
        </div>

        {/* Chat Area */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar bg-gradient-to-b from-transparent to-black/20">
          {messages.map((m, i) => (
            <div key={i} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
              <div className={`max-w-[85%] p-5 rounded-3xl ${
                m.role === 'user' ? 'bg-red-600 text-white rounded-br-none shadow-lg' : 
                m.role === 'system' ? 'bg-transparent border border-white/5 text-gray-500 text-[10px] uppercase font-black tracking-widest py-2 px-4 italic flex items-center gap-2' :
                'bg-white/10 text-gray-200 rounded-bl-none border border-white/5'
              }`}>
                {m.role === 'system' && <CheckCircle2 size={12} className="text-green-500" />}
                <p className={m.role === 'system' ? '' : 'text-sm md:text-base font-medium leading-relaxed'}>
                  {m.text}
                </p>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white/5 p-4 rounded-2xl flex gap-2 items-center">
                <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
                <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
                <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full animate-bounce" />
              </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-6 bg-black/40 border-t border-white/10 flex gap-3">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Escreva a sua mensagem cordial aqui..."
            className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-red-600 transition-all font-medium placeholder-gray-600"
          />
          <button 
            onClick={handleSend} 
            className="w-14 h-14 bg-red-600 rounded-2xl flex items-center justify-center text-white shadow-xl hover:scale-105 active:scale-95 transition-all"
          >
            <Send size={24} />
          </button>
        </div>

        {/* Bottom Security Footer */}
        <div className="p-3 bg-black/80 flex items-center justify-center gap-2">
            <Clock size={10} className="text-gray-600" />
            <span className="text-[8px] text-gray-600 font-black uppercase tracking-[0.3em]">ArrendaSó Intermediation Protocol • 2025</span>
        </div>
      </div>
    </div>
  );
};

export default AIChatModal;
