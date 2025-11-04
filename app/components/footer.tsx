'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useT } from '@/app/lib/use-t';

export function Footer() {
  const [isMounted, setIsMounted] = useState(false);
  const t = useT();

  useEffect(() => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-4">TECH</h3>
            <p className="text-gray-400 text-sm">
              Advanced manufacturing solutions with AI-powered optimization
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">{t('nav.home')}</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">{t('usp.quality')}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{t('usp.speed')}</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">{t('nav.projects')}</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link href="/projects" className="hover:text-white transition-colors">{t('project.case1.title')}</Link></li>
              <li><Link href="/projects" className="hover:text-white transition-colors">{t('project.case2.title')}</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">{t('footer.contact')}</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>Email: <a href="mailto:info@tech.com" className="hover:text-white transition-colors">info@tech.com</a></li>
              <li>Phone: <a href="tel:+1234567890" className="hover:text-white transition-colors">+1 (234) 567-890</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-gray-400 text-sm">
            &copy; {t('footer.year')} TECH. {t('footer.rights')}
          </p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">GitHub</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">Twitter</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
