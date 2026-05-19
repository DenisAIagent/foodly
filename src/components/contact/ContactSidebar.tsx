import { Clock, Mail, MapPin, MessageCircle } from 'lucide-react';

import type { ContactCopy } from './dict';

interface ContactSidebarProps {
  copy: ContactCopy;
}

interface ContactRowProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}

function ContactRow({ icon, label, value, href }: ContactRowProps) {
  const valueNode = href ? (
    <a
      href={href}
      className="text-[color:var(--color-cream)] underline-offset-4 transition-colors hover:text-[color:var(--color-sport-orange)] hover:underline"
    >
      {value}
    </a>
  ) : (
    <span className="text-[color:var(--color-cream)]">{value}</span>
  );

  return (
    <li className="grid grid-cols-[auto_1fr] items-start gap-4">
      <span
        className="mt-1 inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-md)] bg-[color:var(--color-sport-orange)]/15 text-[color:var(--color-sport-orange)]"
        aria-hidden="true"
      >
        {icon}
      </span>
      <span className="flex flex-col gap-1">
        <span className="eyebrow text-[color:var(--color-cream)]/60">
          {label}
        </span>
        <span className="text-[0.9375rem] leading-snug">{valueNode}</span>
      </span>
    </li>
  );
}

export function ContactSidebar({ copy }: ContactSidebarProps) {
  const whatsappDigits = copy.sidebar_whatsapp_value.replace(/[^\d]/g, '');

  return (
    <aside className="relative isolate overflow-hidden rounded-[var(--radius-lg)] bg-[color:var(--color-forest)] p-8 text-[color:var(--color-cream)] shadow-[var(--shadow-elevated)] sm:p-10">
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[color:var(--color-sport-orange)]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-16 h-72 w-72 rounded-full bg-[color:var(--color-sage)]/15 blur-3xl"
      />

      <div className="relative flex flex-col gap-8">
        <header className="flex flex-col gap-3">
          <span className="eyebrow text-[color:var(--color-cream)]/60">
            {copy.sidebar_eyebrow}
          </span>
          <h2 className="font-[family-name:var(--font-display)] text-[1.75rem] leading-tight text-[color:var(--color-cream)] sm:text-[2rem]">
            {copy.sidebar_heading}
          </h2>
        </header>

        <ul className="flex flex-col gap-6">
          <ContactRow
            icon={<Mail className="h-4 w-4" />}
            label={copy.sidebar_email_label}
            value={copy.sidebar_email_value}
            href={`mailto:${copy.sidebar_email_value}`}
          />
          <ContactRow
            icon={<MessageCircle className="h-4 w-4" />}
            label={copy.sidebar_whatsapp_label}
            value={copy.sidebar_whatsapp_value}
            href={`https://wa.me/${whatsappDigits}`}
          />
          <ContactRow
            icon={<MapPin className="h-4 w-4" />}
            label={copy.sidebar_address_label}
            value={copy.sidebar_address_value}
          />
          <ContactRow
            icon={<Clock className="h-4 w-4" />}
            label={copy.sidebar_hours_label}
            value={copy.sidebar_hours_value}
          />
        </ul>

        <p className="border-t border-[color:var(--color-cream)]/10 pt-6 text-sm leading-relaxed text-[color:var(--color-cream)]/75">
          {copy.sidebar_response_note}
        </p>
      </div>
    </aside>
  );
}
