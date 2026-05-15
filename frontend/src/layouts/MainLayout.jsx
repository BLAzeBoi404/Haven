import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function MainLayout({ children, navbarProps }) {
  return (
    <div className="min-h-screen flex flex-col selection:bg-amber-200 selection:text-amber-900">
      <Navbar {...navbarProps} />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
}
