import {getRequestConfig} from 'next-intl/server';

const supportedLocales = ['en', 'ar'] as const;
const DEFAULT_LOCALE = 'ar';

export default getRequestConfig(async ({locale}) => {
  let resolvedLocale = locale ?? DEFAULT_LOCALE;

  if (!supportedLocales.includes(resolvedLocale as any)) {
    resolvedLocale = DEFAULT_LOCALE;
  }

  console.log('REQUEST LOCALE:', locale);
  console.log('RESOLVED LOCALE:', resolvedLocale);
  
  return {
    locale: resolvedLocale,
    messages: (await import(`../messages/${resolvedLocale}.json`)).default
  };
});
