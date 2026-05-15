import React, { useState } from 'react';
import { Sparkles, Globe, User as UserIcon, LogOut } from 'lucide-react';

const navTranslations = {
  en: { login: "Sign in", register: "Register", profile: "Profile", logout: "Log out" },
  uk: { login: "Увійти", register: "Реєстрація", profile: "Профіль", logout: "Вийти" },
  de: { login: "Anmelden", register: "Registrieren", profile: "Profil", logout: "Abmelden" },
  es: { login: "Iniciar sesión", register: "Registrarse", profile: "Perfil", logout: "Cerrar sesión" }
};

const languages = [
  { code: 'uk', label: 'Українська', flag: '🇺🇦' },
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'de', label: 'Deutsch', flag: '🇩🇪' },
  { code: 'es', label: 'Español', flag: '🇪🇸' }
];

export default function Navbar({ lang, setLang, user, onLogout, onOpenAuth }) {
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const t = navTranslations[lang] || navTranslations['uk'];
  const currentLangObj = languages.find(l => l.code === lang) || languages[0];

  return (
    <nav className="bg-emerald-800 text-white shadow-md relative z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          <div className="flex items-center gap-2 cursor-pointer">
            <Sparkles className="w-8 h-8 text-white" />
            <span className="text-2xl font-bold tracking-tight">Haven</span>
          </div>

          <div className="flex items-center gap-6 relative">
            
            {/* Custom Language Dropdown */}
            <div className="relative">
              <button 
                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                className="flex items-center gap-2 text-white font-medium hover:text-emerald-200 transition-colors uppercase outline-none"
              >
                <Globe className="w-5 h-5" />
                <span>{currentLangObj.code}</span>
              </button>

              {isLangMenuOpen && (
                <>
                  <div 
                    className="fixed inset-0 z-40" 
                    onClick={() => setIsLangMenuOpen(false)}
                  ></div>
                  <div className="absolute right-0 mt-3 w-48 bg-white rounded-md shadow-xl py-2 z-50 ring-1 ring-black ring-opacity-5">
                    {languages.map((l) => (
                      <button
                        key={l.code}
                        onClick={() => { setLang(l.code); setIsLangMenuOpen(false); }}
                        className={`w-full text-left px-4 py-2 text-sm flex items-center gap-3 hover:bg-emerald-50 transition-colors ${lang === l.code ? 'text-emerald-700 font-bold bg-emerald-50' : 'text-slate-700'}`}
                      >
                        <span className="text-lg">{l.flag}</span>
                        <span>{l.label}</span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Auth Buttons / User Profile */}
            <div className="hidden sm:flex items-center gap-4">
              {user ? (
                <div className="flex items-center gap-4 bg-emerald-700 px-4 py-2 rounded-md border border-emerald-600">
                  <div className="flex items-center gap-2 font-medium">
                    <UserIcon className="w-4 h-4" />
                    <span>{user.name}</span>
                  </div>
                  <div className="w-px h-5 bg-emerald-500"></div>
                  <button 
                    onClick={onLogout}
                    className="flex items-center gap-1 hover:text-emerald-200 transition-colors text-sm"
                    title={t.logout}
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <>
                  <button 
                    onClick={() => onOpenAuth('register')}
                    className="text-white hover:bg-emerald-700 px-3 py-2 rounded-md transition-all font-medium"
                  >
                    {t.register}
                  </button>
                  <button 
                    onClick={() => onOpenAuth('login')}
                    className="bg-white text-emerald-700 hover:bg-slate-100 px-4 py-2 rounded-md transition-all font-bold"
                  >
                    {t.login}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}