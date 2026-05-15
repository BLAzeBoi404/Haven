import React from 'react';
import { MapPin, Star, Edit, ShieldCheck } from 'lucide-react';

export default function ServiceCard({ service, role, lang, currency, rate, onProfileClick }) {
  if (!service) return null;

  const displayTitle = service.title[lang] || service.title['uk'];
  const displayLoc = service.loc[lang] || service.loc['uk'];
  const displayPrice = Math.round(service.priceUSD * rate);

  return (
    <div className="bg-white rounded-3xl shadow-md hover:shadow-2xl transition-all duration-500 overflow-hidden border border-slate-200 flex flex-col h-full cursor-pointer group hover:-translate-y-2 relative">
      <div className="relative h-48 overflow-hidden bg-slate-100">
        <img src={service.img} alt={displayTitle} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out" />
        <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-md text-slate-900 text-sm font-black px-3 py-1 rounded-xl shadow-lg flex items-center gap-1">
          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" /> {service.rating}
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow relative">
        <div onClick={onProfileClick} className="absolute -top-8 right-6 w-14 h-14 bg-white rounded-full p-1 shadow-lg hover:scale-110 transition-transform z-10">
          <div className="w-full h-full bg-emerald-100 rounded-full flex items-center justify-center text-emerald-700 font-black text-xl border border-emerald-200">
            {service.providerName.charAt(0)}
          </div>
        </div>

        <h3 className="text-xl font-black text-slate-900 group-hover:text-emerald-600 transition-colors leading-snug line-clamp-2 mb-2 pr-12">
          {displayTitle}
        </h3>
        
        <div className="flex items-center text-slate-500 text-sm mb-4 font-medium">
          <MapPin className="w-4 h-4 text-emerald-500 mr-1" />
          <span className="truncate">{displayLoc}</span>
          <span className="mx-2">•</span>
          <span>{service.reviews}</span>
        </div>

        <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
          <div className="flex flex-col">
            <span onClick={onProfileClick} className="text-sm font-bold text-slate-700 hover:text-emerald-600 flex items-center gap-1 mb-1 transition-colors">
              {service.providerName} <ShieldCheck className="w-3.5 h-3.5 text-blue-500" />
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-black text-slate-900">{displayPrice}</span>
              <span className="text-sm text-slate-500 font-bold">{currency}</span>
            </div>
          </div>
          
          {role === 'provider' ? (
            <button className="bg-slate-100 text-slate-700 hover:bg-slate-200 p-3 rounded-xl transition-all">
              <Edit className="w-5 h-5" />
            </button>
          ) : (
            <button className="bg-emerald-50 text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white px-5 py-2.5 rounded-xl font-black text-sm transition-all duration-300">
              {lang === 'en' ? 'Book' : 'Бронь'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}