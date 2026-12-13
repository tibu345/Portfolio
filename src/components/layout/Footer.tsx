import { ButtonLink } from '@/components/ui/Button';
import { PROFILE, SOCIAL_LINKS } from '@/data/profile';

export default function Footer() {
  return (
    <footer className="relative border-t border-border bg-background py-8 pb-[max(2rem,env(safe-area-inset-bottom))]">
      <div className="container mx-auto flex max-w-6xl flex-col gap-5 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="text-sm font-semibold">{PROFILE.name}</p>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            © {new Date().getFullYear()} · Built with React, Three.js &amp; Tailwind
          </p>
        </div>

        <div className="flex items-center gap-2">
          {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
            <ButtonLink key={label} href={href} target="_blank" rel="noreferrer" variant="icon" size="icon" aria-label={label}>
              <Icon size={17} />
            </ButtonLink>
          ))}
        </div>
      </div>
    </footer>
  );
}
