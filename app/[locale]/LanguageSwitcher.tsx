"use client";

import { usePathname, useRouter } from "next/navigation";

export default function LanguageSwitcher({
  currentLocale,
}: {
  currentLocale: string;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const otherLocale = currentLocale === "ar" ? "en" : "ar";

  // Replace current locale segment with the other locale
  const newPath = pathname.replace(`/${currentLocale}`, `/${otherLocale}`);
  // const newPath = window.location.pathname.replace(`/${currentLocale}`, `/${otherLocale}`);

  const switchLanguage = () => {
    router.push(newPath);
    // window.location.href = newPath;
  };

  return (
    <button
      onClick={switchLanguage}
      className="px-2 py-1 text-sm hover:bg-gray-100 rounded text-black cursor-pointer"
    >
      {otherLocale.toUpperCase()}
    </button>
  );
}
