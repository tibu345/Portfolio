import { motion } from 'motion/react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import StaticBackdrop from '@/components/ui/StaticBackdrop';
import { PROFILE, SOCIAL_LINKS } from '@/data/profile';
import { useSceneEnabled } from '@/hooks/useSceneEnabled';
import { fadeUp, maskLine, staggerContainer } from '@/lib/motion';
import { HERO_SPHERE_ANCHOR_ID, HERO_TERMINAL_ID } from '@/lib/sceneSignal';
import { cn } from '@/lib/utils';
import Scene from '@/components/three/Scene';
import HeroCaption from './HeroCaption';

export default function Hero() {
  const sceneEnabled = useSceneEnabled();

  return (
    <section id="top" className="relative flex min-h-svh flex-col overflow-hidden pb-8 pt-24 sm:pt-28">
      <StaticBackdrop />

      <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="container relative mx-auto flex max-w-6xl flex-1 flex-col px-5 sm:px-6">
        <div className={cn('grid flex-1 content-center items-center gap-12 py-6', sceneEnabled && 'lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]')}>
          <div className="max-w-2xl">
            <motion.p variants={fadeUp} className="mb-8 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-wider text-muted-foreground">
              <span className="flex items-center gap-2 text-foreground">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:hidden" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                </span>
                {PROFILE.status}
              </span>
              <span aria-hidden>·</span>
              <span>Graduating {PROFILE.graduation}</span>
              <span aria-hidden>·</span>
              <span>{PROFILE.location}</span>
            </motion.p>

            <h1 className="text-display-xl font-display">
              {/* Padding keeps descenders inside the mask; the negative margin gives the space back. */}
              <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
                <motion.span variants={maskLine} className="block">
                  {PROFILE.name}
                </motion.span>
              </span>
              <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
                <motion.span variants={maskLine} className="block text-[0.5em] font-medium leading-[1.2] tracking-[-0.03em] text-muted-foreground">
                  {PROFILE.role}
                </motion.span>
              </span>
            </h1>

            <motion.p variants={fadeUp} className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:mt-8 sm:text-lg">
              {PROFILE.summary}
            </motion.p>

            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center gap-3 sm:mt-10">
              <ButtonLink href="#projects" size="lg" className="group">
                View projects
                <ArrowRight size={16} aria-hidden className="transition-transform group-hover:translate-x-0.5" />
              </ButtonLink>
              <ButtonLink href="#contact" variant="ghost" size="lg">
                Contact
              </ButtonLink>
              <ul aria-label="Elsewhere" className="flex items-center gap-2 sm:ml-2">
                {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                  <li key={label}>
                    <ButtonLink href={href} target={href.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer" variant="icon" size="icon" className="size-11" aria-label={label}>
                      <Icon size={17} />
                    </ButtonLink>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/*
            The 3D model (large screens with WebGL and motion allowed), with its caption beneath.
          */}
          {sceneEnabled && (
            <motion.div
              variants={fadeUp}
              id={HERO_SPHERE_ANCHOR_ID}
              className="relative hidden h-[min(32rem,62svh)] lg:block"
            >
              <Scene />
              <div className="absolute inset-x-0 -bottom-2 flex justify-center">
                <HeroCaption id={HERO_TERMINAL_ID} />
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>

      <a
        href="#about"
        aria-label="Scroll to about section"
        className={cn(
          'absolute bottom-5 left-1/2 flex size-11 -translate-x-1/2 items-center justify-center text-muted-foreground transition-colors hover:text-foreground print:hidden',
          sceneEnabled && 'lg:hidden',
        )}
      >
        <ChevronDown size={20} className="animate-bounce motion-reduce:animate-none" />
      </a>
    </section>
  );
}
