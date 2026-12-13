import type { Project, ProjectCategory } from '@/types';

import cedarsImg from '@/assets/cedars.png?cover';
import docucaptionImg from '@/assets/Docucaption.png?cover';
import istidlalImg from '@/assets/istidlal-v2.png?cover';
import kernelImg from '@/assets/kernel.png?cover';
import wasteProjectImg from '@/assets/waste-project.png?cover';

export const PROJECT_CATEGORIES: { id: ProjectCategory; label: string }[] = [
  { id: 'software', label: 'Software' },
  { id: 'ml', label: 'ML' },
  { id: 'hardware', label: 'Hardware' },
];

/**
 * Shown as large case studies.
 * TODO(sami): each of these would land harder with one measured result in `impact`
 * (e.g. detection accuracy, documents processed, time saved). Add real numbers only.
 */
export const FEATURED_PROJECTS: Project[] = [
  {
    title: 'Smart Waste Monitoring System',
    tagline: 'Computer vision that checks whether municipal waste was actually collected.',
    description:
      'A computer vision pipeline that uses YOLO to detect garbage trucks and waste bags, combined with sensor data to optimise municipal collection routes and reduce illegal dumping.',
    category: 'ml',
    tags: ['Computer Vision', 'YOLO', 'Analytics', 'Sensors'],
    image: wasteProjectImg,
    pipeline: ['Camera feed', 'YOLO detection', 'Event detection', 'Route analytics'],
    highlights: [
      'YOLO-based detection of garbage trucks and waste bags',
      'Sensor data integrated to optimise collection routes',
      'Real-time event detection workflow for monitoring accumulation',
    ],
    impact: 'Proposed a system to verify garbage collection events and monitor waste accumulation in real time.',
  },
  {
    title: 'Docucaption',
    tagline: 'Captions and cross-references for Word documents, without the manual work.',
    description:
      'A Word document automation platform for academic and professional writing. It finds the figures and tables in a DOCX file, generates captions you can edit, and exports a corrected document.',
    category: 'software',
    tags: ['Word Automation', 'DOCX', 'Academic Tool', 'Productivity'],
    image: docucaptionImg,
    pipeline: ['Upload DOCX', 'Find figures & tables', 'Edit captions', 'Export with Word fields'],
    demo: 'https://tibu345.github.io/DocuCaption-Pro/',
    highlights: [
      'Detects figures and tables inside DOCX files',
      'Generates editable captions',
      'Exports with native Microsoft Word fields, so numbering keeps working',
    ],
    impact: 'Automated the tedious process of captioning and cross-referencing in academic and professional documents.',
  },
  {
    title: 'Simple Mini-Kernel Simulator',
    tagline: 'Operating-system internals you can watch run.',
    description:
      'A kernel simulator that models process management, CPU scheduling, and memory behaviour, with a teaching-oriented CLI and GUI for visualising what the OS is doing.',
    category: 'software',
    tags: ['C', 'Python', 'PyQt', 'ctypes'],
    image: kernelImg,
    // TODO(sami): inferred from the tech tags (PyQt, ctypes, C). Correct it if the layers differ.
    pipeline: ['CLI / PyQt GUI', 'ctypes bridge', 'C kernel core', 'Scheduler & memory'],
    github: 'https://github.com/tibu345/OSproj',
    highlights: [
      'FCFS, Round Robin, and Priority scheduling',
      'Process management and memory behaviour modelling',
      'CLI and GUI built for teaching',
    ],
    impact: 'Implemented FCFS, Round Robin, and Priority scheduling with memory management.',
  },
];

export const MORE_PROJECTS: Project[] = [
  {
    title: 'ISTIDLAL',
    description:
      'Educational platform for science and tech discovery. Turns curated YouTube content into structured topics with deterministic learning paths for students.',
    category: 'software',
    tags: ['Next.js', 'TypeScript', 'Prisma', 'SQLite'],
    image: istidlalImg,
    github: 'https://github.com/tibu345/ISTIDLAL',
  },
  {
    title: 'Cedar Heights',
    description:
      'Real estate landing page concept for property development pitches: residences, location, amenities, galleries, inquiries, and site visit booking in a single page.',
    category: 'software',
    tags: ['React', 'Vite', 'Tailwind'],
    image: cedarsImg,
    demo: 'https://tibu345.github.io/cedar-heights/',
  },
];
