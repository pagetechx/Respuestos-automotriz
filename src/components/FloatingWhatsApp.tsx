import React, { useState } from 'react';
import { MessageSquareCode, X, Send, MapPin, CheckCheck, Sparkles } from 'lucide-react';

export const FloatingWhatsApp: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [userMsg, setUserMsg] = useState('');

  const defaultPhone = '56900000000'; // WhatsApp number

  const handleSend = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const text = userMsg.trim() || 'Hola CauqueRepuestos, necesito cotizar un repuesto en Antonio Varas, Cauquenes.';
    const url = `https://wa.me/${defaultPhone}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 font-inter flex flex-col items-end pointer-events-none">
      {/* Compact Quick Chat Popover */}
      {isOpen && (
        <div className="pointer-events-auto mb-2 w-[300px] sm:w-[320px] bg-slate-900 text-white rounded-2xl shadow-2xl border border-slate-700 overflow-hidden animate-in slide-in-from-bottom-3 duration-200">
          {/* Header */}
          <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 px-3.5 py-3 text-white flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="relative shrink-0">
                <div className="w-8 h-8 rounded-full bg-white text-emerald-600 flex items-center justify-center font-bold shadow-sm">
                  <MessageSquareCode className="w-4 h-4 text-emerald-600" />
                </div>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 border-2 border-emerald-700 rounded-full animate-pulse" />
              </div>
              <div className="min-w-0">
                <h4 className="font-geist font-bold text-xs text-white truncate">
                  CauqueRepuestos WhatsApp
                </h4>
                <p className="text-[10px] text-emerald-100 flex items-center gap-1 font-mono-code truncate">
                  <MapPin className="w-2.5 h-2.5 text-emerald-200 shrink-0" />
                  Cauquenes
                </p>
              </div>
            </div>

            {/* Clear, high-contrast X button */}
            <button
              onClick={() => setIsOpen(false)}
              className="w-7 h-7 rounded-full bg-emerald-800/80 hover:bg-rose-600 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0 border border-emerald-500/40"
              aria-label="Cerrar chat"
              title="Cerrar"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body Message */}
          <div className="p-3 bg-slate-950/95 space-y-2.5">
            <div className="bg-slate-800/90 p-2.5 rounded-xl rounded-tl-none border border-slate-700 text-slate-200 space-y-1">
              <div className="flex items-center justify-between text-[9px] text-emerald-400 font-mono-code font-bold">
                <span>Atención Rápida</span>
                <span className="flex items-center gap-1 text-slate-400 font-normal">
                  Online <CheckCheck className="w-3 h-3 text-emerald-400" />
                </span>
              </div>
              <p className="text-[11px] text-slate-200 leading-snug font-geist">
                ¡Hola! 👋 Cotiza tu repuesto enviando tu modelo o N° de chasis (VIN).
              </p>
            </div>

            {/* Quick Prompt Chips */}
            <div className="flex flex-wrap gap-1">
              <button
                onClick={() => setUserMsg('Hola, busco repuestos de freno y filtros')}
                className="text-[10px] font-mono-code bg-slate-800 hover:bg-slate-700 text-slate-300 px-2 py-0.5 rounded-full border border-slate-700 transition cursor-pointer"
              >
                Frenos & Filtros
              </button>
              <button
                onClick={() => setUserMsg('Hola, quiero cotizar por número de VIN/Chasis')}
                className="text-[10px] font-mono-code bg-slate-800 hover:bg-slate-700 text-slate-300 px-2 py-0.5 rounded-full border border-slate-700 transition cursor-pointer"
              >
                Cotizar por VIN
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSend} className="flex items-center gap-1.5 pt-0.5">
              <input
                type="text"
                value={userMsg}
                onChange={(e) => setUserMsg(e.target.value)}
                placeholder="Escribe tu repuesto..."
                className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-[11px] text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
              />
              <button
                type="submit"
                className="p-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg shadow transition cursor-pointer shrink-0"
                title="Enviar por WhatsApp"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Main Floating Trigger Button */}
      <div className="pointer-events-auto relative group flex items-center gap-2">
        {!isOpen && (
          <div className="hidden sm:flex items-center space-x-1 bg-slate-900 text-white text-[11px] font-geist font-bold px-2.5 py-1.5 rounded-xl shadow-xl border border-slate-700 opacity-0 group-hover:opacity-100 transition-all duration-200">
            <Sparkles className="w-3 h-3 text-amber-400 animate-pulse" />
            <span>Cotizar WhatsApp</span>
          </div>
        )}

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative w-12 h-12 bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white rounded-full shadow-xl flex items-center justify-center transition-all duration-200 cursor-pointer border border-emerald-400/80"
          title="Contacto WhatsApp Cauquenes"
          aria-label="Abrir WhatsApp CauqueRepuestos"
        >
          {isOpen ? (
            <X className="w-5 h-5 text-white" />
          ) : (
            <MessageSquareCode className="w-5 h-5 text-white" />
          )}
        </button>
      </div>
    </div>
  );
};
