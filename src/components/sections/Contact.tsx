import { ArrowUpRight, CheckCircle2, Mail, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Button, ButtonLink } from '@/components/ui/Button';
import Reveal from '@/components/ui/Reveal';
import Section from '@/components/ui/Section';
import SectionHeader from '@/components/ui/SectionHeader';
import { LINKEDIN_URL, PROFILE } from '@/data/profile';
import { cn } from '@/lib/utils';

const GOOGLE_FORM_ACTION_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSfdIO3ner8iKOtF68KoANxdT6F7vWgYRhmmDkrN6zKOCHc3xw/formResponse';

const FIELDS = [
  { name: 'name', label: 'Name', entry: 'entry.985518816', placeholder: 'Jane Doe', required: true, type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'Email', entry: 'entry.1289129577', placeholder: 'jane@example.com', required: true, type: 'email', autoComplete: 'email' },
  { name: 'subject', label: 'Subject', entry: 'entry.378830934', placeholder: 'Role or topic', required: false, type: 'text', autoComplete: 'off' },
] as const;

const MESSAGE_ENTRY = 'entry.1255744465';

const CHANNELS: [label: string, value: string, href?: string][] = [
  ['LinkedIn', PROFILE.linkedin, LINKEDIN_URL],
  ['GitHub', PROFILE.github, `https://${PROFILE.github}`],
  ['Location', PROFILE.location],
];

type Status = 'idle' | 'sending' | 'sent' | 'error';

const inputClass =
  'w-full rounded-md border border-border bg-surface px-3.5 py-2.5 text-base text-foreground pointer-fine:text-sm placeholder:text-muted-foreground/60 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20';

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const body = new URLSearchParams();
    for (const field of FIELDS) body.append(field.entry, String(data.get(field.name) ?? ''));
    body.append(MESSAGE_ENTRY, String(data.get('message') ?? ''));

    setStatus('sending');
    try {
      // Google Forms does not send CORS headers, so the response is opaque.
      await fetch(GOOGLE_FORM_ACTION_URL, { method: 'POST', mode: 'no-cors', body });
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  return (
    <Section id="contact" tone="band">
      <SectionHeader
        eyebrow="Contact"
        title="Let’s talk."
        description="Hiring for an engineering role, or curious about one of these projects? Email is the fastest way to reach me."
      />

      <Reveal className="grid gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] md:gap-16">
        <div>
          <ButtonLink href={`mailto:${PROFILE.email}`} size="lg" className="max-w-full">
            <Mail size={16} aria-hidden />
            <span className="truncate">{PROFILE.email}</span>
          </ButtonLink>

          <dl className="mt-8 space-y-2 text-sm">
            {CHANNELS.map(([label, value, href]) => (
              <div key={label} className="grid grid-cols-[6.5rem_minmax(0,1fr)] items-center gap-4">
                <dt className="eyebrow text-[11px]">{label}</dt>
                <dd className="min-w-0">
                  {href ? (
                    <a href={href} target="_blank" rel="noreferrer" className="group inline-flex min-h-8 max-w-full items-center gap-1 transition-colors hover:text-primary">
                      <span className="truncate">{value}</span>
                      <ArrowUpRight size={13} aria-hidden className="shrink-0 text-muted-foreground group-hover:text-primary" />
                    </a>
                  ) : (
                    value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <form onSubmit={handleSubmit} className="@container space-y-4">
          <div className="grid gap-4 @md:grid-cols-2">
            {FIELDS.map((field) => (
              <div key={field.name} className={cn('space-y-1.5', field.name === 'subject' && '@md:col-span-2')}>
                <label htmlFor={`contact-${field.name}`} className="text-sm font-medium">
                  {field.label}
                  {!field.required && <span className="font-normal text-muted-foreground"> (optional)</span>}
                </label>
                <input
                  id={`contact-${field.name}`}
                  name={field.name}
                  type={field.type}
                  required={field.required}
                  placeholder={field.placeholder}
                  autoComplete={field.autoComplete}
                  className={inputClass}
                />
              </div>
            ))}
          </div>
          <div className="space-y-1.5">
            <label htmlFor="contact-message" className="text-sm font-medium">
              Message
            </label>
            <textarea id="contact-message" name="message" required rows={5} placeholder="What would you like to talk about?" className={cn(inputClass, 'resize-none')} />
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Button type="submit" variant="ghost" size="lg" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send message'}
              <Send size={15} aria-hidden />
            </Button>

            <p role="status" aria-live="polite" className="text-sm">
              {status === 'sent' && (
                <span className="inline-flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 size={16} aria-hidden /> Thanks, your message was sent.
                </span>
              )}
              {status === 'error' && (
                <span className="text-red-700 dark:text-red-400">
                  Couldn’t send right now. Please email{' '}
                  <a href={`mailto:${PROFILE.email}`} className="underline">
                    {PROFILE.email}
                  </a>
                  .
                </span>
              )}
            </p>
          </div>
        </form>
      </Reveal>
    </Section>
  );
}
