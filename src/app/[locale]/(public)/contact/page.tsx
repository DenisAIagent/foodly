import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';

import { ContactForm } from '@/components/contact/ContactForm';
import { ContactSidebar } from '@/components/contact/ContactSidebar';
import { PartnerBand } from '@/components/contact/PartnerBand';
import { getContactCopy } from '@/components/contact/dict';

interface ContactPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: ContactPageProps): Promise<Metadata> {
  const { locale } = await params;
  const copy = getContactCopy(locale);
  return {
    title: copy.page_title,
    description: copy.intro,
  };
}

export default async function ContactPage({ params }: ContactPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const copy = getContactCopy(locale);

  return (
    <>
      <section
        aria-labelledby="contact-heading"
        className="relative bg-[color:var(--color-cream)] section-y"
      >
        <div className="container-edge mx-auto max-w-[1280px]">
          <div className="grid items-start gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
            {/* Left: form */}
            <div className="flex flex-col gap-10">
              <header className="flex flex-col gap-5">
                <span className="eyebrow">{copy.eyebrow}</span>
                <h1
                  id="contact-heading"
                  className="text-[clamp(2.5rem,1.2rem+4.5vw,4.5rem)] leading-[1.02] tracking-[-0.02em] text-[color:var(--color-forest-deep)]"
                >
                  {copy.heading}
                </h1>
                <p className="max-w-[55ch] text-[1.0625rem] leading-relaxed text-[color:var(--color-ash)]">
                  {copy.intro}
                </p>
              </header>

              <ContactForm copy={copy} />
            </div>

            {/* Right: contact info */}
            <div className="lg:sticky lg:top-28">
              <ContactSidebar copy={copy} />
            </div>
          </div>
        </div>
      </section>

      <PartnerBand copy={copy} />
    </>
  );
}
