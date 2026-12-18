import hljs from 'highlight.js/lib/core';
import python from 'highlight.js/lib/languages/python';
import { CopyCode } from './controls';
import styles from './article.module.css';

hljs.registerLanguage('python', python);

export function Python({ children, label = 'Python' }: { children: string; label?: string }) {
  const html = hljs.highlight(children, { language: 'python' }).value;
  return (
    <div className={styles.code}>
      <div><span>{label}</span><CopyCode source={children} /></div>
      <pre tabIndex={0}><code dangerouslySetInnerHTML={{ __html: html }} /></pre>
    </div>
  );
}
