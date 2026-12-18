import type { MetadataRoute } from 'next';
import { posts, postUrl } from './blog/posts';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', '/SwitchLang/', '/EngDeck/', '/ChessHelper/', ...posts.map(postUrl)];
  return paths.map(path => ({ url: `https://iglakov.ru${path}` }));
}
