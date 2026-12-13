import { AnimatePresence, motion } from 'motion/react';
import { Linkedin, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Button, ButtonLink } from '@/components/ui/Button';
import ThemeToggle from '@/components/ui/ThemeToggle';
import { LINKEDIN_URL, NAV_ITEMS, PROFILE, SOCIAL_LINKS } from '@/data/profile';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useScrolled } from '@/hooks/useScrolled';
import { cn } from '@/lib/utils';

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

/** "SH" monogram plus the name; links back to the top. */
function Brand() {
  return (
    <a href="#top" className="group flex min-h-11 shrink-0 items-center gap-2.5 pr-2">
      <span className="flex size-8 items-center justify-center rounded-md bg-primary/12 font-mono text-[11px] font-semibold tracking-tight text-primary transition-colors group-hover:bg-primary/20">
        SH
      </span>
      <span className="whitespace-nowrap text-sm font-semibold tracking-tight">{PROFILE.name}</span>
    </a>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const scrolled = useScrolled(24);
  const active = useActiveSection(SECTION_IDS);
  const drawerRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const isDesktop = useMediaQuery('(min-width: 64rem)');

  // The drawer is hidden at lg+, so close it (and release the scroll lock) on resize/rotate.
  useEffect(() => {
    if (isDesktop) setIsOpen(false);
  }, [isDesktop]);

  // Mobile menu: lock scroll, close on Escape, move focus in and back out.
  useEffect(() => {
    if (!isOpen) return;
    const toggle = toggleRef.current;
    const onKeyDown = (e: KeyboardEvent) => e.key === 'Escape' && setIsOpen(false);

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    drawerRef.current?.querySelector<HTMLElement>('a')?.focus();

    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
      toggle?.focus();
    };
  }, [isOpen]);

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 border-b pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)] pt-[env(safe-area-inset-top)] transition-colors duration-300 print:hidden',
          scrolled || isOpen ? 'border-border bg-background/80 backdrop-blur-xl' : 'border-transparent',
        )}
      >
        <nav aria-label="Main" className="container mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 sm:px-6">
          <Brand />

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? 'true' : undefined}
                  className={cn(
                    'relative block rounded-md px-3 py-2 text-sm transition-colors',
                    active === item.id ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {active === item.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-md bg-foreground/[0.06]"
                      transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                    />
                  )}
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <ButtonLink
              href={LINKEDIN_URL}
              target="_blank"
              rel="noreferrer"
              variant="icon"
              size="sm"
              className={cn('hidden text-foreground sm:inline-flex', isOpen && 'invisible')}
              tabIndex={isOpen ? -1 : undefined}
            >
              <Linkedin size={14} aria-hidden />
              LinkedIn
            </ButtonLink>
            <Button
              ref={toggleRef}
              variant="icon"
              size="icon"
              className="lg:hidden"
              onClick={() => setIsOpen((open) => !open)}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
            >
              {isOpen ? <X size={18} /> : <Menu size={18} />}
            </Button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 flex flex-col justify-between gap-8 overflow-y-auto overscroll-contain bg-background px-5 pb-[max(2rem,env(safe-area-inset-bottom))] pt-24 sm:px-6 lg:hidden [@media(max-height:30rem)]:pt-20"
          >
            <ul className="border-t border-border [@media(max-height:30rem)]:grid [@media(max-height:30rem)]:grid-cols-2">
              {NAV_ITEMS.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.25 }}
                  className="border-b border-border"
                >
                  <a
                    href={`#${item.id}`}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      'block py-4 text-2xl font-semibold tracking-tight transition-colors [@media(max-height:30rem)]:py-2 [@media(max-height:30rem)]:text-lg',
                      active === item.id ? 'text-primary' : 'text-foreground hover:text-primary',
                    )}
                  >
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </ul>

            <div className="space-y-4">
              <div className="flex gap-2">
                {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                  <ButtonLink key={label} href={href} target="_blank" rel="noreferrer" variant="icon" size="icon" className="size-11" aria-label={label}>
                    <Icon size={18} />
                  </ButtonLink>
                ))}
              </div>
              <ButtonLink href="#contact" onClick={() => setIsOpen(false)} size="lg" className="w-full">
                Get in touch
              </ButtonLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
