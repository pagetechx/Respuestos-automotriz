import React from 'react';
import { ShieldCheck, Award, Wrench, Clock, CheckCircle2, MapPin, Truck, ThumbsUp } from 'lucide-react';

export const ExperienceSection: React.FC = () => {
  return (
    <section className="bg-slate-900 text-white py-16 border-b border-slate-800 font-inter">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-2 bg-blue-600/20 border border-blue-500/30 px-3 py-1 rounded-full text-xs font-mono-code font-bold text-sky-400">
            <Award className="w-4 h-4 text-amber-400" />
            <span>TRAYECTORIA & GARANTÍA LOCAL EN CAUQUENES</span>
          </div>
          <h2 className="font-geist font-extrabold text-2xl sm:text-4xl text-white tracking-tight">
            Años de Experiencia en Repuestos Automotrices Multimarca
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Nos especializamos en brindar soluciones rápidas y repuestos de alta calidad para automovilistas, transportistas y talleres mecánicos de Cauquenes y la provincia del Maule.
          </p>
        </div>

        {/* Experience Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700/80 text-center space-y-2">
            <div className="p-3 bg-blue-600/20 text-[#2563EB] rounded-xl w-12 h-12 flex items-center justify-center mx-auto">
              <Clock className="w-6 h-6 text-sky-400" />
            </div>
            <div className="font-geist font-extrabold text-2xl sm:text-3xl text-white">10+ Años</div>
            <div className="text-xs text-slate-400">Atendiendo a la comunidad de Cauquenes</div>
          </div>

          <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700/80 text-center space-y-2">
            <div className="p-3 bg-emerald-600/20 text-emerald-400 rounded-xl w-12 h-12 flex items-center justify-center mx-auto">
              <ShieldCheck className="w-6 h-6 text-emerald-400" />
            </div>
            <div className="font-geist font-extrabold text-2xl sm:text-3xl text-white">100% VIN</div>
            <div className="text-xs text-slate-400">Confirmación exacta de pieza por chasis</div>
          </div>

          <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700/80 text-center space-y-2">
            <div className="p-3 bg-amber-600/20 text-amber-400 rounded-xl w-12 h-12 flex items-center justify-center mx-auto">
              <Wrench className="w-6 h-6 text-amber-400" />
            </div>
            <div className="font-geist font-extrabold text-2xl sm:text-3xl text-white">12+ Marcas</div>
            <div className="text-xs text-slate-400">Toyota, Nissan, Chevrolet, Ford, Changan...</div>
          </div>

          <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700/80 text-center space-y-2">
            <div className="p-3 bg-rose-600/20 text-rose-400 rounded-xl w-12 h-12 flex items-center justify-center mx-auto">
              <MapPin className="w-6 h-6 text-rose-400" />
            </div>
            <div className="font-geist font-extrabold text-2xl sm:text-3xl text-white">Antonio Varas</div>
            <div className="text-xs text-slate-400">Local físico céntrico con retiro inmediato</div>
          </div>
        </div>

        {/* Value Proposition Bullet Points */}
        <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-white font-geist font-bold text-sm">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>Verificación de Padrón y Chasis</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Evita compras incorrectas. Nos envías la foto del padrón o número de VIN por WhatsApp y te garantizamos la compatibilidad del repuesto.
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-white font-geist font-bold text-sm">
              <Truck className="w-5 h-5 text-[#2563EB] shrink-0" />
              <span>Stock Local en Antonio Varas</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Pastillas de freno, filtros, embragues, bujías y aceites en stock para retiro directo en el local o despacho a comunas vecinas.
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-white font-geist font-bold text-sm">
              <ThumbsUp className="w-5 h-5 text-amber-400 shrink-0" />
              <span>Convenio Especial para Talleres</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Ofrecemos atención prioritaria y precios preferenciales a mecánicos independientes y talleres automotrices de Cauquenes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
