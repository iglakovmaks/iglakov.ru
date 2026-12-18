'use client';

import { useState } from 'react';
import { bounds, linear, points, rectangles } from './moons.json';
import styles from './figures.module.css';

const [left, right, bottom, top] = bounds;
const [a, b, bias] = linear;
const x = (n: number) => 600 * (n - left) / (right - left);
const y = (n: number) => 420 * (top - n) / (top - bottom);
const line = (n: number) => y(-(a * n + bias) / b);

export function Boundaries() {
  const [tree, setTree] = useState(false);
  const samples = points.map(([u, v, label]) => {
    const positive = tree
      ? rectangles.some(([l, r, low, high]) => l < u && u <= r && low < v && v <= high)
      : a * u + b * v + bias > 0;
    return { u, v, label, error: Number(positive) !== label };
  });
  const errors = samples.filter(sample => sample.error).length;
  return (
    <figure className={styles.figure}>
      <div className={styles.switch} role="group" aria-label="Classifier">
        <button type="button" aria-pressed={!tree} onClick={() => setTree(false)}>Logistic regression</button>
        <button type="button" aria-pressed={tree} onClick={() => setTree(true)}>Decision tree</button>
      </div>
      <svg viewBox="0 0 600 420" role="img"
        aria-label={tree ? 'A stepped boundary follows the gap between the two crescents.' : 'A straight line cuts across both crescents.'}>
        <rect width="600" height="420" fill="#dfe5ff" />
        <g fill="#ffe4cf">
          {tree ? rectangles.map(([l, r, low, high], i) => (
            <rect key={i} x={x(l)} y={y(high)} width={x(r) - x(l)} height={y(low) - y(high)} stroke="#ffe4cf" />
          )) : (
            <path d={`M0 ${line(left)}L600 ${line(right)}V420H0Z`} />
          )}
        </g>
        {samples.map(({ u, v, label, error }, i) => (
          <g key={i} transform={`translate(${x(u)},${y(v)})`} stroke="white" strokeWidth="1">
            {label === 0 ? <circle r="5" fill="#213bc7" /> : <path d="M0 -6L6 5H-6Z" fill="#cb460f" />}
            {error && <circle r="9" stroke="#181826" strokeWidth="2" fill="none" />}
          </g>
        ))}
      </svg>
      <div className={styles.values} aria-live="polite">
        <span>{errors} errors / {samples.length}</span>
        <output>{(100 * (1 - errors / samples.length)).toFixed(1)}% accuracy</output>
      </div>
      <figcaption>Switch models to see which points change sides. Circles are class 0, triangles are class 1. The background shows the prediction. Dark rings mark mistakes.</figcaption>
    </figure>
  );
}
