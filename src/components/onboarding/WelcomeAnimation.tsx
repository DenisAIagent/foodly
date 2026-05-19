'use client';

import { useEffect, useMemo, useState } from 'react';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Check, Calendar, ChefHat, Truck, ArrowRight, Sparkles } from 'lucide-react';
import { Link } from '@/i18n/routing';
import { Button } from '@/components/ui/button';
import { clearOnboarding, readAddress } from '@/lib/onboarding-storage';

const easeOutExpo: [number, number, number, number] = [0.16, 1, 0.3, 1];

function CelebrationCheck() {
  return (
    <div className="relative mx-auto flex h-32 w-32 items-center justify-center">
      {/* Ambient glow rings */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 rounded-full bg-[color:var(--color-sport-orange)]/30 blur-2xl"
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: [0.6, 1.15, 1], opacity: [0, 0.7, 0.45] }}
        transition={{ duration: 1.4, ease: easeOutExpo }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 rounded-full ring-1 ring-[color:var(--color-sport-orange)]/20"
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: [0.85, 1.4], opacity: [0.6, 0] }}
        transition={{ duration: 1.8, ease: easeOutExpo, delay: 0.2 }}
      />
      {/* Solid disc */}
      <motion.div
        className="relative flex h-24 w-24 items-center justify-center rounded-full bg-[color:var(--color-sport-orange)] shadow-[var(--shadow-glow-orange)]"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.7, ease: easeOutExpo }}
      >
        <motion.div
          initial={{ scale: 0, rotate: -45 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.5, ease: easeOutExpo, delay: 0.35 }}
        >
          <Check className="h-12 w-12 text-white" strokeWidth={3.5} aria-hidden="true" />
        </motion.div>
      </motion.div>
      {/* Sparkle accents */}
      <motion.div
        aria-hidden="true"
        className="absolute -right-2 top-2 text-[color:var(--color-sport-orange)]"
        initial={{ scale: 0, opacity: 0, rotate: 0 }}
        animate={{ scale: 1, opacity: 1, rotate: 12 }}
        transition={{ duration: 0.5, ease: easeOutExpo, delay: 0.7 }}
      >
        <Sparkles className="h-5 w-5" />
      </motion.div>
      <motion.div
        aria-hidden="true"
        className="absolute -left-3 bottom-3 text-[color:var(--color-sport-orange)]/80"
        initial={{ scale: 0, opacity: 0, rotate: 0 }}
        animate={{ scale: 1, opacity: 1, rotate: -8 }}
        transition={{ duration: 0.5, ease: easeOutExpo, delay: 0.85 }}
      >
        <Sparkles className="h-4 w-4" />
      </motion.div>
    </div>
  );
}

interface TimelineStepProps {
  index: number;
  icon: React.ReactNode;
  label: string;
  desc: string;
}

function TimelineStep({ index, icon, label, desc }: TimelineStepProps) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: easeOutExpo, delay: 0.9 + index * 0.12 }}
      className="relative flex flex-1 flex-col gap-3 rounded-[var(--radius-lg)] border border-[color:var(--color-forest)]/10 bg-[color:var(--color-paper)] p-5 shadow-[var(--shadow-soft)]"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[color:var(--color-forest)]/[0.06] text-[color:var(--color-forest)]">
        {icon}
      </div>
      <div>
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-[color:var(--color-stone)]">
          {label}
        </p>
        <p className="mt-1 text-[0.95rem] leading-snug text-[color:var(--color-forest-deep)]">
          {desc}
        </p>
      </div>
    </motion.li>
  );
}

export function WelcomeAnimation() {
  const t = useTranslations('onboarding');
  const [firstName, setFirstName] = useState<string>('');
  const [addressShort, setAddressShort] = useState<string>('');

  useEffect(() => {
    const a = readAddress();
    setFirstName(a.firstName);
    const cityLine = [a.postalCode, a.city].filter(Boolean).join(' ');
    setAddressShort(cityLine || a.city);

    // PRD: clear onboarding keys after the user reaches welcome.
    // Wait a tick so the personalisation we just read sticks in state.
    const timer = setTimeout(() => {
      clearOnboarding();
    }, 50);
    return () => clearTimeout(timer);
  }, []);

  const title = useMemo(() => {
    return firstName
      ? t('welcome_title', { firstName })
      : t('welcome_title_fallback');
  }, [firstName, t]);

  const deliveryDesc = addressShort
    ? t('welcome_step_delivery_desc', { address: addressShort })
    : t('welcome_step_delivery_desc_fallback');

  return (
    <div className="flex flex-col items-center gap-10 py-2 text-center">
      <CelebrationCheck />

      <motion.header
        className="flex flex-col gap-3"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: easeOutExpo, delay: 0.5 }}
      >
        <h1
          className="text-balance"
          style={{ fontSize: 'var(--text-h1)' }}
        >
          {title}
        </h1>
        <p className="mx-auto max-w-md text-[color:var(--color-ash)]">
          {t('welcome_subtitle')}
        </p>
      </motion.header>

      <ol className="grid w-full grid-cols-1 gap-4 text-left sm:grid-cols-3">
        <TimelineStep
          index={0}
          icon={<Calendar className="h-4 w-4" />}
          label={t('welcome_step_thursday')}
          desc={t('welcome_step_thursday_desc')}
        />
        <TimelineStep
          index={1}
          icon={<ChefHat className="h-4 w-4" />}
          label={t('welcome_step_weekend')}
          desc={t('welcome_step_weekend_desc')}
        />
        <TimelineStep
          index={2}
          icon={<Truck className="h-4 w-4" />}
          label={t('welcome_step_delivery')}
          desc={deliveryDesc}
        />
      </ol>

      <motion.div
        className="flex w-full flex-col items-center justify-center gap-3 sm:flex-row"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: easeOutExpo, delay: 1.4 }}
      >
        <Button asChild variant="primary" size="lg" className="w-full sm:w-auto">
          <Link href="/app">
            {t('welcome_cta_account')}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
        <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
          <Link href="/app/menu">{t('welcome_cta_menu')}</Link>
        </Button>
      </motion.div>
    </div>
  );
}
