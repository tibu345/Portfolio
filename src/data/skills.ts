import { Brain, Code2, Cpu, Database, Wrench } from 'lucide-react';
import type { Language, SkillGroup, WorkingStyle } from '@/types';

export const SKILL_GROUPS: SkillGroup[] = [
  { category: 'Programming', icon: Code2, skills: ['Python', 'C++', 'Java', 'C', 'TypeScript'] },
  { category: 'AI & ML', icon: Brain, skills: ['Machine Learning', 'Deep Learning', 'PyTorch', 'Computer Vision', 'YOLO', 'Feature Engineering', 'LLMs & RAG'] },
  { category: 'Data', icon: Database, skills: ['SQL', 'MySQL', 'NumPy', 'OpenCV', 'EDA'] },
  { category: 'Systems & Hardware', icon: Cpu, skills: ['Linux', 'Bash', 'VHDL', 'Verilog', 'MATLAB', 'LTE / Networking'] },
  { category: 'Tools & Frameworks', icon: Wrench, skills: ['Git', 'GitHub', 'React', 'FastAPI', 'Tailwind'] },
];

export const LANGUAGES: Language[] = [
  { name: 'Arabic', level: 'C1', proficiency: 'Native / fluent communication', score: 5 },
  { name: 'French', level: 'B2', proficiency: 'Professional working proficiency', score: 4 },
  { name: 'English', level: 'B2', proficiency: 'Professional working proficiency', score: 4 },
];

export const WORKING_STYLE: WorkingStyle[] = [
  {
    title: 'Analytical',
    description: 'I break problems down, debug methodically, and keep solutions structured enough for the next person to maintain.',
  },
  {
    title: 'Collaborative',
    description: 'Shaped by team projects, peer reviews, and club work in the IEEE AI Club and the Software Engineering Club, where clear communication matters.',
  },
  {
    title: 'Adaptable',
    description: 'I move between backend, ML, electronics, and systems work quickly, without losing depth.',
  },
];
