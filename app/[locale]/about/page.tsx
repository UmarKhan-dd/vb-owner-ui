'use client';

import { useTranslations } from 'next-intl';
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import {useParams} from 'next/navigation';
import QRCodeGenerator from '../components/QRCodeGenerator';

export default function AboutPage() {
  const { locale } = useParams() as { locale: string };
  const t = useTranslations();

  const appVersion = '0.1.0'; // From package.json
  const appName = 'ActiveZoneSports';

  return (
    <div className={`flex h-screen bg-gray-50`}>
      <Sidebar locale={locale} />

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <Header title={t('pages.bookings.title')} locale={locale} />
        <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{t('pages.about.title')}</h1>
          </div>

          <div className="bg-white shadow-lg rounded-lg overflow-hidden">
            <div className="px-6 py-8">
              {/* App Info */}
              <div className="text-center mb-8">
                <h2 className="text-2xl font-semibold text-gray-800 mb-2">{appName}</h2>
                <p className="text-gray-600">
                  {t('pages.about.version')}: {appVersion}
                </p>
                <p className="text-gray-600 mt-2">
                  {t('pages.about.designedBy')}{' '}
                  <a
                    href="https://www.dimensiond.io"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#0B5E3B] hover:underline"
                  >
                    DimensionD Inc.
                  </a>
                </p>
              </div>

              {/* Download Expo Go */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center">{t('pages.about.downloadExpoGo')}</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* App Store */}
                  <a
                    href="https://apps.apple.com/app/expo-go/id982107779"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <svg className="w-12 h-12 mb-2" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                    </svg>
                    <span className="text-sm font-medium">App Store</span>
                  </a>

                  {/* Google Play */}
                  <a
                    href="https://play.google.com/store/apps/details?id=host.exp.exponent"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <svg className="w-12 h-12 mb-2" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M3 20.5V3.5C3 2.91 3.34 2.39 3.84 2.15L13.69 12L3.84 21.85C3.34 21.61 3 21.09 3 20.5Z"/>
                      <path d="M16.81 15.12L6.05 21.34L14.54 12.85L16.81 15.12Z"/>
                      <path d="M20.16 10.81C20.5 11.08 20.75 11.53 20.75 12C20.75 12.47 20.5 12.92 20.16 13.19L17.89 14.5L15.39 12L17.89 9.5L20.16 10.81Z"/>
                      <path d="M6.05 2.66L16.81 8.88L14.54 11.15L6.05 2.66Z"/>
                    </svg>
                    <span className="text-sm font-medium">Google Play</span>
                  </a>

                  {/* Huawei AppGallery */}
                  <a
                    href="https://appgallery.huawei.com/app/C100126099"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <svg className="w-12 h-12 mb-2" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                    </svg>
                    <span className="text-sm font-medium">AppGallery</span>
                  </a>
                </div>
              </div>

              {/* QR Codes */}
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center">{t('pages.about.scanToInstall')}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Manager App */}
                  <div className="text-center">
                    <h4 className="text-lg font-medium text-gray-700 mb-4">{t('pages.about.managerApp')}</h4>
                    <a href="https://expo.dev/accounts/rzubairy/projects/manager-mobile/builds/0afa87f4-ccf4-45a3-9d28-e7ad782e38a6">
                      <QRCodeGenerator value="https://expo.dev/accounts/rzubairy/projects/manager-mobile/builds/0afa87f4-ccf4-45a3-9d28-e7ad782e38a6" size={200} />
                    </a>
                  </div>

                  {/* Player App */}
                  <div className="text-center">
                    <h4 className="text-lg font-medium text-gray-700 mb-4">{t('pages.about.playerApp')}</h4>
                    <a href="https://expo.dev/accounts/rzubairy/projects/manager-mobile/builds/0afa87f4-ccf4-45a3-9d28-e7ad782e38a6">
                      <QRCodeGenerator value="https://expo.dev/accounts/rzubairy/projects/manager-mobile/builds/0afa87f4-ccf4-45a3-9d28-e7ad782e38a6" size={200} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
