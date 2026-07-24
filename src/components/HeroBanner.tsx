import React from 'react';
import { ShieldCheck, MapPin, Search, ChevronRight, MessageSquareCode, Wrench, CheckCircle2, Car, Phone } from 'lucide-react';
import { Vehicle } from '../types';
import brakePadsImg from '../assets/images/brake_pads_photo_1784905468980.jpg';
import motorOilImg from '../assets/images/motor_oil_photo_1784905493185.jpg';

interface HeroBannerProps {
  activeVehicle: Vehicle | null;
  onOpenGarage: () => void;
  onOpenAIDiagnostic: () => void;
  onSelectCategory: (cat: any) => void;
  activeCategory: string;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  activeVehicle,
  onOpenGarage,
  onOpenAIDiagnostic,
  onSelectCategory,
  activeCategory,
}) => {
  const scrollToCatalog = () => {
    const el = document.getElementById('catalog-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToLocation = () => {
    const el = document.getElementById('location-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative bg-slate-950 text-white overflow-hidden border-b border-slate-800 font-inter min-h-[480px] flex items-center">
      {/* Full Cover Background Image of Auto Spare Parts Store with High-Visibility Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=1920&q=80"
          alt="Repuestos Automotrices Cauquenes"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center filter brightness-90 contrast-[1.05]"
        />
        {/* Soft gradient overlay to ensure readable text while leaving the auto parts background clearly visible */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/75 to-slate-950/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/40" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24 relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-6 text-left">
          {/* SEO Location Tag */}
          <div className="inline-flex items-center space-x-2 bg-blue-600/30 border border-blue-500/40 px-3.5 py-1.5 rounded-full text-xs font-mono-code text-blue-300 backdrop-blur-md">
            <MapPin className="w-4 h-4 text-rose-400" />
            <span className="font-bold">CAUQUENES • ANTONIO VARAS</span>
            <span className="text-slate-400">• Venta & Cotización de Repuestos</span>
          </div>

          {/* Main Title */}
          <h1 className="font-geist font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-tight drop-shadow-md">
            Repuestos Automotriz <span className="text-[#2563EB]">Multimarca</span> en Cauquenes
          </h1>

          {/* Subtitle highlighting famous brands */}
          <p className="text-slate-200 font-inter text-base sm:text-lg leading-relaxed max-w-2xl drop-shadow-xs">
            Venta de repuestos automotrices originales y alternativos para marcas conocidas como{' '}
            <strong className="text-white underline decoration-blue-500 decoration-2">
              Toyota, Nissan, Chevrolet, Ford, Changan, Hyundai, Kia, Suzuki, Chery, Peugeot y Great Wall
            </strong>
            . Encuéntranos en <strong className="text-white">Antonio Varas, Cauquenes</strong>.
          </p>

          {/* Hero CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-4">
            <button
              onClick={scrollToCatalog}
              className="px-6 py-3.5 bg-[#2563EB] hover:bg-blue-600 text-white font-geist font-bold text-sm rounded-xl transition-all shadow-lg shadow-blue-600/30 flex items-center space-x-2 cursor-pointer"
            >
              <Wrench className="w-4 h-4" />
              <span>Ver Catálogo de Repuestos</span>
              <ChevronRight className="w-4 h-4" />
            </button>

            <a
              href="https://wa.me/56900000000?text=Hola%20CauqueRepuestos,%20quiero%20cotizar%20un%20repuesto%20para%20mi%20auto"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-geist font-bold text-sm rounded-xl shadow-lg shadow-emerald-600/30 transition-all flex items-center space-x-2"
            >
              <MessageSquareCode className="w-4 h-4" />
              <span>Cotizar por WhatsApp</span>
            </a>

            <button
              onClick={scrollToLocation}
              className="px-5 py-3.5 bg-slate-900/80 hover:bg-slate-800 text-slate-200 font-geist font-semibold text-sm rounded-xl border border-slate-700 backdrop-blur-md transition-all flex items-center space-x-2 cursor-pointer"
            >
              <MapPin className="w-4 h-4 text-red-400" />
              <span>Ver Ubicación Local</span>
            </button>
          </div>

          {/* Highlights Features Grid Bar */}
          <div className="pt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-geist border-t border-slate-800/80">
            <div className="flex items-center space-x-2.5 text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>
                <strong>Marcas Líderes:</strong> Toyota, Chevrolet, Nissan, Ford y más.
              </span>
            </div>

            <div className="flex items-center space-x-2.5 text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>
                <strong>Verificación VIN:</strong> Te confirmamos la pieza exacta.
              </span>
            </div>

            <div className="flex items-center space-x-2.5 text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>
                <strong>Atención en Cauquenes:</strong> Antonio Varas con stock local.
              </span>
            </div>
          </div>
        </div>

        {/* Right Side Visual Auto Spare Parts Showcase Card */}
        <div className="hidden lg:flex lg:col-span-5 flex-col items-center justify-center">
          <div className="relative w-full max-w-md bg-slate-900/80 backdrop-blur-xl p-5 rounded-3xl border border-slate-700/80 shadow-2xl space-y-4">
            <div className="flex items-center justify-between text-xs font-mono-code border-b border-slate-800 pb-3">
              <span className="flex items-center gap-1.5 font-bold text-sky-400">
                <Wrench className="w-4 h-4 text-[#2563EB]" /> Repuestos Destacados en Stock
              </span>
              <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full text-[10px] font-bold">
                Antonio Varas, Cauquenes
              </span>
            </div>

            {/* Featured Parts Images Grid inside Hero */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-950/80 p-3 rounded-2xl border border-slate-800 space-y-2 group hover:border-blue-500 transition">
                <img
                  src={brakePadsImg}
                  alt="Pastillas de Freno Toyota Hilux"
                  referrerPolicy="no-referrer"
                  className="w-full h-24 object-cover rounded-xl filter brightness-95 group-hover:scale-105 transition-transform"
                />
                <div className="text-[11px] font-geist font-bold text-slate-200 line-clamp-1">
                  Pastillas & Discos de Freno
                </div>
                <div className="text-[10px] font-mono-code text-blue-400 font-bold">
                  Toyota, Chevrolet, Nissan
                </div>
              </div>

              <div className="bg-slate-950/80 p-3 rounded-2xl border border-slate-800 space-y-2 group hover:border-blue-500 transition">
                <img
                  src={motorOilImg}
                  alt="Aceite de Motor Sintético"
                  referrerPolicy="no-referrer"
                  className="w-full h-24 object-cover rounded-xl filter brightness-95 group-hover:scale-105 transition-transform"
                />
                <div className="text-[11px] font-geist font-bold text-slate-200 line-clamp-1">
                  Filtros de Aceite & Aire
                </div>
                <div className="text-[10px] font-mono-code text-emerald-400 font-bold">
                  Mann Filter, K&N, Bosch
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-900/40 to-slate-900/60 p-3 rounded-2xl border border-blue-500/30 flex items-center justify-between text-xs">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-slate-200 text-[11px]">
                  Verificamos compatibilidad con tu N° de Chasis o Padrón
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
