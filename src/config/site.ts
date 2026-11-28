/**
 * サイト全体の設定
 */
export const siteConfig = {
  name: 'daily-tasks',
  title: '毎日タスク',
  description:
    '日々のタスク Issue の「持ち越し」と「先行」を集計しています。トップで概要を確認し、各画面で推移を詳しく見られます。',
  repositoryName: 'KenichiroArai/daily-tasks-git',
  issuesUrl: 'https://github.com/KenichiroArai/daily-tasks-git/issues',
  navItems: [
    { label: '概要', href: '/' },
    { label: '持ち越し', href: '/carryover/' },
    { label: '先行', href: '/advance/' },
  ],
} as const;