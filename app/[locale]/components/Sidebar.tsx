'use client';

import { useTranslations } from 'next-intl';
import { localePath } from '@/lib/locale';
import { usePathname, useRouter } from 'next/navigation';

interface SidebarProps {
  locale: string;
}

export default function Sidebar({ locale }: SidebarProps) {
  const t = useTranslations();
  const pathname = usePathname();
  const router = useRouter();

  // Check for guest mode
  const isGuestMode = typeof window !== 'undefined' && 
    document.cookie.includes('guest-mode=true');

  const menuItems = [
    { path: '/', key: 'dashboard' },
    { path: '/venues', key: 'venues' },
    { path: '/bookings', key: 'bookings' },
    { path: '/events', key: 'events' },
    { path: '/financials', key: 'financials' },
    { path: '/settings', key: 'settings' },
    { path: '/about', key: 'about' },
  ];

  const handleLogout = async () => {
    // Clear guest mode cookie if exists
    if (typeof window !== 'undefined') {
      document.cookie = 'guest-mode=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
    }
    
    // Redirect to login
    router.push(`/${locale}/login`);
  };

  const socialLinks = [
    {
      name: 'YouTube',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.498 6.186a2.999 2.999 0 0 0-2.11-2.122C19.634 3.545 12 3.545 12 3.545s-7.634 0-9.388.519A2.999 2.999 0 0 0 .502 6.186C0 7.942 0 12 0 12s0 4.058.502 5.814a2.999 2.999 0 0 0 2.11 2.122C4.366 20.455 12 20.455 12 20.455s7.634 0 9.388-.519a2.999 2.999 0 0 0 2.11-2.122C24 16.058 24 12 24 12s0-4.058-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
        </svg>
      ),
      url: 'https://youtube.com/@activezonesports'
    },
    {
      name: 'Twitter',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
        </svg>
      ),
      url: 'https://twitter.com/activezonesports'
    },
    {
      name: 'Facebook',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      ),
      url: 'https://facebook.com/activezonesports'
    },
    {
      name: 'LinkedIn',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      ),
      url: 'https://linkedin.com/company/activezonesports'
    }
  ];

  return (
    <aside className="w-64 bg-[#0B5E3B] text-white hidden md:flex flex-col">
      <div className="p-6">
        <h1 className="text-2xl font-bold">{t('title')}</h1>
      </div>
      
      <nav className="flex-1 px-4">
        {menuItems.map((item) => {
          const isActive = pathname === `/${locale}${item.path}`;
          return (
            <a
              key={item.key}
              href={localePath(locale, item.path)}
              className={`flex items-center px-4 py-3 rounded-lg mb-2 ${
                isActive
                  ? 'bg-white/10 font-medium'
                  : 'hover:bg-white/5 text-gray-200'
              }`}
            >
              <span>{t(item.key)}</span>
            </a>
          );
        })}
        
        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="flex items-center w-full px-4 py-3 rounded-lg mb-2 hover:bg-white/5 text-gray-200 text-left"
        >
          <span>{t('common.logout')}</span>
        </button>
      </nav>

      {/* Social Media Links */}
      <div className="px-4 py-6 border-t border-white/10">
        <p className="text-xs text-gray-300 mb-3">{t('common.followUs')}</p>
        <div className="flex space-x-3">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg hover:bg-white/10 transition-colors"
              aria-label={social.name}
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>
    </aside>
  );
}
