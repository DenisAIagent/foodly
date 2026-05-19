'use client';

import { useState, useTransition } from 'react';
import { ShieldAlert, Lock, AlertTriangle } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toast } from '@/components/ui/toast';
import { Link, usePathname, useRouter, type Locale } from '@/i18n/routing';
import { cn } from '@/lib/utils';
import { useAccount, type AccountNotifications } from '@/lib/account-state';

import { AccountField } from './AccountField';
import { AccountPageHeader } from './AccountPageHeader';
import { AccountSection } from './AccountSection';
import { AccountTabs } from './AccountTabs';
import { AccountToggle } from './AccountToggle';
import type { AccountDict } from './dict';

interface SettingsPageClientProps {
  dict: AccountDict;
  locale: Locale;
}

export function SettingsPageClient({ dict, locale }: SettingsPageClientProps) {
  const { state, update } = useAccount();

  return (
    <div className="space-y-6">
      <AccountPageHeader
        eyebrow={dict.settings.eyebrow}
        title={dict.settings.title}
        description={dict.settings.subtitle}
      />

      <AccountTabs dict={dict.tabs} />

      <div className="space-y-2 sm:space-y-4">
        <LanguageSection dict={dict} locale={locale} />
        <NotificationsSection
          dict={dict}
          notifications={state.notifications}
          onChange={(patch) => {
            update({
              notifications: { ...state.notifications, ...patch },
            });
            toast.success(dict.settings.toastSaved);
          }}
        />
        <ChannelsSection dict={dict} />
        <PasswordSection dict={dict} />
        <DangerSection dict={dict} locale={locale} />
      </div>
    </div>
  );
}

function LanguageSection({
  dict,
  locale,
}: {
  dict: AccountDict;
  locale: Locale;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [pending, startTransition] = useTransition();

  const onChange = (next: string) => {
    if (next === locale) return;
    startTransition(() => {
      router.replace(pathname, { locale: next as Locale });
    });
  };

  return (
    <AccountSection
      eyebrow={dict.settings.languageEyebrow}
      title={dict.settings.languageTitle}
      description={dict.settings.languageDesc}
    >
      <div className="rounded-[var(--radius-md)] border border-[color:var(--color-forest)]/8 bg-[color:var(--color-paper)] p-5">
        <AccountField label={dict.settings.languageLabel} htmlFor="settings-lang">
          <Select value={locale} onValueChange={onChange}>
            <SelectTrigger
              id="settings-lang"
              disabled={pending}
              className="max-w-xs"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="fr">Français</SelectItem>
              <SelectItem value="en">English</SelectItem>
              <SelectItem value="pt">Português</SelectItem>
            </SelectContent>
          </Select>
        </AccountField>
      </div>
    </AccountSection>
  );
}

function NotificationsSection({
  dict,
  notifications,
  onChange,
}: {
  dict: AccountDict;
  notifications: AccountNotifications;
  onChange: (patch: Partial<AccountNotifications>) => void;
}) {
  return (
    <AccountSection
      eyebrow={dict.settings.notifEyebrow}
      title={dict.settings.notifTitle}
      description={dict.settings.notifDesc}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <AccountToggle
          label={dict.settings.notifMenu}
          description={dict.settings.notifMenuDesc}
          checked={notifications.menuReminder}
          onCheckedChange={(value) => onChange({ menuReminder: value })}
        />
        <AccountToggle
          label={dict.settings.notifOrder}
          description={dict.settings.notifOrderDesc}
          checked={notifications.orderConfirmation}
          onCheckedChange={(value) => onChange({ orderConfirmation: value })}
        />
        <AccountToggle
          label={dict.settings.notifDelivery}
          description={dict.settings.notifDeliveryDesc}
          checked={notifications.delivery}
          onCheckedChange={(value) => onChange({ delivery: value })}
        />
        <AccountToggle
          label={dict.settings.notifInvoice}
          description={dict.settings.notifInvoiceDesc}
          checked={notifications.invoices}
          onCheckedChange={(value) => onChange({ invoices: value })}
        />
      </div>
    </AccountSection>
  );
}

function ChannelsSection({ dict }: { dict: AccountDict }) {
  return (
    <AccountSection
      eyebrow={dict.settings.notifChannelsEyebrow}
      title={dict.settings.notifChannelsTitle}
      description={dict.settings.notifChannelsDesc}
      action={<Badge variant="accent">{dict.common.v2}</Badge>}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <AccountToggle
          label={dict.settings.notifWhatsapp}
          checked={false}
          disabled
          trailing={<Badge variant="outline">{dict.common.v2}</Badge>}
        />
        <AccountToggle
          label={dict.settings.notifSms}
          checked={false}
          disabled
          trailing={<Badge variant="outline">{dict.common.v2}</Badge>}
        />
      </div>
    </AccountSection>
  );
}

function PasswordSection({ dict }: { dict: AccountDict }) {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const reset = () => {
    setCurrent('');
    setNext('');
    setConfirm('');
    setError(null);
    setSubmitting(false);
  };

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    if (current.length < 4) {
      setError(dict.settings.passwordCurrent);
      return;
    }
    if (next.length < 8) {
      setError(dict.settings.passwordNew);
      return;
    }
    if (next !== confirm) {
      setError(dict.settings.passwordConfirm);
      return;
    }
    setSubmitting(true);
    window.setTimeout(() => {
      toast.success(dict.settings.toastPassword);
      setOpen(false);
      reset();
    }, 450);
  };

  return (
    <AccountSection
      eyebrow={dict.settings.passwordEyebrow}
      title={dict.settings.passwordTitle}
      description={dict.settings.passwordDesc}
    >
      <div className="flex flex-col gap-4 rounded-[var(--radius-md)] border border-[color:var(--color-forest)]/8 bg-[color:var(--color-paper)] p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <span
            aria-hidden="true"
            className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] bg-[color:var(--color-forest)]/[0.08] text-[color:var(--color-forest)]"
          >
            <Lock className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-semibold text-[color:var(--color-espresso)]">
              {dict.settings.passwordTitle}
            </p>
            <p className="text-xs text-[color:var(--color-stone)]">
              {dict.settings.passwordDesc}
            </p>
          </div>
        </div>
        <Dialog
          open={open}
          onOpenChange={(next) => {
            setOpen(next);
            if (!next) reset();
          }}
        >
          <DialogTrigger asChild>
            <Button variant="outline" size="md">
              {dict.settings.passwordChange}
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{dict.settings.passwordDialogTitle}</DialogTitle>
              <DialogDescription>
                {dict.settings.passwordDialogDesc}
              </DialogDescription>
            </DialogHeader>
            <form className="flex flex-col gap-4" onSubmit={onSubmit} noValidate>
              <AccountField
                label={dict.settings.passwordCurrent}
                htmlFor="pwd-current"
              >
                <Input
                  id="pwd-current"
                  type="password"
                  autoComplete="current-password"
                  value={current}
                  onChange={(event) => setCurrent(event.target.value)}
                />
              </AccountField>
              <AccountField
                label={dict.settings.passwordNew}
                htmlFor="pwd-new"
              >
                <Input
                  id="pwd-new"
                  type="password"
                  autoComplete="new-password"
                  value={next}
                  onChange={(event) => setNext(event.target.value)}
                />
              </AccountField>
              <AccountField
                label={dict.settings.passwordConfirm}
                htmlFor="pwd-confirm"
                error={error ?? undefined}
              >
                <Input
                  id="pwd-confirm"
                  type="password"
                  autoComplete="new-password"
                  value={confirm}
                  onChange={(event) => setConfirm(event.target.value)}
                />
              </AccountField>
              <DialogFooter className="mt-2">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setOpen(false)}
                >
                  {dict.common.cancel}
                </Button>
                <Button type="submit" variant="primary" disabled={submitting}>
                  {submitting
                    ? dict.settings.passwordSubmitting
                    : dict.settings.passwordSubmit}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </AccountSection>
  );
}

function DangerSection({
  dict,
  locale,
}: {
  dict: AccountDict;
  locale: Locale;
}) {
  const router = useRouter();
  const { reset: resetAccount } = useAccount();
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState<string>('');
  const [confirmation, setConfirmation] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const word = dict.settings.dangerConfirmWord;
  const canConfirm = reason.length > 0 && confirmation.trim() === word;

  const onConfirm = () => {
    if (!canConfirm || submitting) return;
    setSubmitting(true);
    window.setTimeout(() => {
      resetAccount();
      toast.success(dict.settings.toastDeleted);
      setOpen(false);
      setReason('');
      setConfirmation('');
      setSubmitting(false);
      router.push('/', { locale });
    }, 600);
  };

  return (
    <AccountSection
      tone="danger"
      eyebrow={dict.settings.dangerEyebrow}
      title={dict.settings.dangerTitle}
      description={dict.settings.dangerDesc}
      action={
        <span className="inline-flex items-center gap-2 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-[color:var(--color-terracotta)]">
          <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
          {dict.settings.dangerEyebrow}
        </span>
      }
    >
      <div className="flex flex-col gap-4 rounded-[var(--radius-lg)] border border-[color:var(--color-terracotta)]/25 bg-[color:var(--color-terracotta)]/[0.05] p-5 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-4">
          <span
            aria-hidden="true"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[color:var(--color-terracotta)]/15 text-[color:var(--color-terracotta)]"
          >
            <AlertTriangle className="h-5 w-5" />
          </span>
          <div className="space-y-1">
            <p className="text-sm font-semibold text-[color:var(--color-terracotta)]">
              {dict.settings.dangerTitle}
            </p>
            <p className="text-sm leading-relaxed text-[color:var(--color-ash)]">
              {dict.settings.dangerDesc}
            </p>
            <p className="pt-1 text-xs">
              <Link
                href="/app/subscription"
                className="font-medium text-[color:var(--color-forest)] underline-offset-4 hover:underline"
              >
                {dict.settings.dangerReasons.pause}
              </Link>
            </p>
          </div>
        </div>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <button
              type="button"
              className={cn(
                'inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-[var(--radius-pill)] px-6 text-[0.9375rem] font-semibold',
                'bg-[color:var(--color-terracotta)] text-[color:var(--color-cream)] transition-[transform,box-shadow]',
                'hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(200,99,60,0.35)]',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-terracotta)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--color-cream)]',
              )}
            >
              {dict.settings.dangerCta}
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="flex w-full flex-col sm:max-w-md">
            <SheetHeader className="pb-2">
              <span className="inline-flex items-center gap-2 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-[color:var(--color-terracotta)]">
                <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                {dict.settings.dangerEyebrow}
              </span>
              <SheetTitle>{dict.settings.dangerSheetTitle}</SheetTitle>
              <SheetDescription>
                {dict.settings.dangerSheetWarning}
              </SheetDescription>
            </SheetHeader>
            <div className="flex flex-1 flex-col gap-5 overflow-y-auto py-4">
              <AccountField
                label={dict.settings.dangerReasonLabel}
                htmlFor="delete-reason"
              >
                <Select value={reason} onValueChange={setReason}>
                  <SelectTrigger id="delete-reason">
                    <SelectValue
                      placeholder={dict.settings.dangerReasonPlaceholder}
                    />
                  </SelectTrigger>
                  <SelectContent>
                    {(
                      ['price', 'menu', 'delivery', 'pause', 'other'] as const
                    ).map((id) => (
                      <SelectItem key={id} value={id}>
                        {dict.settings.dangerReasons[id]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </AccountField>

              <AccountField
                label={dict.settings.dangerConfirmLabel}
                htmlFor="delete-confirm"
                hint={`${dict.settings.dangerConfirmLabel.split(' ').slice(0, 2).join(' ')} · "${word}"`}
              >
                <Input
                  id="delete-confirm"
                  value={confirmation}
                  onChange={(event) => setConfirmation(event.target.value)}
                  placeholder={dict.settings.dangerConfirmPlaceholder}
                  autoComplete="off"
                  className={cn(
                    'font-mono uppercase tracking-[0.16em]',
                    confirmation.length > 0 &&
                      confirmation.trim() !== word &&
                      'border-[color:var(--color-terracotta)]/50',
                  )}
                />
              </AccountField>
            </div>
            <SheetFooter className="pt-4">
              <SheetClose asChild>
                <Button type="button" variant="ghost">
                  {dict.common.cancel}
                </Button>
              </SheetClose>
              <button
                type="button"
                onClick={onConfirm}
                disabled={!canConfirm || submitting}
                className={cn(
                  'inline-flex h-11 items-center justify-center gap-2 rounded-[var(--radius-pill)] px-6 text-[0.9375rem] font-semibold transition-[transform,box-shadow,opacity]',
                  'bg-[color:var(--color-terracotta)] text-[color:var(--color-cream)]',
                  'hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(200,99,60,0.35)]',
                  'disabled:pointer-events-none disabled:opacity-40',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-terracotta)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--color-cream)]',
                )}
              >
                {submitting
                  ? dict.settings.passwordSubmitting
                  : dict.settings.dangerConfirmCta}
              </button>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>
    </AccountSection>
  );
}
