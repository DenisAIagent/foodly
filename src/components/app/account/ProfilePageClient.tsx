'use client';

import { useEffect, useState } from 'react';
import { Lock } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from '@/components/ui/toast';
import { cn } from '@/lib/utils';

import { AccountField } from './AccountField';
import { AccountPageHeader } from './AccountPageHeader';
import { AccountSection } from './AccountSection';
import { AccountTabs } from './AccountTabs';
import {
  ALLERGENS,
  DIETS,
  type AllergenId,
  type DietPreference,
  useAccount,
} from '@/lib/account-state';
import type { AccountDict } from './dict';

interface ProfilePageClientProps {
  dict: AccountDict;
}

export function ProfilePageClient({ dict }: ProfilePageClientProps) {
  const { state, update } = useAccount();

  return (
    <div className="space-y-6">
      <AccountPageHeader
        eyebrow={dict.profile.eyebrow}
        title={dict.profile.title}
        description={dict.profile.subtitle}
      />

      <AccountTabs dict={dict.tabs} />

      <div className="space-y-2 sm:space-y-4">
        <PersonalSection dict={dict} />
        <DietSection
          dict={dict}
          diet={state.diet}
          onChange={(diet) => {
            update({ diet });
            toast.success(dict.profile.toastSaved);
          }}
        />
        <AllergensSection
          dict={dict}
          excluded={state.excludedAllergens}
          onToggle={(allergen, checked) => {
            const next = checked
              ? [...state.excludedAllergens, allergen]
              : state.excludedAllergens.filter((id) => id !== allergen);
            update({ excludedAllergens: next });
          }}
        />
      </div>
    </div>
  );
}

function PersonalSection({ dict }: { dict: AccountDict }) {
  const { state, hydrated, update } = useAccount();
  const [draft, setDraft] = useState({
    firstName: state.firstName,
    lastName: state.lastName,
    phone: state.phone,
  });
  const [synced, setSynced] = useState(false);

  useEffect(() => {
    if (!hydrated || synced) return;
    setDraft({
      firstName: state.firstName,
      lastName: state.lastName,
      phone: state.phone,
    });
    setSynced(true);
  }, [hydrated, synced, state.firstName, state.lastName, state.phone]);

  const dirty =
    draft.firstName !== state.firstName ||
    draft.lastName !== state.lastName ||
    draft.phone !== state.phone;

  return (
    <AccountSection
      eyebrow={dict.profile.personalEyebrow}
      title={dict.profile.personalTitle}
      description={dict.profile.personalDesc}
    >
      <form
        className="grid gap-4 rounded-[var(--radius-md)] border border-[color:var(--color-forest)]/8 bg-[color:var(--color-paper)] p-5 sm:grid-cols-2"
        onSubmit={(event) => {
          event.preventDefault();
          update({
            firstName: draft.firstName,
            lastName: draft.lastName,
            phone: draft.phone,
          });
          toast.success(dict.profile.toastSaved);
        }}
      >
        <AccountField label={dict.profile.firstNameLabel} htmlFor="profile-first">
          <Input
            id="profile-first"
            value={draft.firstName}
            autoComplete="given-name"
            onChange={(event) =>
              setDraft((prev) => ({ ...prev, firstName: event.target.value }))
            }
          />
        </AccountField>
        <AccountField label={dict.profile.lastNameLabel} htmlFor="profile-last">
          <Input
            id="profile-last"
            value={draft.lastName}
            autoComplete="family-name"
            onChange={(event) =>
              setDraft((prev) => ({ ...prev, lastName: event.target.value }))
            }
          />
        </AccountField>
        <AccountField
          label={dict.profile.emailLabel}
          htmlFor="profile-email"
          hint={
            <span className="inline-flex items-center gap-1.5">
              <Lock className="h-3 w-3" aria-hidden="true" />
              {dict.profile.emailHint}
            </span>
          }
          className="sm:col-span-2"
        >
          <Input
            id="profile-email"
            value={state.email}
            readOnly
            className="cursor-not-allowed bg-[color:var(--color-cream)] text-[color:var(--color-ash)]"
            autoComplete="email"
          />
        </AccountField>
        <AccountField
          label={dict.profile.phoneLabel}
          htmlFor="profile-phone"
          className="sm:col-span-2"
        >
          <Input
            id="profile-phone"
            value={draft.phone}
            autoComplete="tel"
            inputMode="tel"
            onChange={(event) =>
              setDraft((prev) => ({ ...prev, phone: event.target.value }))
            }
          />
        </AccountField>
        <div className="flex justify-end sm:col-span-2">
          <Button type="submit" variant="forest" size="md" disabled={!dirty}>
            {dict.common.save}
          </Button>
        </div>
      </form>
    </AccountSection>
  );
}

function DietSection({
  dict,
  diet,
  onChange,
}: {
  dict: AccountDict;
  diet: DietPreference;
  onChange: (diet: DietPreference) => void;
}) {
  return (
    <AccountSection
      eyebrow={dict.profile.dietEyebrow}
      title={dict.profile.dietTitle}
      description={dict.profile.dietDesc}
    >
      <fieldset>
        <legend className="sr-only">{dict.profile.dietTitle}</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {DIETS.map((option) => {
            const active = option === diet;
            return (
              <label
                key={option}
                className={cn(
                  'group flex cursor-pointer items-start gap-3 rounded-[var(--radius-md)] border p-4 transition-all',
                  active
                    ? 'border-[color:var(--color-sport-orange)] bg-[color:var(--color-sport-orange)]/[0.06] shadow-[var(--shadow-soft)]'
                    : 'border-[color:var(--color-forest)]/10 bg-[color:var(--color-paper)] hover:border-[color:var(--color-forest)]/25',
                )}
              >
                <input
                  type="radio"
                  name="diet"
                  value={option}
                  checked={active}
                  onChange={() => onChange(option)}
                  className="peer sr-only"
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors',
                    active
                      ? 'border-[color:var(--color-sport-orange)]'
                      : 'border-[color:var(--color-forest)]/25 group-hover:border-[color:var(--color-forest)]/40',
                  )}
                >
                  <span
                    className={cn(
                      'h-2 w-2 rounded-full bg-[color:var(--color-sport-orange)] transition-transform',
                      active ? 'scale-100' : 'scale-0',
                    )}
                  />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-[color:var(--color-espresso)]">
                    {dict.profile.diets[option]}
                  </span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-[color:var(--color-stone)]">
                    {dict.profile.dietHints[option]}
                  </span>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>
    </AccountSection>
  );
}

function AllergensSection({
  dict,
  excluded,
  onToggle,
}: {
  dict: AccountDict;
  excluded: readonly string[];
  onToggle: (allergen: AllergenId, checked: boolean) => void;
}) {
  const count = excluded.length;

  return (
    <AccountSection
      eyebrow={dict.profile.allergensEyebrow}
      title={dict.profile.allergensTitle}
      description={dict.profile.allergensDesc}
      action={
        <span className="inline-flex items-center gap-1.5 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-[color:var(--color-stone)]">
          <span
            aria-hidden="true"
            className={cn(
              'inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[0.625rem] font-semibold',
              count > 0
                ? 'bg-[color:var(--color-terracotta)] text-[color:var(--color-cream)]'
                : 'bg-[color:var(--color-mist)] text-[color:var(--color-stone)]',
            )}
          >
            {count}
          </span>
          {dict.profile.allergensCount.replace('{count}', String(count))}
        </span>
      }
    >
      <ul className="grid gap-2 sm:grid-cols-2">
        {ALLERGENS.map((allergen) => {
          const active = excluded.includes(allergen);
          const label = dict.profile.allergensLabels[allergen] ?? allergen;
          return (
            <li key={allergen}>
              <label
                className={cn(
                  'flex cursor-pointer items-center gap-3 rounded-[var(--radius-md)] border px-4 py-3 transition-colors',
                  active
                    ? 'border-[color:var(--color-terracotta)]/50 bg-[color:var(--color-terracotta)]/[0.08]'
                    : 'border-[color:var(--color-forest)]/10 bg-[color:var(--color-paper)] hover:border-[color:var(--color-forest)]/25',
                )}
              >
                <input
                  type="checkbox"
                  checked={active}
                  onChange={(event) => onToggle(allergen, event.target.checked)}
                  className="peer sr-only"
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    'flex h-5 w-5 shrink-0 items-center justify-center rounded-[6px] border-2 transition-colors',
                    active
                      ? 'border-[color:var(--color-terracotta)] bg-[color:var(--color-terracotta)] text-[color:var(--color-cream)]'
                      : 'border-[color:var(--color-forest)]/25 bg-transparent',
                  )}
                >
                  {active ? (
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <path
                        d="M2.5 6.5l2.4 2.4 4.6-5"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : null}
                </span>
                <span className="text-sm text-[color:var(--color-espresso)]">{label}</span>
              </label>
            </li>
          );
        })}
      </ul>
    </AccountSection>
  );
}
