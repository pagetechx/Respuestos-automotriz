import React from 'react';
import { FEATURED_BRANDS } from '../data/partsData';
import { ShieldCheck, ChevronRight, Car } from 'lucide-react';

interface BrandGridProps {
  onSelectBrand: (brandName: string) => void;
  selectedBrand: string;
}

export const BrandGrid: React.FC<BrandGridProps> = ({ onSelectBrand, selectedBrand }) => {
  return (
    <section className="bg-white py-12 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center space-x-2 bg-blue-50 text-[#2563EB] px-3 py-1 rounded-full text-xs font-mono-code font-bold">
            <Car className="w-3.5 h-3.5" />
            <span>MARCAS CONOCIDAS Y HOMOLOGADAS</span>
          </div>
          <h2 className="font-geist font-extrabold text-2xl sm:text-3xl text-slate-900 tracking-tight">
            Repuestos para las Marcas más Usadas en Cauquenes
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 font-inter leading-relaxed">
            Selecciona la marca de tu auto o camioneta para filtrar repuestos originales y alternativos con stock inmediato en Antonio Varas.
          </p>
        </div>

        {/* Brands Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
          {FEATURED_BRANDS.map((b) => {
            const isSelected = selectedBrand.toLowerCase() === b.name.toLowerCase();

            return (
              <button
                key={b.name}
                onClick={() => {
                  onSelectBrand(isSelected ? 'all' : b.name);
                  const el = document.getElementById('catalog-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`p-4 rounded-2xl border text-left transition-all duration-200 cursor-pointer flex flex-col justify-between h-32 ${
                  isSelected
                    ? 'bg-[#0F172A] text-white border-blue-600 shadow-md ring-2 ring-blue-500'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-900 border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-geist font-extrabold text-base tracking-tight ${
                      isSelected ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    {b.name}
                  </span>
                  <ChevronRight
                    className={`w-4 h-4 ${isSelected ? 'text-blue-400' : 'text-slate-400'}`}
                  />
                </div>

                <div>
                  <div
                    className={`text-[10px] font-mono-code ${
                      isSelected ? 'text-blue-300' : 'text-slate-500'
                    }`}
                  >
                    Modelos Frecuentes:
                  </div>
                  <div
                    className={`text-[11px] font-semibold truncate ${
                      isSelected ? 'text-slate-200' : 'text-slate-700'
                    }`}
                  >
                    {b.popular}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
