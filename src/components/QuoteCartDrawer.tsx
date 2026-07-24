import React, { useState } from 'react';
import {
  X,
  ShoppingBag,
  Trash2,
  MessageSquareCode,
  ShieldCheck,
  Plus,
  Minus,
  Car
} from 'lucide-react';
import { CartItem, Vehicle } from '../types';
import { getCategoryFallbackImage, getPartSvgFallback } from '../utils/imageUtils';

interface QuoteCartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (partId: string, qty: number) => void;
  onRemoveItem: (partId: string) => void;
  onClearCart: () => void;
  activeVehicle: Vehicle | null;
  currency: string;
}

export const QuoteCartDrawer: React.FC<QuoteCartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  activeVehicle,
  currency,
}) => {
  const [customerNote, setCustomerNote] = useState('');

  if (!isOpen) return null;

  const totalCLP = cartItems.reduce(
    (acc, item) => acc + (item.part.priceCLP || Math.round(item.part.priceUSD * 930)) * item.quantity,
    0
  );
  const totalUSD = cartItems.reduce((acc, item) => acc + item.part.priceUSD * item.quantity, 0);

  const getFormattedPrice = (itemCLP: number, itemUSD: number) => {
    if (currency === 'USD') return `$${itemUSD.toLocaleString('en-US')} USD`;
    return `$${itemCLP.toLocaleString('es-CL')} CLP`;
  };

  const buildWhatsAppMessage = () => {
    let msg = `*COTIZACIÓN DE REPUESTOS - CAUQUEREPUESTOS AUTOMOTRIZ*\n`;
    msg += `📍 *Local:* Antonio Varas, Cauquenes\n\n`;

    if (activeVehicle) {
      msg += `🚗 *Vehículo:* ${activeVehicle.make} ${activeVehicle.model} (${activeVehicle.year})\n`;
      msg += `🔑 *Chasis/VIN:* ${activeVehicle.vin || activeVehicle.chassisCode}\n`;
      msg += `⚙️ *Motor:* ${activeVehicle.engine}\n\n`;
    } else {
      msg += `🚗 *Vehículo:* Por confirmar en WhatsApp\n\n`;
    }

    msg += `*Repuestos Seleccionados:*\n`;
    cartItems.forEach((item, idx) => {
      const clp = (item.part.priceCLP || Math.round(item.part.priceUSD * 930)) * item.quantity;
      msg += `${idx + 1}. *${item.part.name}*\n`;
      msg += `   • Marca: ${item.part.brand} | OEM: ${item.part.oemNumber}\n`;
      msg += `   • Cantidad: ${item.quantity} ud | Subtotal: $${clp.toLocaleString('es-CL')} CLP\n`;
    });

    msg += `\n*Total Estimado:* $${totalCLP.toLocaleString('es-CL')} CLP\n`;

    if (customerNote) {
      msg += `\n*Nota del Cliente:* ${customerNote.trim()}\n`;
    }

    msg += `\nSolicito confirmación de disponibilidad en Antonio Varas o despacho local. Gracias.`;

    return encodeURIComponent(msg);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200 font-inter">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between border-l border-slate-200">
          {/* Header */}
          <div className="bg-[#0b1329] text-white p-5 flex items-center justify-between border-b border-slate-800 shrink-0">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-[#2563EB] text-white rounded-xl">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-geist font-bold text-base text-white">
                  Cotizador CauqueRepuestos
                </h3>
                <p className="text-xs text-slate-400">
                  {cartItems.length} {cartItems.length === 1 ? 'repuesto seleccionado' : 'repuestos seleccionados'}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-slate-300 hover:text-white rounded-full bg-slate-800/80 hover:bg-rose-600 transition cursor-pointer border border-slate-700/80 flex items-center justify-center shrink-0"
              aria-label="Cerrar cotizador"
              title="Cerrar"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Active Vehicle Bar */}
          {activeVehicle && (
            <div className="p-3 bg-slate-100 border-b border-slate-200 flex items-center justify-between text-xs">
              <div className="flex items-center space-x-2">
                <Car className="w-4 h-4 text-[#2563EB]" />
                <span className="font-geist font-semibold text-slate-800">
                  {activeVehicle.make} {activeVehicle.model} ({activeVehicle.year})
                </span>
              </div>
              <span className="text-[10px] font-mono-code text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-bold">
                VIN Asignado
              </span>
            </div>
          )}

          {/* Cart Items List */}
          <div className="p-5 overflow-y-auto flex-1 space-y-4">
            {cartItems.length === 0 ? (
              <div className="text-center py-16 space-y-3">
                <ShoppingBag className="w-12 h-12 text-slate-300 mx-auto" />
                <p className="font-geist font-bold text-slate-700 text-sm">
                  Tu lista de cotización está vacía
                </p>
                <p className="text-xs text-slate-500">
                  Agrega repuestos del catálogo para enviar tu consulta directa por WhatsApp a nuestro local en Antonio Varas, Cauquenes.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {cartItems.map(({ part, quantity }) => {
                  const itemCLP = (part.priceCLP || Math.round(part.priceUSD * 930)) * quantity;
                  const itemUSD = part.priceUSD * quantity;

                  return (
                    <div
                      key={part.id}
                      className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl flex items-center space-x-3"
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
                        className="w-16 h-16 object-contain bg-white rounded-xl p-1 border border-slate-200 shrink-0"
                      />

                      <div className="flex-1 min-w-0">
                        <div className="text-[10px] font-mono-code text-slate-500 font-bold uppercase">
                          {part.brand} | OEM: {part.oemNumber}
                        </div>
                        <h4 className="font-geist font-bold text-xs text-slate-900 truncate">
                          {part.name}
                        </h4>
                        <div className="text-xs font-geist font-extrabold text-[#2563EB] mt-0.5">
                          {getFormattedPrice(itemCLP, itemUSD)}
                        </div>

                        {/* Quantity Selector */}
                        <div className="flex items-center space-x-2 mt-2">
                          <div className="flex items-center border border-slate-300 rounded-lg bg-white">
                            <button
                              onClick={() => onUpdateQuantity(part.id, quantity - 1)}
                              className="p-1 hover:bg-slate-100 text-slate-600 rounded-l-lg cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2.5 text-xs font-mono-code font-bold text-slate-800">
                              {quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQuantity(part.id, quantity + 1)}
                              className="p-1 hover:bg-slate-100 text-slate-600 rounded-r-lg cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <button
                            onClick={() => onRemoveItem(part.id)}
                            className="text-[11px] text-rose-600 hover:underline p-1 cursor-pointer"
                            title="Eliminar"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}

                {/* Customer Notes */}
                <div className="pt-2">
                  <label className="text-xs font-geist font-semibold text-slate-700 uppercase tracking-wider block mb-1">
                    Nota o Consulta Específica
                  </label>
                  <textarea
                    rows={2}
                    value={customerNote}
                    onChange={(e) => setCustomerNote(e.target.value)}
                    placeholder="Ej. Requiero también cotizar empaquetadura o despacho a domicilio en Cauquenes..."
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Footer CTA */}
          {cartItems.length > 0 && (
            <div className="p-5 bg-slate-50 border-t border-slate-200 space-y-3 shrink-0">
              <div className="flex justify-between items-baseline font-geist">
                <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                  Total Estimado
                </span>
                <span className="text-xl font-extrabold text-slate-900">
                  {getFormattedPrice(totalCLP, totalUSD)}
                </span>
              </div>

              <a
                href={`https://wa.me/56900000000?text=${buildWhatsAppMessage()}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-geist font-bold text-xs rounded-xl shadow-md transition flex items-center justify-center space-x-2"
              >
                <MessageSquareCode className="w-4 h-4 text-white" />
                <span>Enviar Cotización a Cauquenes por WhatsApp</span>
              </a>

              <div className="flex justify-between items-center text-[10px] text-slate-500 font-mono-code pt-1">
                <button onClick={onClearCart} className="text-rose-600 hover:underline cursor-pointer">
                  Vaciar lista
                </button>
                <span className="flex items-center text-emerald-700 font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5 mr-1" />
                  Local Antonio Varas
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
