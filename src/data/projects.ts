import { Cog, ShoppingBag, Sun } from 'lucide-react';
import type { Project, ProjectCategory } from '@/types';

import cedarsImg from '@/assets/cedars.png?cover';
import docucaptionImg from '@/assets/Docucaption.png?cover';
import headerImg from '@/assets/header.png?cover';
import istidlalImg from '@/assets/istidlal-v2.png?cover';
import kernelImg from '@/assets/kernel.png?cover';
import samLibrariesImg from '@/assets/sam-libraries.png?cover';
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
    title: 'Food Delivery User Behavior Prediction',
    description:
      'ML pipeline estimating order completion from session behaviour and promotions, built in a competitive data science setting. Models tuned with ROC-AUC, cross-validation, and hyperparameter search.',
    category: 'ml',
    tags: ['Python', 'Machine Learning', 'Feature Engineering', 'EDA'],
    image: headerImg,
    github: 'https://github.com/tibu345/AUC-hunters',
  },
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
    title: 'SAM-Libraries',
    description:
      'Database-driven platform for managing inventory and transactions, with FastAPI backend services behind an Angular administrative interface.',
    category: 'software',
    tags: ['FastAPI', 'Python', 'MySQL', 'Angular'],
    image: samLibrariesImg,
    github: 'https://github.com/tibu345/SAM-Libraries-',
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
  {
    title: '961-STORE',
    description: 'Collaborative e-commerce platform supporting end-to-end shopping workflows, delivered iteratively as a team.',
    category: 'software',
    tags: ['React', 'Node.js', 'MongoDB', 'JavaScript'],
    icon: ShoppingBag,
    github: 'https://github.com/tibu345/961Store',
  },
  {
    title: 'Car Transmission System',
    description:
      'Transmission control system designed and simulated with state-machine driven control, applying sequential logic and verification practices.',
    category: 'hardware',
    tags: ['Verilog', 'Digital Logic', 'Simulation'],
    icon: Cog,
  },
  {
    title: 'Solar Panel Tracker',
    description:
      'Automated tracker that adjusts panel orientation using light sensors, actuator control, and closed-loop logic.',
    category: 'hardware',
    tags: ['Electronics', 'Control Systems', 'Sensors'],
    icon: Sun,
  },
];
