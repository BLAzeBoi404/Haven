import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-[#004d40] text-white py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-2xl font-black mb-4">HAVEN</h3>
          <p className="text-green-100 text-sm">Ваш надійний партнер у пошуку найкращих послуг та спеціалістів по всьому світу.</p>
        </div>
        <div>
          <h4 className="font-bold mb-4">Компанія</h4>
          <ul className="space-y-2 text-sm text-green-100">
            <li className="hover:text-white cursor-pointer">Про нас</li>
            <li className="hover:text-white cursor-pointer">Кар'єра</li>
            <li className="hover:text-white cursor-pointer">Блог</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-4">Підтримка</h4>
          <ul className="space-y-2 text-sm text-green-100">
            <li className="hover:text-white cursor-pointer">Допомога клієнтам</li>
            <li className="hover:text-white cursor-pointer">Правила безпеки</li>
            <li className="hover:text-white cursor-pointer">Контакти</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-4">Умови</h4>
          <ul className="space-y-2 text-sm text-green-100">
            <li className="hover:text-white cursor-pointer">Політика конфіденційності</li>
            <li className="hover:text-white cursor-pointer">Умови використання</li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 mt-8 pt-8 border-t border-green-800 text-sm text-green-200 text-center">
        © 2026 Haven. Всі права захищені.
      </div>
    </footer>
  );
}