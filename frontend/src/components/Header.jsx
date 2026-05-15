import React, { useState } from 'react';
import { Globe, DollarSign, Sparkles, ChevronDown, RefreshCw } from 'lucide-react';

export default function Header({ lang, setLang, currency, setCurrency, user, onOpenAuth, onNavigate, onLogout, onToggleRole }) {
  const [activeMenu, setActiveMenu] = useState(null);

  return (
    <header className="fixed top-0 left-0 right-0 z-[500] bg-white text-slate-800 h-20 border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
        <div onClick={() => onNavigate('home')} className="flex items-center gap-2 cursor-pointer group">
          <Sparkles className="w-8 h-8 text-green-600 group-hover:rotate-90 transition-transform" />
          <span className="text-3xl font-black tracking-tighter text-green-900">HAVEN</span>
        </div>

        <div className="flex items-center gap-4 relative">
          <div className="relative" onMouseLeave={() => setActiveMenu(null)}>
            <button onMouseEnter={() => setActiveMenu('lang')} className="flex items-center gap-1 hover:text-green-600 font-bold uppercase py-2 px-3 rounded-full hover:bg-green-50 transition-colors">
              <Globe className="w-5 h-5 text-slate-500" /> {lang} <ChevronDown className="w-4 h-4" />
            </button>
            {activeMenu === 'lang' && (
              <div className="absolute top-full right-0 w-40 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden z-[501]">
                {[['uk', 'Українська'], ['en', 'English']].map(([code, name]) => (
                  <button key={code} onClick={() => { setLang(code); setActiveMenu(null); }} className="w-full text-left px-5 py-3 hover:bg-green-50 font-bold text-sm border-b border-slate-50 last:border-0">{name}</button>
                ))}
              </div>
            )}
          </div>

          <div className="relative" onMouseLeave={() => setActiveMenu(null)}>
            <button onMouseEnter={() => setActiveMenu('curr')} className="flex items-center gap-1 hover:text-green-600 font-bold py-2 px-3 rounded-full hover:bg-green-50 transition-colors">
              <DollarSign className="w-5 h-5 text-slate-500" /> {currency} <ChevronDown className="w-4 h-4" />
            </button>
            {activeMenu === 'curr' && (
              <div className="absolute top-full right-0 w-32 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden z-[501]">
                {[['UAH', '₴ UAH'], ['USD', '$ USD']].map(([code, name]) => (
                  <button key={code} onClick={() => { setCurrency(code); setActiveMenu(null); }} className="w-full text-left px-5 py-3 hover:bg-green-50 font-bold text-sm border-b border-slate-50 last:border-0">{name}</button>
                ))}
              </div>
            )}
          </div>

          {user ? (
            <div className="flex items-center gap-3 border-l border-slate-200 pl-4 ml-2">
              <div className="flex items-center gap-2 bg-green-50 px-3 py-1.5 rounded-full border border-green-100">
                <span className="text-xs font-bold text-green-800 select-none">
                  {user.role === 'client' ? 'Клієнт' : 'Виконавець'}
                </span>
                <button onClick={onToggleRole} className="text-green-600 hover:text-green-800 transition-colors" title="Змінити роль">
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>
              <button onClick={() => onNavigate('profile', user.id)} className="w-10 h-10 rounded-full bg-green-600 text-white flex items-center justify-center font-black hover:bg-green-700 transition-colors shadow-md">
                {user.name[0]}
              </button>
              <button onClick={onLogout} className="text-slate-500 hover:text-red-600 font-bold text-sm ml-2 px-2">Вийти</button>
            </div>
          ) : (
            <button onClick={onOpenAuth} className="bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-2.5 rounded-full transition-all shadow-md ml-2">
              Увійти
            </button>
          )}
        </div>
      </div>
    </header>
  );
}