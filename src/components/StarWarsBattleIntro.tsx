import { useEffect, useRef, useState, useCallback } from 'react';

interface Ship {
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  team: 'rebel' | 'empire';
  health: number;
  shootCooldown: number;
  size: number;
}

interface Laser {
  x: number;
  y: number;
  vx: number;
  vy: number;
  team: 'rebel' | 'empire';
  life: number;
}

interface Explosion {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  life: number;
  color: string;
}

interface Star {
  x: number;
  y: number;
  z: number;
}

const DURATION_MS = 6500;
const FADE_MS = 1200;

function drawXWing(ctx: CanvasRenderingContext2D, x: number, y: number, angle: number, scale: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(scale, scale);

  ctx.fillStyle = '#cbd5e1';
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 1;

  ctx.beginPath();
  ctx.moveTo(18, 0);
  ctx.lineTo(-8, 0);
  ctx.lineTo(-14, -3);
  ctx.lineTo(-14, 3);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#ef4444';
  ctx.fillRect(-6, -1.5, 8, 3);

  ctx.fillStyle = '#64748b';
  ctx.fillRect(-16, -10, 6, 4);
  ctx.fillRect(-16, 6, 6, 4);
  ctx.fillRect(-10, -14, 4, 6);
  ctx.fillRect(-10, 8, 4, 6);

  ctx.fillStyle = '#4ade80';
  ctx.globalAlpha = 0.8;
  ctx.fillRect(-18, -1, 4, 2);
  ctx.globalAlpha = 1;

  ctx.restore();
}

function drawTIE(ctx: CanvasRenderingContext2D, x: number, y: number, angle: number, scale: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(scale, scale);

  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 2;
  ctx.fillStyle = '#1e293b';

  ctx.beginPath();
  ctx.ellipse(0, 0, 5, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = 'rgba(30, 41, 59, 0.8)';
  ctx.fillRect(-14, -12, 3, 24);
  ctx.fillRect(11, -12, 3, 24);

  ctx.strokeStyle = '#475569';
  ctx.beginPath();
  ctx.moveTo(-14, -12);
  ctx.lineTo(-14, 12);
  ctx.moveTo(14, -12);
  ctx.lineTo(14, 12);
  ctx.stroke();

  ctx.fillStyle = '#ef4444';
  ctx.globalAlpha = 0.7;
  ctx.fillRect(-6, -1, 5, 2);
  ctx.globalAlpha = 1;

  ctx.restore();
}

function spawnShips(w: number, h: number): Ship[] {
  const ships: Ship[] = [];

  for (let i = 0; i < 4; i++) {
    ships.push({
      x: w * 0.15 + Math.random() * w * 0.2,
      y: h * 0.2 + (i / 4) * h * 0.6,
      vx: 2 + Math.random() * 1.5,
      vy: (Math.random() - 0.5) * 1.2,
      angle: 0,
      team: 'rebel',
      health: 2,
      shootCooldown: Math.random() * 40,
      size: 0.9 + Math.random() * 0.3,
    });
  }

  for (let i = 0; i < 5; i++) {
    ships.push({
      x: w * 0.75 + Math.random() * w * 0.2,
      y: h * 0.15 + (i / 5) * h * 0.7,
      vx: -(2 + Math.random() * 1.5),
      vy: (Math.random() - 0.5) * 1.2,
      angle: Math.PI,
      team: 'empire',
      health: 2,
      shootCooldown: Math.random() * 40,
      size: 0.85 + Math.random() * 0.25,
    });
  }

  return ships;
}

export default function StarWarsBattleIntro() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState<'playing' | 'fading' | 'done'>('playing');
  const [visible, setVisible] = useState(true);
  const startTimeRef = useRef(Date.now());
  const fadeStartRef = useRef<number | null>(null);
  const skippedRef = useRef(false);

  const dismiss = useCallback(() => {
    if (skippedRef.current) return;
    skippedRef.current = true;
    fadeStartRef.current = Date.now();
    setPhase('fading');
    setTimeout(() => {
      setPhase('done');
      setVisible(false);
    }, FADE_MS);
  }, []);

  useEffect(() => {
    const timer = setTimeout(dismiss, DURATION_MS);
    return () => clearTimeout(timer);
  }, [dismiss]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || phase === 'done') return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    const stars: Star[] = Array.from({ length: 120 }, () => ({
      x: Math.random() * 2 - 1,
      y: Math.random() * 2 - 1,
      z: Math.random(),
    }));

    let ships = spawnShips(window.innerWidth, window.innerHeight);
    const lasers: Laser[] = [];
    const explosions: Explosion[] = [];
    let frame = 0;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawStars = (w: number, h: number, speed: number) => {
      ctx.fillStyle = '#fff';
      stars.forEach((star) => {
        star.z -= speed * 0.003;
        if (star.z <= 0) {
          star.z = 1;
          star.x = Math.random() * 2 - 1;
          star.y = Math.random() * 2 - 1;
        }
        const sx = (star.x / star.z) * w * 0.5 + w * 0.5;
        const sy = (star.y / star.z) * h * 0.5 + h * 0.5;
        const size = (1 - star.z) * 2.5;
        ctx.globalAlpha = 1 - star.z;
        ctx.beginPath();
        ctx.arc(sx, sy, size, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
    };

    const findTarget = (ship: Ship) => {
      const enemies = ships.filter((s) => s.team !== ship.team && s.health > 0);
      if (enemies.length === 0) return null;
      let closest = enemies[0];
      let minDist = Infinity;
      enemies.forEach((e) => {
        const d = Math.hypot(e.x - ship.x, e.y - ship.y);
        if (d < minDist) {
          minDist = d;
          closest = e;
        }
      });
      return closest;
    };

    const tick = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const elapsed = Date.now() - startTimeRef.current;
      const fadeStart = fadeStartRef.current ?? elapsed;
      const fadeProgress =
        phase === 'fading'
          ? Math.min(1, (Date.now() - fadeStart) / FADE_MS)
          : 0;

      ctx.fillStyle = '#030712';
      ctx.fillRect(0, 0, w, h);

      drawStars(w, h, 2 + frame * 0.01);

      ships.forEach((ship) => {
        if (ship.health <= 0) return;

        const target = findTarget(ship);
        if (target) {
          const desired = Math.atan2(target.y - ship.y, target.x - ship.x);
          let diff = desired - ship.angle;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          ship.angle += diff * 0.06;
        }

        ship.x += Math.cos(ship.angle) * Math.abs(ship.vx) * 0.3 + ship.vx * 0.15;
        ship.y += Math.sin(ship.angle) * Math.abs(ship.vx) * 0.3 + ship.vy;
        ship.vy += (Math.random() - 0.5) * 0.05;
        ship.vy *= 0.98;

        if (ship.x < 40) ship.x = 40;
        if (ship.x > w - 40) ship.x = w - 40;
        if (ship.y < 40) ship.y = 40;
        if (ship.y > h - 40) ship.y = h - 40;

        ship.shootCooldown--;
        if (ship.shootCooldown <= 0 && target) {
          ship.shootCooldown = 25 + Math.random() * 35;
          const speed = 9;
          lasers.push({
            x: ship.x + Math.cos(ship.angle) * 20,
            y: ship.y + Math.sin(ship.angle) * 20,
            vx: Math.cos(ship.angle) * speed,
            vy: Math.sin(ship.angle) * speed,
            team: ship.team,
            life: 80,
          });
        }

        if (ship.team === 'rebel') {
          drawXWing(ctx, ship.x, ship.y, ship.angle, ship.size);
        } else {
          drawTIE(ctx, ship.x, ship.y, ship.angle, ship.size);
        }
      });

      for (let i = lasers.length - 1; i >= 0; i--) {
        const l = lasers[i];
        l.x += l.vx;
        l.y += l.vy;
        l.life--;

        ctx.strokeStyle = l.team === 'rebel' ? '#4ade80' : '#ef4444';
        ctx.lineWidth = 2;
        ctx.shadowColor = l.team === 'rebel' ? '#4ade80' : '#ef4444';
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.moveTo(l.x, l.y);
        ctx.lineTo(l.x - l.vx * 2.5, l.y - l.vy * 2.5);
        ctx.stroke();
        ctx.shadowBlur = 0;

        let hit = false;
        ships.forEach((ship) => {
          if (ship.health <= 0 || ship.team === l.team) return;
          if (Math.hypot(ship.x - l.x, ship.y - l.y) < 22) {
            ship.health--;
            hit = true;
            if (ship.health <= 0) {
              explosions.push({
                x: ship.x,
                y: ship.y,
                radius: 4,
                maxRadius: 45 + Math.random() * 20,
                life: 30,
                color: l.team === 'rebel' ? '#4ade80' : '#ef4444',
              });
            }
          }
        });

        if (hit || l.life <= 0 || l.x < 0 || l.x > w || l.y < 0 || l.y > h) {
          lasers.splice(i, 1);
        }
      }

      for (let i = explosions.length - 1; i >= 0; i--) {
        const ex = explosions[i];
        ex.radius += (ex.maxRadius - ex.radius) * 0.12;
        ex.life--;

        const alpha = ex.life / 30;
        const grad = ctx.createRadialGradient(ex.x, ex.y, 0, ex.x, ex.y, ex.radius);
        grad.addColorStop(0, `rgba(255, 220, 100, ${alpha})`);
        grad.addColorStop(0.4, `rgba(255, 120, 40, ${alpha * 0.6})`);
        grad.addColorStop(1, 'rgba(255, 60, 20, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(ex.x, ex.y, ex.radius, 0, Math.PI * 2);
        ctx.fill();

        if (ex.life <= 0) explosions.splice(i, 1);
      }

      if (frame % 120 === 60 && ships.filter((s) => s.health > 0).length < 4) {
        ships = [...ships.filter((s) => s.health > 0), ...spawnShips(w, h).slice(0, 2)];
      }

      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.font = '600 13px "Space Grotesk", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('SPACE BATTLE — ENTERING SYSTEM', w / 2, h - 48);

      if (fadeProgress > 0) {
        ctx.fillStyle = `rgba(3, 7, 18, ${fadeProgress})`;
        ctx.fillRect(0, 0, w, h);
      }

      frame++;
      animationId = requestAnimationFrame(tick);
    };

    resize();
    animationId = requestAnimationFrame(tick);
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, [phase]);

  if (!visible) return null;

  return (
    <div
      className={`battle-intro ${phase === 'fading' ? 'battle-intro--fading' : ''}`}
      onClick={dismiss}
      onKeyDown={(e) => e.key === 'Enter' && dismiss()}
      role="button"
      tabIndex={0}
      aria-label="Skip intro animation"
    >
      <canvas ref={canvasRef} className="battle-intro__canvas" />
      <div className="battle-intro__overlay">
        <p className="battle-intro__title">A long time ago in a galaxy far, far away...</p>
        <span className="battle-intro__skip">Click or press Enter to skip</span>
      </div>
    </div>
  );
}
