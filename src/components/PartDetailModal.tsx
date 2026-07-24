import React, { useState } from 'react';
import {
  X,
  ShieldCheck,
  Wrench,
  Gauge,
  Clock,
  CheckCircle2,
  FileText,
  MessageSquareCode,
  Scale,
  Plus,
  Share2,
  Download
} from 'lucide-react';
import { Part, Vehicle } from '../types';
import { getCategoryFallbackImage, getPartSvgFallback } from '../utils/imageUtils';

interface PartDetailModalProps {
  part: Part | null;
  onClose: () => void;
  activeVehicle: Vehicle | null;
  onAddToCart: (p: Part) => void;
  isInCart: boolean;
  onToggleCompare: (p: Part) => void;
  isCompared: boolean;
  currency: string;
}

export const PartDetailModal: React.FC<PartDetailModalProps> = ({
  part,
  onClose,
  activeVehicle,
  onAddToCart,
  isInCart,
  onToggleCompare,
  isCompared,
  currency,
}) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  if (!part) return null;

  const currentImg = selectedImage || part.image;

  const getFormattedPrice = (priceUSD: number) => {
    if (currency === 'MXN') return `$${Math.round(priceUSD * 18.2).toLocaleString('es-MX')} MXN`;
    if (currency === 'EUR') return `€${Math.round(priceUSD * 0.92).toLocaleString('de-DE')} EUR`;
    return `$${priceUSD.toLocaleString('en-US')} USD`;
  };

  const whatsappMessage = encodeURIComponent(
    `Hola, solicito información técnica y disponibilidad para la pieza:\n\n*${part.name}*\n• SKU: ${part.sku}\n• N° OEM: ${part.oemNumber}\n• Marca: ${part.brand}\n• Vehículo: ${activeVehicle ? `${activeVehicle.year} ${activeVehicle.make} ${activeVehicle.model}` : 'General'}\n\nQuedo a la espera de su respuesta.`
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 backdrop-blur-md p-3 sm:p-6 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-4xl w-full my-auto overflow-hidden flex flex-col max-h-[92vh]">
        {/* Modal Top Header */}
        <div className="bg-[#0F172A] text-white p-4 sm:p-5 flex items-center justify-between border-b border-slate-800 shrink-0">
          <div className="flex items-center space-x-3">
            <span className="font-mono-code font-bold text-xs bg-[#2563EB] px-2.5 py-1 rounded text-white uppercase tracking-wider">
              {part.brand} OEM SPEC
            </span>
            <div className="text-xs font-mono-code text-slate-400">
              SKU: <strong className="text-slate-200">{part.sku}</strong> | OEM: <strong className="text-slate-200">{part.oemNumber}</strong>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-5 sm:p-8 overflow-y-auto space-y-8">
          {/* Main Grid: Image & Core Details */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Image Gallery Column */}
            <div className="md:col-span-6 space-y-4">
              <div className="bg-slate-50 rounded-xl border border-slate-200 p-6 flex items-center justify-center min-h-[280px]">
                <img
                  src={currentImg}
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
                  className="max-h-64 object-contain filter drop-shadow-lg"
                />
              </div>

              {part.galleryImages && part.galleryImages.length > 1 && (
                <div className="flex space-x-2 overflow-x-auto pb-1">
                  {part.galleryImages.map((imgUrl, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(imgUrl)}
                      className={`w-16 h-16 rounded-lg border p-1 bg-white flex items-center justify-center transition ${
                        currentImg === imgUrl ? 'border-[#2563EB] ring-2 ring-blue-500/20' : 'border-slate-200 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={imgUrl}
                        alt=""
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          const target = e.currentTarget as HTMLImageElement;
                          target.src = getCategoryFallbackImage(part.category);
                        }}
                        className="max-h-full max-w-full object-contain"
                      />
                    </button>
                  ))}
                </div>
              )}

              {/* Fitment Status Box */}
              <div className="p-4 bg-slate-900 text-white rounded-xl space-y-2 border border-slate-800">
                <div className="flex items-center justify-between text-xs font-mono-code text-slate-400">
                  <span className="flex items-center text-emerald-400 font-bold">
                    <ShieldCheck className="w-4 h-4 mr-1" />
                    CERTIFICACIÓN DE FITMENT COMPATIBLE
                  </span>
                  <span>Garantía OEM</span>
                </div>
                <p className="text-xs text-slate-300">
                  Pieza homologada bajo tolerancias de fábrica ISO/TS 16949. Diseñada para ensamble directo Plug-and-Play sin modificaciones de chasis.
                </p>
              </div>
            </div>

            {/* Title & Technical Attributes Column */}
            <div className="md:col-span-6 space-y-5">
              <div>
                <h2 className="font-geist font-extrabold text-2xl text-slate-900 leading-tight">
                  {part.name}
                </h2>
                <p className="text-xs font-inter text-slate-600 mt-2 leading-relaxed">
                  {part.description}
                </p>
              </div>

              {/* Price & Primary CTA */}
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="text-[10px] font-mono-code uppercase text-slate-500 font-bold">
                      Precio de Lista Ref.
                    </span>
                    <div className="font-geist font-extrabold text-2xl text-slate-900">
                      {getFormattedPrice(part.priceUSD)}
                    </div>
                  </div>
                  <span className="text-xs font-mono-code text-emerald-700 bg-emerald-100/80 px-2.5 py-1 rounded-full font-bold">
                    {part.inStock ? 'Stock Inmediato' : 'Bajo Pedido'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  <button
                    onClick={() => onAddToCart(part)}
                    className={`py-2.5 px-4 text-xs font-geist font-semibold rounded-lg transition flex items-center justify-center space-x-2 ${
                      isInCart
                        ? 'bg-emerald-600 text-white'
                        : 'bg-[#E11D48] hover:bg-[#be123c] text-white shadow-md'
                    }`}
                  >
                    <Plus className="w-4 h-4" />
                    <span>{isInCart ? 'En Cotización' : '+ Agregar a Cotización'}</span>
                  </button>

                  <a
                    href={`https://wa.me/525500000000?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-geist font-semibold rounded-lg transition flex items-center justify-center space-x-2"
                  >
                    <MessageSquareCode className="w-4 h-4" />
                    <span>Consultar por WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Spec Highlights Grid */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                  <div className="text-[10px] text-slate-500 font-mono-code uppercase">Material de Fabricación</div>
                  <div className="font-bold text-slate-900 mt-0.5">{part.material}</div>
                </div>

                <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                  <div className="text-[10px] text-slate-500 font-mono-code uppercase">Peso Neto del Componente</div>
                  <div className="font-bold text-slate-900 mt-0.5">{part.weightKg} kg</div>
                </div>

                <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                  <div className="text-[10px] text-slate-500 font-mono-code uppercase">Límite Térmico</div>
                  <div className="font-bold text-slate-900 mt-0.5">{part.thermalRating || 'N/A'}</div>
                </div>

                <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                  <div className="text-[10px] text-slate-500 font-mono-code uppercase">Garantía del Fabricante</div>
                  <div className="font-bold text-slate-900 mt-0.5">{part.warrantyMonths} Meses</div>
                </div>
              </div>
            </div>
          </div>

          {/* Full Technical Datasheet Table */}
          <div className="space-y-4 pt-4 border-t border-slate-200">
            <h3 className="font-geist font-bold text-base text-slate-900 flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#2563EB]" />
              Ficha Técnica & Tolerancias de Montaje
            </h3>

            <div className="border border-slate-200 rounded-xl overflow-hidden">
              <table className="w-full text-xs font-inter">
                <thead className="bg-slate-100 font-geist text-slate-700 font-semibold border-b border-slate-200">
                  <tr>
                    <th className="py-2.5 px-4 text-left">Parámetro Técnico</th>
                    <th className="py-2.5 px-4 text-left">Especificación OEM</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {part.specs.map((spec, idx) => (
                    <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/60'}>
                      <td className="py-2.5 px-4 text-slate-600 font-medium">{spec.label}</td>
                      <td className="py-2.5 px-4 text-slate-900 font-mono-code font-semibold">
                        {spec.value}
                      </td>
                    </tr>
                  ))}
                  {part.torqueSpec && (
                    <tr className="bg-amber-50/50">
                      <td className="py-2.5 px-4 text-amber-900 font-bold">Torque de Apriete Recomendado</td>
                      <td className="py-2.5 px-4 text-amber-900 font-mono-code font-bold">
                        {part.torqueSpec}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Cross References & Fitment List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
              <h4 className="font-geist font-bold text-xs uppercase tracking-wider text-slate-700">
                Códigos de Referencia Cruzada
              </h4>
              <div className="flex flex-wrap gap-1.5 font-mono-code text-[11px]">
                {part.crossReferences.map((ref, idx) => (
                  <span key={idx} className="bg-white border border-slate-300 px-2 py-1 rounded text-slate-800">
                    {ref}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
              <h4 className="font-geist font-bold text-xs uppercase tracking-wider text-slate-700">
                Guía de Instalación
              </h4>
              <div className="text-xs text-slate-600 space-y-1 font-inter">
                <div>Dificultad: <strong className="text-slate-900">{part.difficultyRating}</strong></div>
                <div>Tiempo Estimado en Taller: <strong className="text-slate-900">{part.installationHours} horas</strong></div>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-100 border-t border-slate-200 flex justify-between items-center text-xs font-geist">
          <button
            onClick={() => onToggleCompare(part)}
            className={`px-3 py-2 rounded-lg border font-semibold flex items-center space-x-1.5 ${
              isCompared ? 'bg-blue-100 text-[#2563EB] border-blue-300' : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
            }`}
          >
            <Scale className="w-4 h-4" />
            <span>{isCompared ? 'En Comparación' : 'Añadir a Comparador'}</span>
          </button>

          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-lg transition"
          >
            Cerrar Ficha
          </button>
        </div>
      </div>
    </div>
  );
};
