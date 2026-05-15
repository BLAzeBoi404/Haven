import React, { useState } from 'react';
import { ArrowLeft, Star, MapPin, Shield, Check, Calendar, CreditCard, CheckCircle2 } from 'lucide-react';

export default function Detail({ navigateTo, selectedService, lang, currency, t, formatPrice, getTitle }) {
  const item = selectedService;
  const [bookingStep, setBookingStep] = useState(0);
  const [selectedDate, setSelectedDate] = useState('Tomorrow');
  const [selectedTime, setSelectedTime] = useState('10:00 AM');

  if (!item) return null;

  return (
    <div className="pb-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button 
          onClick={() => navigateTo('search')}
          className="flex items-center text-sm font-semibold text-stone-500 hover:text-amber-600 transition-colors bg-white px-5 py-2.5 rounded-full shadow-sm border border-stone-200 w-fit group"
        >
          <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" /> Back
        </button>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* LEFT: MAIN DETAILS */}
          <div className="lg:col-span-2 space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="bg-white rounded-[2rem] overflow-hidden border border-stone-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
              <div className="h-96 w-full relative">
                <img src={item.img} alt={getTitle(item)} className="w-full h-full object-cover" />
                <div className="absolute top-6 left-6 bg-white/95 backdrop-blur px-5 py-2 rounded-full text-sm font-bold text-amber-700 uppercase tracking-widest shadow-md">
                  {t(`categories.${item.cat}`)}
                </div>
              </div>
              <div className="p-8 sm:p-12">
                <h1 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900 mb-6 leading-tight">{getTitle(item)}</h1>
                <div className="flex flex-wrap items-center gap-8 text-base text-stone-600 mb-10 pb-10 border-b border-stone-100">
                  <div className="flex items-center gap-2.5 bg-amber-50 px-4 py-2 rounded-xl border border-amber-100">
                    <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                    <span className="font-bold text-stone-900">{item.rating}</span>
                    <span className="text-stone-500 text-sm">({item.reviews} {t('service.reviews').split(' ')[1]})</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <MapPin className="w-5 h-5 text-stone-400" />
                    <span className="font-medium">{item.loc}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Shield className="w-5 h-5 text-emerald-500" />
                    <span className="text-emerald-700 font-medium">{t('misc.verified')}</span>
                  </div>
                </div>

                <h2 className="text-2xl font-serif font-bold text-stone-900 mb-5">{t('service.about')}</h2>
                <p className="text-stone-600 leading-relaxed text-lg font-light">{item.desc}</p>
                
                <div className="mt-12 bg-stone-50 rounded-2xl p-6 sm:p-8 flex items-center gap-6 border border-stone-200">
                   <div className="w-20 h-20 bg-white rounded-full border border-stone-200 flex items-center justify-center text-2xl font-bold text-amber-600 shadow-sm shrink-0">
                     {item.provider.charAt(0)}
                   </div>
                   <div>
                     <p className="text-sm text-stone-500 uppercase tracking-widest font-semibold mb-1">{t('service.provider')}</p>
                     <h3 className="text-xl font-bold text-stone-900">{item.provider}</h3>
                   </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: INTERACTIVE BOOKING WIZARD */}
          <div className="lg:col-span-1 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-150">
            <div className="bg-white rounded-[2rem] border border-stone-200 shadow-[0_20px_40px_rgb(0,0,0,0.08)] p-6 sm:p-8 sticky top-28">
              
              {bookingStep === 0 && (
                <>
                  <div className="text-4xl font-serif font-bold text-stone-900 mb-3">{formatPrice(item.price)}</div>
                  <p className="text-stone-500 mb-8 font-medium border-b border-stone-100 pb-8">Fixed price. Premium quality.</p>
                  
                  <ul className="space-y-5 mb-10">
                    <li className="flex items-center gap-4 text-stone-700 font-medium">
                      <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center"><Check className="w-4 h-4 text-amber-600" strokeWidth={3} /></div>
                      Instant confirmation
                    </li>
                    <li className="flex items-center gap-4 text-stone-700 font-medium">
                       <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center"><Check className="w-4 h-4 text-amber-600" strokeWidth={3} /></div>
                      Secure payment
                    </li>
                    <li className="flex items-center gap-4 text-stone-700 font-medium">
                       <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center"><Check className="w-4 h-4 text-amber-600" strokeWidth={3} /></div>
                      24/7 Support
                    </li>
                  </ul>

                  <button 
                    onClick={() => setBookingStep(1)}
                    className="w-full bg-amber-600 text-white font-bold text-lg py-4 rounded-2xl hover:bg-amber-700 transition-all shadow-[0_8px_20px_rgb(217,119,6,0.2)] hover:shadow-[0_8px_30px_rgb(217,119,6,0.3)] transform hover:-translate-y-1"
                  >
                    {t('service.book')}
                  </button>
                </>
              )}

              {bookingStep === 1 && (
                <div className="animate-in fade-in zoom-in-95 duration-300">
                  <h3 className="text-2xl font-serif font-bold text-stone-900 mb-8 flex items-center gap-3 border-b border-stone-100 pb-6">
                     <Calendar className="w-6 h-6 text-amber-600" /> {t('booking.title')}
                  </h3>
                  
                  <div className="space-y-4 mb-8">
                    <label className="block text-sm font-bold text-stone-900 uppercase tracking-wider">{t('booking.date')}</label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {['Today', 'Tomorrow', 'Next Week'].map(d => (
                        <button 
                          key={d} 
                          onClick={() => setSelectedDate(d)}
                          className={`p-3 sm:p-4 text-center text-sm font-semibold rounded-xl border transition-all break-words ${selectedDate === d ? 'border-amber-600 bg-amber-50 text-amber-700 ring-2 ring-amber-600/20' : 'border-stone-200 text-stone-600 hover:border-amber-300 hover:bg-stone-50'}`}
                        >
                          {d}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4 mb-10">
                    <label className="block text-sm font-bold text-stone-900 uppercase tracking-wider">{t('booking.time')}</label>
                    <div className="grid grid-cols-2 gap-3">
                      {['09:00 AM', '10:00 AM', '02:00 PM', '04:00 PM'].map(tTime => (
                        <button 
                          key={tTime} 
                          onClick={() => setSelectedTime(tTime)}
                          className={`p-3 sm:p-4 text-center text-sm font-semibold rounded-xl border transition-all break-words ${selectedTime === tTime ? 'border-amber-600 bg-amber-50 text-amber-700 ring-2 ring-amber-600/20' : 'border-stone-200 text-stone-600 hover:border-amber-300 hover:bg-stone-50'}`}
                        >
                          {tTime}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3 pt-6 border-t border-stone-100">
                     <button onClick={() => setBookingStep(0)} className="px-6 py-4 rounded-xl border border-stone-200 text-stone-600 font-bold hover:bg-stone-50 transition-colors">Back</button>
                     <button onClick={() => setBookingStep(2)} className="flex-1 bg-amber-600 text-white font-bold py-4 rounded-xl hover:bg-amber-700 shadow-md transition-all">Next</button>
                  </div>
                </div>
              )}

              {bookingStep === 2 && (
                <div className="animate-in fade-in zoom-in-95 duration-300">
                   <h3 className="text-2xl font-serif font-bold text-stone-900 mb-8 flex items-center gap-3 border-b border-stone-100 pb-6">
                     <CreditCard className="w-6 h-6 text-amber-600" /> {t('booking.pay')}
                  </h3>
                  
                  <div className="bg-stone-50 p-6 rounded-2xl border border-stone-200 mb-8">
                    <div className="flex justify-between text-base mb-3"><span className="text-stone-500 font-medium">Service</span><span className="font-bold text-stone-900">{formatPrice(item.price)}</span></div>
                    <div className="flex justify-between text-base mb-3"><span className="text-stone-500 font-medium">Service Fee</span><span className="font-bold text-stone-900">{formatPrice(5)}</span></div>
                    <div className="border-t border-stone-200 mt-4 pt-4 flex justify-between font-serif font-bold text-xl"><span className="text-stone-900">Total</span><span className="text-amber-600">{formatPrice(item.price + 5)}</span></div>
                  </div>

                  <div className="border-2 border-stone-200 rounded-2xl p-5 mb-10 relative overflow-hidden bg-white focus-within:border-amber-500 transition-colors">
                     <div className="text-xs text-stone-400 mb-3 font-bold uppercase tracking-widest">Card Details (Test)</div>
                     <div className="flex items-center gap-3 text-stone-600">
                       <CreditCard className="w-6 h-6" /> 
                       <span className="font-mono tracking-widest text-base">•••• •••• •••• 4242</span>
                     </div>
                  </div>

                  <div className="flex gap-3">
                     <button onClick={() => setBookingStep(1)} className="px-6 py-4 rounded-xl border border-stone-200 text-stone-600 font-bold hover:bg-stone-50 transition-colors">Back</button>
                     <button onClick={() => setBookingStep(3)} className="flex-1 bg-stone-900 text-white font-bold py-4 rounded-xl hover:bg-black shadow-[0_8px_20px_rgb(0,0,0,0.15)] hover:-translate-y-1 transition-all">{t('booking.confirm')}</button>
                  </div>
                </div>
              )}

              {bookingStep === 3 && (
                <div className="animate-in zoom-in duration-500 text-center py-10">
                   <div className="w-24 h-24 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-8 relative">
                     <div className="absolute inset-0 bg-emerald-100 rounded-full animate-ping opacity-20"></div>
                     <CheckCircle2 className="w-12 h-12 text-emerald-500" />
                   </div>
                   <h3 className="text-3xl font-serif font-bold text-stone-900 mb-4">{t('booking.success')}</h3>
                   <p className="text-stone-500 text-lg mb-10 leading-relaxed">Your appointment is confirmed for <br/><strong className="text-stone-900">{selectedDate} at {selectedTime}</strong>.</p>
                   <button onClick={() => navigateTo('home')} className="w-full border-2 border-stone-200 text-stone-700 font-bold py-4 rounded-xl hover:bg-stone-50 hover:border-stone-300 transition-all">Return Home</button>
                </div>
              )}

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
