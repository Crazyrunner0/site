'use client';

import Link from 'next/link';
import { useT } from '@/app/lib/use-t';

const PROJECTS = [
  {
    id: 1,
    titleKey: 'project.case1.title',
    descKey: 'project.case1.desc',
    specs: ['Aerospace Grade', 'CNC Machining', 'Sub-micron Precision', 'Batch: 250 units'],
    materials: ['Titanium 6-4', 'Stainless Steel'],
    timeline: '6 weeks',
  },
  {
    id: 2,
    titleKey: 'project.case2.title',
    descKey: 'project.case2.desc',
    specs: ['ISO 13485', 'Biocompatible', 'FDA Certified', 'Batch: 500 units'],
    materials: ['Medical Grade Stainless', 'PEEK'],
    timeline: '8 weeks',
  },
];

export default function ProjectsPage() {
  const t = useT();

  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {t('projects.title')}
          </h1>
          <p className="text-lg text-gray-600">
            {t('projects.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {PROJECTS.map((project) => (
            <Link
              key={project.id}
              href={`/projects/${project.id}`}
            >
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow h-full">
                {/* Image Placeholder */}
                <div className="w-full h-64 bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center text-white text-5xl">
                  {project.id === 1 ? '🛰️' : '⚕️'}
                </div>

                <div className="p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-3">
                    {t(project.titleKey)}
                  </h2>
                  <p className="text-gray-600 mb-6">
                    {t(project.descKey)}
                  </p>

                  <div className="space-y-4 mb-6">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">{t('project.specs')}</h4>
                      <ul className="space-y-1">
                        {project.specs.map((spec, idx) => (
                          <li key={idx} className="text-sm text-gray-600 flex items-center gap-2">
                            <span className="text-blue-600">▸</span>
                            {spec}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">{t('project.materials')}</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.materials.map((material, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full"
                          >
                            {material}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">{t('project.timeline')}</h4>
                      <p className="text-gray-600">{project.timeline}</p>
                    </div>
                  </div>

                  <div className="text-blue-600 font-semibold hover:text-blue-700 transition-colors">
                    {t('project.view')} →
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-16 bg-blue-50 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Ready to start your project?</h2>
          <p className="text-gray-600 mb-6">
            Contact our team to discuss your specific requirements and get a custom quote.
          </p>
          <Link
            href="/"
            className="inline-block px-8 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors"
          >
            {t('hero.cta')}
          </Link>
        </div>
      </div>
    </main>
  );
}
