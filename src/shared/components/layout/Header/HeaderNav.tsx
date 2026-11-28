'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import styles from './Header.module.css';

export type HeaderNavItem = {
  label: string;
  href: string;
};

type HeaderNavProps = {
  items: readonly HeaderNavItem[];
};

/**
 * パスの末尾スラッシュを揃えて比較用に正規化する
 */
function normalizePath(path: string): string {
  if (path === '/') {
    return '/';
  }
  return path.replace(/\/+$/, '') || '/';
}

/**
 * サイト内ナビ（現在地をハイライトする）
 */
export function HeaderNav({ items }: HeaderNavProps) {
  const pathname = usePathname();
  const currentPath = normalizePath(pathname);

  return (
    <nav className={styles.nav} aria-label="サイト内">
      <ul className={styles.navList}>
        {items.map((item) => {
          const active = currentPath === normalizePath(item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={active ? `${styles.navLink} ${styles.navLinkActive}` : styles.navLink}
                aria-current={active ? 'page' : undefined}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
