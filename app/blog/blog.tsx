import Image from 'next/image';
import { posts, postUrl, repoUrl } from './posts';
import styles from './blog.module.css';

export function Blog() {
  return (
    <section className="works inset" id="blog" aria-labelledby="blog-title">
      <div className="works-heading">
        <h2 id="blog-title">Blog<span aria-hidden="true">.</span></h2>
        <p>Notes on machine learning</p>
      </div>
      <ul className={`project-grid ${styles.list}`}>
        {posts.map(post => (
          <li key={post.slug}>
            <article className={styles.card}>
              <a className={styles.story} href={postUrl(post)} aria-labelledby={post.slug}>
                <div className={styles.cover}>
                  <Image src={post.cover} alt="" width={1400} height={840} />
                </div>
                <div className="project-meta">
                  <span>{post.category}</span>
                  <span>{post.minutes} min read</span>
                </div>
                <h3 id={post.slug}>{post.title}</h3>
                <p>{post.subtitle}</p>
                <span className={styles.read}>Read article <span aria-hidden="true">→</span></span>
              </a>
              <a className={styles.source} href={repoUrl(post)} aria-label={`GitHub repository for ${post.title}`} target="_blank" rel="noreferrer">
                GitHub <span aria-hidden="true">↗</span>
              </a>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
