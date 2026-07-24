import React from 'react';
import { MapPin, Phone, MessageSquareCode, Clock, Navigation, ShieldCheck, ExternalLink } from 'lucide-react';

export const LocationMapSection: React.FC = () => {
  const mapAddress = 'Antonio Varas, Cauquenes, Maule, Chile';
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    mapAddress
  )}`;

  return (
    <section id="location-section" className="bg-white py-14 border-b border-slate-200 font-inter">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center space-x-2 bg-rose-50 text-rose-700 px-3 py-1 rounded-full text-xs font-mono-code font-bold">
            <MapPin className="w-3.5 h-3.5 text-rose-600" />
            <span>LOCAL Y ATENCIÓN EN CAUQUENES</span>
          </div>
          <h2 className="font-geist font-extrabold text-2xl sm:text-3xl text-slate-900 tracking-tight">
            Visítanos en Antonio Varas, Cauquenes
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Atención presencial, retiro de compras y verificación directa de repuestos automotrices.
          </p>
        </div>

        {/* Location Grid: Info Cards + Map Frame */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Contact & Hours Details */}
          <div className="lg:col-span-5 bg-slate-900 text-white p-6 sm:p-8 rounded-3xl space-y-6 flex flex-col justify-between shadow-xl">
            <div className="space-y-6">
              <div className="border-b border-slate-800 pb-4">
                <span className="text-[10px] font-mono-code text-blue-400 font-bold uppercase tracking-wider block mb-1">
                  Dirección del Local
                </span>
                <h3 className="font-geist font-extrabold text-xl text-white flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-rose-500 shrink-0" />
                  Antonio Varas, Cauquenes
                </h3>
                <p className="text-xs text-slate-300 mt-1">
                  Región del Maule, Chile. Ubicación céntrica con estacionamiento para clientes.
                </p>
              </div>

              {/* Hours */}
              <div className="space-y-2">
                <span className="text-[10px] font-mono-code text-slate-400 font-bold uppercase tracking-wider block">
                  Horarios de Atención Local
                </span>
                <div className="space-y-1.5 text-xs text-slate-200">
                  <div className="flex items-center justify-between bg-slate-800/80 p-2.5 rounded-xl border border-slate-700/80">
                    <span className="flex items-center gap-2 font-semibold">
                      <Clock className="w-4 h-4 text-emerald-400" />
                      Lunes a Viernes:
                    </span>
                    <span className="font-mono-code text-slate-300">08:30 a 19:00 hrs</span>
                  </div>
                  <div className="flex items-center justify-between bg-slate-800/80 p-2.5 rounded-xl border border-slate-700/80">
                    <span className="flex items-center gap-2 font-semibold">
                      <Clock className="w-4 h-4 text-amber-400" />
                      Sábados:
                    </span>
                    <span className="font-mono-code text-slate-300">09:00 a 14:00 hrs</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-400 text-[11px] px-1 pt-1">
                    <span>Domingos y Festivos:</span>
                    <span className="text-rose-400 font-semibold">Cerrado (Atención WhatsApp)</span>
                  </div>
                </div>
              </div>

              {/* Contact Channels */}
              <div className="space-y-2 pt-2 border-t border-slate-800">
                <span className="text-[10px] font-mono-code text-slate-400 font-bold uppercase tracking-wider block">
                  Canales Directos
                </span>
                <div className="grid grid-cols-1 gap-2">
                  <a
                    href="https://wa.me/56900000000?text=Hola%20CauqueRepuestos,%20quiero%20consultar%20por%20un%20repuesto"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold font-geist transition flex items-center justify-center space-x-2"
                  >
                    <MessageSquareCode className="w-4 h-4" />
                    <span>WhatsApp Directo Cauquenes</span>
                  </a>

                  <a
                    href="tel:+56732510000"
                    className="p-3 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-bold font-geist transition flex items-center justify-center space-x-2 border border-slate-700"
                  >
                    <Phone className="w-4 h-4 text-blue-400" />
                    <span>Teléfono Fijo: +56 (73) 251 0000</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Google Maps Route CTA */}
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 bg-[#2563EB] hover:bg-blue-600 text-white text-xs font-bold font-geist rounded-xl transition flex items-center justify-center space-x-2 shadow-md mt-4"
            >
              <Navigation className="w-4 h-4" />
              <span>Cómo Llegar con Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Right Column: Google Maps Frame Container */}
          <div className="lg:col-span-7 bg-slate-100 border border-slate-200 rounded-3xl overflow-hidden shadow-inner flex flex-col min-h-[360px] relative">
            <iframe
              title="Google Map Cauquenes Antonio Varas"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '380px' }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              src="https://maps.google.com/maps?q=Antonio+Varas,+Cauquenes,+Regi%C3%B3n+del+Maule,+Chile&t=&z=16&ie=UTF8&iwloc=&output=embed"
            />
            <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md px-3 py-2 rounded-xl shadow-md border border-slate-200 text-xs font-geist font-bold text-slate-900 flex items-center space-x-2">
              <MapPin className="w-4 h-4 text-rose-600" />
              <span>CauqueRepuestos Automotriz • Antonio Varas</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
