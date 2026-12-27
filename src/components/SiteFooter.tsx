import { useTranslations } from 'next-intl';

import { Footer, Logo, Text } from '@orutec/ui';

import { navigation } from '@/config/navigation';
import { site } from '@/config/site';
import { services } from '@/content/services';
import { categories } from '@/content/solutions';
import { Link } from '@/i18n/navigation';

import styles from './SiteFooter.module.css';

export function SiteFooter() {
  const t = useTranslations('Footer');
  const header = useTranslations('Header');
  const solutions = useTranslations('Solutions');
  const service = useTranslations('Services');

  return (
    <Footer
      brand={
        <div className={styles.brand}>
          <Logo />
          <Text size="sm" className={styles.muted}>
            {t('description')}
          </Text>
          <a className={styles.link} href={`mailto:${site.contactEmail}`}>
            {site.contactEmail}
          </a>
        </div>
      }
      bottom={
        <>
          <span>{t('rights', { year: String(new Date().getFullYear()) })}</span>
          <Link href="/privacy" className={styles.link}>
            {t('privacy')}
          </Link>
        </>
      }
    >
      <nav aria-labelledby="footer-nav">
        <h2 id="footer-nav" className={styles.title}>
          {t('navTitle')}
        </h2>
        <ul className={styles.list}>
          {navigation.map(({ id, hash }) => (
            <li key={id}>
              <Link href={{ pathname: '/', hash }} className={styles.link}>
                {header(id)}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <nav aria-labelledby="footer-solutions">
        <h2 id="footer-solutions" className={styles.title}>
          {t('solutionsTitle')}
        </h2>
        <ul className={styles.list}>
          {categories.map(({ id }) => (
            <li key={id}>
              <Link href={{ pathname: '/', hash: 'solutions' }} className={styles.link}>
                {solutions(`categories.${id}.title`)}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <nav aria-labelledby="footer-services">
        <h2 id="footer-services" className={styles.title}>
          {t('servicesTitle')}
        </h2>
        <ul className={styles.list}>
          {services.map(({ id }) => (
            <li key={id}>
              <Link href={{ pathname: '/', hash: 'services' }} className={styles.link}>
                {service(`items.${id}.title`)}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </Footer>
  );
}
