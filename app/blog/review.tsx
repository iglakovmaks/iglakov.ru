'use client';

import { useState } from 'react';
import styles from './figures.module.css';

const sessions = [[5, 29], [10, 43], [15, 69], [20, 87], [25, 98], [30, 124]];
const x = (n: number) => 56 + n * 16;
const y = (seconds: number) => 280 - seconds * 1.8;
const predict = (cards: number) => 9.2 + 3.76 * cards;

export function ReviewEstimate() {
  const [cards, setCards] = useState(18);
  const seconds = predict(cards);

  return (
    <figure className={styles.figure}>
      <div className={styles.values}>
        <label htmlFor="cards">{cards} cards</label>
        <output htmlFor="cards">{seconds.toFixed(2)} s</output>
      </div>
      <svg viewBox="0 0 584 328" role="img" aria-label="Review time in seconds against the number of cards, with six training points and the fitted line">
        {[0, 30, 60, 90, 120].map(time => (
          <g key={time}>
            <path d={`M56 ${y(time)}H552`} stroke="#d4d9ea" />
            <text x="44" y={y(time) + 6} textAnchor="end">{time}</text>
          </g>
        ))}
        {[0, 5, 10, 15, 20, 25, 30].map(n => (
          <text key={n} x={x(n)} y="312" textAnchor="middle">{n}</text>
        ))}
        <path d={`M56 ${y(predict(0))}L${x(31)} ${y(predict(31))}`} stroke="var(--accent)" strokeWidth="3" />
        {sessions.map(([count, time]) => (
          <circle key={count} cx={x(count)} cy={y(time)} r="7" stroke="white" strokeWidth="2" fill="var(--accent)" />
        ))}
        <path d={`M56 ${y(seconds)} H${x(cards)} V280`} fill="none" stroke="#d24b0a" strokeWidth="2" strokeDasharray="5 5" />
        <circle cx={x(cards)} cy={y(seconds)} r="10" stroke="white" strokeWidth="3" fill="#ed5419" />
      </svg>
      <input id="cards" type="range" min="5" max="30" value={cards}
        aria-valuetext={`${cards} cards`} onChange={event => setCards(event.target.valueAsNumber)} />
      <figcaption>Move the slider to predict a review time. The blue dots are the six training sessions. The orange dot is the model’s estimate.</figcaption>
    </figure>
  );
}
