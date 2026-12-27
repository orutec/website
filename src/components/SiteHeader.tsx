import { useTranslations } from 'next-intl';

import { getButtonClassName, Header, Logo } from '@orutec/ui';

import { navigation } from '@/config/navigation';
import { Link } from '@/i18n/navigation';

import { LanguageSwitcher } from './LanguageSwitcher';
import styles from './SiteHeader.module.css';

export function SiteHeader() {
  const t = useTranslations('Header');

  return (
    <Header
      openMenuLabel={t('openMenu')}
      closeMenuLabel={t('closeMenu')}
      brand={
        <Link href="/" className={styles.brand} aria-label={t('homeLink')}>
          <Logo />
        </Link>
      }
    >
      <nav aria-label={t('navLabel')}>
        <ul className={styles.list}>
          {navigation.map(({ id, hash }) => (
            <li key={id}>
              <Link href={{ pathname: '/', hash }} className={styles.link}>
                {t(id)}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className={styles.actions}>
        <LanguageSwitcher />
        <Link
          href={{ pathname: '/', hash: 'contact' }}
          className={getButtonClassName({ size: 'sm' })}
        >
          {t('cta')}
        </Link>
      </div>
    </Header>
  );
}
