import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { SiteHeader } from '../../site-header';
import { posts, postUrl, repoUrl } from '../posts';
import { fundamentals } from '../fundamentals';
import { classifiers } from '../classifiers';
import { frameworks } from '../frameworks';
import { Contents } from '../controls';
import styles from '../article.module.css';

const articles = {
  'ml-fundamentals': fundamentals,
  'logistic-regression-vs-decision-tree': classifiers,
  'pytorch-vs-tensorflow': frameworks,
};

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

function findPost(slug: string) {
  return posts.find(post => post.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = findPost((await params).slug);
  return {
    title: post.title,
    description: post.description,
    authors: [{ name: 'iglakovmaks', url: 'https://iglakov.ru/' }],
    alternates: { canonical: postUrl(post) },
    openGraph: {
      type: 'article',
      siteName: 'iglakov.ru',
      title: post.title,
      description: post.description,
      url: postUrl(post),
      publishedTime: post.date,
      images: [{ url: post.cover, width: 1400, height: 840, alt: post.subtitle }],
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const post = findPost((await params).slug);
  const next = posts[(posts.indexOf(post) + 1) % posts.length];
  const { intro, sections } = articles[post.slug];
  const date = new Date(post.date).toLocaleDateString('en-US', {
    month: 'long', year: 'numeric', day: 'numeric', timeZone: 'UTC',
  });

  return (
    <div className="sheet" id="top">
      <SiteHeader home="/" />
      <main className={`inset ${styles.main}`}>
        <article>
          <header className={styles.hero}>
            <div>
              <a className={styles.back} href="/#blog">← All articles</a>
              <div className={styles.info}>{post.category} · {post.minutes} min read</div>
              <h1>{post.title}</h1>
              <p>{post.subtitle}</p>
              <div className={styles.byline}>
                <a href="/">iglakovmaks</a>
                <time dateTime={post.date}>{date}</time>
              </div>
            </div>
            <Image className={styles.cover} src={post.cover} alt="" width={1400} height={840} loading="eager" />
          </header>
          <div className={styles.layout}>
            <aside className={styles.side}>
              <Contents links={sections.map(({ id, title }) => ({ id, title }))} />
              <a className={styles.repo} href={repoUrl(post)} target="_blank" rel="noreferrer">
                View code on GitHub <span aria-hidden="true">↗</span>
              </a>
            </aside>
            <div className={styles.prose}>
              <div className={styles.intro}>{intro}</div>
              {sections.map(({ id, title, body }) => (
                <section key={id} aria-labelledby={id}>
                  <h2 id={id}>{title}</h2>
                  {body}
                </section>
              ))}
              <a className={styles.files} href={repoUrl(post)} target="_blank" rel="noreferrer">
                <span>Reproduce the experiment on GitHub</span>
                <strong>{post.slug} ↗</strong>
              </a>
            </div>
          </div>
        </article>
        <a className={styles.next} href={postUrl(next)}>
          <div>
            <span className="eyebrow">Read next →</span>
            <h2>{next.title}</h2>
          </div>
          <Image src={next.cover} alt="" width={280} height={168} />
        </a>
      </main>
      <footer className="site-footer">
        <div className="footer-bar inset">
          <a href="/#blog">← All articles</a>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}
