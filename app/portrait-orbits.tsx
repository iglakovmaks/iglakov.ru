'use client';

import { useEffect, useRef } from 'react';

const tracks = Array.from({ length: 25 }, (_, index) => {
  const t = index / 24;
  return {
    rx: 302 + 32 * Math.cos(Math.PI * t),
    ry: 107 + 51 * t,
    angle: -20 + 44 * t,
    opacity: .76 - .51 * t,
  };
});

const satellites = [
  { track: 3, phase: 3.58, radius: 8 },
  { track: 19, phase: 2.26, radius: 6 },
  { track: 5, phase: 5.84, radius: 6 },
  { track: 15, phase: .38, radius: 9 },
];

function orbitTransform(index: number, x: number, y: number) {
  const tilt = 14 * x + 3 * y;
  // Narrow the fan as it tilts to keep its outer edge below the wordmark.
  const angle = tracks[index].angle * (1 - .018 * Math.abs(tilt)) + tilt;
  return `translate(${x * 14} ${y * 14}) rotate(${angle}) scale(1 ${1 + .14 * y})`;
}

function satelliteTransform(dot: (typeof satellites)[number], x: number, y: number) {
  const { rx, ry } = tracks[dot.track];
  const phase = dot.phase + .52 * x + .32 * y;
  return `${orbitTransform(dot.track, x, y)} translate(${rx * Math.cos(phase)} ${ry * Math.sin(phase)})`;
}

export function PortraitOrbits() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    const hero = svg?.closest<HTMLElement>('.hero');
    if (!svg || !hero) return;

    const rings = svg.querySelectorAll('ellipse');
    const dots = svg.querySelectorAll('circle');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let x = 0, y = 0, targetX = 0, targetY = 0;
    let frame = 0, lastTime = 0;

    function draw() {
      rings.forEach((ring, i) => ring.setAttribute('transform', orbitTransform(i, x, y)));
      dots.forEach((dot, i) => dot.setAttribute('transform', satelliteTransform(satellites[i], x, y)));
    }

    function animate(time: number) {
      // Exponential easing keeps the response consistent on high-refresh screens.
      const amount = 1 - Math.exp(-Math.max(0, time - lastTime) / 135);
      lastTime = time;
      x += (targetX - x) * amount;
      y += (targetY - y) * amount;
      if (Math.hypot(targetX - x, targetY - y) < .001) {
        x = targetX;
        y = targetY;
        frame = 0;
      } else {
        frame = requestAnimationFrame(animate);
      }
      draw();
    }

    function moveTo(nextX: number, nextY: number) {
      targetX = nextX;
      targetY = nextY;
      if (!frame) {
        lastTime = performance.now();
        frame = requestAnimationFrame(animate);
      }
    }

    function follow(event: PointerEvent) {
      if (event.pointerType === 'touch' || motion.matches) return;
      const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
      moveTo(
        2 * (event.clientX - rect.left) / rect.width - 1,
        2 * (event.clientY - rect.top) / rect.height - 1,
      );
    }

    function recenter() {
      if (frame || x || y) moveTo(0, 0);
    }

    function reset() {
      cancelAnimationFrame(frame);
      frame = x = y = 0;
      draw();
    }

    hero.addEventListener('pointermove', follow);
    hero.addEventListener('pointerleave', recenter);
    window.addEventListener('blur', recenter);
    motion.addEventListener('change', reset);
    return () => {
      cancelAnimationFrame(frame);
      hero.removeEventListener('pointermove', follow);
      hero.removeEventListener('pointerleave', recenter);
      window.removeEventListener('blur', recenter);
      motion.removeEventListener('change', reset);
    };
  }, []);

  return (
    <svg ref={ref} className="portrait-orbits" viewBox="-360 -240 720 480"
      preserveAspectRatio="none" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.25">
        {tracks.map(({ rx, ry, opacity }, i) => (
          <ellipse key={i} rx={rx} ry={ry} opacity={opacity} transform={orbitTransform(i, 0, 0)} />
        ))}
      </g>
      <g fill="currentColor" stroke="white" strokeWidth="3">
        {satellites.map(dot => (
          <circle key={dot.track} r={dot.radius} transform={satelliteTransform(dot, 0, 0)} />
        ))}
      </g>
    </svg>
  );
}
