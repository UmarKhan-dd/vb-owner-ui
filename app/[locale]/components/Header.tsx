'use client';

import { useState } from 'react';
import {useTranslations} from 'next-intl';
import LanguageSwitcher from "../LanguageSwitcher";

interface HeaderProps {
  title: string;
  locale: string;
  onLogout?: () => Promise<void>;
  userName?: string;
}

export default function Header({ title, locale, onLogout, userName }: HeaderProps) {
  const t = useTranslations();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    if (onLogout) {
      await onLogout();
    }
  };

  return (
    <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-8">
      <h2 className="text-xl font-semibold text-gray-800">{title}</h2>
      <div className="flex items-center gap-4">
        <LanguageSwitcher currentLocale={locale} />

        <button className="p-2 text-gray-400 hover:text-gray-600">🔔</button>
        <div className="relative">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex items-center gap-2 h-8 w-8 bg-gray-200 rounded-full hover:bg-gray-300 transition-colors px-3"
          >
            <span className="text-xs font-medium text-gray-700">
              {'U'}
            </span>
          </button>
          {menuOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 z-50">
              <div className="py-1">
                <div className="px-4 py-2 text-sm text-gray-500 border-b border-gray-100">
                  {'Guest User'}
                </div>
                <button 
                  onClick={handleLogout}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  {t('common.logout')}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
