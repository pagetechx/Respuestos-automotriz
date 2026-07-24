import React from 'react';
import { Star, MessageSquareQuote, CheckCircle2, User, MapPin } from 'lucide-react';
import { LOCAL_REVIEWS } from '../data/partsData';

export const ReviewsSection: React.FC = () => {
  return (
    <section className="bg-slate-50 py-14 border-b border-slate-200 font-inter">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center space-x-2 bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-xs font-mono-code font-bold">
            <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
            <span>OPINIONES Y TESTIMONIOS LOCALES</span>
          </div>
          <h2 className="font-geist font-extrabold text-2xl sm:text-3xl text-slate-900 tracking-tight">
            Lo que Dicen Nuestros Clientes en Cauquenes
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Conductores, agricultores y mecánicos confían en CauqueRepuestos Automotriz en Antonio Varas.
          </p>
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {LOCAL_REVIEWS.map((rev) => (
            <div
              key={rev.id}
              className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs flex flex-col justify-between space-y-4 hover:shadow-md transition"
            >
              <div className="space-y-3">
                {/* Rating Stars */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                  <span className="text-[10px] font-mono-code text-slate-400">{rev.date}</span>
                </div>

                {/* Comment */}
                <p className="text-xs text-slate-700 leading-relaxed font-inter italic">
                  "{rev.comment}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="pt-3 border-t border-slate-100 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-geist font-bold text-xs text-slate-900 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-[#2563EB]" />
                    {rev.author}
                  </span>
                  {rev.verifiedPurchase && (
                    <span className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200 px-1.5 py-0.2 rounded font-mono-code font-semibold flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                      Verificado
                    </span>
                  )}
                </div>

                <div className="text-[11px] text-slate-500 font-mono-code flex items-center justify-between">
                  <span>{rev.vehicle}</span>
                  <span className="flex items-center text-slate-400 text-[10px]">
                    <MapPin className="w-3 h-3 mr-0.5 text-rose-500" />
                    {rev.location}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
