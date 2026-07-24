import React from 'react';
import {
  CheckCircle2,
  FileText,
  Scale,
  Plus,
  ShieldCheck,
  Zap,
  Info
} from 'lucide-react';
import { Part, Vehicle } from '../types';
import { getCategoryFallbackImage, getPartSvgFallback } from '../utils/imageUtils';

interface ProductCardProps {
  part: Part;
  activeVehicle: Vehicle | null;
  onOpenDetail: (p: Part) => void;
  onToggleCompare: (p: Part) => void;
  isCompared: boolean;
  onAddToCart: (p: Part) => void;
  isInCart: boolean;
  currency: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  part,
  activeVehicle,
  onOpenDetail,
  onToggleCompare,
  isCompared,
  onAddToCart,
  isInCart,
  currency,
}) => {
  // Format price in CLP or USD
  const getFormattedPrice = () => {
    if (currency === 'USD') {
      return `$${part.priceUSD.toLocaleString('en-US')} USD`;
    }
    const clp = part.priceCLP || Math.round(part.priceUSD * 930);
    return `$${clp.toLocaleString('es-CL')} CLP`;
  };

  // Check vehicle fitment
  const isCompatible = React.useMemo(() => {
    if (!activeVehicle) return true;
    const { makes, models, chassisCodes } = part.compatibility;
    const makeMatch = makes.includes('Todos') || makes.includes(activeVehicle.make);
    const modelMatch = models.includes('Todos') || models.some((m) => activeVehicle.model.includes(m));
    const chassisMatch = chassisCodes.some((c) => activeVehicle.chassisCode.includes(c) || c === 'Universal Multimarca');

    return makeMatch && (modelMatch || chassisMatch);
  }, [activeVehicle, part]);

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group hover:-translate-y-1 font-inter">
      {/* Top Card Header */}
      <div className="p-4 pb-2">
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className="flex items-center space-x-1.5">
            <span className="text-[11px] font-mono-code font-bold uppercase tracking-wider bg-slate-900 text-slate-100 px-2.5 py-0.5 rounded-lg">
              {part.brand}
            </span>
          </div>

          {/* Fitment Badge */}
          {activeVehicle && (
            <div
              className={`text-[10px] font-mono-code font-bold px-2 py-0.5 rounded-full flex items-center space-x-1 ${
                isCompatible
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : 'bg-amber-50 text-amber-700 border border-amber-200'
              }`}
            >
              {isCompatible ? (
                <>
                  <ShieldCheck className="w-3 h-3 text-emerald-600" />
                  <span>Compatible 100%</span>
                </>
              ) : (
                <>
                  <Info className="w-3 h-3 text-amber-600" />
                  <span>Verificar Chasis</span>
                </>
              )}
            </div>
          )}
        </div>

        {/* OEM Part Number */}
        <div className="text-[11px] font-mono-code text-slate-500 mb-1 flex items-center justify-between">
          <span>OEM: <strong className="text-slate-800 font-bold">{part.oemNumber}</strong></span>
          <span className="text-[10px] text-slate-400">SKU: {part.sku}</span>
        </div>

        {/* Product Title */}
        <h3
          onClick={() => onOpenDetail(part)}
          className="font-geist font-bold text-slate-900 text-sm sm:text-base leading-snug line-clamp-2 hover:text-[#2563EB] cursor-pointer transition-colors"
        >
          {part.name}
        </h3>
      </div>

      {/* Product Image */}
      <div
        onClick={() => onOpenDetail(part)}
        className="relative bg-slate-50 p-4 flex items-center justify-center cursor-pointer overflow-hidden border-y border-slate-100 h-44 group-hover:bg-slate-100/60 transition-colors"
      >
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
          className="max-h-36 max-w-full object-contain filter drop-shadow-md group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />

        {/* Stock Badge Overlay */}
        <div className="absolute bottom-2 left-3">
          {part.inStock ? (
            <span className="text-[10px] font-mono-code text-emerald-700 bg-emerald-50/90 border border-emerald-200 px-2 py-0.5 rounded-md flex items-center gap-1 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Stock Antonio Varas ({part.stockCount} ud)
            </span>
          ) : (
            <span className="text-[10px] font-mono-code text-rose-700 bg-rose-50/90 border border-rose-200 px-2 py-0.5 rounded-md font-semibold">
              Bajo Pedido (24-48 hrs)
            </span>
          )}
        </div>
      </div>

      {/* Specs Key Highlights */}
      <div className="p-4 pt-3 space-y-3 flex-1 flex flex-col justify-between">
        <div className="space-y-1.5">
          {part.specs.slice(0, 2).map((spec, idx) => (
            <div key={idx} className="flex justify-between text-xs text-slate-600 font-inter py-0.5 border-b border-slate-100/80">
              <span className="text-slate-500">{spec.label}:</span>
              <span className="font-mono-code font-semibold text-slate-900">{spec.value}</span>
            </div>
          ))}
        </div>

        {/* Price & Action Footer */}
        <div className="pt-2">
          <div className="flex items-baseline justify-between mb-3">
            <div>
              <div className="text-[10px] uppercase font-mono-code text-slate-400 font-semibold">
                Precio Cauquenes
              </div>
              <div className="font-geist font-extrabold text-lg text-slate-900 tracking-tight">
                {getFormattedPrice()}
              </div>
            </div>

            <button
              onClick={() => onToggleCompare(part)}
              className={`p-1.5 rounded-lg border text-xs font-geist transition-colors flex items-center space-x-1 cursor-pointer ${
                isCompared
                  ? 'bg-blue-50 text-[#2563EB] border-[#2563EB] font-bold'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
              title="Comparar Ficha Técnica"
            >
              <Scale className="w-3.5 h-3.5" />
              <span className="text-[11px]">{isCompared ? 'Comparando' : 'Comparar'}</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => onOpenDetail(part)}
              className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-geist font-semibold rounded-xl transition-colors flex items-center justify-center space-x-1 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-slate-600" />
              <span>Ver Ficha</span>
            </button>

            <button
              onClick={() => onAddToCart(part)}
              className={`w-full py-2 text-xs font-geist font-bold rounded-xl transition-colors flex items-center justify-center space-x-1 cursor-pointer ${
                isInCart
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[#2563EB] hover:bg-blue-700 text-white'
              }`}
            >
              {isInCart ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>En Lista</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5" />
                  <span>+ Cotizar</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
