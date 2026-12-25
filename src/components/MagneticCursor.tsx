import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function MagneticCursor() {
  const [enabled, setEnabled] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [isPressed, setIsPressed] = useState(false);
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 420, damping: 32, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 420, damping: 32, mass: 0.4 });

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    setEnabled(true);
    document.body.classList.add('custom-cursor-enabled');

    const handleMove = (e: PointerEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorTarget = target.closest('[data-cursor]') as HTMLElement | null;
      if (cursorTarget) {
        setCursorLabel(cursorTarget.getAttribute('data-cursor'));
        setIsHoveringInteractive(true);
        return;
      }

      const interactive = target.closest('a, button, input, textarea, [role="button"]');
      setCursorLabel(null);
      setIsHoveringInteractive(Boolean(interactive));
    };

    const handleDown = () => setIsPressed(true);
    const handleUp = () => setIsPressed(false);

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerdown', handleDown);
    window.addEventListener('pointerup', handleUp);

    return () => {
      document.body.classList.remove('custom-cursor-enabled');
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[70] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          x: mouseX,
          y: mouseY,
          width: cursorLabel ? 0 : 6,
          height: cursorLabel ? 0 : 6,
          backgroundColor: 'var(--accent-primary)',
        }}
      />

      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[69] flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border backdrop-blur-xs"
        style={{
          x: springX,
          y: springY,
          borderColor: cursorLabel
            ? 'var(--accent-primary)'
            : isHoveringInteractive
              ? 'var(--accent-secondary)'
              : 'var(--border-strong)',
          backgroundColor: cursorLabel
            ? 'var(--accent-primary)'
            : isHoveringInteractive
              ? 'rgba(123, 176, 154, 0.14)'
              : 'transparent',
        }}
        animate={{
          width: cursorLabel ? 'auto' : isHoveringInteractive ? 44 : 28,
          height: cursorLabel ? 32 : isHoveringInteractive ? 44 : 28,
          paddingLeft: cursorLabel ? 14 : 0,
          paddingRight: cursorLabel ? 14 : 0,
          scale: isPressed ? 0.88 : 1,
        }}
        transition={{ type: 'spring', stiffness: 450, damping: 30 }}
      >
        {cursorLabel && (
          <span className="font-mono text-[10px] font-medium tracking-[0.16em] whitespace-nowrap uppercase text-[#F2ECE1]">
            {cursorLabel}
          </span>
        )}
      </motion.div>
    </>
  );
}
