import React, { useState, useMemo, useEffect } from 'react';
import { SlidersHorizontal, Check, Star, Search as SearchIcon } from 'lucide-react';
import ServiceCard from '../components/ServiceCard';
import { mockData } from '../data/mockData';
import { currencyConfig } from '../data/i18n';

export default function Search({ navigateTo, searchQuery, setSearchQuery, lang, currency, t, formatPrice, getTitle, initialCategories = [] }) {
  const [selectedCategories, setSelectedCategories] = useState(initialCategories);
  const [maxPrice, setMaxPrice] = useState(1000);
  const [minRating, setMinRating] = useState(0);

  const filteredData = useMemo(() => {
    return mockData.filter(item => {
      const matchCat = selectedCategories.length === 0 || selectedCategories.includes(item.cat);
      const matchSearch = searchQuery === '' || 
        getTitle(item).toLowerCase().includes(searchQuery.toLowerCase()) || 
        item.provider.toLowerCase().includes(searchQuery.toLowerCase());
      
      const convertedItemPrice = item.price * currencyConfig[currency].rate;
      const matchPrice = convertedItemPrice <= maxPrice;
      const matchRating = item.rating >= minRating;
      return matchCat && matchSearch && matchPrice && matchRating;
    });
  }, [selectedCategories, searchQuery, maxPrice, minRating, lang, currency, getTitle]);

  const maxSliderValue = Math.ceil(1000 * currencyConfig[currency].rate);
  
  useEffect(() => {
    setMaxPrice(maxSliderValue);
  }, [currency, maxSliderValue]);

  const toggleCategory = (catId) => {
    setSelectedCategories(prev => 
      prev.includes(catId) ? prev.filter(c => c !== catId) : [...prev, catId]
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* LEFT SIDEBAR: INTERACTIVE FILTERS */}
        <div className="w-full lg:w-72 flex-shrink-0">
          <div className="bg-white border border-stone-200 rounded-[2rem] p-6 sm:p-8 shadow-sm sticky top-28">
            <div className="flex items-center gap-3 mb-8 pb-6 border-b border-stone-100">
              <SlidersHorizontal className="w-5 h-5 text-amber-600" />
              <h2 className="text-xl font-serif font-bold text-stone-900">{t('filters.title')}</h2>
            </div>

            {/* Categories Filter */}
            <div className="mb-10">
              <h3 className="font-bold text-stone-900 mb-5 text-sm uppercase tracking-wider">{t('nav.services')}</h3>
              <div className="space-y-4">
                {['beauty', 'home', 'auto', 'health'].map(cat => (
                  <label key={cat} className="flex items-center gap-4 cursor-pointer group">
                    <div className="relative flex items-center justify-center">
                      <input 
                        type="checkbox" 
                        className="peer sr-only"
                        checked={selectedCategories.includes(cat)}
                        onChange={() => toggleCategory(cat)}
                      />
                      <div className="w-6 h-6 rounded-md border-2 border-stone-300 peer-checked:bg-amber-600 peer-checked:border-amber-600 transition-all duration-200 group-hover:border-amber-400"></div>
                      <Check className="absolute w-4 h-4 text-white opacity-0 peer-checked:opacity-100 transition-opacity duration-200" strokeWidth={3} />
                    </div>
                    <span className={`text-base transition-colors ${selectedCategories.includes(cat) ? 'text-stone-900 font-semibold' : 'text-stone-600 group-hover:text-stone-900'}`}>
                      {t(`categories.${cat}`)}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div className="mb-10">
              <div className="flex justify-between items-end mb-4">
                <h3 className="font-bold text-stone-900 text-sm uppercase tracking-wider">{t('filters.price')}</h3>
                <div className="bg-amber-50 text-amber-700 px-3 py-1 rounded-lg text-sm font-bold border border-amber-100">
                  {t('filters.max')}: {currencyConfig[currency].symbol}{maxPrice}
                </div>
              </div>
              <div className="relative pt-2 pb-2">
                <input 
                  type="range" 
                  min="0" 
                  max={maxSliderValue} 
                  step="10"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full h-2.5 bg-stone-200 rounded-full appearance-none cursor-pointer outline-none focus:ring-4 focus:ring-amber-500/20"
                  style={{
                    background: `linear-gradient(to right, #d97706 ${(maxPrice / maxSliderValue) * 100}%, #e7e5e4 ${(maxPrice / maxSliderValue) * 100}%)`
                  }}
                />
              </div>
            </div>

            {/* Rating Filter */}
            <div>
              <h3 className="font-bold text-stone-900 mb-5 text-sm uppercase tracking-wider">{t('filters.rating')}</h3>
              <div className="space-y-4">
                {[4.5, 4.0, 3.0].map(rating => (
                  <label key={rating} className="flex items-center gap-4 cursor-pointer group">
                    <div className="relative flex items-center justify-center">
                       <input type="radio" name="rating" className="peer sr-only" onChange={() => setMinRating(rating)} checked={minRating === rating} />
                       <div className="w-6 h-6 rounded-full border-2 border-stone-300 peer-checked:border-amber-600 transition-all duration-200 group-hover:border-amber-400 flex items-center justify-center">
                         <div className="w-3 h-3 rounded-full bg-amber-600 opacity-0 peer-checked:opacity-100 transition-opacity duration-200"></div>
                       </div>
                    </div>
                     <span className={`flex items-center text-base transition-colors ${minRating === rating ? 'text-stone-900 font-semibold' : 'text-stone-600 group-hover:text-stone-900'}`}>
                       {rating} <Star className="w-4 h-4 mx-1.5 text-amber-500 fill-amber-500" /> & Up
                     </span>
                  </label>
                ))}
                <button onClick={() => setMinRating(0)} className="text-sm font-medium text-stone-400 hover:text-amber-600 mt-4 block w-full text-left transition-colors">
                  {t('misc.clear')}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT CONTENT: RESULTS */}
        <div className="flex-1">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
            <h2 className="text-2xl font-serif font-bold text-stone-900">
              {filteredData.length} {t('misc.results')}
              {searchQuery && <span className="text-stone-400 font-sans font-normal text-xl ml-2">for "{searchQuery}"</span>}
            </h2>
            <select className="bg-white border border-stone-200 rounded-xl px-5 py-2.5 text-sm font-semibold text-stone-700 outline-none hover:border-amber-300 focus:ring-2 focus:ring-amber-500/20 transition-all shadow-sm appearance-none cursor-pointer">
              <option>Recommended</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Highest Rated</option>
            </select>
          </div>

          {filteredData.length === 0 ? (
            <div className="bg-white rounded-[2rem] border border-stone-200 p-20 text-center shadow-sm">
              <SearchIcon className="w-16 h-16 text-stone-200 mx-auto mb-6" />
              <h3 className="text-2xl font-serif font-bold text-stone-900 mb-3">{t('misc.noResults')}</h3>
              <p className="text-stone-500 text-lg">Try adjusting your filters or search query.</p>
              <button 
                onClick={() => { setSearchQuery(''); setSelectedCategories([]); setMaxPrice(maxSliderValue); setMinRating(0); }}
                className="mt-8 bg-stone-100 text-stone-700 px-6 py-3 rounded-full font-semibold hover:bg-stone-200 transition-colors"
              >
                {t('misc.clear')}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
              {filteredData.map(item => (
                <ServiceCard key={item.id} item={item} navigateTo={navigateTo} t={t} formatPrice={formatPrice} getTitle={getTitle} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
