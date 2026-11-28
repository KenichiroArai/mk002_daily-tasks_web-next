import { HeaderNav, type HeaderNavItem } from './HeaderNav';
import styles from './Header.module.css';

type HeaderProps = {
  title: string;
  description?: string;
  navItems: readonly HeaderNavItem[];
};

/**
 * ページ上部の見出しとサイト内ナビ
 */
export function Header({ title, description, navItems }: HeaderProps) {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>{title}</h1>
      {description ? <p className={styles.description}>{description}</p> : null}
      <HeaderNav items={navItems} />
    </header>
  );
}
