import { MobileMenu } from './mobile-menu';

export const telegram = 'https://t.me/iglmai';
export const github = 'https://github.com/iglakovmaks';
const sectionLinks = [
  { href: '#works', label: 'Projects' },
  { href: '#blog', label: 'Blog' },
  { href: '#contact', label: 'Contact' },
];
const socialLinks = [
  { href: github, label: 'GitHub' },
  { href: telegram, label: 'Telegram' },
];

export function SiteHeader({ home = '' }: { home?: '' | '/' }) {
  return (
    <header className="site-header inset">
      <a className="brand" href={home || '#top'} aria-label="iglakov.ru home">
        <span className="brand-mark" aria-hidden="true" />
        iglakov.ru
      </a>
      <nav className="main-nav" aria-label="Main navigation">
        {sectionLinks.map(({ href, label }) => <a href={home + href} key={href}>{label}</a>)}
      </nav>
      <div className="header-socials">
        {socialLinks.map(({ href, label }) => (
          <a href={href} key={href} target="_blank" rel="noreferrer">
            {label} <span aria-hidden="true">↗</span>
          </a>
        ))}
      </div>
      <MobileMenu>
        {sectionLinks.map(({ href, label }) => (
          <a href={home + href} key={href}>{label} <span aria-hidden="true">↓</span></a>
        ))}
        {socialLinks.map(({ href, label }) => (
          <a href={href} key={href} target="_blank" rel="noreferrer">
            {label} <span aria-hidden="true">↗</span>
          </a>
        ))}
      </MobileMenu>
    </header>
  );
}
