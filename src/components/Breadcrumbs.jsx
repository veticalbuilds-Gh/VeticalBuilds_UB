import Link from 'next/link';
import { FiChevronRight } from 'react-icons/fi';
import JsonLd from './JsonLd';
import { buildBreadcrumbSchema } from '@/lib/seo';
import styles from './Breadcrumbs.module.css';

export default function Breadcrumbs({ items = [], light = false }) {
  if (!items || items.length === 0) return null;

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(items)} />
      <nav
        aria-label="Breadcrumb"
        className={`${styles.nav} ${light ? styles.light : ''}`}
      >
        <ol className={styles.list}>
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <li key={`${item.href}-${idx}`} className={styles.item}>
                {isLast ? (
                  <span className={styles.current} aria-current="page">
                    {item.name}
                  </span>
                ) : (
                  <>
                    <Link href={item.href} className={styles.link}>
                      {item.name}
                    </Link>
                    <FiChevronRight className={styles.sep} aria-hidden="true" />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
