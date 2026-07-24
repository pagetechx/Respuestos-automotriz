import React from 'react';
import { X, Scale, Trash2, Plus, ShieldCheck, Check } from 'lucide-react';
import { Part } from '../types';
import { getCategoryFallbackImage, getPartSvgFallback } from '../utils/imageUtils';

interface CompareDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  comparedParts: Part[];
  onRemovePart: (id: string) => void;
  onAddToCart: (p: Part) => void;
  currency: string;
}

export const CompareDrawer: React.FC<CompareDrawerProps> = ({
  isOpen,
  onClose,
  comparedParts,
  onRemovePart,
  onAddToCart,
  currency,
}) => {
  if (!isOpen) return null;

  const getFormattedPrice = (priceUSD: number) => {
    if (currency === 'MXN') return `$${Math.round(priceUSD * 18.2).toLocaleString('es-MX')} MXN`;
    if (currency === 'EUR') return `€${Math.round(priceUSD * 0.92).toLocaleString('de-DE')} EUR`;
    return `$${priceUSD.toLocaleString('en-US')} USD`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-md p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-5xl w-full my-auto overflow-hidden flex flex-col max-h-[90vh]">
        {/* Top Header */}
        <div className="bg-[#0F172A] text-white p-5 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-[#2563EB]/20 border border-[#2563EB]/40 rounded-lg text-[#2563EB]">
              <Scale className="w-5 h-5 text-sky-400" />
            </div>
            <div>
              <h3 className="font-geist font-bold text-lg text-white">
                Comparador Técnico de Piezas
              </h3>
              <p className="text-xs text-slate-400">
                Comparación lado a lado de especificaciones, tolerancias térmicas y peso.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Matrix */}
        <div className="p-6 overflow-x-auto overflow-y-auto">
          {comparedParts.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <Scale className="w-12 h-12 text-slate-300 mx-auto" />
              <p className="font-geist font-bold text-slate-700 text-sm">
                No has agregado piezas para comparar.
              </p>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Haz clic en el botón "Comparar" en cualquier producto del catálogo para contrastar especificaciones.
              </p>
            </div>
          ) : (
            <div className="min-w-[600px]">
              <table className="w-full text-xs font-inter border-collapse">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="p-3 text-left w-48 text-slate-500 font-mono-code uppercase">Parámetro</th>
                    {comparedParts.map((part) => (
                      <th key={part.id} className="p-3 text-center w-64 bg-slate-50 border-x border-slate-200 rounded-t-xl">
                        <div className="flex flex-col items-center space-y-2">
                          <img
                            src={part.image}
                            alt={part.name}
                            referrerPolicy="no-referrer"
                            onError={(e) => {
                              const target = e.currentTarget as HTMLImageElement;
                              if (!target.dataset.failed) {
                                target.dataset.failed = 'true';
                                target.src = getCategoryFallbackImage(part.category);
                              } else {
                                target.src = getPartSvgFallback(part.name, part.brand);
                              }
                            }}
                            className="w-20 h-20 object-contain drop-shadow"
                          />
                          <span className="font-mono-code font-bold text-[10px] bg-slate-900 text-white px-2 py-0.5 rounded">
                            {part.brand}
                          </span>
                          <h4 className="font-geist font-bold text-slate-900 text-xs leading-tight line-clamp-2">
                            {part.name}
                          </h4>
                          <button
                            onClick={() => onRemovePart(part.id)}
                            className="text-[11px] text-rose-600 hover:underline flex items-center gap-1"
                          >
                            <Trash2 className="w-3 h-3" />
                            <span>Quitar</span>
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <td className="p-3 font-semibold text-slate-700">Precio Ref.</td>
                    {comparedParts.map((p) => (
                      <td key={p.id} className="p-3 text-center font-geist font-bold text-slate-900 bg-slate-50/50">
                        {getFormattedPrice(p.priceUSD)}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-700">N° OEM / SKU</td>
                    {comparedParts.map((p) => (
                      <td key={p.id} className="p-3 text-center font-mono-code text-slate-700 bg-slate-50/50">
                        {p.oemNumber}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-700">Material Alloy</td>
                    {comparedParts.map((p) => (
                      <td key={p.id} className="p-3 text-center font-semibold text-slate-900 bg-slate-50/50">
                        {p.material}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-700">Peso Neto (kg)</td>
                    {comparedParts.map((p) => (
                      <td key={p.id} className="p-3 text-center font-mono-code text-slate-900 bg-slate-50/50">
                        {p.weightKg} kg
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-700">Tolerancia Térmica</td>
                    {comparedParts.map((p) => (
                      <td key={p.id} className="p-3 text-center font-mono-code text-slate-900 bg-slate-50/50">
                        {p.thermalRating || 'Estándar OEM'}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-700">Tiempo Montaje</td>
                    {comparedParts.map((p) => (
                      <td key={p.id} className="p-3 text-center font-mono-code text-slate-900 bg-slate-50/50">
                        {p.installationHours} Horas ({p.difficultyRating})
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-700">Garantía</td>
                    {comparedParts.map((p) => (
                      <td key={p.id} className="p-3 text-center font-semibold text-slate-900 bg-slate-50/50">
                        {p.warrantyMonths} Meses
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-700">Acción Cotizar</td>
                    {comparedParts.map((p) => (
                      <td key={p.id} className="p-3 text-center bg-slate-50/50">
                        <button
                          onClick={() => onAddToCart(p)}
                          className="w-full py-2 bg-[#E11D48] hover:bg-[#be123c] text-white text-xs font-geist font-semibold rounded-lg transition"
                        >
                          + Añadir
                        </button>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-between items-center text-xs">
          <span className="text-slate-500 font-geist">
            {comparedParts.length} de 3 piezas agregadas
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-900 text-white font-semibold rounded-lg hover:bg-slate-800 transition"
          >
            Cerrar Comparador
          </button>
        </div>
      </div>
    </div>
  );
};
