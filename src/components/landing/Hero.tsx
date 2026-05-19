'use client';

import Image from 'next/image';
import { ArrowRight, PlayCircle } from 'lucide-react';
import { motion } from 'framer-motion';

import { Link } from '@/i18n/routing';
import { Button } from '@/components/ui/button';
import type { LandingCopy } from './dict';

const easeOutExpo: [number, number, number, number] = [0.16, 1, 0.3, 1];

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1600&q=80&auto=format&fit=crop';

interface HeroProps {
  copy: LandingCopy;
}

/**
 * Editorial hero with layered photo + organic blurs.
 * Forest background, generous whitespace, hero-scale display type.
 */
export function Hero({ copy }: HeroProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden bg-[color:var(--color-forest)] text-[color:var(--color-cream)]"
    >
      {/* Decorative organic shapes — pure CSS, GPU-friendly */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        {/* Sport orange blob, top right */}
        <div className="absolute -right-32 -top-24 h-[420px] w-[420px] rounded-full bg-[color:var(--color-sport-orange)] opacity-[0.18] blur-3xl" />
        {/* Sage blob, bottom left */}
        <div className="absolute -bottom-40 -left-32 h-[520px] w-[520px] rounded-full bg-[color:var(--color-sage)] opacity-[0.16] blur-3xl" />
        {/* Subtle grid texture */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
            backgroundSize: '64px 64px',
            color: 'var(--color-cream)',
          }}
        />
      </div>

      <div className="container-edge mx-auto grid min-h-[70vh] max-w-[1320px] grid-cols-1 items-center gap-12 pb-16 pt-28 md:min-h-[80vh] md:pb-20 md:pt-32 lg:min-h-[90vh] lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pb-24 lg:pt-40">
        {/* Copy column */}
        <motion.div
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: {
              transition: { staggerChildren: 0.08, delayChildren: 0.1 },
            },
          }}
          className="relative z-10 max-w-[640px]"
        >
          <motion.span
            variants={{
              hidden: { opacity: 0, y: 12 },
              show: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.7, ease: easeOutExpo },
              },
            }}
            className="inline-flex items-center gap-2 rounded-[var(--radius-pill)] border border-[color:var(--color-cream)]/15 bg-[color:var(--color-cream)]/[0.04] px-3 py-1 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-[color:var(--color-cream)]/80 backdrop-blur"
          >
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[color:var(--color-sport-orange)]" />
            {copy.hero_eyebrow}
          </motion.span>

          <motion.h1
            id="hero-heading"
            variants={{
              hidden: { opacity: 0, y: 24 },
              show: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.9, ease: easeOutExpo },
              },
            }}
            className="mt-6 text-balance font-[family-name:var(--font-display)] text-[color:var(--color-cream)]"
            style={{
              fontSize: 'var(--text-hero)',
              lineHeight: 0.95,
              letterSpacing: '-0.035em',
            }}
          >
            {copy.hero_title}
          </motion.h1>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 16 },
              show: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.8, ease: easeOutExpo },
              },
            }}
            className="mt-6 max-w-[520px] text-pretty text-[color:var(--color-cream)]/80"
            style={{ fontSize: 'clamp(1.05rem, 0.95rem + 0.4vw, 1.25rem)' }}
          >
            {copy.hero_sub}
          </motion.p>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 16 },
              show: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.8, ease: easeOutExpo },
              },
            }}
            className="mt-10 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4"
          >
            <Button asChild size="lg" variant="primary">
              <Link href="/menu">
                {copy.hero_cta_primary}
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="ghost"
              className="text-[color:var(--color-cream)] hover:bg-[color:var(--color-cream)]/[0.08] hover:text-[color:var(--color-cream)]"
            >
              <Link href="/how-it-works">
                <PlayCircle aria-hidden="true" />
                {copy.hero_cta_secondary}
              </Link>
            </Button>
          </motion.div>

          {/* Editorial mini-stats — JetBrains Mono, deliberately tight */}
          <motion.dl
            variants={{
              hidden: { opacity: 0, y: 16 },
              show: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.9, ease: easeOutExpo },
              },
            }}
            className="mt-12 grid grid-cols-3 gap-x-6 gap-y-2 border-t border-[color:var(--color-cream)]/10 pt-6 sm:max-w-md"
          >
            {[
              {
                label: copy.hero_meta_label_1,
                value: copy.hero_meta_value_1,
              },
              {
                label: copy.hero_meta_label_2,
                value: copy.hero_meta_value_2,
              },
              {
                label: copy.hero_meta_label_3,
                value: copy.hero_meta_value_3,
              },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <dt className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-[color:var(--color-cream)]/55">
                  {stat.label}
                </dt>
                <dd
                  className="mt-1 font-[family-name:var(--font-display)] font-medium text-[color:var(--color-cream)]"
                  style={{ fontSize: 'clamp(1.5rem, 1rem + 1vw, 2rem)' }}
                >
                  {stat.value}
                </dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* Visual column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: easeOutExpo, delay: 0.15 }}
          className="relative aspect-[4/5] w-full max-w-[560px] justify-self-center lg:max-w-none lg:justify-self-end"
        >
          {/* Layered orange disc behind the photo */}
          <div
            aria-hidden="true"
            className="absolute -right-6 -top-6 -z-10 h-32 w-32 rounded-full bg-[color:var(--color-sport-orange)] shadow-[var(--shadow-glow-orange)] md:h-44 md:w-44"
          />
          {/* Sage square behind, bottom left */}
          <div
            aria-hidden="true"
            className="absolute -bottom-8 -left-6 -z-10 h-28 w-28 rounded-[var(--radius-lg)] bg-[color:var(--color-sage)]/40 md:h-40 md:w-40"
          />

          <div className="relative h-full w-full overflow-hidden rounded-[var(--radius-xl)] shadow-[var(--shadow-elevated)] ring-1 ring-[color:var(--color-cream)]/10">
            <Image
              src={HERO_IMAGE}
              alt={copy.hero_image_alt}
              fill
              priority
              sizes="(min-width: 1024px) 560px, (min-width: 640px) 60vw, 100vw"
              className="object-cover"
            />
            {/* Subtle gradient overlay to anchor depth */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[color:var(--color-forest-deep)]/40 via-transparent to-transparent"
            />
          </div>

          {/* Editorial caption card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: easeOutExpo, delay: 0.7 }}
            className="absolute -bottom-6 left-4 max-w-[260px] rounded-[var(--radius-md)] bg-[color:var(--color-cream)] p-4 text-[color:var(--color-forest-deep)] shadow-[var(--shadow-elevated)] md:-bottom-8 md:left-6"
          >
            <p className="font-mono text-[0.625rem] uppercase tracking-[0.18em] text-[color:var(--color-stone)]">
              Plat n°02 · cette semaine
            </p>
            <p className="mt-1 text-[0.95rem] font-medium text-[color:var(--color-forest-deep)]">
              Bol vert, quinoa, saumon mariné
            </p>
            <p className="mt-2 flex items-center gap-3 font-mono text-[0.7rem] text-[color:var(--color-ash)]">
              <span>520 kcal</span>
              <span aria-hidden="true">·</span>
              <span>38 g protéines</span>
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
