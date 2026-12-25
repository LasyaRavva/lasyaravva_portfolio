import { useEffect, useRef } from 'react';

interface SilkAuraCanvasProps {
  theme: 'nocturne' | 'atelier';
}

export function SilkAuraCanvas({ theme }: SilkAuraCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const pointer = {
      x: width * 0.65,
      y: height * 0.4,
      targetX: width * 0.65,
      targetY: height * 0.4,
      vx: 0,
      vy: 0,
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointer.targetX = e.clientX;
      pointer.targetY = e.clientY;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    let time = 0;

    const render = () => {
      time += 0.0085;

      const dx = pointer.targetX - pointer.x;
      const dy = pointer.targetY - pointer.y;
      pointer.vx = dx * 0.06;
      pointer.vy = dy * 0.06;
      pointer.x += pointer.vx;
      pointer.y += pointer.vy;

      ctx.clearRect(0, 0, width, height);

      const isDark = theme === 'nocturne';
      const orbAlpha = isDark ? 0.22 : 0.16;

      const grad1 = ctx.createRadialGradient(
        pointer.x,
        pointer.y,
        10,
        pointer.x,
        pointer.y,
        Math.max(width, height) * 0.42
      );
      grad1.addColorStop(0, `rgba(224, 106, 67, ${orbAlpha})`);
      grad1.addColorStop(0.5, `rgba(223, 185, 118, ${orbAlpha * 0.35})`);
      grad1.addColorStop(1, 'rgba(224, 106, 67, 0)');
      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, width, height);

      const sageX = width * 0.22 + Math.sin(time * 0.7) * (width * 0.09);
      const sageY = height * 0.68 + Math.cos(time * 0.5) * (height * 0.08);
      const grad2 = ctx.createRadialGradient(
        sageX,
        sageY,
        10,
        sageX,
        sageY,
        Math.max(width, height) * 0.38
      );
      grad2.addColorStop(0, `rgba(123, 176, 154, ${orbAlpha * 0.85})`);
      grad2.addColorStop(1, 'rgba(123, 176, 154, 0)');
      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, width, height);

      const ribbonCount = 7;
      for (let r = 0; r < ribbonCount; r++) {
        ctx.beginPath();
        const baseOffset = height * (0.24 + r * 0.09);
        const speed = time * (0.8 + r * 0.12);

        for (let x = -40; x <= width + 40; x += 28) {
          const distToCursor = Math.hypot(x - pointer.x, baseOffset - pointer.y);
          const cursorPull = Math.max(0, 1 - distToCursor / 380);
          const wave =
            Math.sin(x * 0.0032 + speed + r * 0.8) * 34 +
            Math.cos(x * 0.006 - speed * 0.6) * 16;
          const y = baseOffset + wave + (pointer.y - baseOffset) * cursorPull * 0.24;

          if (x === -40) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        const lineAlpha = isDark ? 0.06 + (r % 3) * 0.025 : 0.075 + (r % 3) * 0.025;
        if (r % 3 === 0) {
          ctx.strokeStyle = `rgba(224, 106, 67, ${lineAlpha * 1.4})`;
        } else if (r % 3 === 1) {
          ctx.strokeStyle = `rgba(123, 176, 154, ${lineAlpha * 1.3})`;
        } else {
          ctx.strokeStyle = isDark
            ? `rgba(242, 236, 225, ${lineAlpha})`
            : `rgba(23, 20, 17, ${lineAlpha})`;
        }
        ctx.lineWidth = r % 2 === 0 ? 1.25 : 0.8;
        ctx.stroke();
      }

      animationId = requestAnimationFrame(render);
    };

    animationId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-90"
    />
  );
}
