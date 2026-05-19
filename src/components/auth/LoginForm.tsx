'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { EmailForm } from './EmailForm';
import { PasswordForm } from './PasswordForm';

type AuthMode = 'magic' | 'password';

/**
 * Tabbed login form. Default tab is "Magic link" (PRD §11 decision —
 * default surface is faster and more modern; password tab is kept as
 * the secondary path for accessibility and password-manager users).
 */
export function LoginForm() {
  const t = useTranslations('auth');
  const [mode, setMode] = useState<AuthMode>('magic');

  return (
    <Tabs value={mode} onValueChange={(v) => setMode(v as AuthMode)} className="w-full">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="magic">{t('tab_magic_link')}</TabsTrigger>
        <TabsTrigger value="password">{t('tab_password')}</TabsTrigger>
      </TabsList>

      <TabsContent value="magic" className="mt-5">
        <EmailForm submitLabel={t('submit_magic_link')} resendSeconds={30} />
      </TabsContent>

      <TabsContent value="password" className="mt-5">
        <PasswordForm
          mode="login"
          submitLabel={t('submit_login')}
          trailingSlot={
            <button
              type="button"
              className="text-sm text-[color:var(--color-ash)] underline-offset-4 transition-colors hover:text-[color:var(--color-forest)] hover:underline focus-visible:outline-none focus-visible:underline"
            >
              {t('forgot_password')}
            </button>
          }
        />
      </TabsContent>
    </Tabs>
  );
}
