import { motion } from 'motion/react';
import { Languages as LanguagesIcon, type LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import Section from '@/components/ui/Section';
import SectionHeader from '@/components/ui/SectionHeader';
import { LANGUAGES, SKILL_GROUPS } from '@/data/skills';
import { fadeUp, inViewOnce, staggerContainer } from '@/lib/motion';
import { projectCountFor, setSkillFilter, useSkillFilter } from '@/lib/skillFilter';
import { cn } from '@/lib/utils';

/** A skill. If any project used it, it is shown in the accent colour and filters the Projects section. */
function Skill({ skill, active }: { skill: string; active: boolean }) {
  const count = projectCountFor(skill);
  if (count === 0) return <span className="text-muted-foreground">{skill}</span>;

  const select = () => {
    setSkillFilter(skill);
    document.getElementById('projects')?.scrollIntoView();
  };

  return (
    <button
      type="button"
      onClick={select}
      aria-label={`${skill}: show ${count} ${count === 1 ? 'project' : 'projects'}`}
      className={cn('inline-flex h-8 items-center text-primary underline-offset-4 transition-colors hover:text-foreground hover:underline', active && 'font-medium underline')}
    >
      {skill}
    </button>
  );
}

/** One row of the skills table: the category on the left, its skills on the right. */
function Row({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: ReactNode }) {
  return (
    <motion.div variants={fadeUp} className="grid gap-2 py-5 md:grid-cols-[14rem_minmax(0,1fr)] md:items-center md:gap-10">
      <dt className="flex items-center gap-2.5 text-sm font-semibold">
        <Icon size={16} aria-hidden className="text-primary" />
        {title}
      </dt>
      <dd>
        <ul className="flex flex-wrap items-center gap-x-5 text-sm [&>li]:flex [&>li]:min-h-8 [&>li]:items-center">{children}</ul>
      </dd>
    </motion.div>
  );
}

export default function Skills() {
  const activeSkill = useSkillFilter();

  return (
    <Section id="skills">
      <SectionHeader
        eyebrow="Skills"
        title="Tools I work with"
        description={
          <>
            From silicon to source code. <span className="text-primary">Highlighted</span> skills link to the projects that used them.
          </>
        }
      />

      {/* Faint rules between rows keep the table readable without boxing it in. */}
      <motion.dl
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={inViewOnce}
        className="divide-y divide-foreground/10 border-y border-foreground/10"
      >
        {SKILL_GROUPS.map(({ category, icon, skills }) => (
          <Row key={category} icon={icon} title={category}>
            {skills.map((skill) => (
              <li key={skill}>
                <Skill skill={skill} active={skill === activeSkill} />
              </li>
            ))}
          </Row>
        ))}

        <Row icon={LanguagesIcon} title="Languages">
          {LANGUAGES.map((lang) => (
            <li key={lang.name} className="gap-2">
              <span className="text-foreground">{lang.name}</span>
              <span className="font-mono text-xs text-primary">{lang.level}</span>
              <span className="text-xs text-muted-foreground">{lang.proficiency}</span>
            </li>
          ))}
        </Row>
      </motion.dl>
    </Section>
  );
}
