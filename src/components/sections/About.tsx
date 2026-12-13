import { motion } from 'motion/react';
import Picture from '@/components/ui/Picture';
import Section from '@/components/ui/Section';
import SectionHeader from '@/components/ui/SectionHeader';
import { PROFILE } from '@/data/profile';
import { WORKING_STYLE } from '@/data/skills';
import { fadeUp, inViewOnce, staggerContainer } from '@/lib/motion';
import profileImg from '@/assets/profile.jpeg?portrait';

const FACTS: [label: string, value: string][] = [
  ['Location', PROFILE.location],
  ['Graduation', PROFILE.graduation],
  ['Focus', PROFILE.focus],
  ['Availability', PROFILE.availability],
];

export default function About() {
  return (
    <Section id="about" tone="band">
      <SectionHeader eyebrow="About" title="Computer engineer, focused on AI and backend software." />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={inViewOnce}
        className="grid gap-10 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] md:gap-14"
      >
        <motion.div variants={fadeUp}>
          <p className="text-pretty text-lg leading-relaxed text-foreground lg:text-xl">
            Senior Computer Engineering student at the Lebanese American University, focused on AI software engineering, backend
            development, and machine learning.
          </p>
          <p className="mt-5 text-pretty leading-relaxed text-muted-foreground">
            I enjoy translating technical complexity into reliable, well-structured solutions that teams can build on, especially
            when serving community needs through technology. I am looking for engineering roles across AI software and backend
            development, with infrastructure-minded problem solving and technically rigorous product work.
          </p>
        </motion.div>

        <motion.div variants={fadeUp}>
          <figure className="group overflow-hidden rounded-xl border border-border/60 bg-surface">
            <Picture
              picture={profileImg}
              sizes="(min-width: 768px) 24rem, 100vw"
              alt="Workstation with logic-circuit and system-on-chip diagrams on the monitor and a development board on the desk"
              className="aspect-[16/10] w-full object-cover grayscale transition duration-500 group-hover:grayscale-0"
            />
          </figure>
          <dl className="mt-6 space-y-2.5 text-sm">
            {FACTS.map(([label, value]) => (
              <div key={label} className="grid grid-cols-[7.5rem_minmax(0,1fr)] gap-4">
                <dt className="eyebrow pt-0.5 text-[11px]">{label}</dt>
                <dd className="text-foreground">{value}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </motion.div>

      <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={inViewOnce} className="mt-16 sm:mt-20">
        <h3 className="eyebrow mb-6">How I work</h3>
        <ol className="grid gap-x-10 gap-y-8 md:grid-cols-3">
          {WORKING_STYLE.map(({ title, description }, i) => (
            <motion.li key={title} variants={fadeUp}>
              <p className="font-mono text-xs text-primary">{String(i + 1).padStart(2, '0')}</p>
              <h4 className="mt-3 font-semibold">{title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
            </motion.li>
          ))}
        </ol>
      </motion.div>
    </Section>
  );
}
