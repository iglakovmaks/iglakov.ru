'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './article.module.css';

export function Contents({ links }: { links: { id: string; title: string }[] }) {
  const [active, setActive] = useState('');

  useEffect(() => {
    const headings = links.map(link => document.getElementById(link.id));
    function update() {
      const current = headings.filter(heading => heading && heading.getBoundingClientRect().top <= 148);
      setActive(current.at(-1)?.id ?? '');
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [links]);

  return (
    <nav aria-label="On this page">
      <p className="eyebrow">On this page</p>
      {links.map(({ id, title }) => (
        <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}>{title}</a>
      ))}
    </nav>
  );
}

export function CopyCode({ source }: { source: string }) {
  const [label, setLabel] = useState('Copy');
  const timeout = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timeout.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(source);
      setLabel('Copied');
    } catch {
      setLabel('Select code to copy');
    }
    window.clearTimeout(timeout.current);
    timeout.current = window.setTimeout(() => setLabel('Copy'), 2300);
  }

  return <button type="button" className={styles.copy} onClick={copy} aria-live="polite">{label}</button>;
}
