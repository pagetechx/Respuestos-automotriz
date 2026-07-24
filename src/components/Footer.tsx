import React from 'react';
import { ShieldCheck, Wrench, Award, MessageSquareCode, Phone, Mail, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0b1329] text-slate-300 pt-12 pb-8 border-t border-slate-800 font-inter text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* OEM Trust Badges Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pb-8 border-b border-slate-800">
          <div className="flex items-start space-x-3">
            <div className="p-2.5 bg-slate-800 rounded-xl text-[#2563EB] shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-geist font-bold text-white text-sm">Garantía de Compatibilidad</h4>
              <p className="text-slate-400 text-[11px] mt-0.5">Verificación exacta por padrón y VIN antes de despachar o entregar.</p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <div className="p-2.5 bg-slate-800 rounded-xl text-emerald-400 shrink-0">
              <Wrench className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-geist font-bold text-white text-sm">Repuestos Multimarca</h4>
              <p className="text-slate-400 text-[11px] mt-0.5">Toyota, Nissan, Chevrolet, Ford, Changan, Peugeot, Suzuki, Hyundai y más.</p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <div className="p-2.5 bg-slate-800 rounded-xl text-amber-400 shrink-0">
              <MapPin className="w-5 h-5 text-rose-400" />
            </div>
            <div>
              <h4 className="font-geist font-bold text-white text-sm">Local en Antonio Varas</h4>
              <p className="text-slate-400 text-[11px] mt-0.5">Ubicación céntrica en Cauquenes con atención personalizada.</p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <div className="p-2.5 bg-slate-800 rounded-xl text-emerald-400 shrink-0">
              <MessageSquareCode className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-geist font-bold text-white text-sm">Cotización WhatsApp</h4>
              <p className="text-slate-400 text-[11px] mt-0.5">Respuesta rápida para mecánicos, empresas y conductores locales.</p>
            </div>
          </div>
        </div>

        {/* Footer Brand Info & Links */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-4 space-y-3">
            <div className="font-geist font-extrabold text-white text-lg tracking-tight">
              CAUQUE<span className="text-[#2563EB]">REPUESTOS</span> AUTOMOTRIZ
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              Venta de repuestos automotrices originales y alternativos en Cauquenes. Soluciones confiables para tu auto, camioneta o vehículo de trabajo.
            </p>
            <div className="text-[11px] font-mono-code text-slate-400">
              Antonio Varas, Cauquenes • Región del Maule
            </div>
          </div>

          <div className="md:col-span-3 space-y-2">
            <h5 className="font-geist font-bold text-white uppercase text-xs tracking-wider">Marcas Principales</h5>
            <ul className="space-y-1 text-slate-400 text-xs">
              <li>• Toyota (Hilux, Yaris, RAV4, Corolla)</li>
              <li>• Nissan (NP300, Navara, Qashqai, Versa)</li>
              <li>• Chevrolet (Sail, D-Max, Spark, Tracker)</li>
              <li>• Ford (Ranger, F-150, EcoSport, Territory)</li>
              <li>• Changan (Hunter, CS35, CS55, Alsvin)</li>
              <li>• Peugeot (Partner, 208, 3008, 2008)</li>
            </ul>
          </div>

          <div className="md:col-span-5 space-y-3">
            <h5 className="font-geist font-bold text-white uppercase text-xs tracking-wider">Contacto Local Cauquenes</h5>
            <div className="space-y-2 text-slate-300 text-xs font-mono-code">
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-rose-500" />
                <span>Antonio Varas, Cauquenes, Región del Maule</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-[#2563EB]" />
                <span>Teléfono Local: +56 (73) 251 0000</span>
              </div>
              <div className="flex items-center space-x-2">
                <MessageSquareCode className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp: +56 9 8000 0000</span>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row justify-between items-center text-[11px] text-slate-500 font-mono-code">
          <span>© {new Date().getFullYear()} CauqueRepuestos Automotriz. Cauquenes, Maule. Todos los derechos reservados.</span>
          <span className="mt-2 sm:mt-0">Especialistas en Repuestos Automotrices Multimarca</span>
        </div>
      </div>
    </footer>
  );
};
