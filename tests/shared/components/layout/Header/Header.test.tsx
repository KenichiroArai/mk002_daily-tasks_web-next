import { render, screen } from '@testing-library/react';

import { Header } from '@/shared/components/layout/Header';

const navItems = [
  { label: '概要', href: '/' },
  { label: '持ち越し', href: '/carryover/' },
  { label: '先行', href: '/advance/' },
] as const;

const usePathnameMock = vi.fn(() => '/');

vi.mock('next/navigation', () => ({
  usePathname: () => usePathnameMock(),
}));

vi.mock('next/link', () => ({
  default: ({
    href,
    children,
    className,
    ...rest
  }: {
    href: string;
    children: React.ReactNode;
    className?: string;
    'aria-current'?: 'page';
  }) => (
    <a href={href} className={className} {...rest}>
      {children}
    </a>
  ),
}));

describe('Header', () => {
  beforeEach(() => {
    usePathnameMock.mockReturnValue('/');
  });

  it('タイトルと説明とナビリンクを表示する', () => {
    render(<Header title="毎日タスク" description="説明文" navItems={navItems} />);

    expect(screen.getByRole('heading', { level: 1, name: '毎日タスク' })).toBeInTheDocument();
    expect(screen.getByText('説明文')).toBeInTheDocument();

    const overview = screen.getByRole('link', { name: '概要' });
    const carryover = screen.getByRole('link', { name: '持ち越し' });
    const advance = screen.getByRole('link', { name: '先行' });

    expect(overview).toHaveAttribute('href', '/');
    expect(carryover).toHaveAttribute('href', '/carryover/');
    expect(advance).toHaveAttribute('href', '/advance/');
  });

  it('現在のパスに対応するリンクをアクティブにする', () => {
    usePathnameMock.mockReturnValue('/carryover');
    render(<Header title="毎日タスク" navItems={navItems} />);

    const carryover = screen.getByRole('link', { name: '持ち越し' });
    const overview = screen.getByRole('link', { name: '概要' });

    expect(carryover).toHaveAttribute('aria-current', 'page');
    expect(carryover.className).toContain('navLinkActive');
    expect(overview).not.toHaveAttribute('aria-current');
    expect(overview.className).not.toContain('navLinkActive');
  });

  it('末尾スラッシュ付きのパスでもアクティブ判定する', () => {
    usePathnameMock.mockReturnValue('/advance/');
    render(<Header title="毎日タスク" navItems={navItems} />);

    expect(screen.getByRole('link', { name: '先行' })).toHaveAttribute('aria-current', 'page');
  });
});
