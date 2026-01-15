'use client';

import {useTranslations} from 'next-intl';
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import {useParams} from 'next/navigation';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function Settings() {
  const params = useParams();
  const locale = params.locale as string;
  const t = useTranslations();
  
  return (
    <div className={`flex h-screen bg-gray-50`}>
      {/* Sidebar */}
      <Sidebar locale={locale} />

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {/* Header */}
        <Header title={t('pages.settings.title')} locale={locale} />

        <div className="p-8">
          <h3 className="text-lg font-semibold mb-4">{t('pages.settings.title')}</h3>
          <p className="text-gray-600">{t('pages.settings.settingsDescription')}</p>

          {/* Language Settings */}
          <div className="mt-8">
            <h4 className="text-md font-medium mb-4">{t('pages.settings.languageSection')}</h4>
            <div className="space-y-2">
              <button className="px-4 py-2 bg-[#0B5E3B] text-white rounded-lg">{t('common.english')}</button>
              <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg ml-2">{t('common.arabic')}</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
