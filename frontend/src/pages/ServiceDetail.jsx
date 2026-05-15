import React, { useState, useEffect } from 'react';
import { getDB, setDB } from '../utils/db';
import { Star, MapPin, CheckCircle, ShieldCheck, ThumbsUp, User } from 'lucide-react';

export default function ServiceDetail({ id, currency, lang = 'uk', onNavigate, user }) {
  const [services, setServices] = useState([]);
  const [profiles, setProfiles] = useState([]);
  const [newReview, setNewReview] = useState({ text: '', rating: 5 });
  const [mainImage, setMainImage] = useState(0);
  const [lastReviewTime, setLastReviewTime] = useState(0);
  const [isBooked, setIsBooked] = useState(false);

  useEffect(() => {
    setServices(getDB('services'));
    setProfiles(getDB('profiles'));
  }, []);

  const service = services.find(s => s.id === id);
  if (!service) return <div className="pt-32 text-center font-bold text-xl">Завантаження...</div>;
  
  const provider = profiles.find(p => p.id === service.providerId);
  const rate = currency === 'UAH' ? 40 : 1;
  const sym = currency === 'UAH' ? '₴' : '$';
  const getStr = (obj) => typeof obj === 'string' ? obj : (obj[lang] || obj.uk || '');

  const handleAddReview = () => {
    if (!user) return alert("Потрібна авторизація!");
    if (!newReview.text) return;
    const now = Date.now();
    if (now - lastReviewTime < 60000) return alert("Захист від спаму: зачекайте 1 хвилину.");

    const updatedServices = services.map(s => {
      if (s.id === id) {
        return { ...s, feedbackList: [...(s.feedbackList || []), { author: user.name, text: newReview.text, rating: newReview.rating, date: new Date().toLocaleDateString() }] };
      }
      return s;
    });
    
    setDB('services', updatedServices);
    setServices(updatedServices);
    setNewReview({ text: '', rating: 5 });
    setLastReviewTime(now);
  };

  const handleBook = () => {
    if (!user) return alert("Будь ласка, увійдіть в акаунт для бронювання.");
    if (user.role === 'provider') return alert("Змініть роль на клієнта, щоб бронювати послуги.");
    setIsBooked(true);
    setTimeout(() => setIsBooked(false), 3000);
  };

  const allReviews = service.feedbackList || [];
  const avgScore = allReviews.length > 0 ? (allReviews.reduce((acc, r) => acc + r.rating, 0) / allReviews.length).toFixed(1) : service.rating;

  return (
    <div className="pt-24 pb-20 max-w-6xl mx-auto px-4">
      <div className="flex flex-col md:flex-row justify-between items-start mb-6 border-b border-slate-200 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-green-100 text-green-800 text-xs font-bold px-2 py-1 rounded">Перевірено</span>
            <span className="flex text-[#febb02]">
              {Array.from({ length: Math.round(avgScore) }).map((_, i) => <Star key={i} className="w-4 h-4 fill-current"/>)}
            </span>
          </div>
          <h1 className="text-3xl font-bold text-slate-900">{getStr(service.title)}</h1>
          <div 
             onClick={() => onNavigate('profile', provider?.id)}
             className="text-slate-500 font-bold mt-2 flex items-center gap-2 cursor-pointer hover:text-green-600 transition-colors w-max"
          >
             <User className="w-4 h-4" /> {provider?.name} • <MapPin className="w-4 h-4" /> {provider?.location}, {provider?.country}
          </div>
        </div>
        
        <div className="flex items-center gap-3 mt-4 md:mt-0 p-2">
          <div className="text-right">
            <div className="font-bold text-slate-900 text-lg">{avgScore >= 4.8 ? 'Відмінно' : 'Добре'}</div>
            <div className="text-sm text-slate-500">{allReviews.length || service.reviews} відгуків</div>
          </div>
          <div className="bg-[#004d40] text-white text-xl font-bold p-3 rounded-t-lg rounded-br-lg shadow-md">
            {avgScore}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
            <img src={service.images?.[mainImage] || service.img} className="w-full h-[500px] object-cover" />
            <div className="flex gap-2 p-3 overflow-x-auto bg-slate-50 border-t border-slate-200">
              {service.images?.map((img, idx) => (
                <img key={idx} src={img} onClick={() => setMainImage(idx)} className={`w-24 h-24 object-cover rounded-lg cursor-pointer border-2 transition-all ${mainImage === idx ? 'border-green-600 scale-105' : 'border-transparent opacity-70 hover:opacity-100'}`} />
              ))}
            </div>
          </div>
          
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
            <h2 className="text-2xl font-bold mb-4">Опис послуги</h2>
            <p className="text-slate-700 leading-relaxed text-lg">{getStr(service.description)}</p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <div className="bg-green-50 p-5 rounded-xl flex-1 flex items-start gap-4 border border-green-100">
                <ShieldCheck className="text-green-600 w-8 h-8" />
                <div><div className="font-bold text-lg text-green-900">Безпечно</div><div className="text-sm text-green-700">Захист ваших коштів</div></div>
              </div>
              <div className="bg-[#f0fdf4] p-5 rounded-xl flex-1 flex items-start gap-4 border border-[#bbf7d0]">
                <ThumbsUp className="text-[#16a34a] w-8 h-8" />
                <div><div className="font-bold text-lg text-[#14532d]">Гарантія</div><div className="text-sm text-[#166534]">Висока якість виконання</div></div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
            <h2 className="text-2xl font-bold mb-6">Відгуки клієнтів</h2>
            {user?.role === 'client' && (
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 mb-8">
                <div className="flex gap-1 mb-4">
                  {[1,2,3,4,5].map(s => <Star key={s} onClick={() => setNewReview({...newReview, rating: s})} className={`w-8 h-8 cursor-pointer transition-colors ${s <= newReview.rating ? 'fill-[#febb02] text-[#febb02]' : 'text-slate-300 hover:text-slate-400'}`} />)}
                </div>
                <textarea value={newReview.text} onChange={e => setNewReview({...newReview, text: e.target.value})} placeholder="Поділіться вашими враженнями..." className="w-full p-4 rounded-xl border border-slate-300 mb-4 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 h-24 resize-none transition-all" />
                <button onClick={handleAddReview} className="bg-green-600 text-white font-bold py-3 px-8 rounded-xl hover:bg-green-700 transition-colors shadow-md">Опублікувати</button>
              </div>
            )}
            <div className="space-y-6">
              {allReviews.map((rev, i) => (
                <div key={i} className="border-b border-slate-100 pb-6 last:border-0 last:pb-0">
                  <div className="flex justify-between items-start mb-2">
                    <div className="font-bold text-lg">{rev.author}</div>
                    <div className="bg-[#004d40] text-white px-3 py-1 rounded-lg text-sm font-bold shadow-sm">{rev.rating}.0</div>
                  </div>
                  <div className="text-sm text-slate-400 mb-3">{rev.date}</div>
                  <p className="text-slate-700 text-base">{rev.text}</p>
                </div>
              ))}
              {allReviews.length === 0 && <p className="text-slate-500 italic">Ще немає відгуків. Будьте першим!</p>}
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sticky top-28 shadow-xl">
            <h3 className="text-xl font-black text-slate-900 mb-6 border-b border-slate-100 pb-4">Оформлення</h3>
            <div className="flex items-end gap-1 mb-8">
              <span className="text-4xl font-black text-green-700">{sym}{Math.round(service.priceUSD * rate)}</span>
            </div>
            <ul className="space-y-4 mb-8 text-slate-700 font-medium">
              <li className="flex gap-3 items-center"><CheckCircle className="w-5 h-5 text-green-500" /> Підтвердження одразу</li>
              <li className="flex gap-3 items-center"><CheckCircle className="w-5 h-5 text-green-500" /> Безкоштовна відміна</li>
              <li className="flex gap-3 items-center"><CheckCircle className="w-5 h-5 text-green-500" /> Підтримка 24/7</li>
            </ul>
            <button 
              onClick={handleBook}
              disabled={isBooked}
              className={`w-full font-bold py-4 rounded-xl transition-all text-lg shadow-md ${isBooked ? 'bg-green-100 text-green-800' : 'bg-[#00897b] hover:bg-[#00695c] text-white'}`}
            >
              {isBooked ? '✓ Успішно заброньовано!' : 'Забронювати зараз'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}