'use client';

import { useLocale, useTranslations, type Locale } from 'next-intl';
import { useEffect, useRef, type KeyboardEvent, type MouseEvent } from 'react';

import { Icon } from '@orutec/ui';

import { Link, usePathname, useRouter } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';

import styles from './LanguageSwitcher.module.css';

// Cada idioma aparece no próprio idioma, por isso não vai para os arquivos de tradução.
const languageNames: Record<Locale, string> = {
  'pt-BR': 'Português',
  en: 'English',
  es: 'Español',
  fr: 'Français',
};

export function LanguageSwitcher() {
  const t = useTranslations('LanguageSwitcher');
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const ref = useRef<HTMLDetailsElement>(null);

  const close = () => ref.current?.removeAttribute('open');

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) close();
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, []);

  const onKeyDown = (event: KeyboardEvent<HTMLDetailsElement>) => {
    if (event.key !== 'Escape' || !ref.current?.open) return;
    event.preventDefault();
    close();
    ref.current.querySelector('summary')?.focus();
  };

  // Mantém a seção atual (#âncora). Sem JavaScript, o href já preserva a página.
  const onSelect = (event: MouseEvent, next: Locale) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    close();
    router.replace(`${pathname}${window.location.hash}`, { locale: next });
  };

  return (
    <details ref={ref} className={styles.switcher} onKeyDown={onKeyDown}>
      <summary className={styles.summary}>
        <Icon name="globe" size={18} />
        <span className={styles.hidden}>{t('label')}: </span>
        <span>{languageNames[locale]}</span>
        <Icon name="chevron-down" size={16} />
      </summary>
      <ul className={styles.menu}>
        {routing.locales.map((item) => (
          <li key={item}>
            <Link
              href={pathname}
              locale={item}
              hrefLang={item}
              lang={item}
              className={styles.option}
              aria-current={item === locale ? 'true' : undefined}
              onClick={(event) => onSelect(event, item)}
            >
              {languageNames[item]}
              {item === locale && <Icon name="check" size={16} />}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}
