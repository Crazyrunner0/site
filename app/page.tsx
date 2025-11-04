'use client';

import Link from 'next/link';
import { useT } from '@/app/lib/use-t';
import { CostCalculator } from '@/app/components/cost-calculator';
import { CommentsForm } from '@/app/components/comments-form';

export default function Home() {
  const t = useT();

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              {t('hero.title')}
            </h1>
            <p className="text-lg md:text-xl text-blue-100">
              {t('hero.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link
                href="/projects"
                className="px-8 py-3 bg-white text-blue-600 font-bold rounded-lg hover:bg-blue-50 transition-colors"
              >
                {t('hero.cta')}
              </Link>
              <a
                href="#usp"
                className="px-8 py-3 border-2 border-white text-white font-bold rounded-lg hover:bg-blue-700 transition-colors"
              >
                {t('hero.explore')}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* USP Section */}
      <section id="usp" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t('usp.title')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { key: 'quality' },
              { key: 'speed' },
              { key: 'cost' },
              { key: 'support' },
            ].map((item) => (
              <div
                key={item.key}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <div className="text-2xl">
                    {item.key === 'quality' && '✓'}
                    {item.key === 'speed' && '⚡'}
                    {item.key === 'cost' && '💰'}
                    {item.key === 'support' && '🤝'}
                  </div>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {t(`usp.${item.key}`)}
                </h3>
                <p className="text-gray-600">
                  {t(`usp.${item.key}.desc`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cost Calculator */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {t('calc.title')}
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Use our AI-powered calculator to get instant quotes. Transparent pricing with volume discounts.
              </p>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">✓</span>
                  <span>Instant calculations</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">✓</span>
                  <span>Volume-based discounts</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">✓</span>
                  <span>Delivery time estimates</span>
                </li>
              </ul>
            </div>
            <CostCalculator />
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section id="technology" className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {t('tech.title')}
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              We are recognized innovators in advanced manufacturing with multiple patents and industry certifications.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <a
              href="#"
              className="bg-gray-800 hover:bg-gray-700 p-8 rounded-lg transition-colors"
            >
              <div className="text-3xl mb-4">📜</div>
              <h3 className="text-xl font-bold mb-2">{t('tech.patents')}</h3>
              <p className="text-gray-400">12+ patents pending in manufacturing optimization</p>
            </a>

            <a
              href="#"
              className="bg-gray-800 hover:bg-gray-700 p-8 rounded-lg transition-colors"
            >
              <div className="text-3xl mb-4">📚</div>
              <h3 className="text-xl font-bold mb-2">{t('tech.publications')}</h3>
              <p className="text-gray-400">Published research in precision engineering journals</p>
            </a>

            <a
              href="#"
              className="bg-gray-800 hover:bg-gray-700 p-8 rounded-lg transition-colors"
            >
              <div className="text-3xl mb-4">🏗️</div>
              <h3 className="text-xl font-bold mb-2">{t('tech.skolkovo')}</h3>
              <p className="text-gray-400">Official Skolkovo Innovation Center resident</p>
            </a>
          </div>
        </div>
      </section>

      {/* Comments Section */}
      <section className="py-20 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <CommentsForm />
        </div>
      </section>
    </main>
  );
}
