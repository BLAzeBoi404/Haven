import React, { useState, useEffect } from 'react';
import Home from './pages/Home';
import ServiceDetail from './pages/ServiceDetail';
import ProfilePage from './pages/ProfilePage';
import Header from './components/Header';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';
import { initDB } from './utils/db';

export default function App() {
  const [view, setView] = useState('home');
  const [selectedId, setSelectedId] = useState(null);
  const [lang, setLang] = useState('uk');
  const [currency, setCurrency] = useState('UAH');
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('haven_user')) || null);
  const [showAuth, setShowAuth] = useState(false);

  useEffect(() => { initDB(); }, []);

  const navigate = (v, id = null) => {
    setView(v);
    setSelectedId(id);
    window.scrollTo(0, 0);
  };

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('haven_user', JSON.stringify(userData));
    setShowAuth(false);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('haven_user');
    navigate('home');
  };

  const toggleUserRole = () => {
    if (!user) return;
    const newRole = user.role === 'client' ? 'provider' : 'client';
    const updatedUser = { ...user, role: newRole };
    setUser(updatedUser);
    localStorage.setItem('haven_user', JSON.stringify(updatedUser));
  };

  return (
    <div className="min-h-screen bg-[#f7f9fa] font-sans text-slate-900 flex flex-col">
      <Header 
        lang={lang} setLang={setLang} 
        currency={currency} setCurrency={setCurrency} 
        user={user} onOpenAuth={() => setShowAuth(true)}
        onNavigate={navigate} onLogout={handleLogout}
        onToggleRole={toggleUserRole}
      />
      <main className="flex-1">
        {view === 'home' && <Home lang={lang} currency={currency} onNavigate={navigate} />}
        {view === 'detail' && <ServiceDetail id={selectedId} currency={currency} lang={lang} onNavigate={navigate} user={user} />}
        {view === 'profile' && <ProfilePage id={selectedId} onNavigate={navigate} user={user} />}
      </main>
      <Footer />
      <AuthModal isOpen={showAuth} onClose={() => setShowAuth(false)} onLogin={handleLogin} />
    </div>
  );
}