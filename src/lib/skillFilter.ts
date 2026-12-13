import { useSyncExternalStore } from 'react';
import { FEATURED_PROJECTS, MORE_PROJECTS } from '@/data/projects';
import type { Project } from '@/types';

/**
 * Lets the Skills section filter the Projects section: clicking a skill shows the projects that
 * used it. A skill matches a project when the project's tags contain it (or one of its aliases).
 */
const ALIASES: Record<string, string[]> = {
  SQL: ['MySQL', 'SQLite'],
  'Machine Learning': ['YOLO'],
};

const ALL_PROJECTS = [...FEATURED_PROJECTS, ...MORE_PROJECTS];

export function usesSkill(project: Project, skill: string): boolean {
  const wanted = [skill, ...(ALIASES[skill] ?? [])].map((name) => name.toLowerCase());
  return project.tags.some((tag) => wanted.includes(tag.toLowerCase()));
}

export function projectCountFor(skill: string): number {
  return ALL_PROJECTS.filter((project) => usesSkill(project, skill)).length;
}

let selected: string | null = null;
const listeners = new Set<() => void>();

export function setSkillFilter(skill: string | null) {
  selected = skill;
  listeners.forEach((notify) => notify());
}

/** The skill currently used to filter projects, or null. */
export function useSkillFilter(): string | null {
  return useSyncExternalStore(
    (notify) => {
      listeners.add(notify);
      return () => listeners.delete(notify);
    },
    () => selected,
    () => null,
  );
}
