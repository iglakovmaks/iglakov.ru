export const posts = [
  {
    slug: 'ml-fundamentals',
    title: 'How Does Machine Learning Actually Work?',
    subtitle: 'From raw data to intelligent predictions',
    description: 'Learn how a model turns six flashcard reviews into a prediction. Fit a line in Python and test it on three unseen sessions.',
    category: 'ML fundamentals',
    minutes: 4,
    cover: '/blog/fit.webp',
    date: '2026-12-18',
  },
  {
    slug: 'logistic-regression-vs-decision-tree',
    title: 'Logistic Regression vs. Decision Trees: What’s the Difference?',
    subtitle: 'Two classic ML algorithms put to the test',
    description: 'Explore two decision boundaries on the same noisy dataset and compare accuracy, precision, recall and F1 across two classifiers.',
    category: 'Classification',
    minutes: 5,
    cover: '/blog/boundary.webp',
    date: '2026-12-18',
  },
  {
    slug: 'pytorch-vs-tensorflow',
    title: 'PyTorch vs. TensorFlow: Which Should You Learn in 2027?',
    subtitle: 'Choosing the right deep learning framework',
    description: 'I trained the same digit classifier in PyTorch and TensorFlow. Here’s what the timings, code and hiring data tell me about which to learn first.',
    category: 'Deep learning',
    minutes: 6,
    cover: '/blog/layers.webp',
    date: '2026-12-18',
  },
] as const;

export type Post = (typeof posts)[number];

export function postUrl(post: Post) {
  return `/blog/${post.slug}/`;
}

export function repoUrl(post: Post) {
  return `https://github.com/iglakovmaks/${post.slug}`;
}
