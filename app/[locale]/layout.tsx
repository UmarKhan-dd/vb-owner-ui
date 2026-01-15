export const dynamic = 'force-dynamic';

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import {NextIntlClientProvider} from 'next-intl';
import {getMessages, setRequestLocale} from 'next-intl/server';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AZS Admin",
  description: "Admin dashboard for AZS booking system",
};

function LocaleSetter({ locale }: { locale: string }) {
  if (typeof window !== 'undefined') {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
  }
  return null;
}

type LayoutParams = { locale: string };

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  //params: { locale: string }; // Promise<{ locale: string }>;
  params: LayoutParams | Promise<LayoutParams>;
}) {
  // const { locale } = params; //await params; 
  const resolvedParams = await Promise.resolve(params);
  const locale: any = resolvedParams.locale;
  setRequestLocale(locale);

  // const messages = await getMessages(locale);
  const messages = (await import(`@/messages/${locale}.json`)).default;

  // console.log('LOCALE:', locale)
  // console.log('LAYOUT LOCALE:', locale);
  // console.log('LAYOUT MESSAGES:', messages)

  const isArabic = locale ?? "ar" === 'ar';

  return (
    <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <body>
        <NextIntlClientProvider messages={messages} locale={locale}>
          {/* <LocaleSetter locale={locale} /> */}
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
