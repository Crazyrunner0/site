'use client';

import { useLocale } from './locale-context';
import { t } from './i18n';

export function useT() {
  const { locale } = useLocale();
  return (key: string) => t(key, locale);
}
