import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  radius: number;
  opacity: number;
  twinkleSpeed: number;
  twinkleOffset: number;
}

interface Constellation {
  stars: number[];
  opacity: number;
}

const STAR_COUNT = 180;
const CONSTELLATION_COUNT = 6;

function createStars(width: number, height: number): Star[] {
  return Array.from({ length: STAR_COUNT }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    radius: Math.random() * 1.8 + 0.4,
    opacity: Math.random() * 0.7 + 0.3,
    twinkleSpeed: Math.random() * 0.02 + 0.005,
    twinkleOffset: Math.random() * Math.PI * 2,
  }));
}

function createConstellations(stars: Star[]): Constellation[] {
  const constellations: Constellation[] = [];

  for (let c = 0; c < CONSTELLATION_COUNT; c++) {
    const count = Math.floor(Math.random() * 4) + 4;
    const indices: number[] = [];
    const baseX = Math.random();
    const baseY = Math.random();

    for (let i = 0; i < count; i++) {
      let bestIdx = -1;
      let bestDist = Infinity;

      stars.forEach((star, idx) => {
        if (indices.includes(idx)) return;
        const nx = star.x;
        const ny = star.y;
        const dist = Math.hypot(nx - baseX * window.innerWidth, ny - baseY * window.innerHeight);
        if (dist < bestDist && dist < 250) {
          bestDist = dist;
          bestIdx = idx;
        }
      });

      if (bestIdx >= 0) indices.push(bestIdx);
    }

    if (indices.length >= 3) {
      constellations.push({ stars: indices, opacity: Math.random() * 0.15 + 0.08 });
    }
  }

  return constellations;
}

export default function ConstellationBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starsRef = useRef<Star[]>([]);
  const constellationsRef = useRef<Constellation[]>([]);
  const mouseRef = useRef({ x: 0, y: 0 });
  const frameRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      starsRef.current = createStars(window.innerWidth, window.innerHeight);
      constellationsRef.current = createConstellations(starsRef.current);
    };

    const draw = (time: number) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const stars = starsRef.current;
      const constellations = constellationsRef.current;
      const mouse = mouseRef.current;

      ctx.clearRect(0, 0, w, h);

      const gradient = ctx.createRadialGradient(
        w * 0.5 + mouse.x * 30,
        h * 0.3 + mouse.y * 20,
        0,
        w * 0.5,
        h * 0.5,
        Math.max(w, h) * 0.8,
      );
      gradient.addColorStop(0, '#0f1729');
      gradient.addColorStop(0.4, '#0a0e1a');
      gradient.addColorStop(1, '#030712');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);

      constellations.forEach((constellation) => {
        const pulse = Math.sin(time * 0.0008) * 0.03;
        ctx.strokeStyle = `rgba(99, 102, 241, ${constellation.opacity + pulse})`;
        ctx.lineWidth = 0.6;

        for (let i = 0; i < constellation.stars.length - 1; i++) {
          const a = stars[constellation.stars[i]];
          const b = stars[constellation.stars[i + 1]];
          if (!a || !b) continue;

          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }

        if (constellation.stars.length > 2) {
          const first = stars[constellation.stars[0]];
          const last = stars[constellation.stars[constellation.stars.length - 1]];
          if (first && last) {
            ctx.beginPath();
            ctx.moveTo(first.x, first.y);
            ctx.lineTo(last.x, last.y);
            ctx.stroke();
          }
        }
      });

      stars.forEach((star) => {
        const twinkle =
          Math.sin(time * star.twinkleSpeed + star.twinkleOffset) * 0.3 + 0.7;
        const parallaxX = (star.x - w / 2) * mouse.x * 0.015;
        const parallaxY = (star.y - h / 2) * mouse.y * 0.015;
        const x = star.x + parallaxX;
        const y = star.y + parallaxY;
        const alpha = star.opacity * twinkle;

        const glow = ctx.createRadialGradient(x, y, 0, x, y, star.radius * 4);
        glow.addColorStop(0, `rgba(200, 220, 255, ${alpha * 0.6})`);
        glow.addColorStop(1, 'rgba(200, 220, 255, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(x, y, star.radius * 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.beginPath();
        ctx.arc(x, y, star.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      if (frameRef.current % 3 === 0) {
        for (let i = 0; i < 2; i++) {
          const sx = Math.random() * w;
          const sy = Math.random() * h * 0.6;
          ctx.strokeStyle = `rgba(255, 255, 255, ${Math.random() * 0.8})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(sx + 40, sy + 20);
          ctx.stroke();
        }
      }
      frameRef.current++;

      animationId = requestAnimationFrame(draw);
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      };
    };

    resize();
    animationId = requestAnimationFrame(draw);
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="constellation-canvas" aria-hidden="true" />;
}
