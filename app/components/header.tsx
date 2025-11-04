'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useT } from '@/app/lib/use-t';
import { useLocale } from '@/app/lib/locale-context';

export function Header() {
  const [isMounted, setIsMounted] = useState(false);
  const t = useT();
  const { locale, setLocale } = useLocale();

  useEffect(() => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <header className="sticky top-0 z-40 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center">
              <div className="text-2xl font-bold text-blue-600">TECH</div>
            </Link>
            <button className="px-3 py-1 rounded bg-gray-100 font-medium">EN</button>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center">
            <div className="text-2xl font-bold text-blue-600">TECH</div>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-gray-700 hover:text-blue-600 transition-colors">
              {t('nav.home')}
            </Link>
            <Link href="/projects" className="text-gray-700 hover:text-blue-600 transition-colors">
              {t('nav.projects')}
            </Link>
            <Link href="/#technology" className="text-gray-700 hover:text-blue-600 transition-colors">
              {t('nav.technology')}
            </Link>
          </nav>

          <button
            onClick={() => setLocale(locale === 'en' ? 'ru' : 'en')}
            className="px-3 py-1 rounded bg-gray-100 hover:bg-gray-200 transition-colors font-medium"
          >
            {locale === 'en' ? 'РУ' : 'EN'}
          </button>
        </div>
      </div>
    </header>
  );
}
