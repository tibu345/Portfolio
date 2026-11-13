import { motion } from 'motion/react';
import { ArrowRight, ChevronDown, Linkedin } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import StaticBackdrop from '@/components/ui/StaticBackdrop';
import { LINKEDIN_URL, PROFILE } from '@/data/profile';
import { fadeUp, maskLine, staggerContainer } from '@/lib/motion';
import { HERO_SPHERE_ANCHOR_ID, HERO_TERMINAL_ID, heroSignal } from '@/lib/sceneSignal';
import Terminal from './Terminal';

const FACTS = [PROFILE.location, `Graduating ${PROFILE.graduation}`, PROFILE.focus];

/** Tells the 3D scene when the terminal's last command has run, so the sphere appears to be its output. */
const reportTerminal = (finished: boolean) => {
  heroSignal.terminalFinished = finished;
};

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-svh flex-col justify-center overflow-hidden pb-16 pt-28 sm:pt-32 [@media(max-height:30rem)]:pt-24">
      <StaticBackdrop />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="container relative mx-auto grid gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-12"
      >
        <div className="max-w-3xl">
          <motion.p variants={fadeUp} className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-primary/25 bg-primary/5 px-3 py-1.5 text-xs font-medium text-primary backdrop-blur sm:mb-8 sm:px-4">
            <span className="relative flex size-2 shrink-0">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            {PROFILE.status}
          </motion.p>

          <h1 className="text-display-xl font-display font-bold">
            {/* Padding keeps descenders inside the mask; the negative margin gives the space back. */}
            <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
              <motion.span variants={maskLine} className="block">
                {PROFILE.name}
              </motion.span>
            </span>
            <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
              <motion.span variants={maskLine} className="block font-serif font-medium italic text-primary">
                {PROFILE.role}
              </motion.span>
            </span>
          </h1>

          <motion.p variants={fadeUp} className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:mt-8 sm:text-lg md:text-xl">
            {PROFILE.summary}
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex max-w-sm flex-col items-stretch gap-3 sm:mt-10 sm:max-w-none sm:flex-row sm:items-center">
            <ButtonLink href="#projects" size="lg" className="group">
              View projects
              <ArrowRight size={18} aria-hidden className="transition-transform group-hover:translate-x-1" />
            </ButtonLink>
            <ButtonLink href="#contact" variant="ghost" size="lg">
              Contact
            </ButtonLink>
            <ButtonLink href={LINKEDIN_URL} target="_blank" rel="noreferrer" variant="ghost" size="lg">
              <Linkedin size={16} aria-hidden />
              LinkedIn
            </ButtonLink>
          </motion.div>

          <motion.ul variants={fadeUp} className="mt-10 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-wider text-muted-foreground sm:mt-12">
            {FACTS.map((fact) => (
              <li key={fact} className="flex items-center gap-2">
                <span aria-hidden className="size-1 rounded-full bg-primary" />
                {fact}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Right column: the terminal runs, then its last command "generates" the sphere above it. */}
        <div className="flex min-w-0 flex-col gap-6 lg:justify-end">
          <div
            id={HERO_SPHERE_ANCHOR_ID}
            aria-hidden
            className="pointer-events-none absolute -right-20 -top-32 size-56 sm:size-72 lg:static lg:size-auto lg:min-h-64 lg:flex-1"
          />
          <motion.div variants={fadeUp}>
            <Terminal id={HERO_TERMINAL_ID} onFinishedChange={reportTerminal} />
          </motion.div>
        </div>
      </motion.div>

      <a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-muted-foreground transition-colors hover:text-primary md:[@media(min-height:44rem)]:block print:hidden"
      >
        <ChevronDown size={24} className="animate-bounce motion-reduce:animate-none" />
      </a>
    </section>
  );
}
