import React, { useState } from 'react';
import { X, User, Briefcase } from 'lucide-react';

export default function AuthModal({ isOpen, onClose, onLogin }) {
  const [role, setRole] = useState('client'); // client, provider

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm animate-in fade-in" onClick={onClose}></div>
      <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-md relative z-10 overflow-hidden animate-in zoom-in-95 duration-300">
        <div className="bg-emerald-900 p-10 text-white text-center">
          <h2 className="text-3xl font-black mb-2 uppercase tracking-tight">Вхід до Aura</h2>
          <p className="text-emerald-400 font-bold text-sm">Оберіть свій тип акаунту</p>
        </div>

        <div className="p-10">
          <div className="flex gap-4 mb-8">
            <button 
              onClick={() => setRole('client')}
              className={`flex-1 p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${role === 'client' ? 'border-emerald-500 bg-emerald-50' : 'border-slate-100 text-slate-400'}`}
            >
              <User className={role === 'client' ? 'text-emerald-600' : ''} />
              <span className="font-bold text-xs uppercase">Клієнт</span>
            </button>
            <button 
              onClick={() => setRole('provider')}
              className={`flex-1 p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${role === 'provider' ? 'border-emerald-500 bg-emerald-50' : 'border-slate-100 text-slate-400'}`}
            >
              <Briefcase className={role === 'provider' ? 'text-emerald-600' : ''} />
              <span className="font-bold text-xs uppercase">Фахівець</span>
            </button>
          </div>

          <div className="space-y-4">
            <input type="email" placeholder="Email" className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 outline-none focus:border-emerald-500 font-bold" />
            <input type="password" placeholder="Пароль" className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 outline-none focus:border-emerald-500 font-bold" />
            
            <button 
              onClick={() => onLogin({ id: 'p0', name: 'Олександр Коваленко', role })}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black py-5 rounded-2xl shadow-xl transition-all uppercase tracking-widest text-sm"
            >
              УВІЙТИ В АКАУНТ
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}