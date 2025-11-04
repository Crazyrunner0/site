import Link from 'next/link';
import { ProjectDetailContent } from '@/app/components/project-detail-content';

export function generateStaticParams() {
  return [
    { id: '1' },
    { id: '2' },
  ];
}

const PROJECT_DETAILS = {
  1: {
    titleKey: 'project.case1.title',
    descKey: 'project.case1.desc',
    icon: '🛰️',
    fullDescription: 'High-precision CNC machining for critical aerospace components requiring sub-micron tolerances and aerospace-grade materials.',
    challenge: 'Design and manufacture satellite attachment brackets within aerospace specifications with zero-defect requirements.',
    solution: 'Implemented multi-axis CNC machining with real-time quality monitoring and AI-optimized tool paths for maximum precision.',
    results: [
      'Zero defects achieved across 250-unit production run',
      'Delivery completed 2 weeks ahead of schedule',
      '99.8% dimensional accuracy',
      '30% cost reduction through optimization'
    ],
    specs: [
      { label: 'Material', value: 'Titanium 6-4 (Ti-6Al-4V)' },
      { label: 'Tolerances', value: '±0.001" (±0.025mm)' },
      { label: 'Surface Finish', value: 'Ra 0.8 - 3.2 µin' },
      { label: 'Production Batch', value: '250 units' },
      { label: 'Timeline', value: '6 weeks' },
    ],
    gallery: ['Aerospace Components 1', 'Aerospace Components 2', 'Aerospace Components 3'],
  },
  2: {
    titleKey: 'project.case2.title',
    descKey: 'project.case2.desc',
    icon: '⚕️',
    fullDescription: 'Biocompatible materials processing and precision assembly for FDA-certified medical device components.',
    challenge: 'Manufacture medical-grade components meeting ISO 13485 and FDA requirements with strict biocompatibility testing.',
    solution: 'Utilized specialized material handling, cleanroom processing, and comprehensive traceability systems.',
    results: [
      'FDA clearance achieved',
      'ISO 13485 certification',
      '500 units produced with 100% pass rate',
      'Ready for clinical trials'
    ],
    specs: [
      { label: 'Material', value: 'Medical Grade Stainless Steel (316L)' },
      { label: 'Biocompatibility', value: 'ISO 10993-1 Certified' },
      { label: 'Sterility', value: 'ISO 11135 Validated' },
      { label: 'Production Batch', value: '500 units' },
      { label: 'Timeline', value: '8 weeks' },
    ],
    gallery: ['Medical Device 1', 'Medical Device 2', 'Medical Device 3'],
  },
};

export default function ProjectDetailPage({ params }: { params: { id: string } }) {
  const projectId = parseInt(params.id);
  const project = PROJECT_DETAILS[projectId as keyof typeof PROJECT_DETAILS];

  if (!project) {
    return (
      <main className="min-h-screen bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Project not found</h1>
            <Link href="/projects" className="text-blue-600 hover:text-blue-700">
              Back to projects
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return <ProjectDetailContent project={project} />;
}
