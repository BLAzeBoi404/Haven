import React, { useState, useEffect } from 'react';
import { getDB, setDB } from '../utils/db';
import { CheckCircle, Plus, Star, Edit, MapPin } from 'lucide-react';

export default function ProfilePage({ id, user, onNavigate }) {
  const [services, setServices] = useState([]);
  const [profiles, setProfiles] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [newService, setNewService] = useState({ title: '', desc: '', price: '', images: '' });
  const [lastActionTime, setLastActionTime] = useState(0);

  useEffect(() => {
    let currentProfiles = getDB('profiles');
    let currentServices = getDB('services');

    if (user && user.role === 'provider' && !currentProfiles.some(p => p.id === user.id)) {
      const newProfile = {
        id: user.id,
        name: user.name,
        company: "Приватний фахівець",
        taxId: "TAX000000",
        verified: true,
        country: "Україна",
        location: "Київ",
        experience: "1 рік",
        specialization: "Різноробочий",
        bio: "Готовий до виконання ваших завдань.",
        rating: "5.0",
        reviewsCount: 0,
        reviews: []
      };
      currentProfiles = [newProfile, ...currentProfiles];
      setDB('profiles', currentProfiles);
    }
    setProfiles(currentProfiles);
    setServices(currentServices);
  }, [user, showForm]);

  const profile = profiles.find(p => p.id === id);

  if (!profile) return (
    <div className="pt-32 pb-20 max-w-7xl mx-auto px-4 text-center">
      <h2 className="text-2xl font-bold text-slate-700">Профіль не знайдено або він ще не створений.</h2>
    </div>
  );

  const isOwner = user && user.id === profile.id && user.role === 'provider';
  const userServices = services.filter(s => s.providerId === id);

  const handleSaveService = () => {
    if (!newService.title || !newService.price) return;
    const now = Date.now();
    if (now - lastActionTime < 30000) return alert("Захист від спаму: зачекайте 30 секунд.");

    const imgArray = newService.images.split(',').map(i => i.trim()).filter(Boolean).slice(0, 10);
    if (imgArray.length === 0) imgArray.push("https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=800");

    let updatedServices;
    if (editingId) {
      updatedServices = services.map(s => s.id === editingId ? { ...s, title: { uk: newService.title, en: newService.title }, description: { uk: newService.desc, en: newService.desc }, priceUSD: Number(newService.price), images: imgArray } : s);
    } else {
      const serviceObj = {
        id: `s_new_${Date.now()}`,
        providerId: profile.id,
        title: { uk: newService.title, en: newService.title },
        description: { uk: newService.desc, en: newService.desc },
        priceUSD: Number(newService.price),
        images: imgArray,
        rating: profile.rating,
        reviews: 0,
        feedbackList: []
      };
      updatedServices = [serviceObj, ...services];
    }
    
    setDB('services', updatedServices);
    setServices(updatedServices);
    setShowForm(false);
    setEditingId(null);
    setNewService({ title: '', desc: '', price: '', images: '' });
    setLastActionTime(now);
  };

  const openEditForm = (s) => {
    setNewService({ title: s.title.uk || s.title, desc: s.description.uk || s.description, price: s.priceUSD, images: s.images ? s.images.join(', ') : '' });
    setEditingId(s.id);
    setShowForm(true);
  };

  const getStr = (obj) => typeof obj === 'string' ? obj : (obj.uk || '');

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl p-8 border border-slate-200 text-center shadow-sm">
            <div className="w-32 h-32 bg-green-100 rounded-full mx-auto mb-6 flex items-center justify-center text-5xl font-black text-green-700 shadow-inner">
              {profile.name[0]}
            </div>
            <h1 className="text-2xl font-black text-slate-900 flex justify-center items-center gap-2 mb-2">
              {profile.name} {profile.verified && <CheckCircle className="w-6 h-6 text-green-600 fill-green-100" />}
            </h1>
            <div className="text-slate-500 font-bold flex justify-center items-center gap-1 mb-6">
              <MapPin className="w-4 h-4" /> {profile.location}, {profile.country}
            </div>
            {profile.company && <p className="text-slate-700 font-bold text-sm bg-slate-50 py-2 rounded-lg mb-4">{profile.company}</p>}
            
            <div className="bg-green-50 p-4 rounded-xl flex justify-between items-center border border-green-100">
               <span className="font-bold text-green-900 text-sm">Рейтинг</span>
               <span className="font-black text-green-700 flex items-center gap-1 text-lg"><Star className="w-5 h-5 fill-[#febb02] text-[#febb02]"/> {profile.rating}</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-3">
          <div className="flex items-center justify-between mb-8 border-b border-slate-200 pb-4">
            <h2 className="text-3xl font-black text-slate-900">Послуги фахівця</h2>
            {isOwner && (
              <button onClick={() => {setShowForm(!showForm); setEditingId(null); setNewService({ title: '', desc: '', price: '', images: '' });}} className="bg-green-600 text-white px-5 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-green-700 shadow-md transition-all">
                <Plus className="w-5 h-5" /> Додати послугу
              </button>
            )}
          </div>

          {showForm && isOwner && (
            <div className="bg-white p-8 rounded-2xl border border-green-200 mb-8 shadow-md">
               <h3 className="text-xl font-black mb-6 text-green-900">{editingId ? 'Редагування послуги' : 'Створення нової послуги'}</h3>
               <input value={newService.title} onChange={e => setNewService({...newService, title: e.target.value})} placeholder="Назва послуги" className="w-full p-4 mb-4 rounded-xl border border-slate-300 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition-all font-bold" />
               <textarea value={newService.desc} onChange={e => setNewService({...newService, desc: e.target.value})} placeholder="Опис послуги" className="w-full p-4 mb-4 rounded-xl border border-slate-300 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition-all h-32 resize-none" />
               <input value={newService.price} onChange={e => setNewService({...newService, price: e.target.value})} type="number" placeholder="Ціна ($)" className="w-full p-4 mb-4 rounded-xl border border-slate-300 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition-all font-bold" />
               <textarea value={newService.images} onChange={e => setNewService({...newService, images: e.target.value})} placeholder="Посилання на фотографії (через кому, до 10 шт)" className="w-full p-4 mb-6 rounded-xl border border-slate-300 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition-all h-24 resize-none text-sm" />
               <div className="flex gap-4">
                 <button onClick={handleSaveService} className="bg-green-600 text-white font-bold py-3 px-8 rounded-xl hover:bg-green-700 shadow-md">Зберегти</button>
                 <button onClick={() => setShowForm(false)} className="bg-slate-200 text-slate-700 font-bold py-3 px-8 rounded-xl hover:bg-slate-300">Скасувати</button>
               </div>
            </div>
          )}

          {userServices.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-slate-200">
               <p className="text-slate-500 font-bold text-lg">У цього фахівця поки немає активних послуг.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {userServices.map(s => (
                <div key={s.id} className="bg-white p-4 rounded-2xl border border-slate-200 flex flex-col gap-4 relative group hover:shadow-xl transition-all cursor-pointer overflow-hidden" onClick={() => onNavigate('detail', s.id)}>
                  <div className="h-40 w-full rounded-xl overflow-hidden relative">
                    <img src={s.images?.[0] || s.img} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute top-2 right-2 bg-white/90 backdrop-blur px-2 py-1 rounded text-sm font-black text-slate-900 flex items-center gap-1 shadow-sm">
                      <Star className="w-3 h-3 fill-[#febb02] text-[#febb02]" /> {s.rating}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-lg text-slate-900 mb-2 line-clamp-2 group-hover:text-green-600 transition-colors">{getStr(s.title)}</h4>
                    <p className="text-2xl font-black text-slate-900">${s.priceUSD}</p>
                  </div>
                  {isOwner && (
                    <button onClick={(e) => { e.stopPropagation(); openEditForm(s); }} className="absolute top-4 left-4 bg-white/90 backdrop-blur p-2.5 rounded-lg shadow-md border border-slate-100 opacity-0 group-hover:opacity-100 transition-opacity text-slate-700 hover:text-green-600 hover:scale-110">
                      <Edit className="w-5 h-5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}