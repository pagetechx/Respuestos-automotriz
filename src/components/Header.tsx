import React from 'react';
import {
  Wrench,
  Search,
  Bot,
  Scale,
  ShoppingBag,
  Car,
  ChevronRight,
  MapPin,
  MessageSquareCode,
  PhoneCall
} from 'lucide-react';
import { Vehicle } from '../types';

interface HeaderProps {
  activeVehicle: Vehicle | null;
  onOpenGarage: () => void;
  onOpenAIDiagnostic: () => void;
  onOpenCompare: () => void;
  onOpenCart: () => void;
  compareCount: number;
  cartCount: number;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  currency: string;
  setCurrency: (c: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeVehicle,
  onOpenGarage,
  onOpenAIDiagnostic,
  onOpenCompare,
  onOpenCart,
  compareCount,
  cartCount,
  searchQuery,
  setSearchQuery,
  currency,
  setCurrency,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs transition-all">
      {/* Top Bar Local Notice */}
      <div className="bg-[#0b1329] text-slate-300 text-xs py-1.5 px-4 tracking-wide border-b border-slate-800">
        <div className="max-w-7xl mx-auto w-full flex justify-between items-center px-2">
          <div className="flex items-center space-x-3 text-[11px]">
            <span className="flex items-center text-emerald-400 font-mono-code font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block mr-1.5 animate-pulse"></span>
              LOCAL ABIERTO EN CAUQUENES
            </span>
            <span className="hidden md:inline text-slate-600">|</span>
            <span className="hidden md:inline text-slate-300 font-geist flex items-center gap-1">
              <MapPin className="w-3 h-3 text-red-400" />
              Antonio Varas, Cauquenes • Despacho Rápido en la Región del Maule
            </span>
          </div>
          <div className="flex items-center space-x-4 font-geist text-[11px]">
            <div className="flex items-center space-x-1">
              <span className="text-slate-400">Moneda:</span>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                aria-label="Seleccionar moneda"
                className="bg-slate-800 text-slate-200 text-[11px] rounded px-1.5 py-0.5 border border-slate-700 cursor-pointer focus:outline-none"
              >
                <option value="CLP">CLP ($ Chile)</option>
                <option value="USD">USD ($ USD)</option>
              </select>
            </div>
            <a
              href="https://wa.me/56900000000?text=Hola%20CauqueRepuestos,%20necesito%20cotizar%20un%20repuesto"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 hover:text-emerald-300 flex items-center font-bold transition"
            >
              <MessageSquareCode className="w-3.5 h-3.5 mr-1" />
              WhatsApp Local Directo
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
        {/* Brand Name */}
        <div className="flex items-center space-x-3 cursor-pointer group shrink-0">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-700 to-blue-900 flex items-center justify-center text-white shadow-md border border-blue-600 group-hover:scale-105 transition-transform">
            <Wrench className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="font-geist font-extrabold tracking-tight text-lg sm:text-xl text-slate-900 leading-tight flex items-center gap-1">
              CAUQUE<span className="text-[#2563EB]">REPUESTOS</span>
            </div>
            <div className="text-[10px] font-mono-code uppercase tracking-wider text-slate-500 font-semibold flex items-center gap-1">
              <span>AUTOMOTRIZ</span>
              <span>•</span>
              <span className="text-blue-600 font-bold">CAUQUENES</span>
            </div>
          </div>
        </div>

        {/* Active Garage Vehicle Pill */}
        <div className="hidden lg:flex items-center">
          <button
            onClick={onOpenGarage}
            className={`flex items-center space-x-2 text-xs font-geist font-medium px-3.5 py-2 rounded-xl border transition-all ${
              activeVehicle
                ? 'bg-slate-900 text-white border-slate-800 shadow-xs'
                : 'bg-slate-100 hover:bg-slate-200/80 text-slate-700 border-slate-300/80'
            }`}
          >
            <Car className={`w-4 h-4 ${activeVehicle ? 'text-[#2563EB]' : 'text-slate-500'}`} />
            {activeVehicle ? (
              <div className="text-left">
                <div className="text-[10px] uppercase text-slate-400 font-mono-code font-bold">Auto Seleccionado</div>
                <div className="text-xs font-semibold truncate max-w-[190px]">
                  {activeVehicle.make} {activeVehicle.model} ({activeVehicle.year})
                </div>
              </div>
            ) : (
              <span>Filtrar por tu Vehículo</span>
            )}
            <ChevronRight className="w-3.5 h-3.5 ml-1 text-slate-400" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-md relative hidden md:block">
          <div className="relative flex items-center">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar Toyota, Nissan, Chevrolet, N° OEM o repuesto..."
              className="w-full pl-9 pr-4 py-2 bg-slate-100 hover:bg-slate-100 focus:bg-white text-xs font-geist border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 text-xs text-slate-400 hover:text-slate-600"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Header Action Controls */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* AI Diagnostic Button */}
          <button
            onClick={onOpenAIDiagnostic}
            className="flex items-center space-x-1.5 px-3 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-geist font-medium rounded-xl shadow-xs transition-all border border-slate-700"
            title="Asistente de Repuestos e Inteligencia Artificial"
          >
            <Bot className="w-4 h-4 text-sky-400 animate-pulse" />
            <span className="hidden sm:inline">Buscador IA</span>
          </button>

          {/* Part Comparison Button */}
          <button
            onClick={onOpenCompare}
            className="relative p-2 sm:px-3 sm:py-2 bg-white hover:bg-slate-50 text-slate-700 text-xs font-geist font-medium border border-slate-200 rounded-xl transition-colors flex items-center space-x-1.5"
            title="Comparador de Repuestos"
          >
            <Scale className="w-4 h-4 text-slate-600" />
            <span className="hidden md:inline">Comparar</span>
            {compareCount > 0 && (
              <span className="bg-[#2563EB] text-white text-[10px] font-bold font-mono-code px-1.5 py-0.2 rounded-full">
                {compareCount}
              </span>
            )}
          </button>

          {/* WhatsApp Quote Inquiry Button */}
          <button
            onClick={onOpenCart}
            className="relative px-3.5 py-2 bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-geist font-bold rounded-xl shadow-md transition-colors flex items-center space-x-2"
          >
            <ShoppingBag className="w-4 h-4 text-white" />
            <span className="hidden sm:inline">Cotizar Repuestos</span>
            <span className="bg-white text-[#2563EB] text-[11px] font-bold font-mono-code px-1.5 py-0.5 rounded-md">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Search Row */}
      <div className="md:hidden px-4 pb-3 pt-1 flex flex-col gap-2">
        <div className="relative flex items-center">
          <Search className="w-4 h-4 text-slate-400 absolute left-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar por marca o pieza en Cauquenes..."
            className="w-full pl-9 pr-3 py-1.5 bg-slate-100 text-xs font-geist border border-slate-200 rounded-lg"
          />
        </div>
        <button
          onClick={onOpenGarage}
          className="w-full flex items-center justify-between text-xs font-geist px-3 py-1.5 bg-slate-900 text-slate-100 rounded-lg"
        >
          <div className="flex items-center space-x-2">
            <Car className="w-3.5 h-3.5 text-[#2563EB]" />
            <span className="font-medium truncate">
              {activeVehicle
                ? `${activeVehicle.make} ${activeVehicle.model} (${activeVehicle.year})`
                : 'Seleccionar Vehículo para Filtrar'}
            </span>
          </div>
          <span className="text-[10px] text-slate-400 font-mono-code uppercase">Garaje ›</span>
        </button>
      </div>
    </header>
  );
};
