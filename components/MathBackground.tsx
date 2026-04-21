'use client';

import React, { useEffect, useRef } from 'react';

interface Point {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  type: 'star' | 'math';
  symbol?: string;
}

const symbols = ['Σ', 'π', '∫', '∞', '√', 'Δ', 'λ', 'θ', 'Ω', 'x', 'y', 'z', 'f(x)', 'lim', 'log'];

export function MathBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let points: Point[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initPoints();
    };

    const initPoints = () => {
      points = [];
      const count = 120; // Matches theme count
      
      for (let i = 0; i < count; i++) {
        const type = Math.random() > 0.85 ? 'math' : 'star';
        points.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: 0,
          vy: -(Math.random() * 0.3 + 0.1), // Slow upward movement
          size: type === 'star' ? Math.random() * 1.5 : 12 + Math.random() * 8,
          alpha: Math.random() * 0.5,
          type,
          symbol: type === 'math' ? symbols[Math.floor(Math.random() * symbols.length)] : undefined,
        });
      }
    };

    const draw = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      points.forEach(p => {
        p.y += p.vy;

        // Wrap around vertically
        if (p.y < 0) p.y = canvas.height;

        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = '#22d3ee'; // Cyan 400
        
        if (p.type === 'star') {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.font = `${p.size}px serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(p.symbol!, p.x, p.y);
        }
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    });

    resize();
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10 bg-[#020617]"
      style={{ touchAction: 'none' }}
    />
  );
}
