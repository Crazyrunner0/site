'use client';

import Link from 'next/link';
import { useT } from '@/app/lib/use-t';
import { DeliveryCalculator } from './delivery-calculator';
import { CostCalculator } from './cost-calculator';

interface ProjectSpec {
  label: string;
  value: string;
}

interface Project {
  titleKey: string;
  descKey: string;
  icon: string;
  fullDescription: string;
  challenge: string;
  solution: string;
  results: string[];
  specs: ProjectSpec[];
  gallery: string[];
}

interface ProjectDetailContentProps {
  project: Project;
}

export function ProjectDetailContent({ project }: ProjectDetailContentProps) {
  const t = useT();

  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Header */}
        <div className="mb-12">
          <Link href="/projects" className="text-blue-600 hover:text-blue-700 mb-4 inline-block">
            ← Back to projects
          </Link>
          <div className="flex items-start gap-6 mb-8">
            <div className="text-6xl">{project.icon}</div>
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                {t(project.titleKey)}
              </h1>
              <p className="text-lg text-gray-600">
                {t(project.descKey)}
              </p>
            </div>
          </div>
        </div>

        {/* Full Description */}
        <div className="bg-blue-50 rounded-lg p-8 mb-16">
          <p className="text-lg text-gray-700 mb-6">{project.fullDescription}</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-bold text-gray-900 mb-2">Challenge</h3>
              <p className="text-gray-600 text-sm">{project.challenge}</p>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-2">Solution</h3>
              <p className="text-gray-600 text-sm">{project.solution}</p>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-2">Results</h3>
              <ul className="text-gray-600 text-sm space-y-1">
                {project.results.map((result, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-green-600">✓</span>
                    <span>{result}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Gallery */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">{t('project.gallery')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {project.gallery.map((img, idx) => (
              <div
                key={idx}
                className="w-full h-48 bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg flex items-center justify-center"
              >
                <div className="text-center text-gray-600">
                  <div className="text-3xl mb-2">📷</div>
                  <p className="text-sm">{img}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Specifications */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">{t('project.specs')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {project.specs.map((spec, idx) => (
              <div key={idx} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <p className="text-sm font-semibold text-gray-600">{spec.label}</p>
                <p className="text-lg font-bold text-gray-900">{spec.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Calculators Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Get Your Quote</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <CostCalculator />
            <DeliveryCalculator />
          </div>
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to start a similar project?</h2>
          <p className="mb-6 text-blue-100">
            Our team is ready to help you bring your project to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-white text-blue-600 font-bold rounded-lg hover:bg-blue-50 transition-colors">
              Contact Us
            </button>
            <Link
              href="/projects"
              className="px-8 py-3 border-2 border-white text-white font-bold rounded-lg hover:bg-blue-700 transition-colors"
            >
              View More Projects
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
