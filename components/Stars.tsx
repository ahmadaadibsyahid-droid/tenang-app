'use client';
import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  r: number;
  opacity: number;
  twinkleSpeed: number;
  twinkleOffset: number;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  opacity: number;
  len: number;
  maxLen: number;
}

export default function Stars() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf: number;
    let stars: Star[] = [];
    let shootingStar: ShootingStar | null = null;
    let lastShootFrame = 0;
    let frame = 0;

    function resize() {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      createStars();
    }

    function createStars() {
      if (!canvas) return;
      const count = Math.floor((canvas.width * canvas.height) / 6000);
      stars = Array.from({ length: Math.min(count, 220) }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.3 + 0.2,
        opacity: Math.random() * 0.7 + 0.15,
        twinkleSpeed: Math.random() * 0.018 + 0.004,
        twinkleOffset: Math.random() * Math.PI * 2,
      }));
    }

    function spawnShootingStar() {
      if (!canvas) return;
      const startX = Math.random() * canvas.width * 0.75;
      const startY = Math.random() * canvas.height * 0.35;
      const speed = 7 + Math.random() * 5;
      const angle = (Math.PI / 7) + Math.random() * (Math.PI / 10);
      shootingStar = {
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        opacity: 1,
        len: 0,
        maxLen: 100 + Math.random() * 80,
      };
    }

    function draw() {
      if (!canvas || !ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      frame++;

      // Draw stars
      for (const s of stars) {
        const alpha = s.opacity * (0.45 + 0.55 * Math.sin(frame * s.twinkleSpeed + s.twinkleOffset));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245, 237, 224, ${alpha})`;
        ctx.fill();
      }

      // Shooting star: spawn every ~8-15s
      if (!shootingStar && frame - lastShootFrame > 500 && Math.random() < 0.004) {
        lastShootFrame = frame;
        spawnShootingStar();
      }

      if (shootingStar) {
        const ss = shootingStar;
        const dist = Math.sqrt(ss.vx * ss.vx + ss.vy * ss.vy);
        ss.len += dist;
        ss.x += ss.vx;
        ss.y += ss.vy;
        ss.opacity -= 0.012;

        if (ss.opacity <= 0 || ss.x > canvas.width || ss.y > canvas.height) {
          shootingStar = null;
        } else {
          const tailLen = Math.min(ss.len, ss.maxLen);
          const angle = Math.atan2(ss.vy, ss.vx);
          const tailX = ss.x - Math.cos(angle) * tailLen;
          const tailY = ss.y - Math.sin(angle) * tailLen;

          const grad = ctx.createLinearGradient(tailX, tailY, ss.x, ss.y);
          grad.addColorStop(0, 'rgba(232, 197, 116, 0)');
          grad.addColorStop(0.6, `rgba(232, 197, 116, ${ss.opacity * 0.4})`);
          grad.addColorStop(1, `rgba(255, 248, 220, ${ss.opacity})`);

          ctx.beginPath();
          ctx.moveTo(tailX, tailY);
          ctx.lineTo(ss.x, ss.y);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.5;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(ss.x, ss.y, 2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 248, 220, ${ss.opacity})`;
          ctx.fill();
        }
      }

      raf = requestAnimationFrame(draw);
    }

    resize();
    draw();
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        opacity: 0.6,
        pointerEvents: 'none',
      }}
    />
  );
}
