import React, { useState, useEffect } from 'react';
import { getDB } from '../utils/db.js';
import { Search, MapPin, Globe, DollarSign, Star } from 'lucide-react';

const rates = { UAH: 40, USD: 1 };
const symbols = { UAH: '₴', USD: '$' };

export default function Home({ lang = 'uk', currency = 'UAH', onNavigate }) {
  const [services, setServices] = useState([]);
  const [profiles, setProfiles] = useState([]);
  const [search, setSearch] = useState('');
  const [country, setCountry] = useState('');
  const [city, setCity] = useState('');
  const [price, setPrice] = useState('');
  
  const [countryList, setCountryList] = useState([]);
  const [cityList, setCityList] = useState([]);
  
  const [showCountryMenu, setShowCountryMenu] = useState(false);
  const [showCityMenu, setShowCityMenu] = useState(false);

  useEffect(() => {
    const s = getDB('services');
    const p = getDB('profiles');
    setServices(s);
    setProfiles(p);
    
    const cSet = new Set(p.map(x => x.country).filter(Boolean));
    const locSet = new Set(p.map(x => x.location).filter(Boolean));
    setCountryList(Array.from(cSet));
    setCityList(Array.from(locSet));
  }, []);

  const rate = rates[currency] || 1;
  const sym = symbols[currency] || '$';
  const getStr = (o) => typeof o === 'string' ? o : (o[lang] || o.uk || o.en || '');

  const filteredCountries = countryList.filter(c => c.toLowerCase().includes(country.toLowerCase()));
  const filteredCities = cityList.filter(c => c.toLowerCase().includes(city.toLowerCase()));

  const filteredServices = services.filter(s => {
    const p = profiles.find(prof => prof.id === s.providerId);
    const tMatch = getStr(s.title).toLowerCase().includes(search.toLowerCase());
    const cMatch = (p?.country || '').toLowerCase().includes(country.toLowerCase());
    const lMatch = (p?.location || '').toLowerCase().includes(city.toLowerCase());
    const pMatch = !price || price === '0' || Math.round(s.priceUSD * rate) <= Number(price);
    return tMatch && cMatch && lMatch && pMatch;
  });

  return (
    <div className="pt-20">
      <div className="bg-[#004d40] py-20 px-4 text-center relative">
        <h1 className="text-4xl md:text-5xl font-black text-white mb-8 tracking-tight">
          {lang === 'en' ? 'Find your next great service' : 'Знайдіть ідеальну послугу для ваших потреб'}
        </h1>
        
        <div className="max-w-5xl mx-auto bg-white p-1 rounded-xl shadow-xl flex flex-col md:flex-row gap-1 border-4 border-[#febb02]">
          <div className="flex-1 flex items-center px-4 gap-3 bg-white rounded-lg relative">
            <Search className="w-6 h-6 text-slate-400" />
            <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder={lang === 'en' ? 'What are you looking for?' : 'Що ви шукаєте?'} className="w-full py-4 outline-none font-bold text-slate-900" />
          </div>
          
          <div className="flex-1 flex items-center px-4 gap-3 bg-white rounded-lg relative">
            <Globe className="w-6 h-6 text-slate-400" />
            <input type="text" value={country} onChange={e => {setCountry(e.target.value); setShowCountryMenu(true);}} onFocus={() => setShowCountryMenu(true)} onBlur={() => setTimeout(() => setShowCountryMenu(false), 200)} placeholder={lang === 'en' ? 'Country' : 'Країна'} className="w-full py-4 outline-none font-bold text-slate-900" />
            {showCountryMenu && filteredCountries.length > 0 && (
              <ul className="absolute top-full left-0 right-0 mt-1 bg-white border border-slate-200 rounded-xl shadow-2xl z-[600] max-h-60 overflow-y-auto">
                {filteredCountries.map(c => <li key={c} onMouseDown={() => {setCountry(c); setShowCountryMenu(false);}} className="px-4 py-3 hover:bg-green-50 cursor-pointer font-bold text-slate-800 border-b border-slate-50">{c}</li>)}
              </ul>
            )}
          </div>

          <div className="flex-1 flex items-center px-4 gap-3 bg-white rounded-lg relative">
            <MapPin className="w-6 h-6 text-slate-400" />
            <input type="text" value={city} onChange={e => {setCity(e.target.value); setShowCityMenu(true);}} onFocus={() => setShowCityMenu(true)} onBlur={() => setTimeout(() => setShowCityMenu(false), 200)} placeholder={lang === 'en' ? 'City' : 'Місто'} className="w-full py-4 outline-none font-bold text-slate-900" />
            {showCityMenu && filteredCities.length > 0 && (
              <ul className="absolute top-full left-0 right-0 mt-1 bg-white border border-slate-200 rounded-xl shadow-2xl z-[600] max-h-60 overflow-y-auto">
                {filteredCities.map(c => <li key={c} onMouseDown={() => {setCity(c); setShowCityMenu(false);}} className="px-4 py-3 hover:bg-green-50 cursor-pointer font-bold text-slate-800 border-b border-slate-50">{c}</li>)}
              </ul>
            )}
          </div>

          <div className="flex-1 flex items-center px-4 gap-3 bg-white rounded-lg">
            <DollarSign className="w-6 h-6 text-slate-400" />
            <input type="number" min="0" value={price} onChange={e => setPrice(e.target.value)} placeholder={`Макс ціна (${sym})`} className="w-full py-4 outline-none font-bold text-slate-900" />
          </div>

          <button className="bg-[#00897b] hover:bg-[#00695c] text-white font-bold rounded-lg px-8 py-4 text-xl transition-colors">
            {lang === 'en' ? 'Search' : 'Шукати'}
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-slate-900 mb-8">
           {lang === 'en' ? 'Explore offers' : 'Ознайомтесь з пропозиціями'}
        </h2>
        
        {filteredServices.length === 0 ? (
          <div className="text-center text-slate-500 py-20 font-bold border-2 border-dashed border-slate-300 rounded-xl">Послуг не знайдено</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredServices.map((s) => {
              const p = profiles.find(prof => prof.id === s.providerId);
              return (
                <div key={s.id} onClick={() => onNavigate('detail', s.id)} className="bg-white rounded-xl overflow-hidden cursor-pointer group hover:shadow-2xl transition-all duration-300 border border-slate-200 flex flex-col">
                  <div className="relative h-56 overflow-hidden">
                    <img src={s.images?.[0] || s.img || "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=800"} alt="Service" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur text-slate-900 px-2 py-1 rounded-lg flex items-center gap-1 font-bold shadow-sm">
                       <Star className="w-4 h-4 fill-[#febb02] text-[#febb02]" /> {s.rating}
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <div 
                      onClick={(e) => { e.stopPropagation(); onNavigate('profile', s.providerId); }}
                      className="text-sm font-bold text-slate-500 mb-2 hover:text-green-600 transition-colors inline-block"
                    >
                      {p?.name} • {p?.location}
                    </div>
                    <h3 className="font-bold text-lg text-slate-900 mb-3 line-clamp-2 group-hover:text-green-600 transition-colors flex-1">
                      {getStr(s.title)}
                    </h3>
                    <div className="flex justify-between items-end mt-auto pt-4 border-t border-slate-100">
                      <div className="text-xs text-slate-500">{s.reviews} відгуків</div>
                      <div className="text-2xl font-black text-slate-900">
                        {sym}{Math.round(s.priceUSD * rate)}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}