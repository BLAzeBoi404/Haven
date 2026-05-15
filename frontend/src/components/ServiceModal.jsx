import React from 'react';
import { X, Star, MapPin, CheckCircle, User } from 'lucide-react';

const modalTranslations = {
  en: {
    bookBtn: "Book Now",
    priceFrom: "From",
    reviews: "Reviews",
    description: "Description",
    provider: "Provider",
    close: "Close"
  },
  uk: {
    bookBtn: "Забронювати",
    priceFrom: "Від",
    reviews: "Відгуки",
    description: "Опис послуги",
    provider: "Спеціаліст",
    close: "Закрити"
  },
  de: {
    bookBtn: "Buchen",
    priceFrom: "Ab",
    reviews: "Bewertungen",
    description: "Beschreibung",
    provider: "Anbieter",
    close: "Schließen"
  },
  es: {
    bookBtn: "Reservar",
    priceFrom: "Desde",
    reviews: "Reseñas",
    description: "Descripción",
    provider: "Proveedor",
    close: "Cerrar"
  }
};

export default function ServiceModal({ service, isOpen, onClose, lang = 'uk' }) {
  if (!isOpen || !service) return null;

  const t = modalTranslations[lang] || modalTranslations['uk'];

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-md animate-[fadeIn_0.3s_ease-out]"
        onClick={onClose}
      ></div>
      
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto relative z-10 animate-[slideUp_0.4s_ease-out]">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm p-2 rounded-full text-slate-600 hover:text-emerald-600 hover:bg-emerald-50 transition-all z-20"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="relative h-64 md:h-80 w-full overflow-hidden">
          <img 
            src={service.img} 
            alt={service.title[lang]} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
          <div className="absolute bottom-6 left-6 right-6">
            <span className="bg-emerald-600 text-white px-3 py-1 rounded-lg text-sm font-semibold mb-3 inline-block shadow-lg">
              {service.category[lang]}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 leading-tight drop-shadow-md">
              {service.title[lang]}
            </h2>
            <div className="flex flex-wrap items-center gap-4 text-emerald-50">
              <div className="flex items-center gap-1">
                <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                <span className="font-bold text-lg">{service.rating}</span>
                <span className="text-slate-300">({service.reviews} {t.reviews})</span>
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="w-5 h-5 text-emerald-400" />
                <span>{service.loc[lang]}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 md:p-8 flex flex-col md:flex-row gap-8">
          <div className="flex-grow">
            <h3 className="text-xl font-bold text-slate-900 mb-4">{t.description}</h3>
            <p className="text-slate-600 leading-relaxed mb-8">
              {service.description[lang]}
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-4">{t.provider}</h3>
            <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
                <User className="w-7 h-7" />
              </div>
              <div>
                <h4 className="font-bold text-lg text-slate-900 flex items-center gap-2">
                  {service.provider}
                  <CheckCircle className="w-4 h-4 text-blue-500" />
                </h4>
                <p className="text-slate-500 text-sm">Сертифікований спеціаліст</p>
              </div>
            </div>
          </div>

          <div className="w-full md:w-80 flex-shrink-0">
            <div className="bg-emerald-50 border border-emerald-100 rounded-3xl p-6 sticky top-6 shadow-sm">
              <div className="text-slate-500 mb-1">{t.priceFrom}</div>
              <div className="text-4xl font-black text-emerald-800 mb-6">${service.price}</div>
              <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg hover:shadow-emerald-600/30 hover:-translate-y-1">
                {t.bookBtn}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}